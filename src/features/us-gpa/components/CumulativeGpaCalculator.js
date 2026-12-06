"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import {
  COLLEGE_BOARD_UNWEIGHTED_SCALE,
  US_GPA_ROUNDING_NOTE,
  calculateUsCumulativeGpa,
  calculateUsTargetGpa,
} from "../utils/usGpaEngine";

const GRADES = Object.keys(COLLEGE_BOARD_UNWEIGHTED_SCALE);

const INITIAL_COURSES = [{ id: "1", name: "", grade: "", credits: "" }];

export default function CumulativeGpaCalculator({ seoContent = null }) {
  const [mode, setMode] = useState("cumulative");
  const [priorGpa, setPriorGpa] = useState("");
  const [priorCredits, setPriorCredits] = useState("");
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [isSample, setIsSample] = useState(false);

  const [targetGpa, setTargetGpa] = useState("");
  const [upcomingCredits, setUpcomingCredits] = useState("");

  const cumResult = calculateUsCumulativeGpa({ priorGpa, priorCredits, courses });
  const targetResult = calculateUsTargetGpa({
    currentGpa: priorGpa,
    completedCredits: priorCredits,
    targetGpa,
    upcomingCredits,
  });

  const addCourse = () => {
    setIsSample(false);
    setCourses((prev) => [...prev, { id: String(Date.now() + Math.random()), name: "", grade: "", credits: "" }]);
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
    setIsSample(true);
    if (mode === "cumulative") {
      setPriorGpa("3.20");
      setPriorCredits("45");
      setCourses([
        { id: "s1", name: "Biology", grade: "A-", credits: "4" },     // 14.8
        { id: "s2", name: "Economics", grade: "B+", credits: "4" },   // 13.2
        { id: "s3", name: "Statistics", grade: "A-", credits: "3" },  // 11.1 + 0.2? 14.8+13.2+11.1 = 39.1; let's use 39.3: A(4)*3=12, A-(3.7)*3=11.1 -> wait: 4.0*3 + 3.7*3 + 3.3*3 + 3.0*2 = 39.0; 4.0*3 + 3.3*3 + 3.7*3 + 3.0*2 = 39.0; 4.0*4 + 3.3*4 + 3.3*3 = 39.1; 3.7*3 + 3.7*3 + 3.7*3 + 3.0*2 = 39.3!
      ]);
      // 3*3.7 + 3*3.7 + 3*3.7 + 2*3.0 = 11.1 + 11.1 + 11.1 + 6.0 = 39.3 (11 credits) -> (3.20*45 + 39.3)/56 = 183.3/56 = 3.27
      setCourses([
        { id: "s1", name: "Course 1", grade: "A-", credits: "3" },
        { id: "s2", name: "Course 2", grade: "A-", credits: "3" },
        { id: "s3", name: "Course 3", grade: "A-", credits: "3" },
        { id: "s4", name: "Course 4", grade: "B", credits: "2" },
      ]);
    } else {
      setPriorGpa("2.50");
      setPriorCredits("30");
      setTargetGpa("3.00");
      setUpcomingCredits("15");
    }
  };

  const resetAll = () => {
    setIsSample(false);
    setPriorGpa("");
    setPriorCredits("");
    setCourses(INITIAL_COURSES);
    setTargetGpa("");
    setUpcomingCredits("");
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
        <span className="text-slate-800">Cumulative GPA</span>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          US Cumulative &amp; Target GPA Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Combine your prior cumulative GPA and completed credits with new semester courses on the US 4.0 scale, or switch to Target GPA mode to find the GPA you need next semester.
        </p>
      </header>

      <section className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold self-start">
            <button
              type="button"
              onClick={() => { setIsSample(false); setMode("cumulative"); }}
              className={`px-3.5 py-2 rounded-lg transition-colors ${mode === "cumulative" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"}`}
            >
              Cumulative GPA
            </button>
            <button
              type="button"
              onClick={() => { setIsSample(false); setMode("target"); }}
              className={`px-3.5 py-2 rounded-lg transition-colors ${mode === "target" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"}`}
            >
              Target GPA
            </button>
          </div>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl">
          <div>
            <label htmlFor="cum-prior-gpa" className="block text-[11px] font-bold text-slate-500 uppercase">
              {mode === "target" ? "Current GPA (0.00–4.00)" : "Prior Cumulative GPA (optional)"}
            </label>
            <input
              id="cum-prior-gpa"
              type="number"
              step="0.01"
              min="0"
              max="4"
              placeholder="e.g. 3.20"
              value={priorGpa}
              onChange={(e) => { setIsSample(false); setPriorGpa(e.target.value); }}
              className="mt-1 w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="cum-prior-credits" className="block text-[11px] font-bold text-slate-500 uppercase">
              {mode === "target" ? "Completed Credits" : "Prior Credits Completed (optional)"}
            </label>
            <input
              id="cum-prior-credits"
              type="number"
              step="0.5"
              min="0"
              placeholder="e.g. 45"
              value={priorCredits}
              onChange={(e) => { setIsSample(false); setPriorCredits(e.target.value); }}
              className="mt-1 w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold"
            />
          </div>
        </div>

        {mode === "cumulative" ? (
          <>
            <div className="space-y-3">
              {courses.map((c) => (
                <div key={c.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center bg-slate-50 md:bg-transparent p-3.5 md:p-0 rounded-2xl">
                  <div className="md:col-span-6">
                    <input
                      type="text"
                      placeholder="Course name (optional)"
                      value={c.name}
                      onChange={(e) => updateCourse(c.id, "name", e.target.value)}
                      className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800"
                    />
                  </div>
                  <div className="md:col-span-3">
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
                  </div>
                  <div className="md:col-span-2">
                    <input
                      aria-label="Credits"
                      type="number"
                      step="0.5"
                      min="0"
                      placeholder="Credits"
                      value={c.credits}
                      onChange={(e) => updateCourse(c.id, "credits", e.target.value)}
                      className="w-full bg-white md:bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800"
                    />
                  </div>
                  <div className="md:col-span-1 flex justify-end">
                    <button type="button" onClick={() => removeCourse(c.id)} aria-label="Remove course" className="p-2 text-slate-400 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button type="button" onClick={addCourse} className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs rounded-xl">
              <Plus className="w-4 h-4" /> Add Course
            </button>

            {cumResult.status === "ok" ? (
              <div className="space-y-3 pt-4 border-t border-slate-100">
                {isSample && (
                  <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                    Sample result
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/70">
                    <div className="text-xs font-bold text-amber-800 uppercase">New Cumulative GPA</div>
                    <div className="text-3xl font-black text-slate-900 mt-1">{cumResult.cumulativeGpa}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="text-xs font-bold text-slate-500 uppercase">Semester GPA</div>
                    <div className="text-3xl font-black text-slate-900 mt-1">{cumResult.semesterGpa ?? "—"}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="text-xs font-bold text-slate-500 uppercase">Total Credits</div>
                    <div className="text-3xl font-black text-slate-900 mt-1">{cumResult.totalCredits}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-500">
                Enter your prior GPA or course grades to see your cumulative GPA.
              </div>
            )}
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="tgt-goal" className="block text-[11px] font-bold text-slate-500 uppercase">
                  Target Cumulative GPA (0.00–4.00)
                </label>
                <input
                  id="tgt-goal"
                  type="number"
                  step="0.01"
                  min="0"
                  max="4"
                  placeholder="e.g. 3.00"
                  value={targetGpa}
                  onChange={(e) => { setIsSample(false); setTargetGpa(e.target.value); }}
                  className="mt-1 w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label htmlFor="tgt-credits" className="block text-[11px] font-bold text-slate-500 uppercase">
                  Upcoming Credits
                </label>
                <input
                  id="tgt-credits"
                  type="number"
                  step="0.5"
                  min="0"
                  placeholder="e.g. 15"
                  value={upcomingCredits}
                  onChange={(e) => { setIsSample(false); setUpcomingCredits(e.target.value); }}
                  className="mt-1 w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold"
                />
              </div>
            </div>

            {targetResult.status === "ok" ? (
              <div className="space-y-3 pt-4 border-t border-slate-100">
                {isSample && (
                  <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                    Sample result
                  </div>
                )}
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/70">
                  <div className="text-xs font-bold text-amber-800 uppercase">Required GPA for Upcoming Credits</div>
                  <div className="text-3xl font-black text-slate-900 mt-1">{targetResult.requiredGpa}</div>
                </div>
              </div>
            ) : targetResult.status === "not_feasible" ? (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-sm font-semibold text-red-700">
                {targetResult.error}
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-500">
                Enter your current GPA, completed credits, target GPA, and upcoming credits.
              </div>
            )}
          </>
        )}

        <p className="text-xs text-slate-500">{US_GPA_ROUNDING_NOTE}</p>
      </section>

      {seoContent}
    </div>
  );
}
