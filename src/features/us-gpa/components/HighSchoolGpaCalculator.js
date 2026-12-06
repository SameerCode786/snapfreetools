"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import {
  COLLEGE_BOARD_UNWEIGHTED_SCALE,
  HIGH_SCHOOL_WEIGHTING_PRESETS,
  US_GPA_ROUNDING_NOTE,
  calculateHighSchoolGpa,
} from "../utils/usGpaEngine";

const GRADES = Object.keys(COLLEGE_BOARD_UNWEIGHTED_SCALE);

const INITIAL_COURSES = [
  { id: "1", name: "", grade: "", level: "regular", credits: "" },
];

const SAMPLE_COURSES = [
  { id: "s1", name: "AP Calculus AB", grade: "A", level: "ap_ib", credits: "1" },
  { id: "s2", name: "Honors English", grade: "B", level: "honors", credits: "1" },
  { id: "s3", name: "US History", grade: "C", level: "regular", credits: "1" },
];

export default function HighSchoolGpaCalculator({ seoContent = null }) {
  const [presetId, setPresetId] = useState("standard_05_10");
  const [customHonors, setCustomHonors] = useState("0.5");
  const [customApIb, setCustomApIb] = useState("1.0");
  const [noCredits, setNoCredits] = useState(false);
  const [inputMode, setInputMode] = useState("letter");
  const [priorGpa, setPriorGpa] = useState("");
  const [priorCredits, setPriorCredits] = useState("");
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [isSample, setIsSample] = useState(false);

  const weights =
    presetId === "custom"
      ? { honorsBump: parseFloat(customHonors) || 0, apIbBump: parseFloat(customApIb) || 0 }
      : HIGH_SCHOOL_WEIGHTING_PRESETS[presetId];

  const result = calculateHighSchoolGpa(courses, weights, {
    noCredits,
    inputMode,
    priorGpa,
    priorCredits,
  });

  const addCourse = () => {
    setIsSample(false);
    setCourses((prev) => [
      ...prev,
      { id: String(Date.now() + Math.random()), name: "", grade: "", level: "regular", credits: "" },
    ]);
  };

  const removeCourse = (id) => {
    setIsSample(false);
    if (courses.length > 1) setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const updateCourse = (id, field, value) => {
    setIsSample(false);
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const loadSample = () => {
    setPresetId("standard_05_10");
    setNoCredits(false);
    setInputMode("letter");
    setPriorGpa("");
    setPriorCredits("");
    setCourses(SAMPLE_COURSES);
    setIsSample(true);
  };

  const resetAll = () => {
    setNoCredits(false);
    setInputMode("letter");
    setPriorGpa("");
    setPriorCredits("");
    setCourses(INITIAL_COURSES);
    setIsSample(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
        <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/calculators" className="hover:text-amber-600 transition-colors">Calculators</Link>
        <span>/</span>
        <Link href="/us-gpa" className="hover:text-amber-600 transition-colors">US GPA</Link>
        <span>/</span>
        <span className="text-slate-800">High School GPA</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          High School GPA Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Calculate your unweighted 4.0 GPA and weighted high school GPA side by side. Select your school&apos;s Honors and AP/IB weighting preset below.
        </p>
      </header>

      <section className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <label htmlFor="hs-preset" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
              Weighting Scale Preset
            </label>
            <select
              id="hs-preset"
              value={presetId}
              onChange={(e) => setPresetId(e.target.value)}
              className="w-full sm:w-auto min-w-[260px] bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:border-amber-400"
            >
              {Object.values(HIGH_SCHOOL_WEIGHTING_PRESETS).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {presetId === "custom" && (
            <div className="flex items-center gap-3">
              <div>
                <label htmlFor="custom-honors" className="block text-[11px] font-bold text-slate-500 uppercase">
                  Honors (+)
                </label>
                <input
                  id="custom-honors"
                  type="number"
                  step="0.1"
                  min="0"
                  max="2"
                  value={customHonors}
                  onChange={(e) => setCustomHonors(e.target.value)}
                  className="w-24 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="custom-ap" className="block text-[11px] font-bold text-slate-500 uppercase">
                  AP/IB (+)
                </label>
                <input
                  id="custom-ap"
                  type="number"
                  step="0.1"
                  min="0"
                  max="2"
                  value={customApIb}
                  onChange={(e) => setCustomApIb(e.target.value)}
                  className="w-24 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold"
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={loadSample}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs rounded-xl transition-colors"
            >
              Load sample
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-slate-100">
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={noCredits}
              onChange={(e) => { setIsSample(false); setNoCredits(e.target.checked); }}
              className="w-4 h-4 accent-amber-500"
            />
            No credits (equal weight)
          </label>
          <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => { setIsSample(false); setInputMode("letter"); }}
              className={`px-3 py-1.5 rounded-lg transition-colors ${inputMode === "letter" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"}`}
            >
              Letter Grades
            </button>
            <button
              type="button"
              onClick={() => { setIsSample(false); setInputMode("percentage"); }}
              className={`px-3 py-1.5 rounded-lg transition-colors ${inputMode === "percentage" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"}`}
            >
              Percentage (90/80/70/60)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl">
          <div>
            <label htmlFor="hs-prior-gpa" className="block text-[11px] font-bold text-slate-500 uppercase">
              Current / Prior GPA (optional)
            </label>
            <input
              id="hs-prior-gpa"
              type="number"
              step="0.01"
              min="0"
              max="5"
              placeholder="e.g. 3.40"
              value={priorGpa}
              onChange={(e) => { setIsSample(false); setPriorGpa(e.target.value); }}
              className="mt-1 w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="hs-prior-credits" className="block text-[11px] font-bold text-slate-500 uppercase">
              Prior Credits Completed (optional)
            </label>
            <input
              id="hs-prior-credits"
              type="number"
              step="0.5"
              min="0"
              placeholder="e.g. 12"
              value={priorCredits}
              onChange={(e) => { setIsSample(false); setPriorCredits(e.target.value); }}
              className="mt-1 w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold"
            />
          </div>
        </div>

        <div className="space-y-3">
          {courses.map((c) => (
            <div key={c.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-slate-50 md:bg-transparent p-3.5 md:p-0 rounded-2xl">
              <div className="md:col-span-5">
                <input
                  type="text"
                  placeholder="Course name (optional)"
                  value={c.name}
                  onChange={(e) => updateCourse(c.id, "name", e.target.value)}
                  className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800"
                />
              </div>
              <div className="md:col-span-2">
                {inputMode === "percentage" ? (
                  <input
                    aria-label="Percentage"
                    type="number"
                    min="0"
                    max="100"
                    placeholder="%"
                    value={c.percentage ?? ""}
                    onChange={(e) => updateCourse(c.id, "percentage", e.target.value)}
                    className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800"
                  />
                ) : (
                  <select
                    aria-label="Grade"
                    value={c.grade}
                    onChange={(e) => updateCourse(c.id, "grade", e.target.value)}
                    className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800"
                  >
                    <option value="">Grade</option>
                    {GRADES.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                )}
              </div>
              <div className="md:col-span-3">
                <select
                  aria-label="Course Level"
                  value={c.level}
                  onChange={(e) => updateCourse(c.id, "level", e.target.value)}
                  className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800"
                >
                  <option value="regular">Regular</option>
                  <option value="honors">Honors (+{weights.honorsBump})</option>
                  <option value="ap_ib">AP / IB (+{weights.apIbBump})</option>
                </select>
              </div>
              {!noCredits && (
                <div className="md:col-span-1">
                  <input
                    aria-label="Credits"
                    type="number"
                    step="0.5"
                    min="0"
                    placeholder="Cr"
                    value={c.credits}
                    onChange={(e) => updateCourse(c.id, "credits", e.target.value)}
                    className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800"
                  />
                </div>
              )}
              <div className="md:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => removeCourse(c.id)}
                  aria-label="Remove course"
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addCourse}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs rounded-xl transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Course
        </button>

        {result.status === "ok" ? (
          <div className="space-y-3 pt-4 border-t border-slate-100">
            {isSample && (
              <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                Sample result
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/70">
                <div className="text-xs font-bold text-amber-800 uppercase">Weighted GPA</div>
                <div className="text-3xl font-black text-slate-900 mt-1" data-testid="hs-weighted">
                  {result.weighted}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Unweighted GPA (4.0)</div>
                <div className="text-3xl font-black text-slate-900 mt-1" data-testid="hs-unweighted">
                  {result.unweighted}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Total Credits</div>
                <div className="text-3xl font-black text-slate-900 mt-1">
                  {result.totalCredits}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-500">
            Enter your grades to see your GPA.
          </div>
        )}
        <p className="text-xs text-slate-500">{US_GPA_ROUNDING_NOTE}</p>
      </section>

      {seoContent}
    </div>
  );
}
