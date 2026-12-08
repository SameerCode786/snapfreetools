"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import {
  UCAS_A_LEVEL_POINTS,
  UCAS_AS_LEVEL_POINTS,
  calculateUcasPoints,
} from "../utils/ukGradeEngine";

const INITIAL_ENTRIES = [{ id: "1", subject: "", level: "a_level", grade: "" }];

const SAMPLE_ENTRIES = [
  { id: "s1", subject: "Mathematics", level: "a_level", grade: "A*" },
  { id: "s2", subject: "Physics", level: "a_level", grade: "A" },
  { id: "s3", subject: "Chemistry", level: "a_level", grade: "A" },
];

export default function UcasPointsCalculator({ seoContent = null }) {
  const [entries, setEntries] = useState(INITIAL_ENTRIES);
  const [isSample, setIsSample] = useState(false);

  const result = calculateUcasPoints(entries);

  const addEntry = () => {
    setIsSample(false);
    setEntries((prev) => [...prev, { id: String(Date.now() + Math.random()), subject: "", level: "a_level", grade: "" }]);
  };

  const removeEntry = (id) => {
    setIsSample(false);
    if (entries.length > 1) setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const updateEntry = (id, field, value) => {
    setIsSample(false);
    setEntries((prev) =>
      prev.map((e) => {
        if (e.id !== id) return e;
        const next = { ...e, [field]: value };
        if (field === "level") {
          const validGrades = value === "a_level" ? UCAS_A_LEVEL_POINTS : UCAS_AS_LEVEL_POINTS;
          if (!(next.grade in validGrades)) next.grade = "";
        }
        return next;
      })
    );
  };

  const loadSample = () => {
    setEntries(SAMPLE_ENTRIES);
    setIsSample(true);
  };

  const resetAll = () => {
    setEntries(INITIAL_ENTRIES);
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
        <span className="text-slate-800">UCAS Points</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          UCAS Tariff Points Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Calculate your indicative UCAS Tariff points for A-level and AS-level grades. If you enter the same subject at both AS and A-level, only the A-level counts.
        </p>
      </header>

      <section className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            A-Level &amp; AS-Level Qualifications
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadSample}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs rounded-xl transition-colors"
            >
              Load sample
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {entries.map((entry) => {
            const gradeMap = entry.level === "a_level" ? UCAS_A_LEVEL_POINTS : UCAS_AS_LEVEL_POINTS;
            return (
              <div key={entry.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-slate-50 md:bg-transparent p-3.5 md:p-0 rounded-2xl">
                <div className="md:col-span-5">
                  <input
                    type="text"
                    placeholder="Subject name (optional, e.g. Maths)"
                    value={entry.subject}
                    onChange={(e) => updateEntry(entry.id, "subject", e.target.value)}
                    className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800"
                  />
                </div>
                <div className="md:col-span-3">
                  <select
                    aria-label="Qualification Level"
                    value={entry.level}
                    onChange={(e) => updateEntry(entry.id, "level", e.target.value)}
                    className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800"
                  >
                    <option value="a_level">A-Level</option>
                    <option value="as_level">AS-Level</option>
                  </select>
                </div>
                <div className="md:col-span-3">
                  <select
                    aria-label="Grade"
                    value={entry.grade}
                    onChange={(e) => updateEntry(entry.id, "grade", e.target.value)}
                    className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800"
                  >
                    <option value="">Grade</option>
                    {Object.entries(gradeMap).map(([g, pts]) => (
                      <option key={g} value={g}>{g} ({pts} pts)</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-1 flex justify-end">
                  <button type="button" onClick={() => removeEntry(entry.id)} aria-label="Remove subject" className="p-2 text-slate-400 hover:text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button type="button" onClick={addEntry} className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs rounded-xl">
          <Plus className="w-4 h-4" /> Add Qualification
        </button>

        {result.excludedAsSubjects.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900">
            Note: AS-level excluded for {result.excludedAsSubjects.join(", ")} because you also entered an A-level in the same subject.
          </div>
        )}

        {result.status === "ok" ? (
          <div className="space-y-3 pt-4 border-t border-slate-100">
            {isSample && (
              <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                Sample result
              </div>
            )}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/70">
              <div className="text-xs font-bold text-amber-800 uppercase">Indicative UCAS Tariff Total</div>
              <div className="text-3xl font-black text-slate-900 mt-1">{result.totalPoints} points</div>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-500">
            Enter your A-level or AS-level grades to see your UCAS Tariff points.
          </div>
        )}
      </section>

      {seoContent}
    </div>
  );
}
