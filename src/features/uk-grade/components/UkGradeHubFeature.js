import Link from "next/link";
import { ArrowRight, Award, GraduationCap, ShieldCheck } from "lucide-react";

const UK_TOOLS = [
  {
    title: "UCAS Tariff Points Calculator",
    href: "/uk-grade/ucas-points-calculator",
    badge: "A-Level & AS-Level",
    description:
      "Calculate your indicative UCAS Tariff points for A-level and AS-level grades, with automatic duplicate-subject handling.",
    cta: "Open UCAS Calculator",
  },
  {
    title: "UK Degree Classification Calculator",
    href: "/uk-grade/degree-classification-calculator",
    badge: "First, 2:1, 2:2, 3rd",
    description:
      "Estimate your UK Honours degree classification using selectable Year 2 and Year 3 weightings (33/67, 1/3 & 2/3, 50/50, 40/60, or custom).",
    cta: "Open Degree Calculator",
  },
];

export default function UkGradeHubFeature() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
        <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/calculators" className="hover:text-amber-600 transition-colors">Calculators</Link>
        <span>/</span>
        <span className="text-slate-800">UK Grade &amp; UCAS</span>
      </nav>

      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-amber-800 text-xs font-bold">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>UK Sixth Form &amp; University Admissions</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          UK University Grade &amp; UCAS Calculators
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Free, browser-based calculators for UK students. Convert A-level and AS-level grades into UCAS Tariff points, or estimate your UK Honours degree classification using your university&apos;s year weightings.
        </p>
      </header>

      <section aria-label="UK Grade Tools" className="space-y-5">
        <h2 className="text-xl font-extrabold text-slate-900">Available UK Calculators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {UK_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group p-6 rounded-3xl bg-white border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                    {tool.badge}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-amber-700 transition-colors">
                  {tool.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{tool.description}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 group-hover:gap-2.5 transition-all">
                <span>{tool.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-3 text-xs sm:text-sm text-slate-600">
        <div className="flex items-center gap-2 font-bold text-slate-800">
          <ShieldCheck className="w-4 h-4 text-amber-600" />
          <span>Sources &amp; Disclaimer (Last verified: December 2026)</span>
        </div>
        <p>
          UCAS Tariff points follow the{" "}
          <a href="https://www.ucas.com/applying/before-you-apply/what-and-where-to-study/entry-requirements/calculate-your-ucas-tariff-points" target="_blank" rel="noopener noreferrer" className="text-amber-700 font-semibold hover:underline">
            UCAS Tariff tables
          </a>
          . Degree classification bands (70/60/50/40) are commonly used across UK universities; each university&apos;s own academic regulations decide final classification and rounding.
        </p>
      </section>
    </div>
  );
}
