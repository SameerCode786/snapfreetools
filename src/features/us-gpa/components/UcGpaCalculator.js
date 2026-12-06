"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import { US_GPA_ROUNDING_NOTE, calculateUcGpa } from "../utils/usGpaEngine";

const UC_GRADES = ["A", "B", "C", "D", "F"];

const INITIAL_UC_COURSES = [
  { id: "1", name: "AP English Lang (Sem 1)", grade: "A", gradeLevel: "11", isHonors: true },
  { id: "2", name: "AP Calculus AB (Sem 1)", grade: "B", gradeLevel: "11", isHonors: true },
  { id: "3", name: "World History (Sem 1)", grade: "A", gradeLevel: "10", isHonors: false },
];

export default function UcGpaCalculator({ seoContent = null }) {
  const [courses, setCourses] = useState(INITIAL_UC_COURSES);
  const result = calculateUcGpa(courses);

  const addCourse = () => {
    setCourses((prev) => [
      ...prev,
      { id: String(Date.now() + Math.random()), name: "", grade: "A", gradeLevel: "11", isHonors: false },
    ]);
  };

  const removeCourse = (id) => {
    if (courses.length > 1) setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const updateCourse = (id, field, value) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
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
          <button
            type="button"
            onClick={() => setCourses([{ id: "1", name: "", grade: "A", gradeLevel: "10", isHonors: false }])}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/70">
            <div className="text-xs font-bold text-amber-800 uppercase">Weighted &amp; Capped</div>
            <div className="text-3xl font-black text-slate-900 mt-1" data-testid="uc-capped">
              {result.status === "ok" ? result.weightedCapped : "—"}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {result.cappedHonorsPointsUsed} of 8 max honors pts used
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-bold text-slate-500 uppercase">Unweighted UC GPA</div>
            <div className="text-3xl font-black text-slate-900 mt-1" data-testid="uc-unweighted">
              {result.status === "ok" ? result.unweighted : "—"}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-bold text-slate-500 uppercase">Fully Weighted</div>
            <div className="text-3xl font-black text-slate-900 mt-1" data-testid="uc-fully-weighted">
              {result.status === "ok" ? result.fullyWeighted : "—"}
            </div>
          </div>
        </div>
        <p className="text-xs text-slate-500">{US_GPA_ROUNDING_NOTE}</p>
      </section>

      {seoContent}
    </div>
  );
}
