"use client";

import { useState } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { UK_YEAR_WEIGHT_PRESETS, calculateUkDegreeClassification } from "../utils/ukGradeEngine";

export default function DegreeClassificationCalculator({ seoContent = null }) {
  const [presetId, setPresetId] = useState("w33_67");
  const [customY2, setCustomY2] = useState("0.33");
  const [customY3, setCustomY3] = useState("0.67");
  const [year2Mark, setYear2Mark] = useState("");
  const [year3Mark, setYear3Mark] = useState("");
  const [isSample, setIsSample] = useState(false);

  const preset = UK_YEAR_WEIGHT_PRESETS[presetId];
  const y2Weight = presetId === "custom" ? customY2 : preset.y2;
  const y3Weight = presetId === "custom" ? customY3 : preset.y3;

  const result = calculateUkDegreeClassification({ year2Mark, year3Mark, y2Weight, y3Weight });

  const loadSample = () => {
    setPresetId("w33_67");
    setYear2Mark("65");
    setYear3Mark("72");
    setIsSample(true);
  };

  const resetAll = () => {
    setYear2Mark("");
    setYear3Mark("");
    setIsSample(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
        <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/calculators" className="hover:text-amber-600 transition-colors">Calculators</Link>
        <span>/</span>
        <Link href="/uk-grade" className="hover:text-amber-600 transition-colors">UK Grade</Link>
        <span>/</span>
        <span className="text-slate-800">Degree Classification</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          UK Degree Classification Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Estimate your UK Honours degree classification (First, 2:1, 2:2, Third) from your Year 2 and Year 3 averages using your university&apos;s year weighting.
        </p>
      </header>

      <section className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <label htmlFor="uk-weight-preset" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
              Year Weighting (User Choice)
            </label>
            <select
              id="uk-weight-preset"
              value={presetId}
              onChange={(e) => { setIsSample(false); setPresetId(e.target.value); }}
              className="w-full sm:w-auto min-w-[260px] bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800"
            >
              {Object.values(UK_YEAR_WEIGHT_PRESETS).map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={loadSample} className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs rounded-xl">
              Load sample
            </button>
            <button type="button" onClick={resetAll} className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl">
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        {presetId === "custom" && (
          <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl max-w-md">
            <div>
              <label htmlFor="custom-y2" className="block text-[11px] font-bold text-slate-500 uppercase">Year 2 Weight</label>
              <input id="custom-y2" type="number" step="0.01" min="0" value={customY2} onChange={(e) => { setIsSample(false); setCustomY2(e.target.value); }} className="mt-1 w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold" />
            </div>
            <div>
              <label htmlFor="custom-y3" className="block text-[11px] font-bold text-slate-500 uppercase">Year 3 Weight</label>
              <input id="custom-y3" type="number" step="0.01" min="0" value={customY3} onChange={(e) => { setIsSample(false); setCustomY3(e.target.value); }} className="mt-1 w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold" />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="y2-mark" className="block text-xs font-bold text-slate-600 uppercase mb-1">Year 2 Average (%)</label>
            <input id="y2-mark" type="number" step="0.1" min="0" max="100" placeholder="e.g. 65" value={year2Mark} onChange={(e) => { setIsSample(false); setYear2Mark(e.target.value); }} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold" />
          </div>
          <div>
            <label htmlFor="y3-mark" className="block text-xs font-bold text-slate-600 uppercase mb-1">Year 3 Average (%)</label>
            <input id="y3-mark" type="number" step="0.1" min="0" max="100" placeholder="e.g. 72" value={year3Mark} onChange={(e) => { setIsSample(false); setYear3Mark(e.target.value); }} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold" />
          </div>
        </div>

        {result.status === "ok" ? (
          <div className="space-y-3 pt-4 border-t border-slate-100">
            {isSample && (
              <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                Sample result
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/70">
                <div className="text-xs font-bold text-amber-800 uppercase">Weighted Average</div>
                <div className="text-3xl font-black text-slate-900 mt-1">{result.weightedAverage}%</div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Commonly Used Band</div>
                <div className="text-xl font-black text-slate-900 mt-2">{result.classification}</div>
              </div>
            </div>
            {[70, 60, 50, 40].some((b) => {
              const v = parseFloat(result.weightedAverage);
              return v < b && v >= b - 1;
            }) && (
              <p className="text-xs font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3">
                Close below a boundary: some universities may award the higher class under their borderline rules (not guaranteed — check your university&apos;s regulations).
              </p>
            )}
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-500">
            Enter your Year 2 and Year 3 averages to see your weighted mark.
          </div>
        )}
      </section>

      {seoContent}
    </div>
  );
}
