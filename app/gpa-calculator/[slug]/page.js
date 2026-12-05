import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/seo/structured-data";
import { getSoftwareApplicationSchema, getFAQSchema } from "@/features/student-hub/utils/schemaMappers";
import GPACalculatorFeature from "@/features/student-hub/calculators/gpa";
import GeoAnswerCard from "@/features/student-hub/shared/components/GeoAnswerCard";
import { GRADE_SCALES } from "@/features/student-hub/shared/constants/gradeScales";
import { BookOpen, ExternalLink, GraduationCap } from "lucide-react";

// Dynamic configuration mapping for each university route slug
const UNIVERSITY_CONTENT = {
  fast: {
    title: "FAST GPA Calculator & Official Grading Scale | SnapFreeTools",
    h1: "FAST GPA Calculator",
    subheading: "Compute your FAST-NUCES semester GPA (SGPA) and cumulative GPA (CGPA) with the official 4.00 grade point scale.",
    description: "Calculate your FAST NUCES SGPA and CGPA using the official 4.00 grading scale (BS & BBA). Includes credit-weighted formula, warning rules, and FAQs.",
    faqs: [
      {
        question: "What is the official FAST-NUCES GPA grading scale?",
        answer: "Under Section 6 of the FAST-NUCES Academic Rules & Regulations (BS & BBA programs), letter grades map to grade points on a 4.00 scale: A+ = 4.00, A = 4.00, A- = 3.67, B+ = 3.33, B = 3.00, B- = 2.67, C+ = 2.33, C = 2.00, C- = 1.67, D+ = 1.33, D = 1.00, and F = 0.00. MS/MBA and PhD programs use different letter-grade tables."
      },
      {
        question: "How is GPA calculated at FAST-NUCES?",
        answer: "Under Section 7 of the FAST-NUCES Academic Rules & Regulations, SGPA is the weighted average of grade points earned in a semester, where the weights are the ratio of course credit hours to total credit hours taken. For repeated courses, only the most recent grade points are used (even if they are less than earlier attempts)."
      },
      {
        question: "What is the minimum CGPA to avoid academic warning at FAST?",
        answer: "Under Section 11 of the FAST-NUCES Academic Rules & Regulations, the minimum CGPA required to avoid academic warning is 2.00 for BS/BBA programs, 2.50 for MS/MBA programs, and 3.00 for PhD programs. If the Warning Count becomes three, admission of the student in the University is closed."
      },
      {
        question: "Does FAST publish a CGPA to percentage formula?",
        answer: "In the FAST-NUCES Academic Rules and Regulations we reviewed, we did not find a CGPA to percentage conversion formula. Students needing an official percentage equivalence should contact the FAST-NUCES examination branch."
      }
    ]
  },
  nust: {
    title: "NUST GPA Calculator & Grading Scale | SnapFreeTools",
    h1: "NUST GPA Calculator",
    subheading: "Calculate your NUST semester and cumulative GPA using the 4.00 grade point scale (Fall 2026 Handbooks).",
    description: "Calculate your NUST SGPA and CGPA using the 4.00 grading scale from the Fall 2026 Student Handbooks. Includes school CGPA minimums, probation rules, and FAQs.",
    faqs: [
      {
        question: "What grading scale does NUST use?",
        answer: "NUST grades coursework on a 4.00 scale: A = 4.00, B+ = 3.50, B = 3.00, C+ = 2.50, C = 2.00, D+ = 1.50 (UG only), D = 1.00 (UG only), and F = 0.00. Postgraduate courses require at least a C (2.00) to earn credit, while XF (0.00) is awarded for attendance below 75%."
      },
      {
        question: "Does NUST use relative or absolute grading?",
        answer: "Most NUST undergraduate and postgraduate programmes use a relative grading system on a 1.00 to 4.00 scale. The exception is SADA (Industrial Design and Architecture), which uses an absolute percentage-based grading scale."
      },
      {
        question: "What CGPA is required to graduate at NUST?",
        answer: "Minimum graduation CGPA is 2.00 for general undergraduate programmes and SADA, 2.50 for NBS and S3H undergraduate programmes, 3.00 for Masters, MBA, EMBA, and MPhil programmes, and 3.50 for PhD coursework."
      },
      {
        question: "When is a NUST student placed on academic probation?",
        answer: "Undergraduate students are placed on probation if their CGPA falls below 2.00 (below 2.50 for NBS and S3H), excluding the first semester. Masters students face probation when CGPA is below 3.00 (above the 2.00 or 2.50 withdrawal floor)."
      },
      {
        question: "Does NUST publish a CGPA to percentage formula?",
        answer: "Neither the Fall 2026 Undergraduate nor Postgraduate Student Handbook publishes a CGPA-to-percentage conversion formula. Students who need an official percentage equivalence should contact the NUST Examination Directorate."
      }
    ]
  },
  comsats: {
    title: "COMSATS GPA Calculator - Calculate COMSATS GPA Online",
    h1: "COMSATS GPA Calculator",
    subheading: "Calculate your COMSATS semester GPA using a preset 4.00 grading scale.",
    description: "Calculate your semester GPA for COMSATS University Islamabad using a preset 4.00 scale. Confirm your campus grading table with your examination branch.",
    faqs: [
      {
        question: "What is the COMSATS GPA scale?",
        answer: "The scale used in this calculator (not verified against a university-wide COMSATS regulation) maps letter grades as follows: A=4.0, A-=3.7, B+=3.4, B=3.0, B-=2.7, C+=2.4, C=2.0, C-=1.7, D=1.0, F=0.0. Students should confirm the grading table with their campus examination branch."
      }
    ]
  },
  uet: {
    title: "UET GPA Calculator & Grading Scale | SnapFreeTools",
    h1: "UET GPA Calculator",
    subheading: "Calculate your UET Lahore semester GPA (SGPA) and cumulative GPA (CGPA) on the 4.00 grading scale (UG Prospectus 2021).",
    description: "Calculate your UET Lahore SGPA and CGPA using the 4.00 grading scale (UG Prospectus 2021). Includes repetition, probation, and graduation CGPA rules.",
    faqs: [
      {
        question: "What grading scale does UET Lahore use?",
        answer: "Under Section 10.0 (Page 169) of the UET Lahore Undergraduate Prospectus 2021, letter grades map to grade points on a 4.0 scale: A+ = 4.0, A = 4.0, A- = 3.7, B+ = 3.3, B = 3.0, B- = 2.7, C+ = 2.3, C = 2.0, C- = 1.7, D+ = 1.3, D = 1.0, and F = 0. Confirm current rules directly with UET."
      },
      {
        question: "What is the minimum CGPA to graduate from UET Lahore?",
        answer: "Under Section 16.0(b) (Page 171) of the UET Lahore Undergraduate Prospectus 2021: \"Students shall qualify for the award of undergraduate degree if they earn a minimum CGPA of 2.0 and they satisfy the following conditions\" (the conditions include completing compulsory subjects, repeated electives, and the prescribed credit hours). For 18-year M.Sc./M.Phil. degrees, the PG Rules (Section 16.0(b), Page 8) specify a minimum CGPA of 2.5."
      },
      {
        question: "When is a UET student placed on academic probation?",
        answer: "Under Section 14.1 (Page 170) of the UET Lahore Undergraduate Prospectus 2021: \"A student will be placed on academic probation if his CGPA falls below 2.0 after any semester.\" Confirm current rules directly with UET."
      },
      {
        question: "How does repeating a course affect CGPA at UET Lahore?",
        answer: "Under Section 13.0(c) (Page 170) of the UET Lahore Undergraduate Prospectus 2021: \"In case of repetition of a subject, the new grade earned shall replace the previous grade, whether high or low in calculation of CGPA.\""
      }
    ]
  },
  lums: {
    title: "LUMS GPA Calculator - Calculate LUMS GPA Online Free",
    h1: "LUMS GPA Calculator",
    description: "Online GPA calculator for Lahore University of Management Sciences (LUMS) students. Calculate your GPA using the LUMS letter-grade point system (Student Handbook 2024–2025, Section 21.2).",
    faqs: [
      {
        question: "What grading scale does LUMS use?",
        answer: "According to Section 21.2 of the LUMS Student Handbook 2024–2025, undergraduate grades map to grade points on a 4.00 scale: A+ = 4.0, A = 4.0, A- = 3.7, B+ = 3.3, B = 3.0, B- = 2.7, C+ = 2.3, C = 2.0, C- = 1.7, D = 1.0, F = 0.0. There is no D+ or D- in this table. Graduate programmes may use different scales; confirm with LUMS."
      },
      {
        question: "What is a good GPA at LUMS?",
        answer: "A GPA of 3.50 or above is considered excellent and typically qualifies undergraduate students for the Dean's Honor List at LUMS."
      }
    ]
  },
  pakistan: {
    title: "GPA Calculator Pakistan - HEC GPA Calculator Online",
    h1: "GPA Calculator Pakistan",
    description: "Calculate your academic GPA using the official Higher Education Commission (HEC) Pakistan standard grading scale online.",
    faqs: [
      {
        question: "What is the HEC GPA scale in Pakistan?",
        answer: "The Higher Education Commission (HEC) Pakistan standardized scale maps: A=4.0, A-=3.67, B+=3.33, B=3.0, B-=2.67, C+=2.33, C=2.0, C-=1.67, D+=1.30, D=1.00, F=0.00."
      },
      {
        question: "Why is HEC standard GPA important?",
        answer: "The HEC scale is used as a benchmark for equivalence certificates and national scholarship qualification processes inside Pakistan."
      }
    ]
  }
};

function buildMergedGraphSchema(slug, content, scale) {
  const pageUrl = `https://www.snapfreetools.com/gpa-calculator/${slug}`;
  const dateModified = slug === "nust" ? "2026-12-05" : (slug === "uet" ? "2026-11-27" : "2026-11-25");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        "url": pageUrl,
        "name": content.title,
        "description": content.description,
        "inLanguage": "en-US",
        "dateModified": dateModified,
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://www.snapfreetools.com/#website",
          "name": "SnapFreeTools",
          "url": "https://www.snapfreetools.com"
        }
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#app`,
        "name": content.h1,
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "Web",
        "url": pageUrl,
        "description": content.description,
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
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
            "name": content.h1,
            "item": pageUrl
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        "mainEntity": content.faqs.map(f => ({
          "@type": "Question",
          "name": f.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.answer
          }
        }))
      }
    ]
  };
}

function buildFastSeoContent(scale) {
  const gradeEntries = Object.entries(scale.grades);
  const fastPdfUrl = "https://www.nu.edu.pk/Admissions/ProspectusUpload/Academic%20Rules%20and%20Regulations.pdf";

  return (
    <div className="space-y-8">
      {/* Quick Answer Block */}
      <GeoAnswerCard
        question="What is the official FAST-NUCES GPA grading scale?"
        answer="Under Section 6 of the FAST-NUCES Academic Rules & Regulations (BS & BBA programs), grades map on a 4.00 scale: A+ = 4.00, A = 4.00, A- = 3.67, B+ = 3.33, B = 3.00, B- = 2.67, C+ = 2.33, C = 2.00, C- = 1.67, D+ = 1.33, D = 1.00, and F = 0.00. MS/MBA and PhD programs use different tables."
      />

      {/* Scale Table (from GRADE_SCALES.fast) */}
      <article className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5 text-slate-700 leading-relaxed text-sm md:text-base">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-2xl font-bold text-slate-900">
            FAST GPA Grading Scale (BS &amp; BBA Programs)
          </h2>
          <span className="text-xs text-slate-400 font-medium">
            Last reviewed: 25 November 2026
          </span>
        </div>
        <p className="text-xs md:text-sm text-slate-600">
          The table below is generated directly from the calculator&apos;s <span className="font-mono text-xs">GRADE_SCALES.fast</span> constant based on Section 6 (Page 1) of the{" "}
          <a href={fastPdfUrl} target="_blank" rel="noopener noreferrer" className="text-amber-600 font-semibold hover:underline inline-flex items-center gap-1">
            FAST-NUCES Academic Rules &amp; Regulations PDF <ExternalLink className="w-3.5 h-3.5" />
          </a>.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase tracking-wider text-[11px]">
                <th className="p-3">Letter Grade (BS &amp; BBA)</th>
                <th className="p-3">Grade Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {gradeEntries.map(([grade, pts]) => (
                <tr key={grade} className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-800">{grade}</td>
                  <td className="p-3 font-mono text-amber-700 font-semibold">{pts.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-slate-500">
          Note: <strong>FA</strong> carries <strong>0.00</strong> points (<em>&ldquo;Fail (attendance shortage)&rdquo;</em>). Section 6 also states: <em>&ldquo;I and W grades are not used in computing GPA.&rdquo;</em> MS/MBA and PhD programs use different letter-grade tables under Section 6.
        </p>
      </article>

      {/* Formula & Verified Rules */}
      <article className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5 text-slate-700 leading-relaxed text-sm md:text-base">
        <h2 className="text-2xl font-bold text-slate-900">
          FAST SGPA &amp; CGPA Calculation Rules
        </h2>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 font-mono text-xs md:text-sm text-slate-800">
          GPA = &Sigma; (Course Credit Hours &times; Grade Points) / &Sigma; Total Credit Hours
        </div>
        <p>
          Under Section 7 (Pages 1–2) of the FAST-NUCES Academic Rules &amp; Regulations, <em>&ldquo;SGPA is the weighted average of grade points earned in a semester. The weights are taken as the ratio of course credit hours to the total credit hours taken by the student in the semester.&rdquo;</em>
        </p>
        <ul className="space-y-2 list-disc list-inside text-slate-600 text-xs md:text-sm">
          <li>
            <strong>Repeating Courses (Section 7):</strong> <em>&ldquo;For repeat courses, only the most recent grade points are used (even if they are less than the earlier attempts).&rdquo;</em>
          </li>
          <li>
            <strong>Academic Warning / Probation (Section 11, Page 2):</strong> Minimum CGPA required to avoid academic warning is <strong>2.00</strong> (BS/BBA), <strong>2.50</strong> (MS/MBA), and <strong>3.00</strong> (PhD). <em>&ldquo;If the Warning Count becomes three, admission of the student in the University is closed.&rdquo;</em>
          </li>
        </ul>
      </article>

      {/* Sources & Internal Links */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 text-base md:text-lg flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-600" />
          Sources &amp; References
        </h3>
        <ul className="text-xs md:text-sm text-slate-600 space-y-2 list-disc list-inside">
          <li>
            <strong>FAST-NUCES Academic Rules &amp; Regulations (Prospectus 2026, Pages 217–218):</strong> Sections 6, 7, and 11 (
            <a href={fastPdfUrl} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">
              Official FAST Rules PDF
            </a>
            ).
          </li>
        </ul>
        <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs font-semibold">
          <Link href="/merit-calculator/fast" className="text-amber-600 hover:underline">FAST Merit Calculator &rarr;</Link>
          <Link href="/gpa-calculator/pakistan" className="text-amber-600 hover:underline">Pakistan University Calculators &rarr;</Link>
          <Link href="/cgpa-calculator" className="text-amber-600 hover:underline">CGPA Calculator &rarr;</Link>
          <Link href="/cgpa-to-percentage-formula" className="text-amber-600 hover:underline">CGPA to Percentage Formula &rarr;</Link>
        </div>
      </div>
    </div>
  );
}

function buildNustSeoContent(scale) {
  const gradeEntries = Object.entries(scale.grades);
  const ugHandbookUrl = "https://nust.edu.pk/wp-content/uploads/2020/03/UG-Student-Handbook-2026-28.10.2026.pdf";
  const pgHandbookUrl = "https://nust.edu.pk/wp-content/uploads/2020/03/PG-Student-Handbook-2026-28.10.2026.pdf";
  const handbooksPortalUrl = "https://nust.edu.pk/downloads/student-handbooks/";

  return (
    <div className="space-y-8">
      {/* Quick Answer Block */}
      <GeoAnswerCard
        question="What is the NUST GPA grading scale?"
        answer="Under the NUST Fall 2026 Student Handbooks (28 Oct 2026), grades map on a 4.00 scale: A = 4.00, B+ = 3.50, B = 3.00, C+ = 2.50, C = 2.00, D+ = 1.50 (UG only), D = 1.00 (UG only), and F / XF = 0.00. Minimum graduation CGPA is 2.00 (general UG & SADA), 2.50 (NBS & S3H UG), 3.00 (Masters/MBA/EMBA/MPhil), and 3.50 (PhD)."
      />

      {/* Scale Table (from GRADE_SCALES.nust) */}
      <article className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5 text-slate-700 leading-relaxed text-sm md:text-base">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-2xl font-bold text-slate-900">
            NUST GPA Grading Scale (Fall 2026 Handbooks)
          </h2>
          <span className="text-xs text-slate-400 font-medium">
            Last reviewed: 5 December 2026 (Fall 2026 entry, 28 Oct 2026)
          </span>
        </div>
        <p className="text-xs md:text-sm text-slate-600">
          The table below is generated from the calculator&apos;s <span className="font-mono text-xs">GRADE_SCALES.nust</span> constant based on the{" "}
          <a href={ugHandbookUrl} target="_blank" rel="noopener noreferrer" className="text-amber-600 font-semibold hover:underline inline-flex items-center gap-1">
            NUST UG Student Handbook (Fall 2026, 28 Oct 2026) <ExternalLink className="w-3.5 h-3.5" />
          </a>{" "}
          and{" "}
          <a href={pgHandbookUrl} target="_blank" rel="noopener noreferrer" className="text-amber-600 font-semibold hover:underline inline-flex items-center gap-1">
            NUST PG Student Handbook (Fall 2026, 28 Oct 2026) <ExternalLink className="w-3.5 h-3.5" />
          </a>.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase tracking-wider text-[11px]">
                <th className="p-3">Letter Grade</th>
                <th className="p-3">Grade Points</th>
                <th className="p-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {gradeEntries.map(([grade, pts]) => (
                <tr key={grade} className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-800">{grade}</td>
                  <td className="p-3 font-mono text-amber-700 font-semibold">{pts.toFixed(2)}</td>
                  <td className="p-3 text-slate-500 text-xs">
                    {grade === "D+" || grade === "D" ? "For UG only" : "Standard"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-slate-500">
          Note: NUST also records <strong>XF = 0.00</strong> for shortage of attendance (below 75%), which can only be cleared by repeating the course. Non-GPA transcript grades include <strong>I</strong> (Incomplete), <strong>W</strong> (Dropped, excluded from GPA), <strong>Q</strong> (Qualified), and <strong>T</strong> (Transfer). Postgraduate programmes omit D+ and D, requiring at least a C (2.00) to earn credit.
        </p>
      </article>

      {/* Formula & Verified Rules */}
      <article className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5 text-slate-700 leading-relaxed text-sm md:text-base">
        <h2 className="text-2xl font-bold text-slate-900">
          NUST Grading Policy, School CGPA Minimums &amp; Probation Rules
        </h2>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 font-mono text-xs md:text-sm text-slate-800">
          GPA = &Sigma; (Course Credit Hours &times; Grade Points) / &Sigma; Total Credit Hours
        </div>
        <p className="text-xs md:text-sm text-slate-600">
          NUST uses a relative grading system on a 1.00 to 4.00 scale across most programmes, while SADA (B. Industrial Design and B. Architecture) uses an absolute percentage-based scale (80–100% = A down to 40–44% = D, with C+ / 2.50 required to pass Major Field Courses). The 2026 handbooks do not publish a CGPA-to-percentage conversion formula.
        </p>
        <ul className="space-y-2 list-disc list-inside text-slate-600 text-xs md:text-sm">
          <li>
            <strong>Minimum CGPA for Graduation:</strong> <strong>2.00</strong> for general UG programmes and SADA (with C in FYP / C+ in SADA Major Field &amp; Thesis); <strong>2.50</strong> for <strong>NBS and S3H</strong> UG programmes (with C+ in project work); <strong>3.00</strong> for Masters, MBA, EMBA, and MPhil (with B in thesis/project); and <strong>3.50</strong> for PhD coursework.
          </li>
          <li>
            <strong>Academic Probation &amp; Withdrawal:</strong> General UG and SADA students enter probation if CGPA falls below <strong>2.00</strong>; NBS and S3H UG students enter probation if CGPA falls below <strong>2.50</strong> (exempt in the first semester). Four consecutive probations trigger withdrawal (exempt in the final two semesters). Masters students enter probation when CGPA is below <strong>3.00</strong> (above the 2.00 general or 2.50 NBS/S3H withdrawal floor).
          </li>
          <li>
            <strong>Course Repetition &amp; Excluded Credits:</strong> Both old and new grades appear on the transcript, with the better grade used in CGPA. Students may repeat up to 5 UG courses (3 MS, 4 MBA, 5 EMBA, 3 PhD) below the qualifying grade to improve CGPA. Dropped courses (W), Minors, Additional/Language courses, and Second-Degree transfer credits do not count toward CGPA.
          </li>
        </ul>
      </article>

      {/* Sources & Internal Links */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 text-base md:text-lg flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-600" />
          Sources &amp; References
        </h3>
        <ul className="text-xs md:text-sm text-slate-600 space-y-2 list-disc list-inside">
          <li>
            <strong>NUST Undergraduate Student Handbook (Fall 2026 entry, 28 Oct 2026):</strong> Ch. 2 Para 5(f), 19–26 (pp. 11, 14–16); Ch. 3 Para 1, 4–8 (pp. 18–23); Ch. 4 Para 5–8, 21–30 (pp. 27–28, 32–37); Ch. 5 Para 1–2, 7–14 (pp. 40–47); Ch. 6 Para 2, 5, 11 (pp. 51–52, 63) (
            <a href={ugHandbookUrl} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">
              UG Handbook PDF
            </a>
            ).
          </li>
          <li>
            <strong>NUST Postgraduate Student Handbook (Fall 2026 entry, 28 Oct 2026):</strong> Ch. 2 Para 14–18 (pp. 12–13); Ch. 3 Para 1, 3, 5, 7 (pp. 16–19); Ch. 4 Para 2–3, 6, 8, 10 (pp. 22–25); Ch. 5 Para 1–3, 5 (pp. 29–33) (
            <a href={pgHandbookUrl} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">
              PG Handbook PDF
            </a>
            ).
          </li>
          <li>
            <strong>Official Portal:</strong>{" "}
            <a href={handbooksPortalUrl} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">
              nust.edu.pk/downloads/student-handbooks/
            </a>. Confirm current regulations directly with NUST.
          </li>
        </ul>
        <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs font-semibold">
          <Link href="/nust/aggregate-calculator" className="text-amber-600 hover:underline">NUST Aggregate Calculator &rarr;</Link>
          <Link href="/nust/ibcc-equivalence-calculator" className="text-amber-600 hover:underline">NUST IBCC Equivalence Calculator &rarr;</Link>
          <Link href="/nust" className="text-amber-600 hover:underline">NUST Calculators Hub &rarr;</Link>
          <Link href="/gpa-calculator/pakistan" className="text-amber-600 hover:underline">Pakistan University Calculators &rarr;</Link>
          <Link href="/cgpa-calculator" className="text-amber-600 hover:underline">CGPA Calculator &rarr;</Link>
          <Link href="/cgpa-to-percentage-formula" className="text-amber-600 hover:underline">CGPA to Percentage Formula &rarr;</Link>
        </div>
      </div>
    </div>
  );
}

function buildUetSeoContent(scale) {
  const gradeEntries = Object.entries(scale.grades);
  const uetUgPdfUrl = "https://www.uet.edu.pk/.galleries/Admission/UGProspectus2021.pdf";
  const uetPgPdfUrl = "https://mechanical.uet.edu.pk/wp-content/uploads/2021/12/Rules-Regulations-Relating-to-Admission-Examination-and-Discipline.pdf";

  return (
    <div className="space-y-8">
      {/* Quick Answer Block */}
      <GeoAnswerCard
        question="What grading scale does UET Lahore use?"
        answer="Under Section 10.0 (Page 169) of the UET Lahore Undergraduate Prospectus 2021, letter grades map to grade points on a 4.0 scale: A+ = 4.0, A = 4.0, A- = 3.7, B+ = 3.3, B = 3.0, B- = 2.7, C+ = 2.3, C = 2.0, C- = 1.7, D+ = 1.3, D = 1.0, and F = 0."
      />

      {/* Scale Table (from GRADE_SCALES.uet) */}
      <article className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5 text-slate-700 leading-relaxed text-sm md:text-base">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-2xl font-bold text-slate-900">
            UET GPA Grading Scale (UG Prospectus 2021)
          </h2>
          <span className="text-xs text-slate-400 font-medium">
            Last reviewed: 27 November 2026
          </span>
        </div>
        <p className="text-xs md:text-sm text-slate-600">
          The table below is generated directly from the calculator&apos;s <span className="font-mono text-xs">GRADE_SCALES.uet</span> constant based on Section 10.0 (Page 169) of the{" "}
          <a href={uetUgPdfUrl} target="_blank" rel="noopener noreferrer" className="text-amber-600 font-semibold hover:underline inline-flex items-center gap-1">
            UET Lahore Undergraduate Prospectus 2021 PDF <ExternalLink className="w-3.5 h-3.5" />
          </a>. Confirm current grading rules directly with UET.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase tracking-wider text-[11px]">
                <th className="p-3">Letter Grade</th>
                <th className="p-3">Grade Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {gradeEntries.map(([grade, pts]) => (
                <tr key={grade} className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-800">{grade}</td>
                  <td className="p-3 font-mono text-amber-700 font-semibold">{pts.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      {/* Formula & Verified Rules */}
      <article className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5 text-slate-700 leading-relaxed text-sm md:text-base">
        <h2 className="text-2xl font-bold text-slate-900">
          UET Repetition, Probation &amp; Graduation Rules
        </h2>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 font-mono text-xs md:text-sm text-slate-800">
          GPA = &Sigma; (Course Credit Hours &times; Grade Points) / &Sigma; Total Credit Hours
        </div>
        <ul className="space-y-2 list-disc list-inside text-slate-600 text-xs md:text-sm">
          <li>
            <strong>Repetition of Subjects (Section 13.0(c), UG Prospectus 2021, Page 170):</strong> <em>&ldquo;In case of repetition of a subject, the new grade earned shall replace the previous grade, whether high or low in calculation of CGPA.&rdquo;</em>
          </li>
          <li>
            <strong>Academic Probation (Section 14.1, UG Prospectus 2021, Page 170):</strong> <em>&ldquo;A student will be placed on academic probation if his CGPA falls below 2.0 after any semester.&rdquo;</em> Confirm current rules directly with UET.
          </li>
          <li>
            <strong>Minimum CGPA for Degree Award (Section 16.0(b), UG Prospectus 2021, Page 171):</strong> <em>&ldquo;Students shall qualify for the award of undergraduate degree if they earn a minimum CGPA of 2.0 and they satisfy the following conditions&rdquo;</em> (the conditions include completing compulsory subjects, repeated electives, and the prescribed credit hours). For 18-year M.Sc./M.Phil. degrees, Section 16.0(b), Page 8 of the PG Rules specifies a minimum CGPA of <strong>2.5</strong>.
          </li>
        </ul>
      </article>

      {/* Sources & Internal Links */}
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 text-base md:text-lg flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-600" />
          Sources &amp; References
        </h3>
        <ul className="text-xs md:text-sm text-slate-600 space-y-2 list-disc list-inside">
          <li>
            <strong>UET Lahore Undergraduate Prospectus 2021 (Pages 169–171):</strong> Sections 10.0, 11.0, 13.0, 14.1, and 16.0 (
            <a href={uetUgPdfUrl} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">
              UET UG Prospectus 2021 PDF
            </a>
            ). Confirm current regulations with UET.
          </li>
          <li>
            <strong>UET Lahore PG Semester Regulations (Pages 7–8):</strong> Rules &amp; Regulations Relating to Admissions, Examinations &amp; Discipline (
            <a href={uetPgPdfUrl} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">
              UET PG Rules PDF
            </a>
            ).
          </li>
        </ul>
        <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs font-semibold">
          <Link href="/merit-calculator/uet" className="text-amber-600 hover:underline">UET Merit Calculator &rarr;</Link>
          <Link href="/gpa-calculator/pakistan" className="text-amber-600 hover:underline">Pakistan University Calculators &rarr;</Link>
          <Link href="/cgpa-calculator" className="text-amber-600 hover:underline">CGPA Calculator &rarr;</Link>
          <Link href="/cgpa-to-percentage-formula" className="text-amber-600 hover:underline">CGPA to Percentage Formula &rarr;</Link>
        </div>
      </div>
    </div>
  );
}

function buildComsatsNote() {
  return (
    <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 text-xs md:text-sm text-amber-900 leading-relaxed space-y-2">
      <div>
        <strong>Note:</strong> This scale could not be verified against a university-wide COMSATS regulation. The only COMSATS table we verified is the Wah campus Graduate Handbook 2024–2025 (Fall 2021+ admissions), which uses 3.66, 3.33, 2.66, 2.33, 1.66, 1.30 and has no A+ and no D-. Students should confirm with their campus examination branch.
      </div>
      <div>
        <Link href="/merit-calculator/comsats" className="font-semibold underline">
          COMSATS Merit Calculator (Estimate) &rarr;
        </Link>
      </div>
    </div>
  );
}

function buildLumsNote() {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 text-xs md:text-sm text-slate-700 leading-relaxed">
      <strong>Note:</strong> Scale for the LUMS Undergraduate Programme (Student Handbook 2024–2025, Section 21.2). Graduate programmes may use different scales. Confirm with LUMS.
    </div>
  );
}

function buildPakistanUniversitySelector() {
  const universities = [
    { name: "HEC Pakistan Standard", href: "/gpa-calculator/pakistan", active: true },
    { name: "FAST-NUCES", href: "/gpa-calculator/fast", active: false },
    { name: "NUST", href: "/gpa-calculator/nust", active: false },
    { name: "COMSATS", href: "/gpa-calculator/comsats", active: false },
    { name: "UET", href: "/gpa-calculator/uet", active: false }
  ];

  return (
    <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
        <GraduationCap className="w-4 h-4 text-amber-600" />
        <span>Select Your University Calculator</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {universities.map((u) => (
          <Link
            key={u.href}
            href={u.href}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
              u.active
                ? "bg-amber-500 text-white border-amber-500 shadow-xs"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200"
            }`}
          >
            {u.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

// Pre-render static pages at build time
export function generateStaticParams() {
  return [
    { slug: "fast" },
    { slug: "nust" },
    { slug: "comsats" },
    { slug: "uet" },
    { slug: "lums" },
    { slug: "pakistan" }
  ];
}

// Generate dynamic SEO metadata
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const content = UNIVERSITY_CONTENT[slug];
  
  if (!content) return {};

  return {
    title: content.title,
    description: content.description,
    alternates: {
      canonical: `https://www.snapfreetools.com/gpa-calculator/${slug}`
    }
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const scale = GRADE_SCALES[slug];
  const content = UNIVERSITY_CONTENT[slug];

  if (!scale || !content) {
    notFound();
  }

  const isMergedPage = slug === "fast" || slug === "nust" || slug === "uet";

  if (isMergedPage) {
    const graphSchema = buildMergedGraphSchema(slug, content, scale);
    const seoContent = slug === "fast"
      ? buildFastSeoContent(scale)
      : (slug === "nust" ? buildNustSeoContent(scale) : buildUetSeoContent(scale));

    return (
      <>
        <JsonLd schema={graphSchema} />
        <GPACalculatorFeature
          faqs={content.faqs}
          initialScale={slug}
          h1Title={content.h1}
          subheading={content.subheading}
          seoContent={seoContent}
          disableSchema={true}
        />
      </>
    );
  }

  // Unchanged schema for comsats, lums, and pakistan (comsats/lums add verification notes; pakistan adds university selector links)
  const appSchema = getSoftwareApplicationSchema(
    `${scale.name} Calculator`,
    content.description,
    `https://www.snapfreetools.com/gpa-calculator/${slug}`
  );
  const faqSchema = getFAQSchema(content.faqs);
  const topSlot = slug === "pakistan" ? buildPakistanUniversitySelector() : null;
  const noteSeoContent = slug === "comsats" ? buildComsatsNote() : (slug === "lums" ? buildLumsNote() : null);

  return (
    <>
      <JsonLd schema={appSchema} />
      <JsonLd schema={faqSchema} />
      
      {/* Dynamic Header details passed down to components */}
      <GPACalculatorFeature 
        faqs={content.faqs} 
        initialScale={slug}
        subheading={content.subheading || null}
        seoContent={noteSeoContent}
        topSlot={topSlot}
      />
    </>
  );
}
