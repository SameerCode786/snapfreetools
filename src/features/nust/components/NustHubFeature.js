import Link from "next/link";
import { Calculator, GraduationCap, ArrowRight, ShieldCheck, ExternalLink, Clock } from "lucide-react";
import { LAST_VERIFIED, NUST_OFFICIAL_SOURCES } from "@/features/nust/content/aggregateSeoContent";

const LIVE_NUST_TOOLS = [
  {
    name: "NUST Aggregate Calculator",
    href: "/nust/aggregate-calculator",
    badge: "NET Merit & Target Score",
    description:
      "Compute NUST NET merit aggregate (75% NET, 15% HSSC, 10% SSC), O/A Level 25% final-year formula, FSc Part-I pending marks, and required Target NET score.",
    cta: "Open Aggregate Calculator",
    icon: Calculator
  },
  {
    name: "NUST GPA & CGPA Calculator",
    href: "/gpa-calculator/nust",
    badge: "4.0 Grading Scale",
    description:
      "Calculate semester SGPA and cumulative CGPA using NUST letter grades and course credit hours on the 4.0 grading scale.",
    cta: "Open NUST GPA Calculator",
    icon: GraduationCap
  }
];

const UPCOMING_NUST_TOOLS = [
  {
    name: "NUST IBCC Equivalence Calculator",
    note: "Planned for PR 2 — convert O-Level and A-Level grades to IBCC raw sum, max marks, and percentage."
  }
];

const NUST_HUB_FAQS = [
  {
    question: "Which calculators are currently live on the NUST Calculators Hub?",
    answer:
      "You can use the NUST Aggregate Calculator (for NET 75/15/10 merit, O/A Level 25% final-year equivalence, FSc Part-I pending marks, and Target NET score planning) and the NUST GPA Calculator on the 4.0 grading scale."
  },
  {
    question: "Are the merit formulas verified from NUST's official website?",
    answer:
      "Yes. All NET weightages and academic eligibility wordings are checked directly against nust.edu.pk undergraduate admission pages, including NET Merit Criteria, UG Eligibility Criteria, NET Admission Procedure, and UG Admissions FAQs."
  },
  {
    question: "Does this hub save or upload my marks to a server?",
    answer:
      "No. Every calculation runs locally inside your browser with no sign-up required."
  }
];

export default function NustHubFeature() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Breadcrumbs matching JSON-LD */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider"
      >
        <Link href="/" className="hover:text-amber-600 transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/calculators" className="hover:text-amber-600 transition-colors">
          Calculators
        </Link>
        <span>/</span>
        <span className="text-slate-800">NUST Calculators</span>
      </nav>

      {/* Hero Intro */}
      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-amber-800 text-xs font-bold">
          <span>National University of Sciences &amp; Technology</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          NUST Calculators Hub
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Dedicated merit, target score, and GPA calculators for NUST applicants and students. Every admission weightage
          is checked against official pages on <span className="font-semibold text-slate-800">nust.edu.pk</span> so
          you can plan your NET score and track academic progress cleanly in your browser.
        </p>
      </header>

      {/* Live Tool Cards */}
      <section aria-label="Live NUST Tools" className="space-y-5">
        <h2 className="text-xl font-extrabold text-slate-900">Available NUST Calculators</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LIVE_NUST_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="group p-6 rounded-3xl bg-white border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors">
                      <Icon size={22} />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-amber-700 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{tool.description}</p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 group-hover:gap-2.5 transition-all">
                  <span>{tool.cta}</span>
                  <ArrowRight size={16} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Upcoming / Planned */}
      <section className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-500">
          <Clock size={14} className="text-amber-600" />
          <span>Upcoming in NUST Category</span>
        </div>
        {UPCOMING_NUST_TOOLS.map((item) => (
          <p key={item.name} className="text-sm text-slate-700">
            <strong className="text-slate-900">{item.name}:</strong> {item.note}
          </p>
        ))}
      </section>

      {/* Quick Comparison / Weightage Summary */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">NUST NET Weightage At a Glance</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-800">
                <th className="py-3 px-4 font-extrabold">Admission Stream</th>
                <th className="py-3 px-4 font-extrabold">NET Weight</th>
                <th className="py-3 px-4 font-extrabold">HSSC / Part-I</th>
                <th className="py-3 px-4 font-extrabold">SSC / O-Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">General NET (Matric / FSc / DAE / Completed A-Level)</td>
                <td className="py-3 px-4 font-bold text-amber-700">75%</td>
                <td className="py-3 px-4">15%</td>
                <td className="py-3 px-4">10%</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">O/A Level Candidates in A-Level Final Year</td>
                <td className="py-3 px-4 font-bold text-amber-700">75%</td>
                <td className="py-3 px-4 text-slate-500">Excluded until final result</td>
                <td className="py-3 px-4">25% (IBCC O-Level)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Visible FAQs */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {NUST_HUB_FAQS.map((faq) => (
            <article key={faq.question} className="p-5 rounded-2xl bg-white border border-slate-200 space-y-1.5">
              <h3 className="font-bold text-slate-900 text-base">{faq.question}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Related Links */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">More University &amp; Academic Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/merit-calculator"
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all space-y-1"
          >
            <div className="font-bold text-slate-900 text-sm">Pakistan University Merit Hub &rarr;</div>
            <p className="text-xs text-slate-500">Compare FAST, UET ECAT, COMSATS, and NUST formulas.</p>
          </Link>
          <Link
            href="/admission-calculator"
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all space-y-1"
          >
            <div className="font-bold text-slate-900 text-sm">Custom Admission Planner &rarr;</div>
            <p className="text-xs text-slate-500">Set custom weights and solve target test scores.</p>
          </Link>
          <Link
            href="/calculators"
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all space-y-1"
          >
            <div className="font-bold text-slate-900 text-sm">All Calculators &rarr;</div>
            <p className="text-xs text-slate-500">Explore GPA, CGPA, credit hour, and financial calculators.</p>
          </Link>
        </div>
      </section>

      {/* Official Sources & Disclaimer */}
      <section className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
            <ShieldCheck size={18} className="text-amber-600" />
            <span>Official Sources Checked</span>
          </div>
          <span className="text-xs font-semibold text-slate-500">Last verified: {LAST_VERIFIED}</span>
        </div>
        <ul className="space-y-1.5 text-xs text-slate-600">
          {NUST_OFFICIAL_SOURCES.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-slate-800 hover:text-amber-700 hover:underline inline-flex items-center gap-1"
              >
                {source.title} <ExternalLink size={12} />
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs font-semibold text-slate-500 pt-2 border-t border-slate-200">
          Final merit is decided by the university.
        </p>
      </section>
    </div>
  );
}
