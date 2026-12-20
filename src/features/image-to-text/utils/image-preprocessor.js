import { MAX_IMAGE_PIXELS } from "./image-validation.js";

export async function createOcrCanvas(file, options = {}) {
  let bitmap = null;
  let imageElement = null;
  let objectUrl = null;

  try {
    if (typeof createImageBitmap === "function") {
      bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    } else {
      objectUrl = URL.createObjectURL(file);
      imageElement = await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error("This browser could not decode the selected image."));
        image.src = objectUrl;
      });
    }

    const source = bitmap || imageElement;
    const width = source.width || source.naturalWidth;
    const height = source.height || source.naturalHeight;
    if (!width || !height || width * height > MAX_IMAGE_PIXELS) {
      throw new Error("The decoded image exceeds the browser-safe OCR size.");
    }

    const rotation = ((Number(options.rotation) || 0) % 360 + 360) % 360;
    const sideways = rotation === 90 || rotation === 270;
    const canvas = document.createElement("canvas");
    canvas.width = sideways ? height : width;
    canvas.height = sideways ? width : height;
    if (canvas.width * canvas.height > MAX_IMAGE_PIXELS) {
      canvas.width = 0;
      canvas.height = 0;
      throw new Error("The preprocessed image exceeds the browser-safe OCR size.");
    }

    const context = canvas.getContext("2d", { alpha: false });
    if (!context) {
      canvas.width = 0;
      canvas.height = 0;
      throw new Error("The browser could not allocate an OCR canvas.");
    }

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    const contrast = Math.max(1, Math.min(2, Number(options.contrast) || 1));
    const filters = [];
    if (options.grayscale) filters.push("grayscale(100%)");
    if (contrast !== 1) filters.push(`contrast(${contrast})`);
    if ("filter" in context) context.filter = filters.length ? filters.join(" ") : "none";

    context.translate(canvas.width / 2, canvas.height / 2);
    context.rotate((rotation * Math.PI) / 180);
    context.drawImage(source, -width / 2, -height / 2, width, height);

    return canvas;
  } finally {
    if (bitmap) bitmap.close();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    if (imageElement) imageElement.src = "";
  }
}

export function releaseOcrCanvas(canvas) {
  if (!canvas) return;
  canvas.width = 0;
  canvas.height = 0;
}
