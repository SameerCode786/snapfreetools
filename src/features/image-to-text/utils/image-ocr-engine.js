import { createOcrCanvas, releaseOcrCanvas } from "./image-preprocessor.js";

export const IMAGE_OCR_LANGUAGES = [
  { code: "eng", name: "English", local: true },
  { code: "spa", name: "Spanish", local: false },
  { code: "fra", name: "French", local: false },
  { code: "deu", name: "German", local: false },
  { code: "ita", name: "Italian", local: false },
  { code: "por", name: "Portuguese", local: false },
];

const CANCELLED_MESSAGE = "OCR cancelled.";
let pendingWorkerInitialization = null;

function cancellationError() {
  const error = new Error(CANCELLED_MESSAGE);
  error.code = "CANCELLED";
  return error;
}

function createProgress(stage, message, current, total, percent) {
  return { stage, message, current, total, percent: Math.min(100, Math.max(0, Math.round(percent))) };
}

function withInitializationTimeout(promise, message, timeoutMs) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      const error = new Error(message);
      error.code = "INITIALIZATION_TIMEOUT";
      reject(error);
    }, timeoutMs);
  });

  return Promise.race([promise, timeout]).finally(() => clearTimeout(timeoutId));
}

export function createImageOcrJob({
  items,
  language = "eng",
  onProgress = () => {},
  workerFactory = null,
  initializationTimeoutMs = 60000,
}) {
  const selectedLanguage = IMAGE_OCR_LANGUAGES.find((item) => item.code === language);
  let cancelled = false;
  let worker = null;
  let workerInitializationCleanup = null;
  let workerTerminationPromise = Promise.resolve();
  let rejectCancellation;
  const terminatedWorkers = new WeakSet();
  const cancellation = new Promise((_, reject) => {
    rejectCancellation = reject;
  });
  cancellation.catch(() => {});

  const raceCancellation = (promise) => Promise.race([promise, cancellation]);

  const terminateWorker = async (target) => {
    if (!target || terminatedWorkers.has(target)) return;
    terminatedWorkers.add(target);
    await target.terminate();
  };

  const promise = (async () => {
    if (!selectedLanguage) {
      const error = new Error("Choose one of the supported OCR languages.");
      error.code = "UNSUPPORTED_LANGUAGE";
      throw error;
    }
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("Add at least one image before starting OCR.");
    }

    let activeCanvas = null;
    try {
      onProgress(createProgress("initializing", "Loading the OCR engine…", 0, items.length, 3));
      if (pendingWorkerInitialization) {
        onProgress(createProgress("initializing", "Waiting for the previous OCR worker to finish cleanup…", 0, items.length, 4));
        await raceCancellation(withInitializationTimeout(
          pendingWorkerInitialization,
          "The previous OCR worker is still initializing. Wait a little and retry.",
          initializationTimeoutMs
        ));
      }

      let createWorker = workerFactory;
      if (!createWorker) {
        ({ createWorker } = await raceCancellation(import("tesseract.js")));
      }
      if (cancelled) throw cancellationError();

      const localLanguage = selectedLanguage.local;
      const workerPath = "/ocr/worker.min.js";
      const corePath = "/ocr/tesseract-core-lstm.wasm.js";
      const langPath = localLanguage
        ? "/ocr/"
        : "https://tessdata.projectnaptha.com/4.0.0/";
      let progressItemIndex = 0;

      onProgress(createProgress(
        "loading-language",
        localLanguage ? "Loading the bundled English model…" : `Downloading the ${selectedLanguage.name} model…`,
        0,
        items.length,
        10
      ));

      const workerPromise = createWorker(selectedLanguage.code, 1, {
        workerPath,
        corePath,
        langPath,
        logger: (event) => {
          if (cancelled || !event) return;
          if (event.status === "loading language traineddata" || event.status === "loading tesseract core") {
            onProgress(createProgress(
              "loading-language",
              event.status === "loading language traineddata" ? "Loading language data…" : "Loading OCR engine…",
              0,
              items.length,
              12 + (event.progress || 0) * 8
            ));
          }
          if (event.status === "recognizing text") {
            const current = progressItemIndex + 1;
            const fraction = (progressItemIndex + (event.progress || 0)) / items.length;
            onProgress(createProgress(
              "recognizing",
              `Recognizing image ${current} of ${items.length}…`,
              current,
              items.length,
              20 + fraction * 75
            ));
          }
        },
      });

      let ignoreLateWorker = false;
      workerInitializationCleanup = workerPromise.then(async (initializedWorker) => {
        if (cancelled || ignoreLateWorker) {
          await terminateWorker(initializedWorker).catch((error) => {
            console.error("Could not terminate an OCR worker initialized after cancellation.", error);
          });
          return null;
        }
        worker = initializedWorker;
        return initializedWorker;
      });
      const initializationCleanup = workerInitializationCleanup.then(() => undefined, () => undefined);
      pendingWorkerInitialization = initializationCleanup;
      initializationCleanup.then(() => {
        if (pendingWorkerInitialization === initializationCleanup) {
          pendingWorkerInitialization = null;
        }
      });

      try {
        worker = await raceCancellation(withInitializationTimeout(
          workerInitializationCleanup,
          "OCR initialization timed out. Check your connection or choose a supported language model that is available.",
          initializationTimeoutMs
        ));
      } finally {
        if (worker) ignoreLateWorker = false;
        else ignoreLateWorker = true;
      }
      if (cancelled) throw cancellationError();
      await raceCancellation(worker.setParameters({ preserve_interword_spaces: "1" }));

      const results = [];
      for (let index = 0; index < items.length; index += 1) {
        if (cancelled) throw cancellationError();
        progressItemIndex = index;
        const item = items[index];

        try {
          const canvasPromise = createOcrCanvas(item.file, item.transform);
          canvasPromise.then((lateCanvas) => {
            if (cancelled) releaseOcrCanvas(lateCanvas);
          }).catch(() => {});
          activeCanvas = await raceCancellation(canvasPromise);
          if (cancelled) throw cancellationError();

          onProgress(createProgress(
            "recognizing",
            `Recognizing image ${index + 1} of ${items.length}…`,
            index + 1,
            items.length,
            20 + (index / items.length) * 75
          ));

          const recognition = worker.recognize(activeCanvas, {}, { text: true });
          const { data } = await raceCancellation(recognition);
          if (cancelled) throw cancellationError();

          const text = typeof data.text === "string" ? data.text.trim() : "";
          results.push({
            id: item.id,
            text,
            confidence: typeof data.confidence === "number" ? Math.round(data.confidence) : null,
            error: text ? null : "No readable text was detected in this image.",
          });
        } catch (error) {
          if (cancelled || error?.code === "CANCELLED") throw cancellationError();
          results.push({
            id: item.id,
            text: "",
            confidence: null,
            error: error?.message || "OCR could not read this image. Try preprocessing it or retry.",
          });
        } finally {
          releaseOcrCanvas(activeCanvas);
          activeCanvas = null;
        }
      }

      onProgress(createProgress("complete", "OCR finished.", items.length, items.length, 100));
      return results;
    } finally {
      releaseOcrCanvas(activeCanvas);
      const workerToTerminate = worker;
      worker = null;
      if (workerToTerminate) {
        try {
          await terminateWorker(workerToTerminate);
        } catch (error) {
          console.error("Could not cleanly terminate the image OCR worker.", error);
        }
      }
      await workerTerminationPromise;
    }
  })();

  return {
    promise,
    cancel() {
      if (cancelled) return;
      cancelled = true;
      rejectCancellation(cancellationError());
      const activeWorker = worker;
      worker = null;
      if (activeWorker) {
        workerTerminationPromise = terminateWorker(activeWorker).catch((error) => {
          console.error("Could not terminate the cancelled image OCR worker.", error);
        });
      }
    },
  };
}
