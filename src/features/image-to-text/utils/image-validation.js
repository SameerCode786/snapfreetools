export const MAX_IMAGE_FILE_BYTES = 10 * 1000 * 1000;
export const MAX_IMAGE_PIXELS = 12 * 1000 * 1000;
export const MAX_IMAGE_DIMENSION = 8192;
export const MAX_BATCH_FILES = 5;
export const MAX_BATCH_PIXELS = 24 * 1000 * 1000;

const FORMAT_BY_EXTENSION = {
  jpg: { format: "jpeg", mimeTypes: ["image/jpeg"] },
  jpeg: { format: "jpeg", mimeTypes: ["image/jpeg"] },
  png: { format: "png", mimeTypes: ["image/png"] },
  webp: { format: "webp", mimeTypes: ["image/webp"] },
};

function readUint24LE(bytes, offset) {
  return bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16);
}

function parsePngDimensions(bytes) {
  const signature = [137, 80, 78, 71, 13, 10, 26, 10];
  if (!signature.every((value, index) => bytes[index] === value)) return null;

  return {
    format: "png",
    width: new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(16),
    height: new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(20),
  };
}

function parseJpegDimensions(bytes) {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;

  const frameMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  let offset = 2;

  while (offset + 3 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset += 1;
      continue;
    }

    while (offset < bytes.length && bytes[offset] === 0xff) offset += 1;
    const marker = bytes[offset];
    offset += 1;

    if (marker === 0xd9 || marker === 0xda) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 1 >= bytes.length) return null;

    const segmentLength = (bytes[offset] << 8) | bytes[offset + 1];
    if (segmentLength < 2 || offset + segmentLength > bytes.length) return null;

    if (frameMarkers.has(marker)) {
      return {
        format: "jpeg",
        height: (bytes[offset + 3] << 8) | bytes[offset + 4],
        width: (bytes[offset + 5] << 8) | bytes[offset + 6],
      };
    }

    offset += segmentLength;
  }

  return null;
}

function parseWebpDimensions(bytes) {
  const readAscii = (offset, length) =>
    String.fromCharCode(...bytes.subarray(offset, offset + length));

  if (readAscii(0, 4) !== "RIFF" || readAscii(8, 4) !== "WEBP") return null;

  let offset = 12;
  while (offset + 8 <= bytes.length) {
    const chunkType = readAscii(offset, 4);
    const chunkLength = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(offset + 4, true);
    const dataOffset = offset + 8;

    if (dataOffset + chunkLength > bytes.length) return null;

    if (chunkType === "VP8X" && chunkLength >= 10) {
      return {
        format: "webp",
        width: readUint24LE(bytes, dataOffset + 4) + 1,
        height: readUint24LE(bytes, dataOffset + 7) + 1,
      };
    }

    if (chunkType === "VP8 " && chunkLength >= 10 &&
        bytes[dataOffset + 3] === 0x9d &&
        bytes[dataOffset + 4] === 0x01 &&
        bytes[dataOffset + 5] === 0x2a) {
      return {
        format: "webp",
        width: ((bytes[dataOffset + 7] << 8) | bytes[dataOffset + 6]) & 0x3fff,
        height: ((bytes[dataOffset + 9] << 8) | bytes[dataOffset + 8]) & 0x3fff,
      };
    }

    if (chunkType === "VP8L" && chunkLength >= 5 && bytes[dataOffset] === 0x2f) {
      const packed = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(dataOffset + 1, true);
      return {
        format: "webp",
        width: (packed & 0x3fff) + 1,
        height: ((packed >>> 14) & 0x3fff) + 1,
      };
    }

    offset = dataOffset + chunkLength + (chunkLength % 2);
  }

  return null;
}

export async function readImageDimensions(file) {
  const header = new Uint8Array(await file.slice(0, Math.min(file.size, 1024 * 1024)).arrayBuffer());
  const dimensions =
    parsePngDimensions(header) ||
    parseJpegDimensions(header) ||
    parseWebpDimensions(header);

  if (!dimensions || !dimensions.width || !dimensions.height) {
    throw new Error("The file is not a supported or readable JPG, PNG, or WebP image.");
  }

  return dimensions;
}

export async function validateImageFile(file) {
  if (!file || typeof file.name !== "string") {
    throw new Error("Choose a valid image file.");
  }

  if (!file.size || file.size > MAX_IMAGE_FILE_BYTES) {
    throw new Error("Each image must be no larger than 10 MB.");
  }

  const extension = file.name.split(".").pop()?.toLowerCase();
  const expectedFormat = FORMAT_BY_EXTENSION[extension];
  if (!expectedFormat) {
    throw new Error("Choose a JPG, JPEG, PNG, or WebP image.");
  }

  if (file.type && !expectedFormat.mimeTypes.includes(file.type.toLowerCase())) {
    throw new Error("The file extension and image type do not match.");
  }

  const dimensions = await readImageDimensions(file);
  if (dimensions.format !== expectedFormat.format) {
    throw new Error("The file contents do not match its JPG, PNG, or WebP extension.");
  }

  if (dimensions.width > MAX_IMAGE_DIMENSION || dimensions.height > MAX_IMAGE_DIMENSION ||
      dimensions.width * dimensions.height > MAX_IMAGE_PIXELS) {
    throw new Error("Each image must be no larger than 12 megapixels or 8,192 pixels on either side.");
  }

  let decodedWidth;
  let decodedHeight;
  if (typeof createImageBitmap === "function") {
    let bitmap;
    try {
      bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
      decodedWidth = bitmap.width;
      decodedHeight = bitmap.height;
    } catch {
      throw new Error("The image file is damaged or cannot be decoded by this browser.");
    } finally {
      if (bitmap) bitmap.close();
    }
  } else {
    const objectUrl = URL.createObjectURL(file);
    try {
      const image = await new Promise((resolve, reject) => {
        const element = new Image();
        element.onload = () => resolve(element);
        element.onerror = () => reject(new Error("decode"));
        element.src = objectUrl;
      });
      decodedWidth = image.naturalWidth;
      decodedHeight = image.naturalHeight;
    } catch {
      throw new Error("The image file is damaged or cannot be decoded by this browser.");
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  if (!decodedWidth || !decodedHeight || decodedWidth > MAX_IMAGE_DIMENSION ||
      decodedHeight > MAX_IMAGE_DIMENSION || decodedWidth * decodedHeight > MAX_IMAGE_PIXELS) {
    throw new Error("The decoded image exceeds the browser-safe 12-megapixel limit.");
  }

  return {
    width: decodedWidth,
    height: decodedHeight,
    pixels: decodedWidth * decodedHeight,
    format: dimensions.format,
  };
}
