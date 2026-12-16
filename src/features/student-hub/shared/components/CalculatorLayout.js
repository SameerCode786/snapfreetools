import Link from "next/link";
import { ArrowLeft, Star } from "lucide-react";
import { CALCULATORS } from "../constants/calculatorList";
import { Icons } from "@/lib/lucide-icons";
import { JsonLd } from "@/seo/structured-data";

import ShareSystem from "@/components/share";

import FAQSection from "./FAQSection";

export default function CalculatorLayout({ 
  title, 
  description, 
  currentSlug = "", 
  compact = false,
  hideRelatedCalculators = false,
  activeResult = null,
  hideShare = false,
  hideFeedback = false,
  seoContent = null,
  educationalContent = null,
  content = null,
  faqs = [],
  customSchema = null,
  disableSchema = false,
  children 
}) {
  const effectiveSeoContent = seoContent || educationalContent || content;

  // Get active items from registry
  let relatedCalculators = [];
  const isUniversitySlug = currentSlug.startsWith("gpa-calculator/");

  if (isUniversitySlug) {
    const universities = [
      { name: "FAST GPA Calculator", slug: "gpa-calculator/fast", icon: "GraduationCap" },
      { name: "NUST GPA Calculator", slug: "gpa-calculator/nust", icon: "GraduationCap" },
      { name: "COMSATS GPA Calculator", slug: "gpa-calculator/comsats", icon: "GraduationCap" },
      { name: "UET GPA Calculator", slug: "gpa-calculator/uet", icon: "GraduationCap" },
      { name: "LUMS GPA Calculator", slug: "gpa-calculator/lums", icon: "GraduationCap" },
      { name: "GPA Calculator Pakistan", slug: "gpa-calculator/pakistan", icon: "GraduationCap" }
    ];
    relatedCalculators = universities.filter(u => u.slug !== currentSlug);
  } else {
    relatedCalculators = CALCULATORS
      .filter(c => c.slug !== currentSlug && !c.future)
      .slice(0, 3);
  }

  const academicGuides = [
    { title: "How to Calculate GPA", href: "/how-to-calculate-gpa", desc: "Step-by-step credit hour and grade point formula." },
    { title: "GPA vs CGPA Guide", href: "/gpa-vs-cgpa", desc: "Key differences and cumulative weight calculation." },
    { title: "CGPA to % Formula", href: "/cgpa-to-percentage-formula", desc: "Convert GPA and CGPA scores to percentage." },
    { title: "What is a Good GPA?", href: "/what-is-a-good-gpa", desc: "Honors benchmarks, graduate admissions & cutoffs." },
    { title: "Credit Hour Calculator", href: "/credit-hour-calculator", desc: "Sum semester credits and track degree progress." },
    { title: "HEC Pakistan Scale", href: "/gpa-calculator/pakistan", desc: "Higher Education Commission standard 4.0 calculator." },
    { title: "US GPA Calculators", href: "/us-gpa", desc: "High school weighted/unweighted & UC GPA." },
  ];

  const isAcademic = [
    "gpa-calculator",
    "cgpa-calculator",
    "sgpa-calculator",
    "gpa-to-percentage",
    "percentage-to-gpa",
    "required-gpa-calculator",
    "final-grade-calculator",
    "grade-calculator",
    "merit-calculator",
    "admission-calculator",
    "credit-hour-calculator",
    "how-to-calculate-gpa",
    "what-is-gpa",
    "what-is-a-good-gpa",
    "gpa-vs-cgpa",
    "cgpa-to-percentage-formula",
    "nust",
    "nust/aggregate-calculator"
  ].includes(currentSlug) || currentSlug.startsWith("gpa-calculator/") || currentSlug.startsWith("merit-calculator/") || currentSlug.startsWith("nust/");

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.snapfreetools.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Calculators",
        "item": "https://www.snapfreetools.com/calculators"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": title,
        "item": `https://www.snapfreetools.com/${currentSlug}`
      }
    ]
  };

  return (
    <div className={`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 ${compact ? "py-8 sm:py-10 lg:py-12" : "py-12"}`}>
      {!disableSchema && <JsonLd schema={customSchema || breadcrumbSchema} />}
      {/* Dynamic Breadcrumbs */}
      <nav className={`${compact ? "mb-4" : "mb-6"} flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider`}>
        <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/calculators" className="hover:text-amber-600 transition-colors">Calculators</Link>
        {currentSlug.startsWith("nust/") && (
          <>
            <span>/</span>
            <Link href="/nust" className="hover:text-amber-600 transition-colors">NUST Calculators</Link>
          </>
        )}
        <span>/</span>
        <span className="text-slate-800">{title}</span>
      </nav>

      {/* Main Content Area */}
      <div className="w-full space-y-10">
        <main className="w-full space-y-10">
          {children}
        </main>

        {/* Centralized Share & Feedback System - Immediately below workspace/result */}
        {!hideShare && (
          <ShareSystem
            toolName={title}
            toolSlug={currentSlug}
            result={activeResult}
            hideShareTool={hideShare}
            hideFeedback={hideFeedback}
          />
        )}

        {/* Educational / SEO Content & FAQs (rendered after ShareSystem) */}
        {(effectiveSeoContent || (faqs && faqs.length > 0)) && (
          <div className="w-full space-y-10 pt-4 border-t border-slate-100">
            {effectiveSeoContent}
            {faqs && faqs.length > 0 && <FAQSection faqs={faqs} />}
          </div>
        )}

        {/* Related calculators list (UX & SEO) */}
        {relatedCalculators.length > 0 && !hideRelatedCalculators && (
          <div className="border-t border-slate-100 pt-10 mt-12 space-y-6">
            <div className="flex items-center gap-2">
              <Star size={18} className="text-amber-500 fill-amber-500 animate-pulse" />
              <h3 className="font-extrabold text-slate-800 text-base">Explore Related Calculators</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedCalculators.map((calc) => {
                const IconComponent = Icons[calc.icon] || Icons.Calculator;
                return (
                  <Link
                    key={calc.slug}
                    href={`/${calc.slug}`}
                    className="flex items-start gap-4 p-5 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-amber-300 hover:shadow-md hover:shadow-amber-50/20 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-slate-50 group-hover:bg-amber-50 flex items-center justify-center text-slate-500 group-hover:text-amber-600 transition-colors shrink-0">
                      <IconComponent size={18} />
                    </div>
                    <div className="space-y-1 py-0.5 min-w-0 flex-1">
                      <h4 className="font-bold text-slate-800 text-sm group-hover:text-amber-600 transition-colors truncate">
                        {calc.name}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed truncate">
                        {calc.description || "Free educational calculation tool."}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
            <div className="flex justify-center pt-2">
              <Link 
                href="/calculators"
                className="inline-flex items-center gap-1.5 py-2.5 px-6 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold text-xs rounded-xl shadow-xs transition-all"
              >
                <ArrowLeft size={14} /> View All Calculators
              </Link>
            </div>
          </div>
        )}

        {/* Academic Guides & Grading Scales Cluster (SEO & Educational Value) */}
        {isAcademic && (
          <div className="border-t border-slate-100 pt-10 mt-12 space-y-6">
            <div className="flex items-center gap-2">
              <Star size={18} className="text-amber-500 fill-amber-500" />
              <h3 className="font-extrabold text-slate-800 text-base">Grading Scales & Academic Guides</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {academicGuides
                .filter(guide => guide.href !== `/${currentSlug}`)
                .slice(0, 4)
                .map((guide) => (
                  <Link
                    key={guide.href}
                    href={guide.href}
                    className="flex flex-col justify-between p-4 bg-white border border-slate-200 rounded-2xl shadow-xs hover:border-amber-300 hover:shadow-sm transition-all group"
                  >
                    <div>
                      <h4 className="font-bold text-slate-800 text-xs group-hover:text-amber-600 transition-colors">
                        {guide.title} &rarr;
                      </h4>
                      <p className="text-[11px] text-slate-500 font-medium leading-relaxed mt-1 line-clamp-2">
                        {guide.desc}
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
