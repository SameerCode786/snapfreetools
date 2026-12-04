import Link from "next/link";
import { ShieldCheck, ExternalLink, Calculator, BookOpen, AlertCircle } from "lucide-react";
import { getAStarTableCell } from "@/features/nust/utils/ibccEquivalenceEngine";

export const LAST_VERIFIED = "December 2026";

export const IBCC_SESSION_PDFS = [
  {
    year: "2021",
    oLevel: "https://ibcc.edu.pk/equivalence/2021-O-Levels.pdf",
    aLevel: "https://ibcc.edu.pk/equivalence/2021-A-Level.pdf"
  },
  {
    year: "2022",
    oLevel: "https://ibcc.edu.pk/equivalence/2022-O-Levels.pdf",
    aLevel: "https://ibcc.edu.pk/equivalence/2022-A-Level.pdf"
  },
  {
    year: "2023",
    oLevel: "https://ibcc.edu.pk/equivalence/O-Levels.pdf",
    aLevel: "https://ibcc.edu.pk/equivalence/A-Level-.pdf"
  },
  {
    year: "2024",
    oLevel: "https://ibcc.edu.pk/wp-content/uploads/2025/08/O-Levels-2024.pdf",
    aLevel: "https://ibcc.edu.pk/wp-content/uploads/2025/06/A-Levels-2024.pdf"
  },
  {
    year: "2025",
    oLevel: "https://ibcc.edu.pk/wp-content/uploads/2025/10/O-Level-2025.pdf",
    aLevel: "https://ibcc.edu.pk/wp-content/uploads/2025/06/A-Levels-2025.pdf"
  },
  {
    year: "2026",
    oLevel: "https://ibcc.edu.pk/wp-content/uploads/2026/07/O-Level-2026.pdf",
    aLevel: "https://ibcc.edu.pk/wp-content/uploads/2026/07/A-Levels-2026.pdf"
  }
];

const OLEVEL_TABLE_ROWS = [
  { key: "english", label: "English" },
  { key: "urdu", label: "Urdu" },
  { key: "pak_studies", label: "Pakistan Studies" },
  { key: "islamiyat", label: "Islamiyat" },
  { key: "math", label: "Mathematics" },
  { key: "physics", label: "Physics" },
  { key: "chemistry", label: "Chemistry" },
  { key: "biology", label: "Biology" },
  { key: "computer", label: "Computer Science / Studies" },
  { key: "other", label: "Other Electives" }
];

const ALEVEL_TABLE_ROWS = [
  { key: "physics", label: "Physics" },
  { key: "chemistry", label: "Chemistry" },
  { key: "biology", label: "Biology" },
  { key: "math", label: "Mathematics" },
  { key: "computer", label: "Computer Science / Studies" },
  { key: "english", label: "English / Urdu / Pak Studies / Islamiyat" },
  { key: "other", label: "Other Principal Electives" }
];

export const IBCC_CONVERSION_SOURCES = [
  {
    title: "IBCC Conversion For Equivalence (Base Grade Tables & Session PDFs)",
    url: "https://ibcc.edu.pk/conversion-for-equivalence/",
    note: "Base A*–E and 9–1 conversion tables plus links to all annual O-Level and A-Level PDF schedules."
  },
  {
    title: "IBCC British System (O & A Levels) Requirements",
    url: "https://ibcc.edu.pk/equivalence-intro/british-system/",
    note: "Subject counts: 8 O-Level subjects (Pakistan) vs 5 O-Level subjects (Overseas/Foreign), minimum passing grade E."
  },
  {
    title: "IBCC Notification IBCC/CF/7-51/2024/409 (27 Jul 2026)",
    url: "https://ibcc.edu.pk/equivalence-grading-2026/",
    note: "Public notice publishing 2026 subject-wise A* and Grade 9 marks for SSC and HSSC."
  },
  {
    title: "IBCC Notification IBCC/EC-176/Imp-05/7-2/2026 (17 Feb 2026)",
    url: "https://ibcc.edu.pk/notification-for-calculation-of-a-level-equivalent-qualification-based-on-compulsory-subjects-of-o-level/",
    note: "Notification covering HSSC Science Groups (compulsory O-Levels + 3 A-Levels) for O-Level session 2026 and later."
  },
  {
    title: "IBCC Notification IBCC/EC-167(02)/Imp/2021 (13 Sep 2021)",
    url: "https://ibcc.edu.pk/revision-of-conversion-formula/",
    note: "Notification revising A*/9 conversion to annual session-wise subject tables from 2021 onwards."
  },
  {
    title: "NUST NET Merit Criteria (O/A Level 25% Final-Year Footnote)",
    url: "https://nust.edu.pk/admissions/undergraduates/merit-criteria-for-admission-on-net-basis/",
    note: "75% NET + 25% O-Level IBCC equivalence for candidates in A-Level final year."
  }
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
      "Under IBCC Notification IBCC/EC-167(02)/Imp/2021 (13 September 2021), A* and IGCSE Grade 9 follow annual subject-wise schedules (for example, O-Level Pakistan Studies changed from 93 in 2024–2025 to 94 in 2026, while A-Level Mathematics was 95 in 2024 and 94 in 2025–2026). Fixed grades A through E and 8 through 2 stay constant."
  },
  {
    question: "Does this calculator map IGCSE Grade 9 identically to A* across 2021–2026?",
    answer:
      "Yes. On IBCC's Conversion For Equivalence page and Notice IBCC/CF/7-51/2024/409 (27 July 2026), Grade 9 follows the same 'Above 90' subject-wise table as A*. Grades 8 through 2 map to 87, 82, 77, 70, 60, 50, and 40 respectively."
  },
  {
    question: "What does IBCC Notification EC-176 (17 February 2026) cover?",
    answer:
      "Notification No. IBCC/EC-176/Imp-05/7-2/2026 applies specifically to HSSC Science Groups (Pre-Medical, Pre-Engineering, Computer Science) for students completing O-Levels in session 2026 and A-Levels thereafter, using compulsory O-Level subjects plus 3 A-Level core science subjects. For Humanities or other non-science groups under EC-176, confirm with IBCC."
  },
  {
    question: "How is NUST aggregate calculated if I am in A-Level final year (awaiting results)?",
    answer:
      "Per NUST's NET Merit Criteria footnote, O/A Level candidates in A-Level final year receive 25% weightage for their O-Level IBCC equivalence percentage alongside 75% weightage for NET. Calculate your O-Level percentage here and use the 'Use this percentage' link to send it into the NUST Aggregate Calculator."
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
          examination year&apos;s subject-wise IBCC conversion PDF.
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

      {/* Code-Driven A* / Grade 9 Tables with Direct PDF URLs per Session */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-slate-900">
            IBCC A* / Grade 9 Marks Used by This Calculator (2021–2026)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Every value below reads directly from the calculator engine. Each column header links to the IBCC
            session PDF on <span className="font-semibold">ibcc.edu.pk</span>; unavailable or NA entries show{" "}
            <strong>Check IBCC</strong>.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-bold text-slate-900">GCE O-Level / IGCSE (SSC Equivalence)</h3>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-800">
                  <th className="py-3 px-4 font-extrabold">Subject</th>
                  {IBCC_SESSION_PDFS.map((s) => (
                    <th key={s.year} className="py-3 px-3 font-extrabold whitespace-nowrap">
                      <div>{s.year}</div>
                      <a
                        href={s.oLevel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-semibold text-amber-700 hover:underline inline-flex items-center gap-0.5"
                      >
                        PDF <ExternalLink size={10} />
                      </a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {OLEVEL_TABLE_ROWS.map((row) => (
                  <tr key={row.key}>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{row.label}</td>
                    {IBCC_SESSION_PDFS.map((s) => {
                      const val = getAStarTableCell("olevel", s.year, row.key);
                      return (
                        <td
                          key={s.year}
                          className={`py-2.5 px-3 ${val === "Check IBCC" ? "text-amber-700 font-semibold text-xs" : ""}`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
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
                  {IBCC_SESSION_PDFS.map((s) => (
                    <th key={s.year} className="py-3 px-3 font-extrabold whitespace-nowrap">
                      <div>{s.year}</div>
                      <a
                        href={s.aLevel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-semibold text-amber-700 hover:underline inline-flex items-center gap-0.5"
                      >
                        PDF <ExternalLink size={10} />
                      </a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ALEVEL_TABLE_ROWS.map((row) => (
                  <tr key={row.key}>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{row.label}</td>
                    {IBCC_SESSION_PDFS.map((s) => {
                      const val = getAStarTableCell("alevel", s.year, row.key);
                      return (
                        <td
                          key={s.year}
                          className={`py-2.5 px-3 ${val === "Check IBCC" ? "text-amber-700 font-semibold text-xs" : ""}`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* EC-176 Notification & Final-Year Rules */}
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
            , O/A Level students still in A-Level final year are evaluated on <strong>75% NET + 25% O-Level IBCC equivalence</strong>. Use the O-Level Only track above and click <strong>Use this percentage</strong> to pre-fill the NUST Aggregate Calculator.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-amber-50/40 border border-amber-200/80 space-y-2.5">
          <div className="flex items-center gap-2 font-extrabold text-slate-900">
            <AlertCircle size={18} className="text-amber-600" />
            <h3>IBCC Feb 2026 Notice (EC-176 — Science Groups Only)</h3>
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
            covers <strong>Science Groups only (Pre-Medical, Pre-Engineering, Computer Science)</strong> using
            compulsory O-Level subjects plus 3 core A-Levels, effective for students completing O-Levels in{" "}
            <strong>session 2026 and A-Levels thereafter</strong>. For Humanities, Commerce, or other non-science groups,{" "}
            <strong>confirm with IBCC</strong>.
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

      {/* Sources & Session PDF Links */}
      <section className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-extrabold text-slate-900 text-sm">
            <ShieldCheck size={18} className="text-amber-600" />
            <span>IBCC &amp; NUST Sources Checked (ibcc.edu.pk &amp; nust.edu.pk)</span>
          </div>
          <span className="text-xs font-semibold text-slate-500">Last verified: {LAST_VERIFIED}</span>
        </div>

        <ul className="space-y-2 text-xs text-slate-600">
          {IBCC_CONVERSION_SOURCES.map((source) => (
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
          Final equivalence and merit are decided by IBCC and the university.
        </p>
      </section>
    </div>
  );
}
