import Link from "next/link";
import { CheckCircle2, AlertCircle, BookOpen, ExternalLink, Calculator, ShieldCheck } from "lucide-react";

export const LAST_VERIFIED = "3 December 2026";

export const NUST_OFFICIAL_SOURCES = [
  {
    title: "NUST Merit Criteria for Admission on NET Basis",
    url: "https://nust.edu.pk/admissions/undergraduates/merit-criteria-for-admission-on-net-basis/",
    note: "Official 75% NET / 15% HSSC / 10% SSC table, O/A Level 25% final-year footnote, and 'more than 60% marks' note."
  },
  {
    title: "NUST Eligibility Criteria for UG Programmes",
    url: "https://nust.edu.pk/admissions/undergraduates/eligibility-criteria-for-ug-programmes/",
    note: "Minimum 60% aggregate marks each in SSC and HSSC OR equivalent exams (as per IBCC equivalence)."
  },
  {
    title: "NUST Procedure of Admission on the Basis of NET",
    url: "https://nust.edu.pk/admissions/undergraduates/procedure-of-admission-on-the-basis-of-net/",
    note: "Multiple NET attempts policy: best score is picked by the system for merit generation."
  },
  {
    title: "NUST UG Admissions FAQ",
    url: "https://nust.edu.pk/faq-category/ug-admission/",
    note: "Confirms total NET paper structure of 200 MCQs to be attempted in three hours (180 minutes)."
  }
];

export const NUST_AGGREGATE_FAQS = [
  {
    question: "What is the official NUST NET aggregate formula?",
    answer:
      "NUST computes undergraduate merit aggregate on the NET basis using 75% weightage for NUST Entry Test (NET), 15% for HSSC / FSc / A-Level / DAE (including HSSC Part-I if final results are pending), and 10% for SSC / Matric / O-Level equivalence. For O/A Level applicants still in A-Level final year, NUST assigns 75% to NET and 25% to O-Level IBCC equivalence."
  },
  {
    question: "How much does 1 mark in NET add to the NUST aggregate?",
    answer:
      "Each 1 mark out of 200 in the NUST Entry Test adds 0.375 percentage points to your final merit aggregate, because (1 / 200) × 75 = 0.375%. An improvement of 10 marks in NET increases your aggregate by 3.75%."
  },
  {
    question: "What is the minimum SSC and HSSC percentage required for NUST admission?",
    answer:
      "NUST's published pages express the 60% requirement in two slightly different ways: the UG Eligibility Criteria page states 'Minimum 60% aggregate marks each in SSC and HSSC OR equivalent exams (as per IBCC equivalence)', while the NET Merit Criteria page states 'requirement of SSC & HSSC / equivalence qualification with more than 60% marks is mandatory'. Confirm directly with NUST Admissions if you hold exactly 60.00%."
  },
  {
    question: "Can I calculate my NUST aggregate using FSc Part-I marks only?",
    answer:
      "Yes. NUST's NET Merit Criteria table lists 'HSSC (Part-1) / HSSC / A level* / Equivalent / DAE' at 15% weightage. Turn on the 'Final result pending? Enter FSc Part-I marks only' option in the calculator to enter your Part-I obtained marks and Part-I total marks (for example, out of 550, 520, or 510)."
  },
  {
    question: "How is NUST aggregate calculated for O/A Level students in A-Level final year?",
    answer:
      "Per the footnote on NUST's NET Merit Criteria page, O/A Level candidates who are in A-Level final year are assigned 25% weightage to their O-Level equivalence marks (per their IBCC equivalence certificate) alongside 75% weightage for NET. Switch the academic stream in the calculator to 'O/A Level (A-Level Final Year)' to use the 75% NET + 25% O-Level IBCC formula."
  },
  {
    question: "Which NET score is counted if I appear in multiple NET series?",
    answer:
      "According to NUST's Procedure of Admission on the Basis of NET, candidates can appear more than once to improve their score and the best score is picked by the system for merit generation."
  },
  {
    question: "How does the Target NET Score mode work?",
    answer:
      "Target NET Score mode reverses the official NUST weightages. Using your academic contribution (SSC 10% + HSSC 15%, or 25% O-Level IBCC equivalence), it solves for the exact NET score out of 200 needed to reach your desired merit aggregate percentage."
  }
];

export function NustAggregateSeoContent() {
  return (
    <div className="space-y-12 text-slate-700 leading-relaxed">
      {/* Formula Overview & Official Weightage Table */}
      <section className="space-y-5">
        <h2 className="text-2xl font-extrabold text-slate-900">
          NUST NET Aggregate Formula &amp; Weightage Breakdown
        </h2>
        <p className="text-sm sm:text-base text-slate-600">
          The National University of Sciences and Technology (NUST) ranks undergraduate applicants applying on the
          basis of the NUST Entry Test (NET) out of a 100-point merit percentage. The weightage depends on whether your
          higher-secondary result is complete (or FSc Part-I) or you are an O/A Level candidate currently in A-Level
          final year awaiting final IBCC equivalence.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-800">
                <th className="py-3.5 px-4 font-extrabold">Applicant Category</th>
                <th className="py-3.5 px-4 font-extrabold">NET (out of 200)</th>
                <th className="py-3.5 px-4 font-extrabold">HSSC / FSc / A-Level / DAE</th>
                <th className="py-3.5 px-4 font-extrabold">SSC / Matric / O-Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  General NET Track (Matric/FSc, Part-I Pending, DAE, Completed A-Level)
                </td>
                <td className="py-3.5 px-4 font-bold text-amber-700">75%</td>
                <td className="py-3.5 px-4 font-semibold">15%</td>
                <td className="py-3.5 px-4 font-semibold">10%</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  O/A Level Candidates in A-Level Final Year
                </td>
                <td className="py-3.5 px-4 font-bold text-amber-700">75%</td>
                <td className="py-3.5 px-4 text-slate-500">Included in O-Level 25%</td>
                <td className="py-3.5 px-4 font-semibold">25% (O-Level IBCC Equivalence)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
          <p className="font-bold text-slate-900">Standard Merit Equation:</p>
          <p className="font-mono text-xs sm:text-sm text-slate-800 bg-white p-3 rounded-xl border border-slate-200 overflow-x-auto">
            Aggregate (%) = ((NET Score / 200) × 75) + (HSSC % × 0.15) + (SSC % × 0.10)
          </p>
          <p className="font-bold text-slate-900 pt-2">A-Level Final Year Equation:</p>
          <p className="font-mono text-xs sm:text-sm text-slate-800 bg-white p-3 rounded-xl border border-slate-200 overflow-x-auto">
            Aggregate (%) = ((NET Score / 200) × 75) + (O-Level IBCC Equivalence % × 0.25)
          </p>
        </div>
      </section>

      {/* Hand-Worked Example */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Step-by-Step Worked Example (Matric 900/1100, FSc 950/1100, NET 150/200)
        </h2>
        <p className="text-sm sm:text-base text-slate-600">
          Suppose a student scored <strong>900 out of 1100</strong> in Matric (SSC), <strong>950 out of 1100</strong> in
          FSc (HSSC), and <strong>150 out of 200</strong> in NET:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-800">
                <th className="py-3 px-4 font-extrabold">Component</th>
                <th className="py-3 px-4 font-extrabold">Marks</th>
                <th className="py-3 px-4 font-extrabold">Percentage</th>
                <th className="py-3 px-4 font-extrabold">Weightage</th>
                <th className="py-3 px-4 font-extrabold text-right">Merit Contribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Matric / SSC</td>
                <td className="py-3 px-4">900 / 1100</td>
                <td className="py-3 px-4">81.82%</td>
                <td className="py-3 px-4">10%</td>
                <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">8.18%</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">FSc / HSSC</td>
                <td className="py-3 px-4">950 / 1100</td>
                <td className="py-3 px-4">86.36%</td>
                <td className="py-3 px-4">15%</td>
                <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">12.95%</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">NUST Entry Test (NET)</td>
                <td className="py-3 px-4">150 / 200</td>
                <td className="py-3 px-4">75.00%</td>
                <td className="py-3 px-4">75%</td>
                <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">56.25%</td>
              </tr>
              <tr className="bg-amber-50/60 font-extrabold text-slate-900">
                <td className="py-3.5 px-4" colSpan={4}>
                  Total NUST Merit Aggregate
                </td>
                <td className="py-3.5 px-4 text-right font-mono text-amber-700 text-base">77.38%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Special Cases & Eligibility */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-extrabold">
            <BookOpen size={18} className="text-amber-600" />
            <h3>Special Academic Cases</h3>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>FSc Part-I Result Pending:</strong> Enter your Part-I marks (e.g. out of 550 or board total) as
                your 15% HSSC input.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>O/A Level Final Year:</strong> Uses 25% of your IBCC O-Level equivalence certificate percentage
                instead of separate 10% + 15% splits.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Multiple NET Attempts:</strong> NUST picks your best NET score out of 200 across sessions for
                merit generation.
              </span>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-3xl bg-amber-50/40 border border-amber-200/80 space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-extrabold">
            <AlertCircle size={18} className="text-amber-600" />
            <h3>Official 60% Eligibility Wording (Both NUST Pages)</h3>
          </div>
          <p className="text-sm text-slate-700">
            Two official pages on <span className="font-semibold">nust.edu.pk</span> state the 60% rule slightly
            differently, so read both wordings before applying:
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700 list-disc pl-4">
            <li>
              <a
                href="https://nust.edu.pk/admissions/undergraduates/eligibility-criteria-for-ug-programmes/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-800 hover:underline inline-flex items-center gap-1"
              >
                UG Eligibility Criteria <ExternalLink size={12} />
              </a>
              : &ldquo;Minimum 60% aggregate marks each in SSC and HSSC OR equivalent exams (as per IBCC
              equivalence).&rdquo;
            </li>
            <li>
              <a
                href="https://nust.edu.pk/admissions/undergraduates/merit-criteria-for-admission-on-net-basis/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-800 hover:underline inline-flex items-center gap-1"
              >
                NET Merit Criteria <ExternalLink size={12} />
              </a>
              : &ldquo;requirement of SSC &amp; HSSC / equivalence qualification with more than 60% marks is
              mandatory.&rdquo;
            </li>
          </ul>
        </div>
      </section>

      {/* Visible Answer-First FAQs (No FAQPage schema per structured data policy) */}
      <section className="space-y-5">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Frequently Asked Questions About NUST Aggregate
        </h2>
        <div className="space-y-4">
          {NUST_AGGREGATE_FAQS.map((faq) => (
            <article key={faq.question} className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-base">{faq.question}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Internal NUST & Admission Links */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">Related NUST &amp; Admission Calculators</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/nust/ibcc-equivalence-calculator"
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all space-y-1"
          >
            <div className="font-bold text-slate-900 text-sm">NUST IBCC Equivalence &rarr;</div>
            <p className="text-xs text-slate-500">Convert 2021–2026 O/A Level grades to percentage.</p>
          </Link>
          <Link
            href="/nust"
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all space-y-1"
          >
            <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <Calculator size={15} className="text-amber-600" /> NUST Calculators Hub &rarr;
            </div>
            <p className="text-xs text-slate-500">All official NUST merit and academic tools in one place.</p>
          </Link>
          <Link
            href="/gpa-calculator/nust"
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all space-y-1"
          >
            <div className="font-bold text-slate-900 text-sm">NUST GPA Calculator &rarr;</div>
            <p className="text-xs text-slate-500">Compute NUST SGPA and CGPA on the 4.0 grading scale.</p>
          </Link>
          <Link
            href="/merit-calculator"
            className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all space-y-1"
          >
            <div className="font-bold text-slate-900 text-sm">Pakistan Merit Hub &rarr;</div>
            <p className="text-xs text-slate-500">Compare FAST, UET ECAT, COMSATS, and NUST merit rules.</p>
          </Link>
        </div>
      </section>

      {/* Official Sources & Verification Disclaimer */}
      <section className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
            <ShieldCheck size={18} className="text-amber-600" />
            <span>Official Sources Verified from nust.edu.pk</span>
          </div>
          <span className="text-xs font-semibold text-slate-500">Last verified: {LAST_VERIFIED}</span>
        </div>
        <ul className="space-y-2 text-xs text-slate-600">
          {NUST_OFFICIAL_SOURCES.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-slate-800 hover:text-amber-700 hover:underline inline-flex items-center gap-1"
              >
                {source.title} <ExternalLink size={12} />
              </a>{" "}
              &mdash; {source.note}
            </li>
          ))}
        </ul>
        <p className="text-xs font-semibold text-slate-500 pt-2 border-t border-slate-200">
          Final merit is decided by the university. Program-specific subject prerequisites and minimum test score
          thresholds are published separately in each year&apos;s NUST admission prospectus.
        </p>
      </section>
    </div>
  );
}
