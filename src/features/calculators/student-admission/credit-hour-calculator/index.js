"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import CalculatorLayout from "@/features/student-hub/shared/components/CalculatorLayout";
import { BookOpen, CalendarRange, GraduationCap, Info } from "lucide-react";
import { CREDIT_HOUR_CALCULATOR_FAQS } from "./content/faqs";
import EducationalContent from "./content/educationalContent";
import CreditHourDashboard from "./components/CreditHourDashboard";
import CourseListForm from "./components/CourseListForm";
import DegreeProgressForm from "./components/DegreeProgressForm";
import WhatIfSimulator from "./components/WhatIfSimulator";
import { calculateCourseListWorkload, calculateDegreeProgress } from "./utils/calculations";
import { validateDegreeProgress } from "./utils/validation";
import { getCourseListRecommendations, getDegreeProgressRecommendations } from "./recommendations/recommendationEngine";

export default function CreditHourCalculatorFeature({ faqs, lastReviewed }) {
  const [activeMode, setActiveMode] = useState("core");

  const [courses, setCourses] = useState([{ id: Date.now(), name: "", credits: "" }]);
  
  const [degreeConfig, setDegreeConfig] = useState({
    targetCredits: 120,
    completedCredits: 0,
    currentSemesterCredits: 0,
    remainingSemesters: 4
  });

  const [simulationResult, setSimulationResult] = useState(null);
  
  const result = activeMode === "degree" 
    ? calculateDegreeProgress(degreeConfig.targetCredits, degreeConfig.completedCredits, degreeConfig.currentSemesterCredits, degreeConfig.remainingSemesters)
    : calculateCourseListWorkload(courses);

  const activeResult = simulationResult || result;

  const recommendations = activeMode === "degree" 
    ? getDegreeProgressRecommendations(activeResult)
    : getCourseListRecommendations(activeResult);

  const validation = activeMode === "degree"
    ? validateDegreeProgress(degreeConfig.targetCredits, degreeConfig.completedCredits, degreeConfig.currentSemesterCredits)
    : { isValid: true, errors: [] };

  useEffect(() => {
    // Reset simulation when mode changes or primary config changes
    setSimulationResult(null);
  }, [activeMode, courses, degreeConfig]);

  const tabs = [
    { id: "core", label: "Total Credits", icon: BookOpen },
    { id: "semester", label: "Semester Workload", icon: CalendarRange },
    { id: "degree", label: "Degree Progress", icon: GraduationCap }
  ];

  return (
    <CalculatorLayout
      title="Credit Hour Calculator"
      description="Calculate your total college credit hours, semester workload, and track your degree progress instantly."
      icon={<BookOpen className="w-8 h-8 text-white" />}
      color="from-indigo-500 to-indigo-600"
      currentSlug="credit-hour-calculator"
      activeMode={activeMode}
      onModeChange={setActiveMode}
      tabs={tabs}
      faqs={faqs}
      activeResult={activeResult}
      disableSchema={true}
      educationalContent={
        <>
          {/* Quick Answer box — prerendered for GEO/AI snippets */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 mb-8">
            <h2 className="text-lg font-bold text-indigo-900 mb-3">How to Find Your Total Credit Hours</h2>
            <p className="text-indigo-800 text-sm leading-relaxed mb-3">
              Add up the credits of every course you have completed. For example, three 3-credit courses plus one 4-credit course equals 13 credit hours:
            </p>
            <div className="bg-white rounded-xl border border-indigo-100 px-5 py-4 font-mono text-sm text-slate-700 mb-3">
              <strong>Total credit hours</strong> = sum of credits of all completed courses
            </div>
            <p className="text-indigo-800 text-sm leading-relaxed">
              To find <strong>remaining credits</strong>, subtract your completed credits from your degree total. To track a semester, sum only the credits of courses you are enrolled in this term.
            </p>
            {lastReviewed && (
              <p className="text-xs text-indigo-600 mt-3">Last reviewed: {lastReviewed}</p>
            )}
          </div>

          {/* Internal links to related calculators */}
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide self-center">Related:</span>
            <Link href="/gpa-calculator" className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">GPA Calculator</Link>
            <Link href="/cgpa-calculator" className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">CGPA Calculator</Link>
            <Link href="/sgpa-calculator" className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">SGPA Calculator</Link>
            <Link href="/how-to-calculate-gpa" className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">How to Calculate GPA</Link>
            <Link href="/us-gpa" className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">US GPA Calculators</Link>
            <Link href="/quarter-to-semester-credit-calculator" className="px-3 py-1.5 bg-slate-100 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">Quarter to Semester Credits</Link>
          </div>

          <EducationalContent />
        </>
      }
    >
      {/* Visible H1 — prerendered server HTML */}
      <h1 className="text-2xl font-black text-slate-900 mb-1">Credit Hour Calculator</h1>
      <p className="text-slate-500 text-sm mb-6">Calculate college credits, semester workload, and degree progress.</p>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:w-3/5 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-800 mb-6">
              {activeMode === "degree" ? "Degree Details" : activeMode === "semester" ? "Semester Courses" : "Completed Courses"}
            </h2>

            {activeMode === "degree" ? (
              <DegreeProgressForm config={degreeConfig} setConfig={setDegreeConfig} />
            ) : (
              <CourseListForm courses={courses} setCourses={setCourses} />
            )}

            {!validation.isValid && (
              <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl">
                <h4 className="text-sm font-bold text-red-800 mb-2">Please fix the following issues:</h4>
                <ul className="list-disc pl-5 text-sm text-red-700 space-y-1">
                  {validation.errors.map((err, i) => <li key={i}>{err}</li>)}
                </ul>
              </div>
            )}
          </div>
          
          {activeMode === "degree" && validation.isValid && (
            <WhatIfSimulator 
              originalConfig={degreeConfig} 
              onSimulate={setSimulationResult} 
              onReset={() => setSimulationResult(null)} 
            />
          )}
        </div>

        <div className="w-full lg:w-2/5">
          <div className="sticky top-6">
            <CreditHourDashboard mode={activeMode} result={result} simulation={simulationResult} />
            
            {!activeResult.isEmpty && recommendations.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 mb-8">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 mb-4">
                  <Info className="w-5 h-5 text-indigo-500" />
                  Recommendations
                </h3>
                <div className="space-y-3">
                  {recommendations.map((rec, i) => (
                    <div 
                      key={i} 
                      className={`p-4 text-sm font-medium rounded-r-lg border-l-4 ${
                        rec.type === "success" ? "bg-emerald-50/60 text-emerald-900 border-emerald-500" :
                        rec.type === "warning" ? "bg-amber-50/60 text-amber-900 border-amber-500" :
                        "bg-blue-50/60 text-blue-900 border-blue-500"
                      }`}
                    >
                      {rec.text}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}
