"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Calculator,
  Sparkles,
  RotateCcw,
  AlertCircle,
  Info,
  ArrowRight,
  GraduationCap
} from "lucide-react";
import CalculatorLayout from "@/features/student-hub/shared/components/CalculatorLayout";
import ResultCard from "@/features/student-hub/shared/components/ResultCard";
import {
  SUPPORTED_SESSIONS,
  LETTER_GRADE_OPTIONS,
  NUMERIC_GRADE_OPTIONS,
  OLEVEL_ELECTIVE_SUBJECTS,
  ALEVEL_SUBJECTS,
  getRequiredSubjectSlots,
  calculateIbccEquivalence
} from "@/features/nust/utils/ibccEquivalenceEngine";

export default function NustIbccCalculator({ seoContent }) {
  const [track, setTrack] = useState("olevel"); // "olevel" | "alevel"
  const [residency, setResidency] = useState("pakistan"); // "pakistan" | "overseas"
  const [aLevelRule, setALevelRule] = useState("legacy"); // "legacy" | "ec176_2026"
  const [studyGroup, setStudyGroup] = useState("science"); // "science" | "other"
  const [scale, setScale] = useState("letter"); // "letter" | "numeric"
  const [oLevelSession, setOLevelSession] = useState("2026");
  const [aLevelSession, setALevelSession] = useState("2026");
  const [enableSplitYears, setEnableSplitYears] = useState(false);

  const [rowState, setRowState] = useState({});

  const { oLevelSlots, aLevelSlots } = useMemo(
    () => getRequiredSubjectSlots({ track, residency, aLevelRule }),
    [track, residency, aLevelRule]
  );

  const gradeOptions = scale === "numeric" ? NUMERIC_GRADE_OPTIONS : LETTER_GRADE_OPTIONS;

  const allSlots = useMemo(() => [...oLevelSlots, ...aLevelSlots], [oLevelSlots, aLevelSlots]);

  const rowsPayload = useMemo(
    () =>
      allSlots.map((slot) => {
        const saved = rowState[slot.id] || {};
        return {
          id: slot.id,
          subjectKey: slot.lockedSubject ? slot.subjectKey : saved.subjectKey || slot.defaultSubject,
          grade: saved.grade || "",
          sessionOverride: enableSplitYears ? saved.sessionOverride || "" : ""
        };
      }),
    [allSlots, rowState, enableSplitYears]
  );

  const result = useMemo(
    () =>
      calculateIbccEquivalence({
        track,
        residency,
        aLevelRule,
        studyGroup,
        oLevelSession,
        aLevelSession,
        rows: rowsPayload
      }),
    [track, residency, aLevelRule, studyGroup, oLevelSession, aLevelSession, rowsPayload]
  );

  const updateRow = (id, patch) => {
    setRowState((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || {}), ...patch }
    }));
  };

  const handleScaleChange = (newScale) => {
    setScale(newScale);
    setRowState((prev) => {
      const next = {};
      for (const [k, v] of Object.entries(prev)) {
        next[k] = { ...v, grade: "" };
      }
      return next;
    });
  };

  const handleReset = () => {
    setRowState({});
  };

  const handleLoadSample = () => {
    setScale("letter");
    setResidency("pakistan");
    if (track === "olevel") {
      setOLevelSession("2026");
      setEnableSplitYears(false);
      setRowState({
        "o-english": { grade: "A*" },
        "o-math": { grade: "A*" },
        "o-urdu": { grade: "A*" },
        "o-islamiyat": { grade: "A*" },
        "o-pak_studies": { grade: "A*" },
        "o-elec-1": { subjectKey: "physics", grade: "A*" },
        "o-elec-2": { subjectKey: "chemistry", grade: "A*" },
        "o-elec-3": { subjectKey: "biology", grade: "A*" }
      });
    } else {
      setOLevelSession("2024");
      setALevelSession("2026");
      setEnableSplitYears(false);
      setRowState({
        "o-english": { grade: "A*" },
        "o-math": { grade: "A*" },
        "o-urdu": { grade: "A" },
        "o-islamiyat": { grade: "A*" },
        "o-pak_studies": { grade: "B" },
        "o-elec-1": { subjectKey: "physics", grade: "A*" },
        "o-elec-2": { subjectKey: "chemistry", grade: "A" },
        "o-elec-3": { subjectKey: "computer", grade: "A*" },
        "a-subj-1": { subjectKey: "physics", grade: "A*" },
        "a-subj-2": { subjectKey: "math", grade: "A*" },
        "a-subj-3": { subjectKey: "chemistry", grade: "A*" }
      });
    }
  };

  const activeResult =
    result.status === "complete"
      ? `IBCC Equivalence: ${result.equivalencePercentage}% (${result.rawSum}/${result.maxMarks})`
      : null;

  const renderSlotRows = (slots, subjectPool) => (
    <div className="space-y-2.5">
      {slots.map((slot) => {
        const saved = rowState[slot.id] || {};
        const currentSubject = slot.lockedSubject ? slot.subjectKey : saved.subjectKey || slot.defaultSubject;
        const currentGrade = saved.grade || "";
        const currentOverride = saved.sessionOverride || "";
        const defaultSession = slot.level === "alevel" ? aLevelSession : oLevelSession;

        return (
          <div
            key={slot.id}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 p-3 rounded-2xl bg-slate-50/70 border border-slate-200 items-center"
          >
            <div className={enableSplitYears ? "sm:col-span-5" : "sm:col-span-7"}>
              {slot.lockedSubject ? (
                <div className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-800">
                  {slot.label}{" "}
                  <span className="text-[11px] font-semibold text-amber-700 ml-1">(Compulsory)</span>
                </div>
              ) : (
                <select
                  aria-label={`${slot.label} subject`}
                  value={currentSubject}
                  onChange={(e) => updateRow(slot.id, { subjectKey: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                >
                  {subjectPool.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className={enableSplitYears ? "sm:col-span-4" : "sm:col-span-5"}>
              <select
                aria-label={`${slot.label} grade`}
                value={currentGrade}
                onChange={(e) => updateRow(slot.id, { grade: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              >
                <option value="">Select grade...</option>
                {gradeOptions.map((g) => (
                  <option key={g} value={g}>
                    Grade {g}
                  </option>
                ))}
              </select>
            </div>

            {enableSplitYears && (
              <div className="sm:col-span-3">
                <select
                  aria-label={`${slot.label} session override`}
                  value={currentOverride}
                  onChange={(e) => updateRow(slot.id, { sessionOverride: e.target.value })}
                  className="w-full px-2.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                >
                  <option value="">Default ({defaultSession})</option>
                  {SUPPORTED_SESSIONS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr} Session
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  // Build NUST Aggregate handoff hrefs
  const oLevelFinalYearHref =
    result.status === "complete" && track === "olevel"
      ? `/nust/aggregate-calculator?stream=olevel_final_year&sscPct=${result.equivalencePercentage}&from=ibcc`
      : null;

  const oLevelGeneralSscHref =
    result.status === "complete" && track === "olevel"
      ? `/nust/aggregate-calculator?stream=general&sscPct=${result.equivalencePercentage}&from=ibcc`
      : null;

  const aLevelGeneralHref =
    result.status === "complete" && track === "alevel"
      ? result.oLevelSummary
        ? `/nust/aggregate-calculator?stream=general&sscPct=${result.oLevelSummary.equivalencePercentage}&hsscPct=${result.equivalencePercentage}&from=ibcc`
        : `/nust/aggregate-calculator?stream=general&hsscPct=${result.equivalencePercentage}&from=ibcc`
      : null;

  return (
    <CalculatorLayout
      title="NUST IBCC Equivalence Calculator"
      description="Calculate official IBCC O-Level and A-Level equivalence percentage (2021-2026) and transfer your percentage to the NUST Aggregate Calculator."
      currentSlug="nust/ibcc-equivalence-calculator"
      activeResult={activeResult}
      disableSchema={true}
      seoContent={seoContent}
    >
      {/* Header */}
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-amber-800 text-xs font-bold">
          <span>IBCC Conversion Tables (2021–2026)</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          NUST IBCC Equivalence Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Calculate your O-Level / IGCSE (SSC) or A-Level (HSSC) IBCC equivalence percentage (raw sum &divide; max marks
          &times; 100) using year-specific IBCC conversion tables from 2021 to 2026, then send it straight to the{" "}
          <Link href="/nust/aggregate-calculator" className="text-amber-700 font-semibold hover:underline">
            NUST Aggregate Calculator
          </Link>
          .
        </p>
      </header>

      {/* Main Calculator Card */}
      <section
        aria-label="NUST IBCC Equivalence Calculator Workspace"
        className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6"
      >
        {/* Top Row: Sample / Reset */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="inline-flex rounded-2xl bg-slate-100 p-1.5 border border-slate-200/70 self-start">
            <button
              type="button"
              onClick={() => setTrack("olevel")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                track === "olevel"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Calculator size={16} className={track === "olevel" ? "text-amber-600" : ""} />
              <span>O-Level / Final Year (25%)</span>
            </button>
            <button
              type="button"
              onClick={() => setTrack("alevel")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                track === "alevel"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <GraduationCap size={16} className={track === "alevel" ? "text-amber-600" : ""} />
              <span>A-Level + O-Level (HSSC)</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200/70 transition-all"
            >
              <Sparkles size={14} />
              <span>Load Sample</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200 transition-all"
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Final-Year Info Banner when on O-Level Track */}
        {track === "olevel" && (
          <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/70 text-xs sm:text-sm text-slate-700">
            <strong className="text-slate-900">In A-Level final year (A-Level result not yet received)?</strong>{" "}
            Calculate your O-Level IBCC equivalence here — NUST assigns <strong>25% weightage</strong> to your O-Level
            IBCC equivalence alongside <strong>75% NET</strong>.
          </div>
        )}

        {/* A-Level Rule Selector (Legacy 8+3 vs EC-176 2026+) */}
        {track === "alevel" && (
          <div className="space-y-2">
            <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
              A-Level Equivalence Rule
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setALevelRule("legacy")}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  aLevelRule === "legacy"
                    ? "border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20"
                    : "border-slate-200 bg-white hover:border-amber-300"
                }`}
              >
                <div className="font-extrabold text-sm text-slate-900">
                  O-Level completed before 2026 (Legacy: 8/5 O-Levels + 3 A-Levels)
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Uses all 8 O-Level subjects (or 5 overseas) plus 3 A-Level subjects. Standard for current A-Level
                  cohorts.
                </div>
              </button>

              <button
                type="button"
                onClick={() => setALevelRule("ec176_2026")}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  aLevelRule === "ec176_2026"
                    ? "border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20"
                    : "border-slate-200 bg-white hover:border-amber-300"
                }`}
              >
                <div className="font-extrabold text-sm text-slate-900">
                  O-Level Session 2026+ Science Groups (EC-176: Compulsory O-Levels + 3 A-Levels)
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Per Notification IBCC/EC-176 (17 Feb 2026): explicitly covers Science Groups (Pre-Medical,
                  Pre-Engineering, Computer Science) starting with students completing O-Levels in 2026.
                </div>
              </button>
            </div>

            {aLevelRule === "ec176_2026" && (
              <div className="pt-2">
                <label htmlFor="ibcc-study-group" className="block text-xs font-bold text-slate-700 mb-1.5">
                  EC-176 Study Group
                </label>
                <select
                  id="ibcc-study-group"
                  value={studyGroup}
                  onChange={(e) => setStudyGroup(e.target.value)}
                  className="w-full sm:w-96 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                >
                  <option value="science">Science Group (Pre-Medical / Pre-Engineering / Computer Science)</option>
                  <option value="other">Other Groups (Humanities / Commerce / General — Non-Science)</option>
                </select>
              </div>
            )}
          </div>
        )}

        {/* Settings Grid: Residency, Grading Scale, Exam Sessions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="ibcc-residency" className="block text-xs font-bold text-slate-700 mb-1.5">
              Candidate Category
            </label>
            <select
              id="ibcc-residency"
              value={residency}
              onChange={(e) => setResidency(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
            >
              <option value="pakistan">Appearing in Pakistan (8 O-Level)</option>
              <option value="overseas">Overseas / Foreign National (5 O-Level)</option>
            </select>
          </div>

          <div>
            <label htmlFor="ibcc-scale" className="block text-xs font-bold text-slate-700 mb-1.5">
              Grading Scale
            </label>
            <select
              id="ibcc-scale"
              value={scale}
              onChange={(e) => handleScaleChange(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
            >
              <option value="letter">GCE Letter Grades (A*–E)</option>
              <option value="numeric">IGCSE Numeric Grades (9–1)</option>
            </select>
          </div>

          <div>
            <label htmlFor="ibcc-olevel-session" className="block text-xs font-bold text-slate-700 mb-1.5">
              O-Level Exam Session
            </label>
            <select
              id="ibcc-olevel-session"
              value={oLevelSession}
              onChange={(e) => setOLevelSession(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
            >
              {SUPPORTED_SESSIONS.map((yr) => (
                <option key={yr} value={yr}>
                  Session {yr}
                </option>
              ))}
            </select>
          </div>

          {track === "alevel" && (
            <div>
              <label htmlFor="ibcc-alevel-session" className="block text-xs font-bold text-slate-700 mb-1.5">
                A-Level Exam Session
              </label>
              <select
                id="ibcc-alevel-session"
                value={aLevelSession}
                onChange={(e) => setALevelSession(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              >
                {SUPPORTED_SESSIONS.map((yr) => (
                  <option key={yr} value={yr}>
                    Session {yr}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Numeric 9 Mapping & Split-Session Override Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
          <div>
            <strong>IGCSE Grade 9 rule:</strong> Grade <code>9</code> maps using the exact same session and subject
            schedule as <code>A*</code> across 2021–2026.
          </div>
          <label className="inline-flex items-center gap-2 font-bold text-slate-800 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={enableSplitYears}
              onChange={(e) => setEnableSplitYears(e.target.checked)}
              className="w-4 h-4 accent-amber-600 rounded"
            />
            <span>Took subjects in split years? (Per-row session override)</span>
          </label>
        </div>

        {/* Subject Rows (hidden when EC-176 non-science requires confirmation with IBCC) */}
        {result.status !== "confirm_ibcc" && (
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-slate-900">
                  O-Level / IGCSE Subjects ({oLevelSlots.length} subjects)
                </h2>
                <span className="text-xs font-semibold text-slate-500">Default session: {oLevelSession}</span>
              </div>
              {renderSlotRows(oLevelSlots, OLEVEL_ELECTIVE_SUBJECTS)}
            </div>

            {track === "alevel" && aLevelSlots.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold text-slate-900">
                    A-Level Principal Subjects ({aLevelSlots.length} subjects)
                  </h2>
                  <span className="text-xs font-semibold text-slate-500">Default session: {aLevelSession}</span>
                </div>
                {renderSlotRows(aLevelSlots, ALEVEL_SUBJECTS)}
              </div>
            )}
          </div>
        )}

        {/* Live Output Panel */}
        <div className="space-y-4">
          {result.status === "confirm_ibcc" && (
            <div role="alert" className="p-5 rounded-2xl bg-amber-50 border border-amber-300 space-y-2 text-amber-950 text-sm">
              <div className="font-extrabold flex items-center gap-2">
                <AlertCircle size={18} className="text-amber-700 shrink-0" />
                <span>Confirm with IBCC</span>
              </div>
              <p className="leading-relaxed text-xs sm:text-sm">{result.message}</p>
            </div>
          )}
          {(result.status === "empty" || result.status === "incomplete") && (
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-slate-600 text-sm">
              <Info size={18} className="text-amber-600 shrink-0 mt-0.5" />
              <div>
                {result.status === "empty"
                  ? "Select your grades for each required subject above to calculate your IBCC equivalence percentage."
                  : `Select grades for the remaining ${result.missingCount} subject${result.missingCount === 1 ? "" : "s"} to calculate your IBCC equivalence percentage.`}
              </div>
            </div>
          )}

          {result.status === "invalid" && (
            <div role="alert" className="p-5 rounded-2xl bg-red-50 border border-red-200 space-y-1.5 text-red-800 text-sm">
              <div className="font-bold flex items-center gap-2">
                <AlertCircle size={18} />
                <span>Ineligible or unsupported grade selected:</span>
              </div>
              <ul className="list-disc pl-6 space-y-1 text-xs sm:text-sm">
                {result.errors.map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            </div>
          )}

          {result.status === "complete" && (
            <div className="space-y-5">
              <ResultCard
                value={`${result.equivalencePercentage}%`}
                label={track === "olevel" ? "O-Level IBCC Equivalence" : "A-Level (HSSC) IBCC Equivalence"}
                subtext={`Raw Total: ${result.rawSum} / ${result.maxMarks} (sum / max × 100${
                  result.oLevelSummary
                    ? ` • Included O-Level SSC: ${result.oLevelSummary.equivalencePercentage}% (${result.oLevelSummary.rawSum}/${result.oLevelSummary.maxMarks})`
                    : ""
                })`}
                onReset={handleReset}
              />

              {/* Handoff CTA Buttons to /nust/aggregate-calculator */}
              <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs sm:text-sm text-slate-800">
                  <strong className="text-slate-900">Ready to compute your NUST merit?</strong> Transfer this exact
                  percentage into the NUST Aggregate Calculator.
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  {track === "olevel" ? (
                    <>
                      <Link
                        href={oLevelFinalYearHref}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all"
                      >
                        <span>Use this percentage (Final Year 25%)</span>
                        <ArrowRight size={14} />
                      </Link>
                      <Link
                        href={oLevelGeneralSscHref}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-bold transition-all"
                      >
                        <span>Use this percentage as SSC (10%)</span>
                        <ArrowRight size={14} />
                      </Link>
                    </>
                  ) : (
                    <Link
                      href={aLevelGeneralHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all"
                    >
                      <span>Use this percentage</span>
                      <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </div>

              {/* Per-Subject Breakdown Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="py-3 px-4 font-extrabold">Subject</th>
                      <th className="py-3 px-4 font-extrabold">Level</th>
                      <th className="py-3 px-4 font-extrabold">Session</th>
                      <th className="py-3 px-4 font-extrabold">Grade</th>
                      <th className="py-3 px-4 font-extrabold text-right">IBCC Marks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {result.breakdown.map((row) => (
                      <tr key={row.id}>
                        <td className="py-2.5 px-4 font-semibold text-slate-900">{row.subjectName}</td>
                        <td className="py-2.5 px-4 text-slate-600 uppercase text-xs">{row.level === "alevel" ? "A-Level" : "O-Level"}</td>
                        <td className="py-2.5 px-4 text-slate-600">{row.session}</td>
                        <td className="py-2.5 px-4 font-bold text-slate-800">{row.grade}</td>
                        <td className="py-2.5 px-4 text-right font-mono font-bold text-slate-900">
                          {row.marks} / 100
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-amber-50/50 font-extrabold text-slate-900">
                      <td className="py-3 px-4" colSpan={4}>
                        Raw Total &amp; Equivalence Percentage ({result.rawSum} / {result.maxMarks} &times; 100)
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-amber-700">
                        {result.rawSum} / {result.maxMarks} ({result.equivalencePercentage}%)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </CalculatorLayout>
  );
}
