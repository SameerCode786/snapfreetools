"use client";

import { useMemo, useState } from "react";
import { BookOpen, Check, Copy, RotateCcw, Timer } from "lucide-react";
import { countWords } from "@/features/word-counter/utils/countWords";
import {
  calculateReadingTime,
  calculateWordsForDuration,
  formatDuration,
  MAX_DURATION_MINUTES,
  MAX_READING_SPEED,
  MAX_WORD_COUNT,
  parseDurationInput,
  parseReadingSpeedInput,
  parseWordCountInput,
} from "../utils/reading-time";

const SPEED_PRESETS = [
  { id: "aloud", label: "Read aloud", speed: 183, detail: "Average oral reading" },
  { id: "nonfiction", label: "Nonfiction", speed: 238, detail: "Silent reading average" },
  { id: "fiction", label: "Fiction", speed: 260, detail: "Silent reading average" },
];

const NUMBER_FORMAT = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

function ModeButton({ active, children, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 rounded-lg px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100 ${
        active
          ? "bg-amber-100 text-amber-900"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      }`}
    >
      {children}
    </button>
  );
}

function InputModeButton({ active, children, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-10 rounded-lg border px-3 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100 ${
        active
          ? "border-amber-300 bg-amber-50 text-amber-900"
          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
      }`}
    >
      {children}
    </button>
  );
}

function formatNumber(value) {
  return NUMBER_FORMAT.format(value);
}

export default function ReadingTimeCalculator() {
  const [mode, setMode] = useState("words-to-time");
  const [inputMode, setInputMode] = useState("manual");
  const [wordInput, setWordInput] = useState("");
  const [text, setText] = useState("");
  const [durationInput, setDurationInput] = useState("");
  const [speedPreset, setSpeedPreset] = useState("nonfiction");
  const [customSpeedInput, setCustomSpeedInput] = useState("200");
  const [copyState, setCopyState] = useState("idle");

  const pastedWordCount = useMemo(() => countWords(text), [text]);
  const speedPresetData = SPEED_PRESETS.find((preset) => preset.id === speedPreset);
  const parsedSpeed = speedPreset === "custom"
    ? parseReadingSpeedInput(customSpeedInput)
    : { status: "valid", value: speedPresetData.speed };

  const parsedInput = mode === "time-to-words"
    ? parseDurationInput(durationInput)
    : inputMode === "paste"
      ? text.length === 0
        ? { status: "empty" }
        : pastedWordCount > MAX_WORD_COUNT
          ? { status: "invalid" }
          : { status: "valid", value: pastedWordCount }
      : parseWordCountInput(wordInput);

  const result = useMemo(() => {
    if (parsedInput.status !== "valid" || parsedSpeed.status !== "valid") return null;

    return mode === "words-to-time"
      ? calculateReadingTime(parsedInput.value, parsedSpeed.value)
      : calculateWordsForDuration(parsedInput.value, parsedSpeed.value);
  }, [mode, parsedInput.status, parsedInput.value, parsedSpeed.status, parsedSpeed.value]);

  const isEmpty = parsedInput.status === "empty" || parsedSpeed.status === "empty";
  const isInvalid = parsedInput.status === "invalid" || parsedSpeed.status === "invalid";
  const speedLabel = speedPreset === "custom"
    ? `${customSpeedInput.trim() || "0"} WPM`
    : `${speedPresetData.speed} WPM`;

  const reset = () => {
    setMode("words-to-time");
    setInputMode("manual");
    setWordInput("");
    setText("");
    setDurationInput("");
    setSpeedPreset("nonfiction");
    setCustomSpeedInput("200");
    setCopyState("idle");
  };

  const copyResult = async () => {
    if (!result || result.status !== "valid") return;
    const calculation = mode === "words-to-time"
      ? `${formatNumber(parsedInput.value)} words ÷ ${speedLabel} = ${formatDuration(result.value)} estimated reading time`
      : `${formatNumber(parsedInput.value)} minutes × ${speedLabel} = ${formatNumber(result.value)} estimated words`;

    try {
      await navigator.clipboard.writeText(calculation);
      setCopyState("success");
    } catch {
      setCopyState("error");
    }
  };

  const resultTitle = mode === "words-to-time" ? "Estimated reading time" : "Estimated words";
  const resultValue = result?.status === "valid"
    ? mode === "words-to-time"
      ? formatDuration(result.value)
      : `${formatNumber(result.value)} ${result.value === 1 ? "word" : "words"}`
    : null;

  return (
    <section
      aria-labelledby="reading-calculator-title"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
        <div>
          <h2 id="reading-calculator-title" className="font-extrabold text-slate-900">
            Reading time estimate
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Choose a direction and reading speed to calculate an estimate.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100"
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <div className="space-y-5">
          <div className="inline-flex rounded-xl bg-slate-50 p-1" role="group" aria-label="Calculation direction">
            <ModeButton active={mode === "words-to-time"} onClick={() => { setMode("words-to-time"); setCopyState("idle"); }}>
              Words to Time
            </ModeButton>
            <ModeButton active={mode === "time-to-words"} onClick={() => { setMode("time-to-words"); setCopyState("idle"); }}>
              Time to Words
            </ModeButton>
          </div>

          {mode === "words-to-time" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-800">Text or word count</h3>
                <div className="flex gap-2" role="group" aria-label="Word count input method">
                  <InputModeButton
                    active={inputMode === "manual"}
                    onClick={() => { setInputMode("manual"); setCopyState("idle"); }}
                  >
                    Manual count
                  </InputModeButton>
                  <InputModeButton
                    active={inputMode === "paste"}
                    onClick={() => { setInputMode("paste"); setCopyState("idle"); }}
                  >
                    Paste text
                  </InputModeButton>
                </div>
              </div>

              {inputMode === "manual" ? (
                <div>
                  <label htmlFor="reading-word-count" className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Word count
                  </label>
                  <input
                    id="reading-word-count"
                    type="text"
                    inputMode="numeric"
                    value={wordInput}
                    onChange={(event) => { setWordInput(event.target.value); setCopyState("idle"); }}
                    aria-describedby="reading-word-count-help"
                    className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                    placeholder="For example, 1000"
                  />
                  <p id="reading-word-count-help" className="mt-1.5 text-xs text-slate-500">
                    Enter a whole number from 0 to {formatNumber(MAX_WORD_COUNT)}.
                  </p>
                </div>
              ) : (
                <div>
                  <label htmlFor="reading-pasted-text" className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Paste or type your text
                  </label>
                  <textarea
                    id="reading-pasted-text"
                    value={text}
                    onChange={(event) => { setText(event.target.value); setCopyState("idle"); }}
                    rows={4}
                    aria-describedby="reading-paste-count"
                    className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                    placeholder="Paste text here to count its words…"
                  />
                  <p id="reading-paste-count" className="mt-1.5 text-xs text-slate-500" aria-live="polite">
                    {formatNumber(pastedWordCount)} {pastedWordCount === 1 ? "word" : "words"}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div>
              <label htmlFor="reading-duration" className="mb-1.5 block text-sm font-semibold text-slate-700">
                Available reading time in minutes
              </label>
              <input
                id="reading-duration"
                type="text"
                inputMode="decimal"
                value={durationInput}
                onChange={(event) => { setDurationInput(event.target.value); setCopyState("idle"); }}
                aria-describedby="reading-duration-help"
                className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                placeholder="For example, 5"
              />
              <p id="reading-duration-help" className="mt-1.5 text-xs text-slate-500">
                Decimals are supported; enter 0 to calculate zero words.
              </p>
            </div>
          )}

          <fieldset className="space-y-2.5">
            <legend className="text-sm font-bold text-slate-800">Reading speed</legend>
            <div className="grid grid-cols-3 gap-2">
              {SPEED_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={speedPreset === preset.id}
                  onClick={() => { setSpeedPreset(preset.id); setCopyState("idle"); }}
                  className={`min-h-14 rounded-xl border px-3 py-2 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100 ${
                    speedPreset === preset.id
                      ? "border-amber-400 bg-amber-50"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <span className="block text-sm font-bold text-slate-800">{preset.label}</span>
                  <span className="mt-0.5 block text-xs text-slate-500">{preset.speed} WPM</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-pressed={speedPreset === "custom"}
              onClick={() => { setSpeedPreset("custom"); setCopyState("idle"); }}
              className={`min-h-10 w-full rounded-xl border px-3 py-2 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100 ${
                speedPreset === "custom"
                  ? "border-amber-400 bg-amber-50 text-amber-900"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              }`}
            >
              Custom speed
            </button>
            {speedPreset === "custom" && (
              <div>
                <label htmlFor="custom-reading-speed" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Custom speed (words per minute)
                </label>
                <input
                  id="custom-reading-speed"
                  type="text"
                  inputMode="decimal"
                  value={customSpeedInput}
                  onChange={(event) => { setCustomSpeedInput(event.target.value); setCopyState("idle"); }}
                  aria-describedby="custom-reading-speed-help"
                  className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                />
                <p id="custom-reading-speed-help" className="mt-1.5 text-xs text-slate-500">
                  Enter a speed greater than 0 and no more than {formatNumber(MAX_READING_SPEED)} WPM.
                </p>
              </div>
            )}
          </fieldset>
        </div>

        <div className="flex min-h-48 flex-col rounded-2xl border border-orange-100 bg-orange-50/70 p-4 sm:min-h-64 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-orange-700 shadow-sm">
              {mode === "words-to-time"
                ? <BookOpen size={20} aria-hidden="true" />
                : <Timer size={20} aria-hidden="true" />}
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-600">{resultTitle}</p>
              <p className="mt-1 text-xs text-slate-500">This result is an estimate.</p>
            </div>
          </div>

          <div
            className="my-auto py-6"
            aria-live="polite"
            aria-atomic="true"
            aria-label={resultValue ? `${resultTitle}: ${resultValue}` : undefined}
          >
            {resultValue ? (
              <p className="text-3xl font-black tracking-tight text-orange-800 sm:text-4xl">
                {resultValue}
              </p>
            ) : isInvalid ? (
              <p className="text-sm font-semibold text-red-700">
                Check your entry. Use a valid value within the limits shown.
              </p>
            ) : isEmpty ? (
              <p className="text-sm font-semibold text-slate-600">
                Enter a value to see your estimate.
              </p>
            ) : (
              <p className="text-3xl font-black tracking-tight text-orange-800 sm:text-4xl">
                {mode === "words-to-time" ? "0 seconds" : "0 words"}
              </p>
            )}
          </div>

          <div className="border-t border-orange-200/80 pt-4">
            <p className="text-xs font-semibold text-slate-700">
              {parsedSpeed.status === "valid" ? `Using ${speedLabel}` : "Enter a valid reading speed"}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {mode === "words-to-time" ? (
                parsedInput.status === "valid"
                  ? `${formatNumber(parsedInput.value)} words ÷ ${parsedSpeed.status === "valid" ? speedLabel : "selected WPM"}`
                  : "Reading time = word count ÷ words per minute"
              ) : (
                parsedInput.status === "valid"
                  ? `${durationInput.trim()} minutes × ${parsedSpeed.status === "valid" ? speedLabel : "selected WPM"}, rounded down to whole words`
                  : "Words = available minutes × words per minute"
              )}
            </p>
            {result?.status === "valid" && (
              <button
                type="button"
                onClick={copyResult}
                className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-orange-300 hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100"
              >
                {copyState === "success" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copyState === "success" ? "Copied" : "Copy result"}
              </button>
            )}
            {copyState === "error" && (
              <p role="status" className="mt-2 text-xs font-medium text-red-700">
                Could not copy. Check clipboard permissions and try again.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
