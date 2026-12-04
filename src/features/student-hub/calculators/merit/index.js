"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CalculatorLayout from "../../shared/components/CalculatorLayout";
import ResultCard from "../../shared/components/ResultCard";
import { MERIT_SCALES, DEFAULT_MERIT_FIELDS } from "../../shared/constants/meritScales";
import { evaluateMeritAggregate } from "../../utils/formulaEngine";

function buildFieldsMap(scaleFields) {
  const initialFields = {};
  scaleFields.forEach((f) => {
    initialFields[f.id] = {
      id: f.id,
      label: f.label,
      weight: f.weight,
      value: "",
      min: f.min,
      max: f.max,
      isScore: f.isScore || false,
      outOf: f.outOf || null,
      placeholder: f.placeholder || ""
    };
  });
  return initialFields;
}

export default function MeritCalculatorFeature({
  faqs = [],
  initialPreset = null,
  h1Title = null,
  subheading = null,
  seoContent = null,
  topSlot = null,
  disableSchema = false
}) {
  const router = useRouter();
  const preset = initialPreset || "general";
  const scaleConfig = preset !== "general" ? MERIT_SCALES[preset] : null;
  const programKeys = scaleConfig?.programs ? Object.keys(scaleConfig.programs) : [];

  const [programKey, setProgramKey] = useState(
    scaleConfig?.defaultProgram || (programKeys.length > 0 ? programKeys[0] : null)
  );
  const [noMatric, setNoMatric] = useState(false);

  const [fields, setFields] = useState(() => {
    if (scaleConfig?.programs && (scaleConfig.defaultProgram || programKeys[0])) {
      const pk = scaleConfig.defaultProgram || programKeys[0];
      return buildFieldsMap(scaleConfig.programs[pk].fields);
    }
    if (scaleConfig?.fields) {
      return buildFieldsMap(scaleConfig.fields);
    }
    return buildFieldsMap(DEFAULT_MERIT_FIELDS);
  });

  useEffect(() => {
    if (scaleConfig?.programs && programKey && scaleConfig.programs[programKey]) {
      const prog = scaleConfig.programs[programKey];
      const useNoMatric = Boolean(prog.supportsNoMatric && noMatric && prog.noMatricFields);
      const targetFields = useNoMatric ? prog.noMatricFields : prog.fields;
      setFields((prev) => {
        const next = buildFieldsMap(targetFields);
        for (const k of Object.keys(next)) {
          if (prev[k] && prev[k].value !== "") {
            next[k].value = prev[k].value;
          }
        }
        return next;
      });
    } else if (scaleConfig?.fields) {
      setFields(buildFieldsMap(scaleConfig.fields));
    } else {
      setFields(buildFieldsMap(DEFAULT_MERIT_FIELDS));
    }
  }, [preset, programKey, noMatric]);

  const updateFieldValue = (id, val) => {
    setFields((prev) => ({
      ...prev,
      [id]: { ...prev[id], value: val }
    }));
  };

  const evalResult = evaluateMeritAggregate(fields);
  const formattedAggregate = evalResult.isComplete ? `${evalResult.aggregate}%` : "—";

  const hasAnyInput = Object.values(fields).some((f) => f.value !== "");
  let validationMessage = null;
  if (!evalResult.isComplete && hasAnyInput) {
    const parts = [];
    if (evalResult.outOfRangeFields.length > 0) {
      parts.push(`Out of allowed range: ${evalResult.outOfRangeFields.join(", ")}`);
    }
    if (evalResult.missingFields.length > 0) {
      parts.push(`Enter all required fields: ${evalResult.missingFields.join(", ")}`);
    }
    validationMessage = parts.join(" · ");
  }

  const resetCalculator = () => {
    setFields((prev) => {
      const reset = {};
      for (const k in prev) {
        reset[k] = { ...prev[k], value: "" };
      }
      return reset;
    });
  };

  const activeProgram =
    scaleConfig?.programs && programKey ? scaleConfig.programs[programKey] : null;
  const activePreset =
    preset === "general"
      ? {
          name: "Merit Calculator",
          university: "Pakistani University Admission Aggregate",
          description:
            "Select a Pakistani university merit calculator below, or use the sample 20% Matric / 30% FSc / 50% Entry Test model."
        }
      : scaleConfig;

  const displayH1 = h1Title || activePreset.name;
  const displaySubheading =
    subheading ||
    (activeProgram ? activeProgram.description : `${activePreset.university} — ${activePreset.description}`);

  const activeResult = evalResult.isComplete
    ? {
        summary: `Admissions Aggregate Merit: ${formattedAggregate} (${displayH1})`
      }
    : null;

  return (
    <CalculatorLayout
      title={displayH1}
      description={activePreset.description}
      currentSlug={initialPreset ? `merit-calculator/${preset}` : "merit-calculator"}
      activeResult={activeResult}
      seoContent={seoContent}
      faqs={faqs}
      disableSchema={disableSchema}
    >
      <div className="space-y-8">
        {topSlot}

        {/* University Navigation Selector (on Hub Page) */}
        {!initialPreset && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="font-bold text-slate-800 text-base">Select University Merit Calculator</h2>
                <p className="text-slate-500 text-xs font-semibold">
                  Jump directly to a university-specific merit calculator or{" "}
                  <Link href="/admission-calculator" className="text-amber-600 hover:underline">
                    use the Custom Weight Planner
                  </Link>
                  .
                </p>
              </div>
              <select
                aria-label="Select university merit calculator"
                value="general"
                onChange={(e) => {
                  const val = e.target.value;
                  if (val && val !== "general") {
                    router.push(MERIT_SCALES[val]?.href || `/merit-calculator/${val}`);
                  }
                }}
                className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 focus:outline-none transition-all cursor-pointer"
              >
                <option value="general">Sample Model (20% Matric, 30% FSc, 50% Test)</option>
                {Object.keys(MERIT_SCALES).map((key) => (
                  <option key={key} value={key}>
                    {MERIT_SCALES[key].name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
              {Object.keys(MERIT_SCALES).map((key) => (
                <Link
                  key={key}
                  href={MERIT_SCALES[key]?.href || `/merit-calculator/${key}`}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-50 text-slate-700 border border-slate-200 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 transition-all"
                >
                  {MERIT_SCALES[key].name} &rarr;
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Input Card */}
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div>
            <h1 className="text-2xl font-black text-slate-900">{displayH1}</h1>
            <p className="text-slate-500 text-sm font-semibold leading-relaxed mt-1">
              {displaySubheading}
            </p>
          </div>

          {/* Program / Stream Toggle (when university defines multiple formulas) */}
          {programKeys.length > 0 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Program or admission stream">
              {programKeys.map((pk) => {
                const isSelected = programKey === pk;
                return (
                  <button
                    key={pk}
                    type="button"
                    onClick={() => {
                      setProgramKey(pk);
                      if (!scaleConfig.programs[pk]?.supportsNoMatric) setNoMatric(false);
                    }}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      isSelected
                        ? "bg-amber-500 text-white border-amber-500 shadow-xs"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200"
                    }`}
                  >
                    {scaleConfig.programs[pk].label}
                  </button>
                );
              })}
            </div>
          )}

          {activeProgram?.supportsNoMatric && (
            <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={noMatric}
                onChange={(e) => setNoMatric(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-400"
              />
              <span>I did not appear in the Matric exam (100% First-Year Intermediate)</span>
            </label>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {Object.keys(fields).map((k) => {
              const field = fields[k];
              return (
                <div key={field.id} className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {field.label}
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min={field.min}
                    max={field.max}
                    placeholder={field.placeholder}
                    value={field.value}
                    onChange={(e) => updateFieldValue(field.id, e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-amber-400 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 focus:outline-none transition-all"
                  />
                </div>
              );
            })}
          </div>

          {validationMessage && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold"
            >
              {validationMessage}
            </div>
          )}
        </div>

        {/* Result Card */}
        <ResultCard
          value={formattedAggregate}
          label="Admission Aggregate Merit"
          subtext={
            evalResult.isComplete
              ? `Calculated from ${activeProgram ? activeProgram.label : activePreset.name}.`
              : "Fill all required fields within valid ranges to view your aggregate."
          }
          onReset={resetCalculator}
        />
      </div>
    </CalculatorLayout>
  );
}
