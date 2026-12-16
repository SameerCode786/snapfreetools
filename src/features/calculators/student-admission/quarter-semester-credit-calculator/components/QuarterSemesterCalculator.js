"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowLeftRight, Copy, Plus, RotateCcw, Trash2 } from "lucide-react";
import {
  calculateCourseConversions,
  CONVERSION_DIRECTIONS,
  convertCredits,
  formatCredits,
  parseCreditInput,
} from "../utils/conversion";

const INITIAL_COURSES = [{ id: 1, name: "", credits: "" }];

function getUnits(direction) {
  return direction === CONVERSION_DIRECTIONS.QUARTER_TO_SEMESTER
    ? { source: "quarter credits", target: "semester credits" }
    : { source: "semester credits", target: "quarter credits" };
}

function CreditInput({ id, label, value, onChange, error, placeholder = "e.g., 4" }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 pr-16 text-base text-slate-900 shadow-sm outline-none transition focus-visible:border-amber-500 focus-visible:ring-4 focus-visible:ring-amber-100"
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs font-semibold text-slate-500">
          credits
        </span>
      </div>
      {error && <p id={`${id}-error`} className="mt-2 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

export default function QuarterSemesterCalculator() {
  const [mode, setMode] = useState("single");
  const [direction, setDirection] = useState(CONVERSION_DIRECTIONS.QUARTER_TO_SEMESTER);
  const [singleValue, setSingleValue] = useState("");
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [copyStatus, setCopyStatus] = useState("");
  const nextCourseId = useRef(2);
  const tabRefs = useRef([]);
  const units = getUnits(direction);

  const singleInput = useMemo(() => parseCreditInput(singleValue), [singleValue]);
  const singleResult = useMemo(
    () => singleInput.status === "valid" ? convertCredits(singleInput.value, direction) : singleInput,
    [singleInput, direction]
  );
  const courseResult = useMemo(
    () => calculateCourseConversions(courses, direction),
    [courses, direction]
  );
  const courseErrors = useMemo(
    () => new Map(courseResult.status === "invalid" ? courseResult.errors.map((error) => [error.id, error.message]) : []),
    [courseResult]
  );
  const currentResult = mode === "single" ? singleResult : courseResult;
  const hasResult = mode === "single"
    ? singleResult.status === "valid"
    : courseResult.status === "valid";
  const resultValue = mode === "single"
    ? (singleResult.status === "valid" ? singleResult.value : null)
    : (courseResult.status === "valid" ? courseResult.convertedTotal : null);
  const sourceValue = mode === "single"
    ? (singleInput.status === "valid" ? singleInput.value : null)
    : (courseResult.status === "valid" ? courseResult.sourceTotal : null);
  const breakdown = direction === CONVERSION_DIRECTIONS.QUARTER_TO_SEMESTER
    ? "× 2/3"
    : "× 1.5";

  const addCourse = () => {
    setCourses((current) => [...current, { id: nextCourseId.current++, name: "", credits: "" }]);
    setCopyStatus("");
  };

  const updateCourse = (id, field, value) => {
    setCourses((current) => current.map((course) => course.id === id ? { ...course, [field]: value } : course));
    setCopyStatus("");
  };

  const removeCourse = (id) => {
    setCourses((current) => current.filter((course) => course.id !== id));
    setCopyStatus("");
  };

  const reset = () => {
    setMode("single");
    setDirection(CONVERSION_DIRECTIONS.QUARTER_TO_SEMESTER);
    setSingleValue("");
    setCourses(INITIAL_COURSES);
    nextCourseId.current = 2;
    setCopyStatus("");
  };

  const copyResult = async () => {
    if (!hasResult || resultValue === null) return;

    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard access is unavailable.");
      await navigator.clipboard.writeText(`${formatCredits(resultValue)} ${units.target}`);
      setCopyStatus("Copied the converted credit result.");
    } catch {
      setCopyStatus("Could not copy. Select the result and copy it manually.");
    }
  };

  const handleTabKeyDown = (event, currentIndex) => {
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % 2;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex + 1) % 2;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = 1;
    else return;

    event.preventDefault();
    setMode(nextIndex === 0 ? "single" : "multiple");
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section aria-labelledby="calculator-title" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className="border-b border-slate-200 px-4 py-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="calculator-title" className="text-lg font-extrabold text-slate-900">Credit conversion calculator</h2>
            <p className="mt-1 text-sm text-slate-600">Choose a direction, enter credits, and see the estimate instantly.</p>
          </div>
          <div role="tablist" aria-label="Conversion mode" className="inline-flex w-full rounded-xl bg-slate-100 p-1 sm:w-auto">
            {[
              { id: "single", label: "Single Conversion" },
              { id: "multiple", label: "Multiple Courses" },
            ].map((tab, index) => (
              <button
                key={tab.id}
                ref={(element) => { tabRefs.current[index] = element; }}
                id={`${tab.id}-tab`}
                type="button"
                role="tab"
                aria-selected={mode === tab.id}
                aria-controls="conversion-panel"
                tabIndex={mode === tab.id ? 0 : -1}
                onClick={() => { setMode(tab.id); setCopyStatus(""); }}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`min-h-10 flex-1 rounded-lg px-3 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 sm:flex-none sm:text-sm ${
                  mode === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div id="conversion-panel" role="tabpanel" aria-labelledby={`${mode}-tab`} tabIndex={0} className="grid gap-5 p-4 focus-visible:outline-none sm:p-6 lg:grid-cols-2">
        <div className="space-y-5">
          <fieldset>
            <legend className="mb-2 text-sm font-bold text-slate-800">Conversion direction</legend>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={direction === CONVERSION_DIRECTIONS.QUARTER_TO_SEMESTER}
                onClick={() => { setDirection(CONVERSION_DIRECTIONS.QUARTER_TO_SEMESTER); setCopyStatus(""); }}
                className={`flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100 ${
                  direction === CONVERSION_DIRECTIONS.QUARTER_TO_SEMESTER
                    ? "border-amber-300 bg-amber-50 text-amber-900"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                Quarter <ArrowLeftRight aria-hidden="true" size={15} /> Semester
              </button>
              <button
                type="button"
                aria-pressed={direction === CONVERSION_DIRECTIONS.SEMESTER_TO_QUARTER}
                onClick={() => { setDirection(CONVERSION_DIRECTIONS.SEMESTER_TO_QUARTER); setCopyStatus(""); }}
                className={`flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100 ${
                  direction === CONVERSION_DIRECTIONS.SEMESTER_TO_QUARTER
                    ? "border-amber-300 bg-amber-50 text-amber-900"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                Semester <ArrowLeftRight aria-hidden="true" size={15} /> Quarter
              </button>
            </div>
          </fieldset>

          {mode === "single" ? (
            <CreditInput
              id="single-credit-value"
              label={`Amount in ${units.source}`}
              value={singleValue}
              onChange={(value) => { setSingleValue(value); setCopyStatus(""); }}
              error={
                singleInput.status === "invalid" || singleInput.status === "overflow"
                  ? singleInput.message
                  : singleResult.status === "overflow"
                    ? singleResult.message
                    : ""
              }
            />
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-[minmax(0,1fr)_minmax(7rem,0.8fr)_2.75rem] gap-2 px-1 text-xs font-bold text-slate-600">
                <span>Course name <span className="font-normal">(optional)</span></span>
                <span>{units.source}</span>
                <span className="sr-only">Remove</span>
              </div>
              {courses.length === 0 && (
                <p className="rounded-xl border border-dashed border-slate-300 px-4 py-5 text-sm text-slate-600">
                  No courses yet. Add a course to start your conversion.
                </p>
              )}
              {courses.map((course, index) => {
                const rowError = courseErrors.get(course.id) || "";
                const rowResult = courseResult.status === "valid"
                  ? courseResult.courses.find((item) => item.id === course.id)
                  : null;

                return (
                  <div key={course.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                    <div className="grid grid-cols-[minmax(0,1fr)_minmax(7rem,0.8fr)_2.75rem] items-start gap-2">
                      <div>
                        <label htmlFor={`course-name-${course.id}`} className="sr-only">Course {index + 1} name, optional</label>
                        <input
                          id={`course-name-${course.id}`}
                          type="text"
                          value={course.name}
                          onChange={(event) => updateCourse(course.id, "name", event.target.value)}
                          placeholder={`Course ${index + 1}`}
                          className="h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus-visible:border-amber-500 focus-visible:ring-4 focus-visible:ring-amber-100"
                        />
                      </div>
                      <div>
                        <label htmlFor={`course-credits-${course.id}`} className="sr-only">Course {index + 1} credits in {units.source}</label>
                        <input
                          id={`course-credits-${course.id}`}
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          value={course.credits}
                          onChange={(event) => updateCourse(course.id, "credits", event.target.value)}
                          placeholder="e.g., 4"
                          aria-invalid={Boolean(rowError)}
                          aria-describedby={rowError ? `course-error-${course.id}` : undefined}
                          className="h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus-visible:border-amber-500 focus-visible:ring-4 focus-visible:ring-amber-100"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeCourse(course.id)}
                        aria-label={`Remove ${course.name.trim() || `course ${index + 1}`}`}
                        className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-100"
                      >
                        <Trash2 aria-hidden="true" size={18} />
                      </button>
                    </div>
                    {rowError && <p id={`course-error-${course.id}`} role="alert" className="mt-2 text-sm font-medium text-red-700">{rowError}</p>}
                    {rowResult && (
                      <p className="mt-2 text-xs font-semibold text-slate-600">
                        {rowResult.name || `Course ${index + 1}`}: {formatCredits(rowResult.sourceValue)} {units.source}
                        {" → "}<span className="text-amber-800">{formatCredits(rowResult.convertedValue)} {units.target}</span>
                      </p>
                    )}
                  </div>
                );
              })}
              <button
                type="button"
                onClick={addCourse}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-bold text-amber-800 transition hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100"
              >
                <Plus aria-hidden="true" size={17} /> Add course
              </button>
            </div>
          )}
        </div>

        <section aria-labelledby="conversion-result-heading" className="flex min-h-56 flex-col justify-between rounded-2xl border border-amber-200 border-l-4 border-l-orange-500 bg-amber-50/70 p-5 shadow-sm sm:p-6">
          <div>
            <h3 id="conversion-result-heading" className="flex items-center gap-2 text-sm font-extrabold text-amber-950">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-orange-600 shadow-sm">
                <ArrowLeftRight aria-hidden="true" size={16} />
              </span>
              Estimated {units.target}
            </h3>
            {hasResult ? (
              <>
                <p aria-live="polite" aria-atomic="true" className="mt-3 break-words text-5xl font-black tracking-tight text-orange-700 tabular-nums sm:text-6xl">
                  {formatCredits(resultValue)}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-700">{units.target}</p>
                <div className="mt-4 rounded-xl border border-amber-200 bg-white/90 p-3 sm:p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Conversion breakdown</p>
                  <p className="mt-1 break-words font-mono text-sm font-bold text-slate-900">
                    {formatCredits(sourceValue)} {breakdown} = {formatCredits(resultValue)} {units.target}
                  </p>
                  {mode === "multiple" && (
                    <p className="mt-1 text-xs text-slate-600">
                      Total is converted from the unrounded sum of {courseResult.courses.length} {courseResult.courses.length === 1 ? "course" : "courses"}.
                    </p>
                  )}
                </div>
              </>
            ) : (
              <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-slate-600">
                {currentResult.status === "invalid"
                  ? "Fix the highlighted input to see your conversion."
                  : `Enter ${units.source} to see the converted estimate here.`}
              </p>
            )}
            {mode === "multiple" && courseResult.status === "invalid" && courseErrors.get(null) && (
              <p role="alert" className="mt-3 text-sm font-semibold text-red-700">{courseErrors.get(null)}</p>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyResult}
              disabled={!hasResult}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 text-sm font-bold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:bg-slate-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-200"
            >
              <Copy aria-hidden="true" size={16} /> Copy result
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-bold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-200"
            >
              <RotateCcw aria-hidden="true" size={16} /> Reset
            </button>
          </div>
          <p aria-live="polite" className="mt-3 min-h-5 text-sm font-medium text-slate-700">
            {copyStatus}
          </p>
        </section>
      </div>

      <p className="border-t border-slate-100 px-4 py-3 text-xs leading-relaxed text-slate-500 sm:px-6">
        This is a common mathematical estimate, not an official transfer-credit evaluation. Schools may use
        different rounding rules or course policies.
      </p>
    </section>
  );
}
