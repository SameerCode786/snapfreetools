"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { INITIAL_COURSES, computeTranscriptTotals } from "../utils/transcriptMath";

export default function CollegeCreditsTranscript() {
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const totals = computeTranscriptTotals(courses);

  const handleStatusChange = (id, nextStatus) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, status: nextStatus } : c)));
  };

  const handleReset = () => setCourses(INITIAL_COURSES);

  return (
    <div id="sample-transcript" className="scroll-mt-24 bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Interactive Sample Transcript (13-Credit Example)
          </h2>
          <p className="text-xs text-slate-500">
            Illustrative example rules: Passed = Earned + Attempted; Failed = Attempted only; In Progress = separate.
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-600"
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 min-[375px]:grid-cols-3 gap-2 sm:gap-3 text-center">
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between px-3 py-1 min-[375px]:block min-[375px]:px-1 min-[375px]:py-3 sm:p-4 min-w-0">
          <div className="text-xs font-bold text-emerald-800">Earned</div>
          <div className="text-xl sm:text-3xl font-extrabold text-emerald-900" data-testid="earned-credits">
            {totals.earned}
          </div>
        </div>
        <div className="rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between px-3 py-1 min-[375px]:block min-[375px]:px-1 min-[375px]:py-3 sm:p-4 min-w-0">
          <div className="text-xs font-bold text-slate-600">Attempted</div>
          <div className="text-xl sm:text-3xl font-extrabold text-slate-900" data-testid="attempted-credits">
            {totals.attempted}
          </div>
        </div>
        <div className="rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between px-3 py-1 min-[375px]:block min-[375px]:px-1 min-[375px]:py-3 sm:p-4 min-w-0">
          <div className="text-xs font-bold text-amber-800">In Progress</div>
          <div className="text-xl sm:text-3xl font-extrabold text-amber-900" data-testid="inprogress-credits">
            {totals.inProgress}
          </div>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 rounded-xl p-3 border border-slate-200" aria-live="polite" aria-atomic="true">
        This sample shows <strong>{totals.earned} earned</strong>,{" "}
        <strong>{totals.attempted} attempted</strong> and{" "}
        <strong>{totals.inProgress} in-progress</strong> credits.
        Check your degree audit to see which earned credits apply.
      </p>

      <div className="divide-y divide-slate-100">
        {courses.map((course) => (
          <div key={course.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="font-bold text-slate-900 text-sm">
                {course.code} — {course.title}
              </div>
              <div className="text-xs text-slate-500">{course.credits} credits</div>
            </div>
            <div>
              <label htmlFor={`status-${course.id}`} className="sr-only">
                Status for {course.title}
              </label>
              <select
                id={`status-${course.id}`}
                value={course.status}
                onChange={(e) => handleStatusChange(course.id, e.target.value)}
                className="px-3 py-1.5 min-h-[44px] rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="passed">Passed</option>
                <option value="failed">Failed</option>
                <option value="in_progress">In Progress</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
