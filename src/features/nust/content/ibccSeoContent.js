import Link from "next/link";
import { ShieldCheck, ExternalLink, Calculator, BookOpen, AlertCircle } from "lucide-react";

export const LAST_VERIFIED = "December 2026";

export const IBCC_OFFICIAL_SOURCES = [
  {
    title: "IBCC Conversion For Equivalence (Base Tables & 2021–2026 PDFs)",
    url: "https://ibcc.edu.pk/conversion-for-equivalence/",
    note: "Official A*–E and 9–1 grade conversion rules plus links to all annual O-Level and A-Level A* schedules."
  },
  {
    title: "IBCC Notification IBCC/CF/7-51/2024/409 (Grading 2026, 27 Jul 2026)",
    url: "https://ibcc.edu.pk/equivalence-grading-2026/",
    note: "Confirms 2026 subject-wise A* and Grade 9 equivalent marks for SSC (O-Level) and HSSC (A-Level)."
  },
  {
    title: "IBCC Notification IBCC/EC-176/Imp-05/7-2/2026 (17 Feb 2026)",
    url: "https://ibcc.edu.pk/notification-for-calculation-of-a-level-equivalent-qualification-based-on-compulsory-subjects-of-o-level/",
    note: "Science Group HSSC rule using compulsory O-Level subjects + 3 A-Levels for students completing O-Levels in 2026+."
  },
  {
    title: "IBCC British System (O & A Levels) Requirements",
    url: "https://ibcc.edu.pk/equivalence-intro/british-system/",
    note: "Confirms 8 O-Level subjects (Pakistan) vs 5 O-Level subjects (Overseas/Foreign), minimum passing grade E."
  },
  {
    title: "IBCC Notification IBCC/EC-167(02)/Imp/2021 (13 Sep 2021)",
    url: "https://ibcc.edu.pk/revision-of-conversion-formula/",
    note: "Establishes annual session-wise A*/9 conversion tables from examination session 2021 onwards."
  },
  {
    title: "NUST NET Merit Criteria (O/A Level 25% Final-Year Footnote)",
    url: "https://nust.edu.pk/admissions/undergraduates/merit-criteria-for-admission-on-net-basis/",
    note: "75% NET + 25% O-Level IBCC equivalence for candidates in A-Level final year."
  }
];

export const IBCC_SESSION_LINKS = [
  { year: "2026", oLevel: "https://ibcc.edu.pk/wp-content/uploads/2026/07/O-Level-2026.pdf", aLevel: "https://ibcc.edu.pk/wp-content/uploads/2026/07/A-Levels-2026.pdf" },
  { year: "2025", oLevel: "https://ibcc.edu.pk/wp-content/uploads/2025/10/O-Level-2025.pdf", aLevel: "https://ibcc.edu.pk/wp-content/uploads/2025/06/A-Levels-2025.pdf" },
  { year: "2024", oLevel: "https://ibcc.edu.pk/wp-content/uploads/2025/08/O-Levels-2024.pdf", aLevel: "https://ibcc.edu.pk/wp-content/uploads/2025/06/A-Levels-2024.pdf" },
  { year: "2023", oLevel: "https://ibcc.edu.pk/equivalence/O-Levels.pdf", aLevel: "https://ibcc.edu.pk/equivalence/A-Level-.pdf" },
  { year: "2022", oLevel: "https://ibcc.edu.pk/equivalence/2022-O-Levels.pdf", aLevel: "https://ibcc.edu.pk/equivalence/2022-A-Level.pdf" },
  { year: "2021", oLevel: "https://ibcc.edu.pk/equivalence/2021-O-Levels.pdf", aLevel: "https://ibcc.edu.pk/equivalence/2021-A-Level.pdf" }
];

export const IBCC_FAQS = [
  {
    question: "How does IBCC calculate O-Level equivalence percentage for Pakistani vs overseas students?",
    answer:
      "Per IBCC's British System rules, candidates appearing from Pakistan need 8 O-Level subjects (English, Mathematics, Urdu, Islamiyat, Pakistan Studies, plus 3 electives), giving a raw maximum of 800 marks. Candidates appearing from overseas or holding eligible foreign/dual nationality exemption need 5 O-Level subjects (English, Mathematics, plus 3 electives), giving a raw maximum of 500 marks. Your equivalence percentage equals (Raw Sum / Max Marks) × 100."
  },
  {
    question: "Why do A* and Grade 9 marks change between 2021 and 2026?",
    answer:
      "Under IBCC Notification IBCC/EC-167(02)/Imp/2021 (13 September 2021), A* and IGCSE Grade 9 are no longer assigned a single flat value. IBCC publishes annual subject-wise A*/9 tables for each exam session (for example, O-Level Pakistan Studies shifted from 93 in 2024–2025 to 94 in 2026, while A-Level Mathematics was 95 in 2024 and 94 in 2025–2026). Grades A through E and 8 through 2 remain constant."
  },
  {
    question: "Does this calculator map IGCSE Grade 9 identically to A* across 2021–2026?",
    answer:
      "Yes. On IBCC's Conversion For Equivalence page and Notification IBCC/CF/7-51/2024/409 (27 July 2026), Grade 9 follows the same 'Above 90' session- and subject-wise table as A*. Grades 8 through 2 map to 87, 82, 77, 70, 60, 50, and 40 respectively."
  },
  {
    question: "What changed in IBCC's February 2026 A-Level notification (EC-176)?",
    answer:
      "Notification No. IBCC/EC-176/Imp-05/7-2/2026 (17 February 2026) specifies that HSSC equivalence for Science Groups (Pre-Medical, Pre-Engineering, Computer Science) excludes O-Level elective subjects and uses only compulsory O-Level subjects plus the 3 relevant A-Level science subjects. Per Point 2 of that notice, this applies to students completing IGCSE/GCE O-Levels in session 2026 and A-Levels thereafter—students who finished O-Levels before 2026 continue under the 8+3 (or overseas 5+3) rule."
  },
  {
    question: "How is NUST aggregate calculated if I am in A-Level final year (awaiting results)?",
    answer:
      "Per NUST's NET Merit Criteria footnote, O/A Level candidates in A-Level final year receive 25% weightage for their O-Level IBCC equivalence percentage alongside 75% weightage for NET. Calculate your O-Level IBCC percentage here and click 'Use this percentage in NUST Aggregate Calculator' to apply that 25% stream automatically."
  },
  {
    question: "Does IBCC accept grades F, G, U, or IGCSE 1?",
    answer:
      "No. IBCC requires a minimum passing grade of E (or numeric Grade 2) in each required subject. Grades F, G, U, and 1 are marked 'Not applicable for IBCC Equivalence'."
  }
];

export function NustIbccSeoContent() {
  return (
    <div className="space-y-12 text-slate-700 leading-relaxed">
      {/* Base Grading Table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          IBCC Base Grade-to-Mark Scale (2021 Onwards)
        </h2>
        <p className="text-sm sm:text-base text-slate-600">
          Fixed conversion marks for grades <strong>A–E</strong> and <strong>8–2</strong> stay constant across
          sessions 2021 to 2026, while <strong>A*</strong> and <strong>IGCSE Grade 9</strong> resolve from each
          examination year&apos;s subject-wise IBCC schedule.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-800">
                  <th className="py-3 px-4 font-extrabold">Letter Grade</th>
                  <th className="py-3 px-4 font-extrabold">Pak. Marks (out of 100)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="py-2.5 px-4 font-bold">A*</td><td className="py-2.5 px-4">Session &amp; subject specific (&gt;90)</td></tr>
                <tr><td className="py-2.5 px-4 font-bold">A</td><td className="py-2.5 px-4">85</td></tr>
                <tr><td className="py-2.5 px-4 font-bold">B</td><td className="py-2.5 px-4">75</td></tr>
                <tr><td className="py-2.5 px-4 font-bold">C</td><td className="py-2.5 px-4">65</td></tr>
                <tr><td className="py-2.5 px-4 font-bold">D</td><td className="py-2.5 px-4">55</td></tr>
                <tr><td className="py-2.5 px-4 font-bold">E</td><td className="py-2.5 px-4">45</td></tr>
                <tr><td className="py-2.5 px-4 font-bold text-slate-500">F / G / U</td><td className="py-2.5 px-4 text-slate-500">Not applicable for IBCC Equivalence</td></tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-800">
                  <th className="py-3 px-4 font-extrabold">IGCSE (9–1) Grade</th>
                  <th className="py-3 px-4 font-extrabold">Pak. Marks (out of 100)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="py-2.5 px-4 font-bold">9</td><td className="py-2.5 px-4">Same session/subject table as A* (&gt;90)</td></tr>
                <tr><td className="py-2.5 px-4 font-bold">8 / 7 / 6</td><td className="py-2.5 px-4">87 / 82 / 77</td></tr>
                <tr><td className="py-2.5 px-4 font-bold">5 / 4</td><td className="py-2.5 px-4">70 / 60</td></tr>
                <tr><td className="py-2.5 px-4 font-bold">3 / 2</td><td className="py-2.5 px-4">50 / 40</td></tr>
                <tr><td className="py-2.5 px-4 font-bold text-slate-500">1</td><td className="py-2.5 px-4 text-slate-500">Not applicable for IBCC Equivalence</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Subject-wise A-Star and Grade 9 Tables 2021-2026 */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Official IBCC Subject-Wise A* / Grade 9 Marks (2021–2026)
        </h2>

        <div className="space-y-2">
          <h3 className="text-lg font-bold text-slate-900">GCE O-Level / IGCSE (SSC Equivalence)</h3>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-800">
                  <th className="py-3 px-4 font-extrabold">Subject</th>
                  <th className="py-3 px-3 font-extrabold">2021</th>
                  <th className="py-3 px-3 font-extrabold">2022</th>
                  <th className="py-3 px-3 font-extrabold">2023</th>
                  <th className="py-3 px-3 font-extrabold">2024</th>
                  <th className="py-3 px-3 font-extrabold">2025</th>
                  <th className="py-3 px-3 font-extrabold">2026</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="py-2.5 px-4 font-semibold">English</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">93</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Urdu</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">93</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Pakistan Studies</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3 font-bold text-amber-700">94</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Islamiyat</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3 font-bold text-amber-700">95</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Mathematics</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Physics / Chemistry / Biology</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Computer Science / Studies</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3 font-bold text-amber-700">96</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Other Electives</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-bold text-slate-900">GCE A-Level (HSSC Principal Subjects)</h3>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-800">
                  <th className="py-3 px-4 font-extrabold">Subject</th>
                  <th className="py-3 px-3 font-extrabold">2021</th>
                  <th className="py-3 px-3 font-extrabold">2022</th>
                  <th className="py-3 px-3 font-extrabold">2023</th>
                  <th className="py-3 px-3 font-extrabold">2024</th>
                  <th className="py-3 px-3 font-extrabold">2025</th>
                  <th className="py-3 px-3 font-extrabold">2026</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="py-2.5 px-4 font-semibold">Physics</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">95</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Chemistry</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Biology</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Mathematics</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3 font-bold text-amber-700">95</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Computer Science / Studies</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3 font-bold text-amber-700">94</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">93</td></tr>
                <tr><td className="py-2.5 px-4 font-semibold">Other Elective Principal</td><td className="py-2.5 px-3">93</td><td className="py-2.5 px-3">95</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td><td className="py-2.5 px-3">94</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* EC-176 & Final-Year Rules */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-2.5">
          <div className="flex items-center gap-2 font-extrabold text-slate-900">
            <BookOpen size={18} className="text-amber-600" />
            <h3>O-Level Final-Year Applicants at NUST</h3>
          </div>
          <p className="text-sm text-slate-600">
            Per{" "}
            <a
              href="https://nust.edu.pk/admissions/undergraduates/merit-criteria-for-admission-on-net-basis/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-700 hover:underline"
            >
              NUST NET Merit Criteria
            </a>
            , O/A Level students still in A-Level final year are evaluated on <strong>75% NET + 25% O-Level IBCC equivalence</strong>. Use the O-Level Only track above and send your exact percentage directly to the NUST Aggregate Calculator.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-amber-50/40 border border-amber-200/80 space-y-2.5">
          <div className="flex items-center gap-2 font-extrabold text-slate-900">
            <AlertCircle size={18} className="text-amber-600" />
            <h3>IBCC Feb 2026 A-Level Rule (EC-176)</h3>
          </div>
          <p className="text-sm text-slate-700">
            <a
              href="https://ibcc.edu.pk/notification-for-calculation-of-a-level-equivalent-qualification-based-on-compulsory-subjects-of-o-level/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-800 hover:underline"
            >
              Notification No. IBCC/EC-176/Imp-05/7-2/2026
            </a>{" "}
            explicitly covers <strong>Science Groups (Pre-Medical, Pre-Engineering, Computer Science)</strong> using
            only compulsory O-Level subjects plus 3 core A-Levels, effective for students completing O-Levels in{" "}
            <strong>session 2026 and A-Levels thereafter</strong>. Applicants who completed O-Levels before 2026 keep
            the full 8/5 O-Level + 3 A-Level formula.
          </p>
        </div>
      </section>

      {/* Visible FAQs (No FAQPage schema) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-slate-900">
          Frequently Asked Questions About IBCC Equivalence
        </h2>
        <div className="space-y-3">
          {IBCC_FAQS.map((faq) => (
            <article key={faq.question} className="p-5 rounded-2xl bg-white border border-slate-200 space-y-1.5">
              <h3 className="font-bold text-slate-900 text-base">{faq.question}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Related Links */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">Related NUST &amp; Admission Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/nust/aggregate-calculator" className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all space-y-1">
            <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <Calculator size={15} className="text-amber-600" /> NUST Aggregate Calculator &rarr;
            </div>
            <p className="text-xs text-slate-500">Plug your IBCC equivalence into 75/15/10 or 75/25 NUST merit.</p>
          </Link>
          <Link href="/nust" className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all space-y-1">
            <div className="font-bold text-slate-900 text-sm">NUST Calculators Hub &rarr;</div>
            <p className="text-xs text-slate-500">Access all NUST aggregate, equivalence, and GPA calculators.</p>
          </Link>
          <Link href="/gpa-calculator/nust" className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all space-y-1">
            <div className="font-bold text-slate-900 text-sm">NUST GPA Calculator &rarr;</div>
            <p className="text-xs text-slate-500">Calculate semester SGPA and CGPA on the 4.00 grading scale.</p>
          </Link>
          <Link href="/merit-calculator" className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all space-y-1">
            <div className="font-bold text-slate-900 text-sm">Pakistan Merit Hub &rarr;</div>
            <p className="text-xs text-slate-500">Compare FAST, UET ECAT, COMSATS, and NUST merit rules.</p>
          </Link>
        </div>
      </section>

      {/* Official Sources & Session PDF Links */}
      <section className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
            <ShieldCheck size={18} className="text-amber-600" />
            <span>Official Sources Checked (ibcc.edu.pk &amp; nust.edu.pk)</span>
          </div>
          <span className="text-xs font-semibold text-slate-500">Last verified: {LAST_VERIFIED}</span>
        </div>

        <ul className="space-y-2 text-xs text-slate-600">
          {IBCC_OFFICIAL_SOURCES.map((source) => (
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

        <div className="pt-2 border-t border-slate-200">
          <div className="text-xs font-bold text-slate-800 mb-2">Annual IBCC Session PDFs (2021–2026):</div>
          <div className="flex flex-wrap gap-2 text-xs">
            {IBCC_SESSION_LINKS.map((item) => (
              <span key={item.year} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                <strong className="text-slate-900">{item.year}:</strong>
                <a href={item.oLevel} target="_blank" rel="noopener noreferrer" className="text-amber-700 hover:underline">O-Level PDF</a>
                <span className="text-slate-300">|</span>
                <a href={item.aLevel} target="_blank" rel="noopener noreferrer" className="text-amber-700 hover:underline">A-Level PDF</a>
              </span>
            ))}
          </div>
        </div>

        <p className="text-xs font-semibold text-slate-500 pt-2 border-t border-slate-200">
          Final equivalence and merit are decided by IBCC and the university.
        </p>
      </section>
    </div>
  );
}
