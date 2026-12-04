"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Calculator,
  Target,
  AlertCircle,
  CheckCircle2,
  Info,
  RotateCcw,
  Sparkles,
  ArrowRight
} from "lucide-react";
import CalculatorLayout from "@/features/student-hub/shared/components/CalculatorLayout";
import ResultCard from "@/features/student-hub/shared/components/ResultCard";
import {
  calculateNustAggregate,
  calculateRequiredNetScore,
  NET_MAX_SCORE
} from "@/features/nust/utils/nustAggregateEngine";

const EMPTY_QUAL = { mode: "marks", obtained: "", total: "", percentage: "" };

function IbccPrefillSync({ onApply }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const from = searchParams.get("from");
    const streamParam = searchParams.get("stream");
    const sscPct = searchParams.get("sscPct");
    const hsscPct = searchParams.get("hsscPct");

    if (from === "ibcc" || sscPct !== null || hsscPct !== null || streamParam) {
      onApply({ streamParam, sscPct, hsscPct, showNotice: from === "ibcc" });
    }
  }, [searchParams, onApply]);

  return null;
}

function QualificationCard({
  title,
  weightBadge,
  subtitle,
  value,
  onChange,
  totalPresets,
  marksPlaceholder = { obtained: "900", total: "1100" },
  pctPlaceholder = "81.82",
  idPrefix
}) {
  const isMarks = value.mode === "marks";

  return (
    <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-extrabold text-slate-900">{title}</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
              {weightBadge}
            </span>
          </div>
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>

        <div
          className="inline-flex rounded-xl bg-white p-1 border border-slate-200"
          role="group"
          aria-label={`${title} input mode`}
        >
          <button
            type="button"
            onClick={() => onChange({ ...value, mode: "marks" })}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              isMarks ? "bg-amber-500 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Marks
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...value, mode: "percentage" })}
            className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
              !isMarks ? "bg-amber-500 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Percentage %
          </button>
        </div>
      </div>

      {isMarks ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${idPrefix}-obtained`}
                className="block text-xs font-bold text-slate-700 mb-1.5"
              >
                Obtained Marks
              </label>
              <input
                id={`${idPrefix}-obtained`}
                type="number"
                inputMode="decimal"
                step="any"
                min="0"
                placeholder={`e.g. ${marksPlaceholder.obtained}`}
                value={value.obtained}
                onChange={(e) => onChange({ ...value, obtained: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
              />
            </div>
            <div>
              <label
                htmlFor={`${idPrefix}-total`}
                className="block text-xs font-bold text-slate-700 mb-1.5"
              >
                Total Marks
              </label>
              <input
                id={`${idPrefix}-total`}
                type="number"
                inputMode="decimal"
                step="any"
                min="1"
                placeholder={`e.g. ${marksPlaceholder.total}`}
                value={value.total}
                onChange={(e) => onChange({ ...value, total: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
              />
            </div>
          </div>

          {totalPresets && totalPresets.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-slate-500 font-medium mr-1">Common totals:</span>
              {totalPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onChange({ ...value, total: String(preset) })}
                  className={`px-2.5 py-0.5 rounded-lg border text-xs font-semibold transition-all ${
                    value.total === String(preset)
                      ? "bg-amber-100 border-amber-300 text-amber-800"
                      : "bg-white border-slate-200 text-slate-600 hover:border-amber-300"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>
          <label
            htmlFor={`${idPrefix}-percentage`}
            className="block text-xs font-bold text-slate-700 mb-1.5"
          >
            Percentage (%)
          </label>
          <input
            id={`${idPrefix}-percentage`}
            type="number"
            inputMode="decimal"
            step="any"
            min="0"
            max="100"
            placeholder={`e.g. ${pctPlaceholder}`}
            value={value.percentage}
            onChange={(e) => onChange({ ...value, percentage: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
          />
        </div>
      )}
    </div>
  );
}

export default function NustAggregateCalculator({ seoContent }) {
  const [mode, setMode] = useState("aggregate"); // "aggregate" | "target_net"
  const [stream, setStream] = useState("general"); // "general" | "olevel_final_year"
  const [part1Pending, setPart1Pending] = useState(false);
  const [ibccPrefillNotice, setIbccPrefillNotice] = useState(false);

  const [ssc, setSsc] = useState({ ...EMPTY_QUAL });
  const [hssc, setHssc] = useState({ ...EMPTY_QUAL });
  const [netScore, setNetScore] = useState("");
  const [targetAggregate, setTargetAggregate] = useState("");

  const handleIbccPrefill = useMemo(
    () =>
      ({ streamParam, sscPct, hsscPct, showNotice }) => {
        if (streamParam === "olevel_final_year" || streamParam === "general") {
          setStream(streamParam);
          setPart1Pending(false);
        }
        if (sscPct && Number.isFinite(Number(sscPct))) {
          setSsc({ mode: "percentage", obtained: "", total: "", percentage: sscPct });
        }
        if (hsscPct && Number.isFinite(Number(hsscPct))) {
          setHssc({ mode: "percentage", obtained: "", total: "", percentage: hsscPct });
        }
        if (showNotice) {
          setIbccPrefillNotice(true);
        }
      },
    []
  );

  const aggregateResult = useMemo(() => {
    if (mode !== "aggregate") return null;
    return calculateNustAggregate({ stream, ssc, hssc, netScore });
  }, [mode, stream, ssc, hssc, netScore]);

  const targetResult = useMemo(() => {
    if (mode !== "target_net") return null;
    return calculateRequiredNetScore({ stream, ssc, hssc, targetAggregate });
  }, [mode, stream, ssc, hssc, targetAggregate]);

  const handleReset = () => {
    setSsc({ ...EMPTY_QUAL });
    setHssc({ ...EMPTY_QUAL });
    setNetScore("");
    setTargetAggregate("");
    setIbccPrefillNotice(false);
  };

  const handleLoadSample = () => {
    setStream("general");
    setPart1Pending(false);
    setSsc({ mode: "marks", obtained: "900", total: "1100", percentage: "" });
    setHssc({ mode: "marks", obtained: "950", total: "1100", percentage: "" });
    setNetScore("150");
    setTargetAggregate("77.38");
  };

  const activeResult =
    mode === "aggregate" && aggregateResult?.status === "complete"
      ? `NUST Aggregate: ${aggregateResult.aggregate}%`
      : mode === "target_net" && targetResult?.status === "complete"
        ? `Required NET: ${targetResult.requiredNetExact}/200`
        : null;

  const hsscTitle = part1Pending
    ? "FSc / HSSC Part-I (Result Pending)"
    : "FSc / HSSC / A-Level / DAE";

  const hsscPresets = part1Pending ? [550, 520, 510] : [1100, 1200, 1050];
  const hsscPlaceholder = part1Pending
    ? { obtained: "495", total: "550" }
    : { obtained: "950", total: "1100" };

  return (
    <CalculatorLayout
      title="NUST Aggregate Calculator"
      description="Calculate your NUST NET merit aggregate using verified 75% NET, 15% HSSC, and 10% SSC weights or O/A Level 25% rules."
      currentSlug="nust/aggregate-calculator"
      activeResult={activeResult}
      disableSchema={true}
      seoContent={seoContent}
    >
      {/* Page Title & Lead */}
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-amber-800 text-xs font-bold">
          <span>NET Merit &amp; Target Score Tool</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          NUST Aggregate Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Calculate your NUST admission merit aggregate using official NET weights (75% NET, 15% FSc / HSSC / A-Level,
          10% Matric / O-Level, or 25% O-Level IBCC for A-Level final year) or reverse-solve the exact NET score
          needed for your target aggregate.
        </p>
      </header>

      <Suspense fallback={null}>
        <IbccPrefillSync onApply={handleIbccPrefill} />
      </Suspense>

      {/* Main Calculator Card */}
      <section
        aria-label="NUST Aggregate Calculator Workspace"
        className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6"
      >
        {ibccPrefillNotice && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong>Pre-filled from IBCC Equivalence Calculator.</strong> Enter your NET score out of 200 (or target aggregate) below.
            </span>
            <Link href="/nust/ibcc-equivalence-calculator" className="font-bold text-emerald-800 hover:underline">
              Edit IBCC Grades &rarr;
            </Link>
          </div>
        )}
        {/* Top Controls: Mode Tabs + Sample/Reset */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="inline-flex rounded-2xl bg-slate-100 p-1.5 border border-slate-200/70 self-start">
            <button
              type="button"
              onClick={() => setMode("aggregate")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                mode === "aggregate"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Calculator size={16} className={mode === "aggregate" ? "text-amber-600" : ""} />
              <span>Calculate Aggregate</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("target_net")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                mode === "target_net"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Target size={16} className={mode === "target_net" ? "text-amber-600" : ""} />
              <span>Target NET Score</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200/70 transition-all"
            >
              <Sparkles size={14} />
              <span>Load Worked Example</span>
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

        {/* Stream Selector */}
        <div className="space-y-2">
          <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Academic Background
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setStream("general")}
              className={`p-4 rounded-2xl border text-left transition-all ${
                stream === "general"
                  ? "border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20"
                  : "border-slate-200 bg-white hover:border-amber-300"
              }`}
            >
              <div className="font-extrabold text-sm text-slate-900">
                General NET Track (Matric / FSc / DAE / Completed A-Level)
              </div>
              <div className="text-xs text-slate-500 mt-1">
                75% NET &bull; 15% HSSC (or Part-I) &bull; 10% SSC
              </div>
            </button>

            <button
              type="button"
              onClick={() => setStream("olevel_final_year")}
              className={`p-4 rounded-2xl border text-left transition-all ${
                stream === "olevel_final_year"
                  ? "border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20"
                  : "border-slate-200 bg-white hover:border-amber-300"
              }`}
            >
              <div className="font-extrabold text-sm text-slate-900">
                O/A Level (Currently in A-Level Final Year)
              </div>
              <div className="text-xs text-slate-500 mt-1">
                75% NET &bull; 25% O-Level IBCC Equivalence
              </div>
            </button>
          </div>
        </div>

        {/* Qualification Inputs */}
        <div className="space-y-4">
          {stream === "general" ? (
            <>
              <QualificationCard
                idPrefix="nust-ssc"
                title="Matric / SSC / O-Level Equivalence"
                weightBadge="10% Weight"
                subtitle="Enter obtained and total marks (e.g. 900 / 1100) or switch to Percentage."
                value={ssc}
                onChange={setSsc}
                totalPresets={[1100, 1050, 900]}
                marksPlaceholder={{ obtained: "900", total: "1100" }}
                pctPlaceholder="81.82"
              />

              {/* Part-I Result Pending Toggle */}
              <div className="flex items-start sm:items-center gap-3 px-4 py-3 rounded-2xl bg-amber-50/40 border border-amber-200/70">
                <input
                  id="nust-part1-pending"
                  type="checkbox"
                  checked={part1Pending}
                  onChange={(e) => setPart1Pending(e.target.checked)}
                  className="mt-0.5 sm:mt-0 w-4 h-4 accent-amber-600 rounded cursor-pointer"
                />
                <label htmlFor="nust-part1-pending" className="text-xs sm:text-sm font-semibold text-slate-800 cursor-pointer">
                  Final result pending? Enter FSc Part-I marks only{" "}
                  <span className="font-normal text-slate-500">
                    (uses Part-I marks out of 550, 520, or your board total at 15% weight)
                  </span>
                </label>
              </div>

              <QualificationCard
                idPrefix="nust-hssc"
                title={hsscTitle}
                weightBadge="15% Weight"
                subtitle={
                  part1Pending
                    ? "Enter your FSc Part-I obtained marks and Part-I total (e.g. 495 / 550)."
                    : "Enter full HSSC / FSc / DAE marks or A-Level IBCC equivalence."
                }
                value={hssc}
                onChange={setHssc}
                totalPresets={hsscPresets}
                marksPlaceholder={hsscPlaceholder}
                pctPlaceholder="86.36"
              />
            </>
          ) : (
            <QualificationCard
              idPrefix="nust-olevel-ibcc"
              title="O-Level IBCC Equivalence"
              weightBadge="25% Weight"
              subtitle="Per NUST Merit Criteria footnote, A-Level final year candidates use 25% O-Level IBCC equivalence."
              value={ssc}
              onChange={setSsc}
              totalPresets={[900, 1100]}
              marksPlaceholder={{ obtained: "765", total: "900" }}
              pctPlaceholder="85.00"
            />
          )}

          {/* NET Score OR Target Aggregate Input */}
          {mode === "aggregate" ? (
            <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <label htmlFor="nust-net-score" className="text-base font-extrabold text-slate-900">
                    NUST Entry Test (NET) Score
                  </label>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Out of {NET_MAX_SCORE} MCQs &bull; 1 NET mark = +0.375% aggregate
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                  75% Weight
                </span>
              </div>
              <input
                id="nust-net-score"
                type="number"
                inputMode="decimal"
                step="any"
                min="0"
                max={NET_MAX_SCORE}
                placeholder="e.g. 150 (out of 200)"
                value={netScore}
                onChange={(e) => setNetScore(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
              />
            </div>
          ) : (
            <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <label htmlFor="nust-target-aggregate" className="text-base font-extrabold text-slate-900">
                    Target NUST Aggregate (%)
                  </label>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Enter your goal aggregate percentage (1–100%) to solve for required NET marks out of 200.
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                  Reverse Solver
                </span>
              </div>
              <input
                id="nust-target-aggregate"
                type="number"
                inputMode="decimal"
                step="any"
                min="1"
                max="100"
                placeholder="e.g. 77.38"
                value={targetAggregate}
                onChange={(e) => setTargetAggregate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
              />
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-slate-500 font-medium mr-1">Common targets:</span>
                {[75, 77.38, 80, 82].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setTargetAggregate(String(preset))}
                    className={`px-2.5 py-0.5 rounded-lg border text-xs font-semibold transition-all ${
                      targetAggregate === String(preset)
                        ? "bg-amber-100 border-amber-300 text-amber-800"
                        : "bg-white border-slate-200 text-slate-600 hover:border-amber-300"
                    }`}
                  >
                    {preset}%
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Live Output Panel */}
        <div className="space-y-4">
          {mode === "aggregate" && (
            <>
              {(aggregateResult?.status === "empty" || aggregateResult?.status === "incomplete") && (
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-slate-600 text-sm">
                  <Info size={18} className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    {aggregateResult.status === "empty"
                      ? "Enter your qualification marks (or percentages) and NET score out of 200 above to see your NUST aggregate."
                      : "Finish filling all required qualification fields and NET score to compute your aggregate."}
                  </div>
                </div>
              )}

              {aggregateResult?.status === "invalid" && (
                <div
                  role="alert"
                  className="p-5 rounded-2xl bg-red-50 border border-red-200 space-y-1.5 text-red-800 text-sm"
                >
                  <div className="font-bold flex items-center gap-2">
                    <AlertCircle size={18} />
                    <span>Please check your inputs:</span>
                  </div>
                  <ul className="list-disc pl-6 space-y-1 text-xs sm:text-sm">
                    {aggregateResult.errors.map((err) => (
                      <li key={err}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              {aggregateResult?.status === "complete" && (
                <div className="space-y-5">
                  <ResultCard
                    value={`${aggregateResult.aggregate}%`}
                    label="Your NUST Merit Aggregate"
                    subtext={`Every 1 mark in NET adds ${aggregateResult.oneNetMarkImpact}% to your aggregate (+10 NET marks = +3.75%).`}
                    onReset={handleReset}
                  />

                  {/* Component Breakdown Table */}
                  <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                          <th className="py-3 px-4 font-extrabold">Component</th>
                          <th className="py-3 px-4 font-extrabold">Percentage</th>
                          <th className="py-3 px-4 font-extrabold">Weight</th>
                          <th className="py-3 px-4 font-extrabold text-right">Contribution</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {aggregateResult.breakdown.map((row) => (
                          <tr key={row.key}>
                            <td className="py-3 px-4 font-semibold text-slate-900">{row.label}</td>
                            <td className="py-3 px-4 text-slate-600">{row.rawPct}%</td>
                            <td className="py-3 px-4 text-slate-600">{row.weightPct}</td>
                            <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">
                              {row.contribution}%
                            </td>
                          </tr>
                        ))}
                        <tr className="bg-amber-50/50 font-extrabold text-slate-900">
                          <td className="py-3 px-4" colSpan={3}>
                            Total Aggregate
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-amber-700">
                            {aggregateResult.aggregate}%
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Dual 60% Eligibility Note */}
                  {aggregateResult.eligibility && (
                    <div
                      className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-1.5 ${
                        aggregateResult.eligibility.status === "below_60"
                          ? "bg-red-50 border-red-200 text-red-900"
                          : aggregateResult.eligibility.status === "exact_60"
                            ? "bg-amber-50 border-amber-200 text-amber-900"
                            : "bg-emerald-50 border-emerald-200 text-emerald-900"
                      }`}
                    >
                      <div className="font-bold flex items-center gap-2">
                        {aggregateResult.eligibility.status === "above_60" ? (
                          <CheckCircle2 size={17} className="text-emerald-600 shrink-0" />
                        ) : (
                          <AlertCircle size={17} className="shrink-0" />
                        )}
                        <span>
                          {aggregateResult.eligibility.status === "below_60"
                            ? "Below NUST 60% Minimum Academic Threshold"
                            : aggregateResult.eligibility.status === "exact_60"
                              ? "Borderline 60% Score — Check NUST Wordings Carefully"
                              : "Meets NUST 60%+ Academic Eligibility Benchmark"}
                        </span>
                      </div>
                      <p className="leading-relaxed">
                        {aggregateResult.eligibility.status === "below_60"
                          ? "At least one academic score is below 60%. NUST's UG Eligibility Criteria states 'Minimum 60% aggregate marks each in SSC and HSSC OR equivalent exams', and the NET Merit Criteria page states 'more than 60% marks is mandatory'."
                          : aggregateResult.eligibility.status === "exact_60"
                            ? "One of your qualifications is around 60%. Note that NUST's UG Eligibility page states 'Minimum 60% aggregate marks', whereas its NET Merit page states 'more than 60% marks is mandatory'. Confirm directly with NUST Admissions."
                            : "Your entered SSC/HSSC percentages exceed 60%. NUST lists 'Minimum 60% aggregate marks' on its Eligibility page and 'more than 60% marks' on its NET Merit Criteria page."}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {mode === "target_net" && (
            <>
              {(targetResult?.status === "empty" || targetResult?.status === "incomplete") && (
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-slate-600 text-sm">
                  <Info size={18} className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    {targetResult.status === "empty"
                      ? "Enter your qualification marks (or percentages) and your target aggregate percentage to find the required NET score."
                      : "Finish filling all required qualification fields and target aggregate percentage."}
                  </div>
                </div>
              )}

              {targetResult?.status === "invalid" && (
                <div
                  role="alert"
                  className="p-5 rounded-2xl bg-red-50 border border-red-200 space-y-1.5 text-red-800 text-sm"
                >
                  <div className="font-bold flex items-center gap-2">
                    <AlertCircle size={18} />
                    <span>Please check your inputs:</span>
                  </div>
                  <ul className="list-disc pl-6 space-y-1 text-xs sm:text-sm">
                    {targetResult.errors.map((err) => (
                      <li key={err}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              {targetResult?.status === "complete" && (
                <div className="space-y-4">
                  <ResultCard
                    value={
                      targetResult.alreadySecured
                        ? "0 / 200"
                        : targetResult.achievable
                          ? `${targetResult.requiredNetExact} / 200`
                          : "Over 200"
                    }
                    label="Required NUST NET Score"
                    subtext={
                      targetResult.alreadySecured
                        ? `Your academic contribution (${targetResult.academicContribution}%) already exceeds ${targetAggregate}%.`
                        : targetResult.achievable
                          ? `Aim for at least ${targetResult.requiredNetInteger} / 200 integer marks in NET. Academic contribution: ${targetResult.academicContribution}%.`
                          : `Maximum possible aggregate with 200/200 NET is ${targetResult.maxPossibleAggregate}%, below your ${targetAggregate}% target.`
                    }
                    onReset={handleReset}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="text-xs font-bold text-slate-500">Academic Contribution</div>
                      <div className="text-lg font-black text-slate-900 mt-1">
                        {targetResult.academicContribution}%
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="text-xs font-bold text-slate-500">Target Whole-Mark NET</div>
                      <div className="text-lg font-black text-slate-900 mt-1">
                        {targetResult.achievable ? `${targetResult.requiredNetInteger} / 200` : "Not Achievable"}
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                      <div className="text-xs font-bold text-slate-500">Max Possible Aggregate</div>
                      <div className="text-lg font-black text-slate-900 mt-1">
                        {targetResult.maxPossibleAggregate}%
                      </div>
                    </div>
                  </div>

                  {targetResult.achievable && (
                    <button
                      type="button"
                      onClick={() => {
                        setNetScore(targetResult.requiredNetExact);
                        setMode("aggregate");
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition-all"
                    >
                      <span>Test {targetResult.requiredNetExact} / 200 in Aggregate Mode</span>
                      <ArrowRight size={14} />
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </CalculatorLayout>
  );
}
