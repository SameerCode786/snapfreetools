"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import { US_GPA_ROUNDING_NOTE, calculateUcGpa } from "../utils/usGpaEngine";

const UC_GRADES = ["A", "B", "C", "D", "F"];

const INITIAL_UC_COURSES = [
  { id: "1", name: "", grade: "", gradeLevel: "10", isHonors: false },
];

const SAMPLE_UC_COURSES = [
  ...Array.from({ length: 5 }, (_, i) => ({ id: `s10-${i}`, name: `10th Honors ${i + 1}`, grade: "A", gradeLevel: "10", isHonors: true })),
  ...Array.from({ length: 5 }, (_, i) => ({ id: `s11-${i}`, name: `11th Regular ${i + 1}`, grade: "B", gradeLevel: "11", isHonors: false })),
];

export default function UcGpaCalculator({ seoContent = null }) {
  const [courses, setCourses] = useState(INITIAL_UC_COURSES);
  const [isSample, setIsSample] = useState(false);
  const result = calculateUcGpa(courses);

  const addCourse = () => {
    setIsSample(false);
    setCourses((prev) => [
      ...prev,
      { id: String(Date.now() + Math.random()), name: "", grade: "", gradeLevel: "11", isHonors: false },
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
    setCourses(SAMPLE_UC_COURSES);
    setIsSample(true);
  };

  const resetAll = () => {
    setCourses(INITIAL_UC_COURSES);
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
        <span className="text-slate-800">UC GPA Calculator</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          UC GPA Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Calculate your University of California (UC) Unweighted, Weighted &amp; Capped (8-semester / 4-10th-grade cap), and Fully Weighted GPA from your 10th and 11th grade A–G semester grades.
        </p>
      </header>

      <section className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            A–G Semester Courses (Summer after 9th – Summer after 11th)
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
          {courses.map((c) => (
            <div key={c.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-slate-50 md:bg-transparent p-3.5 md:p-0 rounded-2xl">
              <div className="md:col-span-5">
                <input
                  type="text"
                  placeholder="A–G semester course (optional)"
                  value={c.name}
                  onChange={(e) => updateCourse(c.id, "name", e.target.value)}
                  className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800"
                />
              </div>
              <div className="md:col-span-2">
                <select
                  aria-label="Letter Grade"
                  value={c.grade}
                  onChange={(e) => updateCourse(c.id, "grade", e.target.value)}
                  className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800"
                >
                  <option value="">Grade</option>
                  {UC_GRADES.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <select
                  aria-label="Grade Level"
                  value={c.gradeLevel}
                  onChange={(e) => updateCourse(c.id, "gradeLevel", e.target.value)}
                  className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800"
                >
                  <option value="10">10th Grade</option>
                  <option value="11">11th Grade</option>
                </select>
              </div>
              <div className="md:col-span-2 flex items-center gap-2">
                <input
                  id={`honors-${c.id}`}
                  type="checkbox"
                  checked={c.isHonors}
                  onChange={(e) => updateCourse(c.id, "isHonors", e.target.checked)}
                  className="w-4 h-4 accent-amber-500"
                />
                <label htmlFor={`honors-${c.id}`} className="text-xs font-semibold text-slate-700">
                  UC Honors/AP/IB
                </label>
              </div>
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
          <Plus className="w-4 h-4" /> Add Semester Course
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
                <div className="text-xs font-bold text-amber-800 uppercase">Weighted &amp; Capped</div>
                <div className="text-3xl font-black text-slate-900 mt-1" data-testid="uc-capped">
                  {result.weightedCapped}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {result.cappedHonorsPointsUsed} of 8 max honors pts used
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Unweighted UC GPA</div>
                <div className="text-3xl font-black text-slate-900 mt-1" data-testid="uc-unweighted">
                  {result.unweighted}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-slate-500 uppercase">Fully Weighted</div>
                <div className="text-3xl font-black text-slate-900 mt-1" data-testid="uc-fully-weighted">
                  {result.fullyWeighted}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-500">
            Enter your grades to see your UC GPA.
          </div>
        )}
        <p className="text-xs text-slate-500">
          Display rule: Shown to 2 decimal places without rounding up (per UC&apos;s &ldquo;Do not round up or down.&rdquo; rule). Honors checkbox follows California resident rules (non-residents: check only for AP or IB).
        </p>
      </section>

      {seoContent}
    </div>
  );
}
