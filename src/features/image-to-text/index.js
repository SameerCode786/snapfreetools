"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  Clipboard,
  Download,
  FileImage,
  FileText,
  LoaderCircle,
  RotateCcw,
  RotateCw,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { countWords } from "@/features/word-counter/utils/countWords.js";
import { createImageOcrJob, IMAGE_OCR_LANGUAGES } from "./utils/image-ocr-engine.js";
import {
  MAX_BATCH_FILES,
  MAX_BATCH_PIXELS,
  MAX_IMAGE_FILE_BYTES,
  MAX_IMAGE_PIXELS,
  validateImageFile,
} from "./utils/image-validation.js";
import { createDocxBlob, createSampleImageFile, downloadBlob } from "./utils/image-export.js";
import RelatedTools from "./components/RelatedTools.jsx";

const EMPTY_PROGRESS = { stage: "idle", message: "", current: 0, total: 0, percent: 0 };

function formatBytes(bytes) {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function statusLabel(image) {
  if (image.status === "processing") return "Processing";
  if (image.status === "complete") return "Complete";
  if (image.status === "error") return "Needs review";
  if (image.status === "cancelled") return "Cancelled";
  return "Ready";
}

function buildCombinedText(images) {
  const results = images.filter((image) => image.recognizedText);
  if (results.length <= 1) return results[0]?.recognizedText || "";
  return results
    .map((image) => `--- ${image.name} ---\n${image.recognizedText}`)
    .join("\n\n");
}

function SelectedImagePreview({ image }) {
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!image) {
      setPreviewUrl("");
      return undefined;
    }

    const url = URL.createObjectURL(image.file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  if (!image) {
    return (
      <div className="flex min-h-[160px] flex-col items-center justify-center rounded-xl border border-dashed border-orange-200 bg-orange-50/60 px-5 text-center sm:min-h-[170px]">
        <FileImage aria-hidden="true" size={34} className="text-orange-600" />
        <p className="mt-3 font-semibold text-slate-800">Add an image to preview</p>
        <p className="mt-1 text-sm text-slate-500">JPG, PNG, or WebP</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-[160px] items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3 sm:min-h-[170px]">
      {previewUrl ? (
        <img
          src={previewUrl}
          alt={`Preview of ${image.name}`}
          className="max-h-[130px] max-w-full object-contain"
          style={{
            transform: `rotate(${image.transform.rotation}deg)`,
            filter: `${image.transform.grayscale ? "grayscale(100%) " : ""}contrast(${image.transform.contrast})`,
          }}
        />
      ) : (
        <LoaderCircle aria-label="Loading image preview" className="animate-spin text-orange-600" />
      )}
    </div>
  );
}

export default function ImageToTextFeature() {
  const [images, setImages] = useState([]);
  const imagesRef = useRef([]);
  const [selectedId, setSelectedId] = useState(null);
  const [language, setLanguage] = useState("eng");
  const [text, setText] = useState("");
  const textRef = useRef("");
  const [pendingText, setPendingText] = useState(null);
  const [isTextEdited, setIsTextEdited] = useState(false);
  const editedRef = useRef(false);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(EMPTY_PROGRESS);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [actionError, setActionError] = useState("");
  const [copyState, setCopyState] = useState("");
  const fileInputRef = useRef(null);
  const activeJobRef = useRef(null);
  const generationRef = useRef(0);
  const runRef = useRef(0);
  const idRef = useRef(0);
  const loadingRef = useRef(false);
  const mountedRef = useRef(true);

  const setImageQueue = useCallback((updater) => {
    const next = typeof updater === "function" ? updater(imagesRef.current) : updater;
    imagesRef.current = next;
    setImages(next);
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      generationRef.current += 1;
      activeJobRef.current?.cancel();
    };
  }, []);

  const selectedImage = images.find((image) => image.id === selectedId) || images[0] || null;
  const words = useMemo(() => countWords(text), [text]);
  const characters = text.length;

  const addFiles = useCallback(async (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    if (activeJobRef.current || loadingRef.current) {
      setError("Wait for the current operation to finish before adding more images.");
      return;
    }

    loadingRef.current = true;
    setIsLoadingFiles(true);
    setError("");
    setNotice("");
    setActionError("");
    const generation = generationRef.current;

    try {
      for (const file of files) {
        if (generation !== generationRef.current) return;
        const current = imagesRef.current;
        if (current.length >= MAX_BATCH_FILES) {
          setError(`A batch can contain up to ${MAX_BATCH_FILES} images.`);
          break;
        }

        try {
          const metadata = await validateImageFile(file);
          if (generation !== generationRef.current) return;
          const batchPixels = imagesRef.current.reduce((sum, image) => sum + image.pixels, 0);
          if (batchPixels + metadata.pixels > MAX_BATCH_PIXELS) {
            throw new Error("The batch exceeds the 24-megapixel combined image limit.");
          }

          const id = `image-${Date.now()}-${idRef.current++}`;
          const image = {
            id,
            file,
            name: file.name,
            size: file.size,
            width: metadata.width,
            height: metadata.height,
            pixels: metadata.pixels,
            status: "ready",
            recognizedText: "",
            confidence: null,
            error: "",
            transform: { rotation: 0, grayscale: false, contrast: 1 },
          };
          setImageQueue((currentImages) => [...currentImages, image]);
          setSelectedId((currentSelectedId) => currentSelectedId || id);
        } catch (validationError) {
          setError(`${file.name}: ${validationError.message}`);
        }
      }
    } finally {
      if (mountedRef.current && generation === generationRef.current) {
        loadingRef.current = false;
        setIsLoadingFiles(false);
      }
    }
  }, [setImageQueue]);

  const handleFileInput = (event) => {
    void addFiles(event.target.files);
    event.target.value = "";
  };

  const pasteClipboardImage = async () => {
    const generation = generationRef.current;
    setError("");
    if (!navigator.clipboard?.read) {
      setNotice("Clipboard image access is not available here. Use file selection or drag and drop instead.");
      return;
    }

    try {
      const clipboardItems = await navigator.clipboard.read();
      if (generation !== generationRef.current) return;
      const files = [];
      for (const item of clipboardItems) {
        for (const type of item.types) {
          if (!["image/jpeg", "image/png", "image/webp"].includes(type)) continue;
          const blob = await item.getType(type);
          const extension = type === "image/jpeg" ? "jpg" : type.split("/")[1];
          files.push(new File([blob], `pasted-screenshot.${extension}`, { type }));
        }
      }
      if (!files.length) {
        setNotice("No supported image was found on the clipboard. Copy a screenshot or select a file.");
        return;
      }
      if (generation !== generationRef.current) return;
      await addFiles(files);
    } catch (clipboardError) {
      if (generation !== generationRef.current) return;
      setNotice(`Could not read the clipboard (${clipboardError.message || "permission was denied"}). Use file selection or drag and drop instead.`);
    }
  };

  const handlePaste = (event) => {
    const clipboardItems = Array.from(event.clipboardData?.items || []);
    const files = clipboardItems
      .filter((item) => ["image/jpeg", "image/png", "image/webp"].includes(item.type))
      .map((item) => item.getAsFile())
      .filter(Boolean);

    if (files.length) {
      event.preventDefault();
      void addFiles(files);
    }
  };

  const trySample = async () => {
    const generation = generationRef.current;
    setLanguage("eng");
    try {
      const sample = await createSampleImageFile();
      if (generation !== generationRef.current) return;
      await addFiles([sample]);
    } catch (sampleError) {
      setError(sampleError.message || "Could not create the OCR sample.");
    }
  };

  const updateSelectedTransform = (patch) => {
    if (!selectedImage) return;
    setImageQueue((current) => current.map((image) =>
      image.id === selectedImage.id
        ? { ...image, transform: { ...image.transform, ...patch } }
        : image
    ));
  };

  const removeImage = (id) => {
    const current = imagesRef.current;
    const index = current.findIndex((image) => image.id === id);
    const next = current.filter((image) => image.id !== id);
    setImageQueue(next);
    if (selectedId === id) setSelectedId(next[Math.max(0, index - 1)]?.id || next[0]?.id || null);
    setError("");
  };

  const updateEditor = (value) => {
    textRef.current = value;
    editedRef.current = true;
    setIsTextEdited(true);
    setText(value);
  };

  const acceptGeneratedText = () => {
    if (pendingText === null) return;
    textRef.current = pendingText;
    editedRef.current = false;
    setIsTextEdited(false);
    setText(pendingText);
    setPendingText(null);
    setNotice("The latest OCR results replaced the editor text.");
  };

  const runRecognition = async (targetIds = null) => {
    if (activeJobRef.current || isLoadingFiles) return;
    const currentImages = imagesRef.current;
    const targets = targetIds
      ? currentImages.filter((image) => targetIds.includes(image.id))
      : currentImages;
    if (!targets.length) {
      setError("Add at least one valid image before starting OCR.");
      return;
    }

    setError("");
    setNotice("");
    setActionError("");
    setProgress({ stage: "initializing", message: "Starting OCR…", current: 0, total: targets.length, percent: 2 });
    setImageQueue((current) => current.map((image) =>
      targets.some((target) => target.id === image.id)
        ? { ...image, status: "processing", error: "" }
        : image
    ));
    setIsProcessing(true);
    const generation = generationRef.current;
    const runId = ++runRef.current;
    const job = createImageOcrJob({
      items: targets.map((image) => ({ id: image.id, file: image.file, transform: image.transform })),
      language,
      onProgress: (nextProgress) => {
        if (mountedRef.current && generation === generationRef.current && runId === runRef.current) {
          setProgress(nextProgress);
        }
      },
    });
    activeJobRef.current = job;

    try {
      const results = await job.promise;
      if (!mountedRef.current || generation !== generationRef.current || runId !== runRef.current) return;

      const resultById = new Map(results.map((result) => [result.id, result]));
      const updatedImages = imagesRef.current.map((image) => {
        const result = resultById.get(image.id);
        if (!result) return image;
        return {
          ...image,
          status: result.text ? "complete" : "error",
          recognizedText: result.text || image.recognizedText,
          confidence: result.confidence,
          error: result.error || "",
        };
      });
      setImageQueue(updatedImages);

      const generatedText = buildCombinedText(updatedImages);
      if (generatedText) {
        if (!textRef.current || !editedRef.current) {
          textRef.current = generatedText;
          editedRef.current = false;
          setIsTextEdited(false);
          setText(generatedText);
          setPendingText(null);
        } else if (generatedText !== textRef.current) {
          setPendingText(generatedText);
          setNotice("New OCR text is ready. Your edited text has been kept unchanged.");
        }
      }

      if (results.some((result) => result.error)) {
        setNotice("Some images need review. Their errors are shown in the image list; you can adjust settings and retry.");
      }
    } catch (recognitionError) {
      if (!mountedRef.current || generation !== generationRef.current || runId !== runRef.current) return;
      if (recognitionError?.code === "CANCELLED" || recognitionError?.message === "OCR cancelled.") {
        setImageQueue((current) => current.map((image) =>
          targets.some((target) => target.id === image.id) && image.status === "processing"
            ? { ...image, status: "cancelled" }
            : image
        ));
        setProgress({ ...EMPTY_PROGRESS, stage: "cancelled", message: "OCR cancelled." });
      } else {
        setImageQueue((current) => current.map((image) =>
          targets.some((target) => target.id === image.id) && image.status === "processing"
            ? { ...image, status: "error", error: recognitionError?.message || "OCR could not start." }
            : image
        ));
        setError(recognitionError?.message || "OCR could not start. Check the language model connection and retry.");
      }
    } finally {
      const isActiveJob = activeJobRef.current === job;
      if (isActiveJob) activeJobRef.current = null;
      if (mountedRef.current && isActiveJob) {
        setIsProcessing(false);
      }
    }
  };

  const cancelRecognition = () => {
    if (!activeJobRef.current) return;
    setProgress((current) => ({ ...current, message: "Cancelling OCR…" }));
    activeJobRef.current.cancel();
  };

  const resetTool = () => {
    generationRef.current += 1;
    runRef.current += 1;
    activeJobRef.current?.cancel();
    loadingRef.current = false;
    setIsLoadingFiles(false);
    imagesRef.current = [];
    setImages([]);
    setSelectedId(null);
    textRef.current = "";
    editedRef.current = false;
    setText("");
    setIsTextEdited(false);
    setPendingText(null);
    setProgress(EMPTY_PROGRESS);
    setError("");
    setNotice("");
    setActionError("");
    setCopyState("");
    setIsExportingDocx(false);
    setLanguage("eng");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const copyText = async () => {
    if (!text) return;
    const generation = generationRef.current;
    setActionError("");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard writing is unavailable in this browser.");
      await navigator.clipboard.writeText(text);
      if (generation !== generationRef.current) return;
      setCopyState("Copied");
      window.setTimeout(() => setCopyState(""), 1800);
    } catch (copyError) {
      if (generation !== generationRef.current) return;
      setActionError(copyError.message || "Could not copy the text. Select it and copy manually.");
    }
  };

  const downloadText = () => {
    if (!text) return;
    setActionError("");
    try {
      downloadBlob(new Blob([text], { type: "text/plain;charset=utf-8" }), "extracted-text.txt");
    } catch (downloadError) {
      setActionError(downloadError.message || "Could not create the TXT download.");
    }
  };

  const downloadDocx = async () => {
    if (!text || isExportingDocx) return;
    const generation = generationRef.current;
    setIsExportingDocx(true);
    setActionError("");
    try {
      const blob = await createDocxBlob(text);
      if (generation !== generationRef.current) return;
      downloadBlob(blob, "extracted-text.docx");
    } catch (docxError) {
      if (generation !== generationRef.current) return;
      setActionError(docxError.message || "Could not create the DOCX download.");
    } finally {
      setIsExportingDocx(false);
    }
  };

  const onDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    void addFiles(event.dataTransfer.files);
  };

  return (
    <div onPaste={handlePaste} className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-2 text-xs text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-orange-700">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/tools" className="hover:text-orange-700">Image Tools</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-700">Image to Text</li>
        </ol>
      </nav>

      <header className="mb-3 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Image to Text Converter</h1>
        <p className="mt-1.5 text-sm text-slate-600">Extract and edit text from images and screenshots with browser-based OCR.</p>
      </header>

      <div className="mb-3 flex items-start gap-2 rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-800">
        <ShieldCheck aria-hidden="true" size={18} className="mt-0.5 shrink-0" />
        <p>
          Images and extracted text stay on your device. English OCR assets are served locally; other language models may download from the Tesseract CDN. This tool is not guaranteed to work fully offline.
        </p>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <section aria-labelledby="image-panel-heading" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 id="image-panel-heading" className="font-semibold text-slate-900">Image preview</h2>
            {images.length > 0 && (
              <span className="text-xs text-slate-500">{images.length}/{MAX_BATCH_FILES} images</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            onDragEnter={(event) => { event.preventDefault(); setIsDragging(true); }}
            onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false);
            }}
            onDrop={onDrop}
            disabled={isProcessing || isLoadingFiles}
            className={`flex min-h-20 w-full flex-col items-center justify-center rounded-xl border border-dashed px-4 py-2 text-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 disabled:cursor-not-allowed disabled:opacity-60 ${
              isDragging ? "border-orange-500 bg-orange-100" : "border-orange-200 bg-orange-50/70 hover:bg-orange-50"
            }`}
          >
            <Upload aria-hidden="true" size={25} className="text-orange-600" />
            <span className="mt-2 font-semibold text-slate-900">Drop images here or choose files</span>
            <span className="mt-1 text-xs text-slate-600">JPG, JPEG, PNG, WebP · up to 10 MB per image</span>
            <span className="mt-1 text-xs text-slate-500">12 MP per image · 24 MP total per batch · maximum 5 images</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            multiple
            onChange={handleFileInput}
            className="sr-only"
            tabIndex={-1}
          />

          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={pasteClipboardImage} disabled={isProcessing || isLoadingFiles} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-600 disabled:opacity-50">
              <Clipboard aria-hidden="true" size={16} /> Paste screenshot
            </button>
            <button type="button" onClick={trySample} disabled={isProcessing || isLoadingFiles} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-600 disabled:opacity-50">
              <FileImage aria-hidden="true" size={16} /> Try sample
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-500">You can also focus this tool and paste a copied screenshot with Ctrl+V or Command+V. Upload remains available if clipboard permission is blocked.</p>

          {selectedImage ? (
            <div className="mt-4">
              <SelectedImagePreview image={selectedImage} />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="min-w-0 break-all font-medium text-slate-700">{selectedImage.name}</span>
                <span>{selectedImage.width} × {selectedImage.height} · {formatBytes(selectedImage.size)}</span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <button type="button" onClick={() => updateSelectedTransform({ rotation: (selectedImage.transform.rotation + 270) % 360 })} disabled={isProcessing} className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50">
                  <RotateCcw aria-hidden="true" size={15} /> Rotate left
                </button>
                <button type="button" onClick={() => updateSelectedTransform({ rotation: (selectedImage.transform.rotation + 90) % 360 })} disabled={isProcessing} className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50">
                  <RotateCw aria-hidden="true" size={15} /> Rotate right
                </button>
                <label className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 px-2 text-xs font-medium text-slate-700">
                  <input type="checkbox" checked={selectedImage.transform.grayscale} onChange={(event) => updateSelectedTransform({ grayscale: event.target.checked })} disabled={isProcessing} className="accent-orange-600" />
                  Grayscale
                </label>
                <label htmlFor="ocr-contrast" className="flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 px-2 text-xs font-medium text-slate-700">
                  Contrast
                  <input id="ocr-contrast" type="range" min="1" max="2" step="0.1" value={selectedImage.transform.contrast} onChange={(event) => updateSelectedTransform({ contrast: Number(event.target.value) })} disabled={isProcessing} aria-label="Image contrast" className="w-16 accent-orange-600" />
                </label>
              </div>

              {selectedImage.transform.rotation !== 0 && (
                <button type="button" onClick={() => updateSelectedTransform({ rotation: 0 })} disabled={isProcessing} className="mt-2 text-xs font-medium text-orange-700 underline disabled:opacity-50">Reset rotation</button>
              )}
            </div>
          ) : (
            <div className="mt-4"><SelectedImagePreview image={null} /></div>
          )}

          {images.length > 0 && (
            <ul aria-label="Images in this batch" className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200">
              {images.map((image) => (
                <li key={image.id} className="flex items-center gap-2 p-2.5">
                  <button type="button" onClick={() => setSelectedId(image.id)} aria-pressed={selectedImage?.id === image.id} className="min-w-0 flex-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-600">
                    <span className="block truncate text-sm font-medium text-slate-800">{image.name}</span>
                    <span className="block text-xs text-slate-500">{statusLabel(image)}{image.confidence !== null ? ` · OCR confidence ${image.confidence}/100` : ""}</span>
                    {image.error && <span className="mt-0.5 block text-xs text-red-700">{image.error}</span>}
                  </button>
                  {image.status !== "processing" && (
                    <button type="button" onClick={() => void runRecognition([image.id])} disabled={isProcessing || isLoadingFiles} aria-label={`Retry OCR for ${image.name}`} className="rounded-md p-2 text-slate-500 hover:bg-orange-50 hover:text-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-600 disabled:opacity-40">
                      <RotateCw aria-hidden="true" size={16} />
                    </button>
                  )}
                  <button type="button" onClick={() => removeImage(image.id)} disabled={isProcessing || isLoadingFiles} aria-label={`Remove ${image.name}`} className="rounded-md p-2 text-slate-500 hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600 disabled:opacity-40">
                    <Trash2 aria-hidden="true" size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4">
            <label htmlFor="ocr-language" className="mb-1.5 block text-sm font-medium text-slate-700">OCR language</label>
            <select id="ocr-language" value={language} onChange={(event) => setLanguage(event.target.value)} disabled={isProcessing} className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100 disabled:bg-slate-50">
              {IMAGE_OCR_LANGUAGES.map((option) => (
                <option key={option.code} value={option.code}>
                  {option.name}{option.local ? " (bundled locally)" : " (downloads on first use)"}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => void runRecognition()} disabled={!images.length || isProcessing || isLoadingFiles} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 font-semibold text-white hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 disabled:cursor-not-allowed disabled:bg-orange-300">
              {isProcessing ? <LoaderCircle aria-hidden="true" size={18} className="animate-spin" /> : <FileText aria-hidden="true" size={18} />}
              {isProcessing ? "Extracting text…" : "Extract Text"}
            </button>
            {isProcessing && (
              <button type="button" onClick={cancelRecognition} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-600">
                <X aria-hidden="true" size={17} /> Cancel
              </button>
            )}
          </div>
          {progress.message && (
            <div className="mt-3" role="status" aria-live="polite">
              <div className="mb-1 flex justify-between gap-3 text-xs text-slate-600">
                <span>{progress.message}</span>
                {progress.total > 0 && <span>{progress.current}/{progress.total}</span>}
              </div>
              <progress aria-label="OCR extraction progress" max="100" value={progress.percent} className="h-2 w-full accent-orange-600" />
            </div>
          )}
          {error && <p role="alert" className="mt-3 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-800"><AlertCircle aria-hidden="true" size={17} className="mt-0.5 shrink-0" />{error}</p>}
          {notice && <p role="status" className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{notice}</p>}
        </section>

        <section aria-labelledby="text-panel-heading" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 id="text-panel-heading" className="font-semibold text-slate-900">Extracted text</h2>
            {isTextEdited && <span className="text-xs text-slate-500">Edited</span>}
          </div>
          <label htmlFor="ocr-output" className="sr-only">Editable extracted text</label>
          <textarea
            id="ocr-output"
            value={text}
            onChange={(event) => updateEditor(event.target.value)}
            placeholder="Your extracted text will appear here. You can edit it before copying or downloading."
            rows={12}
            spellCheck="false"
            className="min-h-[240px] w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-6 text-slate-800 placeholder:text-slate-500 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-100 sm:min-h-[260px]"
          />
          <div className="mt-2 flex justify-between text-xs text-slate-500">
            <span>{words.toLocaleString()} {words === 1 ? "word" : "words"}</span>
            <span>{characters.toLocaleString()} {characters === 1 ? "character" : "characters"}</span>
          </div>

          {pendingText !== null && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
              <p className="text-sm text-amber-950">New OCR results are ready. Your editor text has not been changed.</p>
              <div className="flex gap-2">
                <button type="button" onClick={acceptGeneratedText} className="min-h-9 rounded-md bg-orange-600 px-3 text-xs font-semibold text-white hover:bg-orange-700">Replace editor text</button>
                <button type="button" onClick={() => setPendingText(null)} className="min-h-9 rounded-md border border-slate-300 px-3 text-xs font-medium text-slate-700 hover:bg-white">Keep my text</button>
              </div>
            </div>
          )}

          <div className="mt-3 grid grid-cols-3 gap-2">
            <button type="button" onClick={() => void copyText()} disabled={!text} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:border-orange-300 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-50">
              {copyState ? <Check aria-hidden="true" size={16} className="text-green-700" /> : <Clipboard aria-hidden="true" size={16} className="text-orange-600" />}
              {copyState || "Copy"}
            </button>
            <button type="button" onClick={downloadText} disabled={!text} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:border-orange-300 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-50">
              <Download aria-hidden="true" size={16} className="text-orange-600" /> TXT
            </button>
            <button type="button" onClick={() => void downloadDocx()} disabled={!text || isExportingDocx} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:border-orange-300 hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-50">
              {isExportingDocx ? <LoaderCircle aria-hidden="true" size={16} className="animate-spin text-orange-600" /> : <Download aria-hidden="true" size={16} className="text-orange-600" />}
              DOCX
            </button>
          </div>
          {actionError && <p role="alert" className="mt-3 text-sm text-red-700">{actionError}</p>}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <p className="text-xs text-slate-500">
              {images.some((image) => image.confidence !== null)
                ? `OCR confidence is an engine estimate, not a guarantee.`
                : "Review the recognized text for errors before using it."}
            </p>
            <button type="button" onClick={resetTool} disabled={isLoadingFiles} className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-600 disabled:opacity-50">
              <RotateCcw aria-hidden="true" size={14} /> Reset
            </button>
          </div>
        </section>
      </div>

      <div className="mt-8">
        <RelatedTools />
      </div>
    </div>
  );
}
