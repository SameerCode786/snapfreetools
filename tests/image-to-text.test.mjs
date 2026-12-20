import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import {
  MAX_BATCH_FILES,
  MAX_BATCH_PIXELS,
  MAX_IMAGE_FILE_BYTES,
  MAX_IMAGE_PIXELS,
  readImageDimensions,
  validateImageFile,
} from "../src/features/image-to-text/utils/image-validation.js";
import {
  createImageOcrJob,
  IMAGE_OCR_LANGUAGES,
} from "../src/features/image-to-text/utils/image-ocr-engine.js";
import {
  createOcrCanvas,
  releaseOcrCanvas,
} from "../src/features/image-to-text/utils/image-preprocessor.js";
import {
  createDocxBlob,
  downloadBlob,
} from "../src/features/image-to-text/utils/image-export.js";
import { ALL_TOOLS } from "../src/features/tools-hub/constants/allToolsRegistry.js";
import { generatePageMetadata } from "../src/seo/metadata.js";
import { countWords } from "../src/features/word-counter/utils/countWords.js";
import JSZip from "jszip";

const originalCreateImageBitmap = globalThis.createImageBitmap;
const originalDocument = globalThis.document;
const originalWindow = globalThis.window;
const originalCreateObjectUrl = URL.createObjectURL;
const originalRevokeObjectUrl = URL.revokeObjectURL;

afterEach(() => {
  if (originalCreateImageBitmap === undefined) delete globalThis.createImageBitmap;
  else globalThis.createImageBitmap = originalCreateImageBitmap;
  if (originalDocument === undefined) delete globalThis.document;
  else globalThis.document = originalDocument;
  if (originalWindow === undefined) delete globalThis.window;
  else globalThis.window = originalWindow;
  URL.createObjectURL = originalCreateObjectUrl;
  URL.revokeObjectURL = originalRevokeObjectUrl;
});

function makePngHeader(width, height) {
  const bytes = new Uint8Array(24);
  bytes.set([137, 80, 78, 71, 13, 10, 26, 10], 0);
  bytes.set([0, 0, 0, 13, 73, 72, 68, 82], 8);
  const view = new DataView(bytes.buffer);
  view.setUint32(16, width);
  view.setUint32(20, height);
  return bytes;
}

function makeJpegHeader(width, height) {
  const bytes = new Uint8Array([
    0xff, 0xd8, 0xff, 0xc0, 0x00, 0x11, 0x08,
    (height >> 8) & 0xff, height & 0xff,
    (width >> 8) & 0xff, width & 0xff,
    0x03, 0x01, 0x11, 0x00, 0x02, 0x11, 0x00, 0x03, 0x11, 0x00,
  ]);
  return bytes;
}

function makeWebpHeader(width, height) {
  const bytes = new Uint8Array(30);
  bytes.set([82, 73, 70, 70], 0);
  new DataView(bytes.buffer).setUint32(4, 22, true);
  bytes.set([87, 69, 66, 80, 86, 80, 56, 88], 8);
  new DataView(bytes.buffer).setUint32(16, 10, true);
  bytes[24] = (width - 1) & 0xff;
  bytes[25] = ((width - 1) >> 8) & 0xff;
  bytes[26] = ((width - 1) >> 16) & 0xff;
  bytes[27] = (height - 1) & 0xff;
  bytes[28] = ((height - 1) >> 8) & 0xff;
  bytes[29] = ((height - 1) >> 16) & 0xff;
  return bytes;
}

function makeFile(name, type, bytes, declaredSize = bytes.length) {
  const blob = new Blob([bytes], { type });
  return {
    name,
    type,
    size: declaredSize,
    slice: (...args) => blob.slice(...args),
  };
}

function installCanvasMocks() {
  const canvases = [];
  globalThis.createImageBitmap = async () => ({
    width: 120,
    height: 60,
    close() {},
  });
  globalThis.document = {
    createElement(tagName) {
      assert.equal(tagName, "canvas");
      const canvas = {
        width: 0,
        height: 0,
        fills: [],
        getContext() {
          return {
            filter: "none",
            fillRect(...args) { canvas.fills.push(args); },
            translate() {},
            rotate() {},
            drawImage() {},
          };
        },
      };
      canvases.push(canvas);
      return canvas;
    },
  };
  return canvases;
}

function createFakeWorker({ recognize } = {}) {
  return {
    terminated: 0,
    async setParameters() {},
    async recognize(canvas) {
      return recognize ? recognize(canvas) : { data: { text: "recognized", confidence: 96 } };
    },
    async terminate() {
      this.terminated += 1;
    },
  };
}

test("declares the approved OCR limits and all six supported languages", () => {
  assert.equal(MAX_IMAGE_FILE_BYTES, 10 * 1000 * 1000);
  assert.equal(MAX_IMAGE_PIXELS, 12 * 1000 * 1000);
  assert.equal(MAX_BATCH_FILES, 5);
  assert.equal(MAX_BATCH_PIXELS, 24 * 1000 * 1000);
  assert.deepEqual(IMAGE_OCR_LANGUAGES.map(({ code }) => code), [
    "eng", "spa", "fra", "deu", "ita", "por",
  ]);
});

test("registers the live route with canonical and social metadata", () => {
  const tool = ALL_TOOLS.find(({ slug }) => slug === "image-to-text");
  const metadata = generatePageMetadata("image-to-text");

  assert.equal(tool?.status, "live");
  assert.equal(tool?.group, "Image Tools");
  assert.equal(metadata.alternates.canonical, "https://www.snapfreetools.com/image-to-text");
  assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
  assert.equal(metadata.twitter.title, "Image to Text Converter – Free Online OCR | SnapFreeTools");
});

test("uses existing Word Counter whitespace counting behavior", () => {
  assert.equal(countWords("one\tदो\nthree"), 3);
  assert.equal(countWords(""), 0);
});

test("creates a valid editable DOCX and downloads browser blobs with the requested name", async () => {
  const docx = await createDocxBlob("Recognized text\nSecond line");
  const signature = new Uint8Array(await docx.arrayBuffer()).slice(0, 4);
  assert.equal(docx.type, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
  assert.deepEqual([...signature], [0x50, 0x4b, 0x03, 0x04]);
  const archive = await JSZip.loadAsync(await docx.arrayBuffer());
  const documentXml = await archive.file("word/document.xml").async("string");
  assert.match(documentXml, /Recognized text/);
  assert.match(documentXml, /Second line/);

  const anchor = { clickCount: 0, removed: false, click() { this.clickCount += 1; }, remove() { this.removed = true; } };
  let createdUrlFor = null;
  let revokedUrl = null;
  globalThis.document = { createElement: () => anchor };
  globalThis.window = { setTimeout(callback) { callback(); } };
  URL.createObjectURL = (blob) => {
    createdUrlFor = blob;
    return "blob:test";
  };
  URL.revokeObjectURL = (url) => { revokedUrl = url; };

  downloadBlob(docx, "extracted-text.docx");
  assert.equal(anchor.download, "extracted-text.docx");
  assert.equal(anchor.href, "blob:test");
  assert.equal(anchor.clickCount, 1);
  assert.equal(anchor.removed, true);
  assert.equal(createdUrlFor, docx);
  assert.equal(revokedUrl, "blob:test");
});

test("reads dimensions for JPG, PNG, and WebP headers", async () => {
  const jpeg = makeFile("image.jpg", "image/jpeg", makeJpegHeader(320, 180));
  const png = makeFile("image.png", "image/png", makePngHeader(640, 480));
  const webp = makeFile("image.webp", "image/webp", makeWebpHeader(800, 600));

  assert.deepEqual(await readImageDimensions(jpeg), { format: "jpeg", width: 320, height: 180 });
  assert.deepEqual(await readImageDimensions(png), { format: "png", width: 640, height: 480 });
  assert.deepEqual(await readImageDimensions(webp), { format: "webp", width: 800, height: 600 });
});

test("rejects mismatched, invalid, oversized, and over-pixel-limit files before decoding", async () => {
  const mismatch = makeFile("image.jpg", "image/jpeg", makePngHeader(10, 10));
  const invalid = makeFile("image.png", "image/png", new Uint8Array([1, 2, 3]));
  const oversized = makeFile(
    "image.png",
    "image/png",
    makePngHeader(1, 1),
    MAX_IMAGE_FILE_BYTES + 1
  );
  const tooManyPixels = makeFile("large.png", "image/png", makePngHeader(5000, 3000));

  await assert.rejects(validateImageFile(mismatch), /contents do not match/);
  await assert.rejects(validateImageFile(invalid), /not a supported or readable/);
  await assert.rejects(validateImageFile(oversized), /no larger than 10 MB/);
  await assert.rejects(validateImageFile(tooManyPixels), /12 megapixels/);
});

test("validates decoded dimensions and closes the temporary bitmap", async () => {
  let closed = 0;
  globalThis.createImageBitmap = async () => ({
    width: 100,
    height: 80,
    close() { closed += 1; },
  });
  const file = makeFile("photo.png", "image/png", makePngHeader(100, 80));

  assert.deepEqual(await validateImageFile(file), {
    width: 100,
    height: 80,
    pixels: 8000,
    format: "png",
  });
  assert.equal(closed, 1);
});

test("preprocessing rotates only a temporary canvas and fills transparent inputs", async () => {
  const canvases = installCanvasMocks();
  const bitmap = {
    width: 120,
    height: 60,
    close() { this.closed = true; },
  };
  globalThis.createImageBitmap = async () => bitmap;
  const canvas = await createOcrCanvas({}, { rotation: 90, grayscale: true, contrast: 1.4 });

  assert.equal(canvas.width, 60);
  assert.equal(canvas.height, 120);
  assert.equal(canvases.length, 1);
  assert.equal(bitmap.closed, true);
  assert.equal(canvases[0].fills.length, 1);
  releaseOcrCanvas(canvas);
  assert.equal(canvas.width, 0);
  assert.equal(canvas.height, 0);
});

test("uses one worker sequentially and releases each temporary OCR canvas", async () => {
  const canvases = installCanvasMocks();
  let workerCount = 0;
  let activeRecognitions = 0;
  let maxActiveRecognitions = 0;
  const worker = createFakeWorker({
    recognize: async () => {
      activeRecognitions += 1;
      maxActiveRecognitions = Math.max(maxActiveRecognitions, activeRecognitions);
      await new Promise((resolve) => setImmediate(resolve));
      activeRecognitions -= 1;
      return { data: { text: "recognized", confidence: 96 } };
    },
  });
  const job = createImageOcrJob({
    items: [{ id: "one", file: {}, transform: {} }, { id: "two", file: {}, transform: {} }],
    workerFactory: async () => {
      workerCount += 1;
      return worker;
    },
  });

  const results = await job.promise;

  assert.equal(workerCount, 1);
  assert.equal(worker.terminated, 1);
  assert.equal(maxActiveRecognitions, 1);
  assert.deepEqual(results.map(({ text }) => text), ["recognized", "recognized"]);
  assert.equal(canvases.length, 2);
  assert.ok(canvases.every((canvas) => canvas.width === 0 && canvas.height === 0));
});

test("reports no-text results without a fabricated confidence score", async () => {
  installCanvasMocks();
  const worker = createFakeWorker({
    recognize: async () => ({ data: { text: "  ", confidence: 0 } }),
  });
  const job = createImageOcrJob({
    items: [{ id: "blank", file: {}, transform: {} }],
    workerFactory: async () => worker,
  });

  assert.deepEqual(await job.promise, [{
    id: "blank",
    text: "",
    confidence: 0,
    error: "No readable text was detected in this image.",
  }]);
  assert.equal(worker.terminated, 1);
});

test("cancellation during initialization terminates the worker if it resolves later", async () => {
  let resolveWorker;
  const worker = createFakeWorker();
  const job = createImageOcrJob({
    items: [{ id: "one", file: {}, transform: {} }],
    workerFactory: () => new Promise((resolve) => { resolveWorker = resolve; }),
  });
  const rejected = assert.rejects(job.promise, { code: "CANCELLED" });

  await Promise.resolve();
  job.cancel();
  resolveWorker(worker);
  await rejected;
  await new Promise((resolve) => setImmediate(resolve));

  assert.equal(worker.terminated, 1);
});

test("times out stalled OCR initialization and terminates the worker if it later resolves", async () => {
  let resolveWorker;
  const worker = createFakeWorker();
  const job = createImageOcrJob({
    items: [{ id: "one", file: {}, transform: {} }],
    initializationTimeoutMs: 5,
    workerFactory: () => new Promise((resolve) => { resolveWorker = resolve; }),
  });

  await assert.rejects(job.promise, { code: "INITIALIZATION_TIMEOUT" });
  resolveWorker(worker);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(worker.terminated, 1);
});

test("does not initialize a new worker until a cancelled initialization is cleaned up", async () => {
  installCanvasMocks();
  let resolveFirstWorker;
  let factoryCalls = 0;
  const firstWorker = createFakeWorker();
  const secondWorker = createFakeWorker();
  const firstJob = createImageOcrJob({
    items: [{ id: "first", file: {}, transform: {} }],
    workerFactory: () => {
      factoryCalls += 1;
      return new Promise((resolve) => { resolveFirstWorker = resolve; });
    },
  });
  const firstRejected = assert.rejects(firstJob.promise, { code: "CANCELLED" });
  await Promise.resolve();
  firstJob.cancel();
  await firstRejected;

  let secondReady = false;
  const secondJob = createImageOcrJob({
    items: [{ id: "second", file: {}, transform: {} }],
    workerFactory: async () => {
      factoryCalls += 1;
      secondReady = true;
      return secondWorker;
    },
  });
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(factoryCalls, 1);
  assert.equal(secondReady, false);

  resolveFirstWorker(firstWorker);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(firstWorker.terminated, 1);
  assert.equal(secondReady, true);
  assert.deepEqual((await secondJob.promise).map(({ id }) => id), ["second"]);
});

test("cancellation during recognition terminates the worker and releases the canvas", async () => {
  const canvases = installCanvasMocks();
  let resolveRecognition;
  const worker = createFakeWorker({
    recognize: () => new Promise((resolve) => { resolveRecognition = resolve; }),
  });
  const job = createImageOcrJob({
    items: [{ id: "one", file: {}, transform: {} }],
    workerFactory: async () => worker,
  });
  const rejected = assert.rejects(job.promise, { code: "CANCELLED" });

  while (!resolveRecognition) await new Promise((resolve) => setImmediate(resolve));
  job.cancel();
  await rejected;
  resolveRecognition({ data: { text: "late result", confidence: 95 } });
  await new Promise((resolve) => setImmediate(resolve));

  assert.equal(worker.terminated, 1);
  assert.equal(canvases[0].width, 0);
  assert.equal(canvases[0].height, 0);
});
