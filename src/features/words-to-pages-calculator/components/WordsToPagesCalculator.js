"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import { countWords } from "@/features/word-counter/utils/countWords";
import {
  calculateWordsPerPage,
  DEFAULT_FORMATTING,
  estimatePages,
  estimateWords,
  parseMarginInput,
  parsePageCountInput,
  parseWordCountInput,
} from "../utils/page-estimator";
import {
  FONT_OPTIONS,
  fontFallbackAffectsEstimate,
  measureFontMetrics,
} from "../utils/font-metrics";

const LINE_SPACING_OPTIONS = [
  { label: "Single", value: "1" },
  { label: "1.5 spacing", value: "1.5" },
  { label: "Double", value: "2" },
];

const FONT_SIZE_OPTIONS = Array.from({ length: 17 }, (_, index) => String(index + 8));
const MAX_PASTE_TEXT_LENGTH = 500_000;

function formatNumber(value, maximumFractionDigits = 1) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits }).format(value);
}

function formatPageCount(value) {
  const rounded = Math.round(value * 10) / 10;
  if (value > 0 && rounded === 0) return "<0.1";
  return formatNumber(rounded, 1);
}

function ToggleButton({ active, children, onClick, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 rounded-lg border px-3 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100 ${
        active
          ? "border-amber-500 bg-amber-50 text-amber-900"
          : "border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:text-slate-900"
      }`}
      {...props}
    >
      {children}
    </button>
  );
}

export default function WordsToPagesCalculator() {
  const [direction, setDirection] = useState("words-to-pages");
  const [inputMode, setInputMode] = useState("manual");
  const [wordInput, setWordInput] = useState("");
  const [text, setText] = useState("");
  const [pasteError, setPasteError] = useState(false);
  const [pageInput, setPageInput] = useState("");
  const [font, setFont] = useState(DEFAULT_FORMATTING.font);
  const [fontSize, setFontSize] = useState(String(DEFAULT_FORMATTING.fontSize));
  const [lineSpacing, setLineSpacing] = useState(String(DEFAULT_FORMATTING.lineSpacing));
  const [paperSize, setPaperSize] = useState(DEFAULT_FORMATTING.paperSize);
  const [marginInput, setMarginInput] = useState(String(DEFAULT_FORMATTING.marginInches));
  const [fontMetrics, setFontMetrics] = useState({ widthRatio: 1, substituted: false });
  const [copyState, setCopyState] = useState("idle");

  useEffect(() => {
    setFontMetrics(measureFontMetrics(font));
  }, [font]);

  const parsedMargin = parseMarginInput(marginInput);
  const formatting = {
    fontSize: Number(fontSize),
    lineSpacing: Number(lineSpacing),
    paperSize,
    marginInches: parsedMargin.status === "valid" ? parsedMargin.value : Number.NaN,
    fontWidthRatio: fontMetrics.widthRatio,
  };
  const capacity = calculateWordsPerPage(formatting);

  const pastedWordCount = useMemo(() => countWords(text), [text]);
  const wordCountInput =
    inputMode === "paste"
      ? pastedWordCount > 0
        ? { status: "valid", value: pastedWordCount }
        : { status: "empty" }
      : parseWordCountInput(wordInput);
  const pageCountInput = parsePageCountInput(pageInput);

  const result = useMemo(() => {
    if (capacity.status !== "valid") return null;

    if (direction === "words-to-pages") {
      if (wordCountInput.status !== "valid") return null;
      return {
        direction,
        ...estimatePages(wordCountInput.value, formatting),
        inputValue: wordCountInput.value,
      };
    }

    if (pageCountInput.status !== "valid") return null;
    return {
      direction,
      ...estimateWords(pageCountInput.value, formatting),
      inputValue: pageCountInput.value,
    };
  }, [
    capacity.status,
    direction,
    formatting.fontSize,
    formatting.lineSpacing,
    formatting.paperSize,
    formatting.marginInches,
    formatting.fontWidthRatio,
    wordCountInput.status,
    wordCountInput.value,
    pageCountInput.status,
    pageCountInput.value,
  ]);

  const isMarginInvalid = parsedMargin.status !== "valid" || capacity.status !== "valid";
  const isInputInvalid =
    direction === "words-to-pages"
      ? wordCountInput.status === "invalid" || (inputMode === "paste" && pasteError)
      : pageCountInput.status === "invalid";
  const hasInput = direction === "words-to-pages"
    ? wordCountInput.status !== "empty"
    : pageCountInput.status !== "empty";

  const copyResult = async () => {
    if (!result || result.status !== "valid") return;

    const formattedValue =
      direction === "words-to-pages"
        ? `${formatPageCount(result.value)} ${Math.abs(result.value - 1) < 0.05 ? "page" : "pages"}`
        : `${formatNumber(Math.round(result.value), 0)} words`;
    const summary =
      direction === "words-to-pages"
        ? `${formatNumber(result.inputValue, 0)} words ≈ ${formattedValue}`
        : `${formatNumber(result.inputValue, 3)} pages ≈ ${formattedValue}`;

    try {
      await navigator.clipboard.writeText(
        `${summary} (${font}, ${fontSize} pt, ${lineSpacing} spacing, ${paperSize === "letter" ? "US Letter" : "A4"}, ${formatNumber(parsedMargin.value, 2)} in margins)`
      );
      setCopyState("success");
    } catch {
      setCopyState("error");
    }
  };

  const reset = () => {
    setDirection("words-to-pages");
    setInputMode("manual");
    setWordInput("");
    setText("");
    setPasteError(false);
    setPageInput("");
    setFont(DEFAULT_FORMATTING.font);
    setFontMetrics({ widthRatio: 1, substituted: false });
    setFontSize(String(DEFAULT_FORMATTING.fontSize));
    setLineSpacing(String(DEFAULT_FORMATTING.lineSpacing));
    setPaperSize(DEFAULT_FORMATTING.paperSize);
    setMarginInput(String(DEFAULT_FORMATTING.marginInches));
    setCopyState("idle");
  };

  const resultLabel = direction === "words-to-pages" ? "Estimated pages" : "Estimated word count";
  const lineSpacingLabel =
    lineSpacing === "1" ? "Single-spaced" : lineSpacing === "1.5" ? "1.5 spaced" : "Double-spaced";
  const paperLabel = paperSize === "letter" ? "US Letter" : "A4";
  const resultUnit =
    direction === "words-to-pages"
      ? Math.abs(result?.value - 1) < 0.05 ? "page" : "pages"
      : "words";
  const resultDisplay =
    result?.status === "valid"
      ? direction === "words-to-pages"
        ? formatPageCount(result.value)
        : formatNumber(Math.round(result.value), 0)
      : null;

  return (
    <section
      aria-labelledby="calculator-title"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
        <div>
          <h2 id="calculator-title" className="font-extrabold text-slate-900">
            Page estimate
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Change the layout settings to update the estimate.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100"
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-2 lg:gap-6">
        <div className="space-y-5">
          <fieldset>
            <legend className="mb-2 text-sm font-bold text-slate-800">Conversion</legend>
            <div className="grid grid-cols-2 gap-2">
              <ToggleButton
                active={direction === "words-to-pages"}
                onClick={() => {
                  setDirection("words-to-pages");
                  setCopyState("idle");
                }}
              >
                Words to Pages
              </ToggleButton>
              <ToggleButton
                active={direction === "pages-to-words"}
                onClick={() => {
                  setDirection("pages-to-words");
                  setInputMode("manual");
                  setCopyState("idle");
                }}
              >
                Pages to Words
              </ToggleButton>
            </div>
          </fieldset>

          {direction === "words-to-pages" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2" aria-label="Word input method">
                <ToggleButton
                  active={inputMode === "manual"}
                  onClick={() => {
                    setInputMode("manual");
                    setCopyState("idle");
                  }}
                >
                  Manual Count
                </ToggleButton>
                <ToggleButton
                  active={inputMode === "paste"}
                  onClick={() => {
                    setInputMode("paste");
                    setCopyState("idle");
                  }}
                >
                  Paste Text
                </ToggleButton>
              </div>

              {inputMode === "manual" ? (
                <div>
                  <label htmlFor="word-count-input" className="mb-1.5 block text-sm font-semibold text-slate-800">
                    Word count
                  </label>
                  <input
                    id="word-count-input"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    value={wordInput}
                    onChange={(event) => {
                      setWordInput(event.target.value);
                      setCopyState("idle");
                    }}
                    aria-invalid={isInputInvalid}
                    aria-describedby="word-count-help word-count-error"
                    placeholder="e.g. 1000"
                    className="min-h-12 w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                  />
                  <p id="word-count-help" className="mt-1.5 text-xs text-slate-500">
                    Enter a whole number from 0 to 10,000,000.
                  </p>
                  <p id="word-count-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {isInputInvalid ? "Enter a valid non-negative whole-number word count." : ""}
                  </p>
                </div>
                  ) : (
                <div>
                  <label htmlFor="paste-text-input" className="mb-1.5 block text-sm font-semibold text-slate-800">
                    Paste or type text
                  </label>
                  <textarea
                    id="paste-text-input"
                    value={text}
                    onChange={(event) => {
                      if (event.target.value.length > MAX_PASTE_TEXT_LENGTH) {
                        setText("");
                        setPasteError(true);
                      } else {
                        setText(event.target.value);
                        setPasteError(false);
                      }
                      setCopyState("idle");
                    }}
                    rows={4}
                    aria-invalid={pasteError}
                    aria-describedby="paste-text-count paste-text-error"
                    placeholder="Paste text to count its words automatically."
                    className="min-h-28 w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm leading-relaxed text-slate-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                  />
                  <p id="paste-text-count" className="mt-1.5 text-xs text-slate-600" aria-live="polite">
                    {pastedWordCount > 0 ? `${formatNumber(pastedWordCount, 0)} words detected.` : "Your text stays in this browser."}
                  </p>
                  <p id="paste-text-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {pasteError ? "Text is too long. Paste no more than 500,000 characters." : ""}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div>
              <label htmlFor="page-count-input" className="mb-1.5 block text-sm font-semibold text-slate-800">
                Number of pages
              </label>
              <input
                id="page-count-input"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={pageInput}
                onChange={(event) => {
                  setPageInput(event.target.value);
                  setCopyState("idle");
                }}
                aria-invalid={isInputInvalid}
                aria-describedby="page-count-help page-count-error"
                placeholder="e.g. 4"
                className="min-h-12 w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
              />
              <p id="page-count-help" className="mt-1.5 text-xs text-slate-500">
                Decimal page counts are allowed, up to 1,000,000 pages.
              </p>
              <p id="page-count-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                {isInputInvalid ? "Enter a valid non-negative page count." : ""}
              </p>
            </div>
          )}

        </div>

        <div className="flex min-w-0 flex-col rounded-xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800">{resultLabel}</h3>
              <p className="mt-0.5 text-xs text-slate-600">Approximate result</p>
            </div>
            <div aria-hidden="true" className="relative mr-1 mt-1 h-14 w-14 shrink-0">
              <span className="absolute left-1 top-1 h-12 w-9 translate-x-1 rounded-md border border-orange-300 bg-orange-50" />
              <span className="absolute left-1 top-0 h-12 w-9 translate-x-0.5 rounded-md border border-orange-400 bg-white" />
              <span className="absolute left-0 top-0 flex h-12 w-9 flex-col gap-1 rounded-md border border-orange-500 bg-white p-1.5 shadow-sm">
                <span className="h-0.5 w-5 rounded bg-orange-300" />
                <span className="h-0.5 w-full rounded bg-orange-200" />
                <span className="h-0.5 w-full rounded bg-orange-200" />
                <span className="h-0.5 w-5/6 rounded bg-orange-200" />
                <span className="h-0.5 w-2/3 rounded bg-orange-200" />
              </span>
            </div>
          </div>

          {resultDisplay !== null ? (
            <>
              <div
                className="mt-1 flex items-baseline gap-2 text-orange-700"
                aria-live="polite"
                aria-atomic="true"
              >
                <span className="text-4xl font-black tracking-tight sm:text-5xl">{resultDisplay}</span>
                <span className="text-base font-bold">{resultUnit}</span>
              </div>
              <div className="my-3 border-t border-orange-200" />
              <dl className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-600">{direction === "words-to-pages" ? "Word count" : "Page target"}</dt>
                  <dd className="text-right font-semibold tabular-nums text-slate-800">
                    {direction === "words-to-pages"
                      ? formatNumber(result.inputValue, 0)
                      : `${formatNumber(result.inputValue)} pages`}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-600">Words per page</dt>
                  <dd className="text-right font-semibold tabular-nums text-slate-800">{formatNumber(result.wordsPerPage)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-600">Font</dt>
                  <dd className="text-right font-semibold text-slate-800">{font}, {fontSize} pt</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-600">Line spacing</dt>
                  <dd className="text-right font-semibold text-slate-800">{lineSpacingLabel}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-600">Paper and margins</dt>
                  <dd className="text-right font-semibold text-slate-800">
                    {paperLabel}, {formatNumber(parsedMargin.value, 2)} in
                  </dd>
                </div>
              </dl>
              <p className="mt-3 rounded-lg bg-orange-100/80 px-3 py-2.5 text-center text-sm font-semibold text-orange-800">
                {direction === "words-to-pages"
                  ? `${formatNumber(result.inputValue, 0)} ÷ ${formatNumber(result.wordsPerPage)} = ${resultDisplay} ${resultUnit}`
                  : `${formatNumber(result.inputValue)} × ${formatNumber(result.wordsPerPage)} = ${formatNumber(Math.round(result.value), 0)} words`}
              </p>
            </>
          ) : (
            <div className="mt-4 flex min-h-24 items-center justify-center rounded-lg border border-dashed border-amber-200 bg-white/70 px-4 text-center">
              <p className="max-w-xs text-sm leading-relaxed text-slate-500">
                {isMarginInvalid
                  ? "Adjust the margins to leave printable space on the page."
                  : isInputInvalid
                    ? "Correct the input to see an estimate."
                    : hasInput
                      ? "Your estimate will appear here."
                      : direction === "words-to-pages"
                        ? "Enter a word count or paste text to see an estimate."
                        : "Enter a page count to estimate the number of words."}
              </p>
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyResult}
              disabled={!result || result.status !== "valid"}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {copyState === "success" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {copyState === "success" ? "Copied" : "Copy result"}
            </button>
            <span className="text-xs text-slate-600" role="status" aria-live="polite">
              {copyState === "error" ? "Copy failed. Check clipboard permissions and try again." : ""}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            Illustrative estimate; actual pagination varies by editor and document layout.
          </p>
        </div>

        <fieldset className="space-y-3 lg:col-start-1 lg:row-start-2">
          <legend className="text-sm font-bold text-slate-800">Formatting</legend>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="font-family" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Font
              </label>
              <select
                id="font-family"
                value={font}
                onChange={(event) => {
                  setFont(event.target.value);
                  setCopyState("idle");
                }}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-900 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
              >
                {FONT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              <p className="mt-1 min-h-8 text-xs text-amber-800" role="status" aria-live="polite">
                {fontFallbackAffectsEstimate(fontMetrics)
                  ? "This font is unavailable; its fallback changes the estimated text width."
                  : ""}
              </p>
            </div>
            <div>
              <label htmlFor="font-size" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Font size
              </label>
              <select
                id="font-size"
                value={fontSize}
                onChange={(event) => {
                  setFontSize(event.target.value);
                  setCopyState("idle");
                }}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-900 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
              >
                {FONT_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>{size} pt</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="line-spacing" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Line spacing
              </label>
              <select
                id="line-spacing"
                value={lineSpacing}
                onChange={(event) => {
                  setLineSpacing(event.target.value);
                  setCopyState("idle");
                }}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-900 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
              >
                {LINE_SPACING_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="paper-size" className="mb-1.5 block text-xs font-semibold text-slate-700">
                Paper size
              </label>
              <select
                id="paper-size"
                value={paperSize}
                onChange={(event) => {
                  setPaperSize(event.target.value);
                  setCopyState("idle");
                }}
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-900 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
              >
                <option value="letter">US Letter</option>
                <option value="a4">A4</option>
              </select>
            </div>
            <div className="col-span-2">
              <label htmlFor="margin-size" className="mb-1.5 block text-xs font-semibold text-slate-700">
                All margins (inches)
              </label>
              <input
                id="margin-size"
                type="text"
                inputMode="decimal"
                value={marginInput}
                onChange={(event) => {
                  setMarginInput(event.target.value);
                  setCopyState("idle");
                }}
                aria-invalid={isMarginInvalid}
                aria-describedby="margin-help margin-error"
                className="min-h-11 w-full rounded-lg border border-slate-300 px-2.5 text-sm text-slate-900 outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
              />
              <p id="margin-help" className="mt-1 text-xs text-slate-500">
                Use the same margin on each side; valid range is 0–3.5 inches.
              </p>
              <p id="margin-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                {isMarginInvalid ? "Choose margins that leave at least 1 inch of printable width and height." : ""}
              </p>
            </div>
          </div>
        </fieldset>
      </div>
    </section>
  );
}
