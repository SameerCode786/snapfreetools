import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/seo/structured-data";
import MeritCalculatorFeature from "@/features/student-hub/calculators/merit";
import GeoAnswerCard from "@/features/student-hub/shared/components/GeoAnswerCard";
import { MERIT_SCALES } from "@/features/student-hub/shared/constants/meritScales";
import { BookOpen, ExternalLink } from "lucide-react";

const FAST_ELIGIBILITY_URL = "https://nu.edu.pk/Admissions/EligibilityCriteria";
const UET_PROSPECTUS_URL = "https://admission.uet.edu.pk/uploads/downloads/a6637046-bef1-4625-978d-88b857ffb6c6.pdf";
const COMSATS_MERIT_URL = "https://admissions.comsats.edu.pk/merit-calculator";
const NUST_MERIT_URL = "https://nust.edu.pk/admissions/undergraduates/merit-criteria-for-admission-on-net-basis/";

const UNIVERSITY_MERIT_CONTENT = {
  fast: {
    title: "FAST Merit Calculator & Selection Criteria (2026) | SnapFreeTools",
    h1: "FAST Merit Calculator",
    subheading:
      "Calculate your FAST-NUCES 2026 admission aggregate for Computing & Business (50% Test / 40% HSSC / 10% SSC) or Engineering (33% Test / 50% HSSC / 17% SSC).",
    description:
      "Calculate your FAST-NUCES aggregate for 2026 admissions using official Prospectus 2026 weights for Computing, Business, and Engineering programs.",
    faqs: [
      {
        question: "What is the FAST-NUCES merit formula for Computing and Business programs?",
        answer:
          "Under the FAST-NUCES Eligibility Criteria (Prospectus 2026), BS (Computing Programs) and BBA / BS (Accounting and Finance / Business Analytics / Financial Technology) use: Weightage of Admission Test marks 50%, Weightage of HSSC/equivalent 40%, and Weightage of SSC/equivalent 10%. Confirm with the official FAST-NUCES admission notice."
      },
      {
        question: "What is the FAST-NUCES merit formula for Engineering programs?",
        answer:
          "Under the FAST-NUCES Eligibility Criteria (Prospectus 2026), BS (Engineering Programs) — Civil Engineering, Electrical Engineering, and Computer Engineering — use: Weightage of Admission Test marks 33%, Weightage of HSSC/equivalent 50%, and Weightage of SSC/equivalent 17%. Confirm with the official FAST-NUCES admission notice."
      },
      {
        question: "What are the minimum SSC and HSSC marks required at FAST-NUCES?",
        answer:
          "Under the FAST-NUCES Eligibility Criteria (Prospectus 2026), BS (Engineering Programs) state: \"1 SSC (Matric) or an equivalent examination 60% minimum marks 2 HSSC (FSc) or an equivalent examination 60% minimum marks.\" BS (Computing Programs) and BBA / BS (Accounting and Finance / Business Analytics / Financial Technology) state: \"1 SSC (Matric) or an equivalent examination 60% minimum marks 2 HSSC (FSc) or an equivalent examination 50% minimum marks.\""
      },
      {
        question: "How are HSSC marks calculated if Part-II results are not available?",
        answer:
          "FAST-NUCES Prospectus 2026 states: \"Weightage of HSSC marks shall be calculated based on (whichever is applicable) at the time of compilation of merit list: Marks obtained in HSSC part I and II OR Marks obtained in HSSC part I if HSSC part II not available OR Marks/Percentage given in IBCC equivalence certificate of A-level OR Marks/Percentage given in IBCC equivalence certificate of O-level.\""
      }
    ]
  },
  uet: {
    title: "UET Merit Calculator & ECAT Aggregate (Spring 2027) | SnapFreeTools",
    h1: "UET Merit Calculator",
    subheading:
      "Calculate your UET Lahore ECAT admission aggregate using the Undergraduate Prospectus Spring 2027 Determination of Merit weights.",
    description:
      "Calculate your UET Lahore ECAT admission aggregate based on the UET Undergraduate Prospectus Spring 2027 (Page 19) for Intermediate and O/A-Level streams.",
    faqs: [
      {
        question: "What is the UET Lahore ECAT merit formula for Intermediate students?",
        answer:
          "According to Determination of Merit (Section 1, Page 19) of the UET Lahore Undergraduate Prospectus Spring 2027, for ECAT-based programs in the Intermediate stream: Entrance Test (ET) Percentage Marks carry 33% weight, First Year Percentage Marks carry 50% weight, and Matric Percentage Marks carry 17% weight. Confirm with the official UET admission notice."
      },
      {
        question: "Which Intermediate result does UET use for the 50% HSSC weight?",
        answer:
          "Under Notes (a) on Page 19 of the UET Lahore Undergraduate Prospectus Spring 2027: \"In case the candidate has already completed his/her intermediate or equivalent qualification, their Part-I result would be used in computation of Aggregate / merit score.\""
      },
      {
        question: "How does UET calculate ECAT merit for O/A-Level candidates?",
        answer:
          "According to Determination of Merit (Section 1, Page 19) of the UET Lahore Undergraduate Prospectus Spring 2027, in case of \"O\" and \"A\" Level qualification or equivalent for ECAT-based programs: ET Percentage Marks carry 33% weight and Marks earned in 11th Class (\"O\" level or equivalent) carry 67% weight."
      },
      {
        question: "What is the UET Lahore Non-ECAT merit formula?",
        answer:
          "Under Determination of Merit (Section 1, Page 19) of the UET Lahore Undergraduate Prospectus Spring 2027, for non-ECAT programs: \"The merit will be determined by the results in the matric and first-year intermediate (or equivalent) examinations with 25% and 75% weights, respectively. For the cases in which the applicant has not appeared in the matric examination, the weight of the intermediate or equivalent examination, defined above in (b), will be 100%.\""
      },
      {
        question: "What is the minimum aggregate score required for UET undergraduate admission?",
        answer:
          "Under Page 15 and Notes (e) on Page 19 of the UET Lahore Undergraduate Prospectus Spring 2027: \"In all the cases minimum aggregate / merit score must be 50% for eligibility to admission in Undergraduate Programs.\" Confirm with the official UET admission notice."
      }
    ]
  },
  comsats: {
    title: "COMSATS Merit Calculator (Estimate) | SnapFreeTools",
    h1: "COMSATS Merit Calculator (Estimate)",
    subheading:
      "Illustrative aggregate estimate (50% NTS NAT, 40% HSSC, 10% SSC — not verified). Confirm actual merit rules directly with COMSATS.",
    description:
      "Illustrative COMSATS aggregate estimate using 50% entry test, 40% HSSC, and 10% SSC weights (not verified). Confirm actual merit rules with COMSATS.",
    faqs: [
      {
        question: "Is 50% NAT, 40% HSSC, and 10% SSC an official COMSATS merit formula?",
        answer:
          "No. On its 2026 Admission Portal (admissions.comsats.edu.pk/merit-calculator), COMSATS describes its own calculator as \"An unofficial estimate to get a feel for where you stand\" and states it is not COMSATS' actual merit formula. The 50% entry test, 40% HSSC, and 10% SSC weights used here are an illustrative estimate and are not verified. Confirm with COMSATS."
      },
      {
        question: "How do I enter my NTS-NAT marks in this estimator?",
        answer:
          "Enter your Matric/O-Level percentage, FSc/A-Level percentage, and NTS-NAT score out of 100. All three fields must be filled within valid ranges before an illustrative aggregate is shown."
      }
    ]
  },
  nust: {
    title: "NUST Merit Calculator - Aggregate Admission Merit Planner",
    h1: "NUST Merit Calculator",
    subheading:
      "Illustrative aggregate planner using preset weights (75% NET out of 200, 15% FSc/A-Level, 10% Matric/O-Level) — not yet verified against NUST's current official policy.",
    description:
      "Illustrative NUST aggregate planner using preset 75% NET (out of 200), 15% FSc/A-Level, and 10% Matric/O-Level weights. Confirm current rules with NUST.",
    faqs: [
      {
        question: "What weights does this NUST Merit Calculator use?",
        answer:
          "This calculator uses illustrative preset weights: 75% NUST Entry Test (NET out of 200), 15% FSc/A-Level, and 10% Matric/O-Level. These weights and the 200-mark NET scale have not been verified against NUST's current official merit criteria. Confirm with NUST."
      },
      {
        question: "How do I enter my NET marks in this calculator?",
        answer:
          "Enter your Matric/O-Level percentage (0–100), FSc/A-Level percentage (0–100), and NET score out of 200. These preset weights and the 200-mark scale are illustrative and have not been verified against NUST's current official merit criteria; confirm with NUST."
      }
    ]
  }
};

function buildMeritGraphSchema(slug, content, scale) {
  const pageUrl = `https://www.snapfreetools.com/merit-calculator/${slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: content.title,
        description: content.description,
        inLanguage: "en-US",
        dateModified: scale.lastReviewed,
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://www.snapfreetools.com/#website",
          name: "SnapFreeTools",
          url: "https://www.snapfreetools.com"
        }
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#app`,
        name: content.h1,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: pageUrl,
        description: content.description,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Merit Calculator", item: "https://www.snapfreetools.com/merit-calculator" },
          { "@type": "ListItem", position: 3, name: content.h1, item: pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: content.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer
          }
        }))
      }
    ]
  };
}

function buildFastMeritSeoContent(scale) {
  return (
    <div className="space-y-8">
      <GeoAnswerCard
        question="What is the FAST-NUCES admission merit formula (Prospectus 2026)?"
        answer="Under the FAST-NUCES Eligibility Criteria (Prospectus 2026), BS Computing and Business programs use 50% Admission Test, 40% HSSC/equivalent, and 10% SSC/equivalent, while BS Engineering programs use 33% Admission Test, 50% HSSC/equivalent, and 17% SSC/equivalent. Confirm with the official FAST-NUCES admission notice."
      />

      <article className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5 text-slate-700 leading-relaxed text-sm md:text-base">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-2xl font-bold text-slate-900">
            FAST-NUCES Selection Criteria &amp; Program Weights (2026)
          </h2>
          <span className="text-xs text-slate-400 font-medium">
            Last reviewed: {scale.lastReviewedDisplay}
          </span>
        </div>

        <p className="text-xs md:text-sm text-slate-600">
          Admission Year: <strong>2026</strong>. Source:{" "}
          <a href={FAST_ELIGIBILITY_URL} target="_blank" rel="noopener noreferrer" className="text-amber-600 font-semibold hover:underline inline-flex items-center gap-1">
            FAST-NUCES Eligibility Criteria (Prospectus 2026) <ExternalLink className="w-3.5 h-3.5" />
          </a>
          . Always confirm with the official FAST-NUCES admission notice.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase tracking-wider text-[11px]">
                <th className="p-3">Program Group (Prospectus 2026)</th>
                <th className="p-3">Admission Test</th>
                <th className="p-3">HSSC / Equiv.</th>
                <th className="p-3">SSC / Equiv.</th>
                <th className="p-3">Min. Eligibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              <tr>
                <td className="p-3 font-bold text-slate-800">BS (Computing Programs)</td>
                <td className="p-3 font-mono text-amber-700 font-semibold">50%</td>
                <td className="p-3 font-mono">40%</td>
                <td className="p-3 font-mono">10%</td>
                <td className="p-3 text-xs">SSC 60%, HSSC 50%</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">BBA / BS (AF, Business Analytics, FinTech)</td>
                <td className="p-3 font-mono text-amber-700 font-semibold">50%</td>
                <td className="p-3 font-mono">40%</td>
                <td className="p-3 font-mono">10%</td>
                <td className="p-3 text-xs">SSC 60%, HSSC 50%</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">BS (Engineering Programs)</td>
                <td className="p-3 font-mono text-amber-700 font-semibold">33%</td>
                <td className="p-3 font-mono">50%</td>
                <td className="p-3 font-mono">17%</td>
                <td className="p-3 text-xs">SSC 60%, HSSC 60%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ul className="space-y-2 list-disc list-inside text-slate-600 text-xs md:text-sm">
          <li>
            <strong>BS (Engineering Programs):</strong> Bachelor of Science (Civil Engineering), Bachelor of Science (Electrical Engineering), Bachelor of Science (Computer Engineering). Eligibility quote: <em>&ldquo;1 SSC (Matric) or an equivalent examination 60% minimum marks 2 HSSC (FSc) or an equivalent examination 60% minimum marks.&rdquo;</em>
          </li>
          <li>
            <strong>BS (Computing Programs):</strong> Bachelor of Science (Artificial Intelligence), Bachelor of Science (Computer Science), Bachelor of Science (Cyber Security), Bachelor of Science (Data Science), Bachelor of Science (Software Engineering). Eligibility quote: <em>&ldquo;1 SSC (Matric) or an equivalent examination 60% minimum marks 2 HSSC (FSc) or an equivalent examination 50% minimum marks.&rdquo;</em>
          </li>
          <li>
            <strong>BBA / Business Programs:</strong> Bachelor of Business Administration, Bachelor of Science (Accounting and Finance), Bachelor of Science (Business Analytics), Bachelor of Science (Financial Technology). Eligibility quote: <em>&ldquo;1 SSC (Matric) or an equivalent examination 60% minimum marks 2 HSSC (FSc) or an equivalent examination 50% minimum marks.&rdquo;</em>
          </li>
          <li>
            <strong>HSSC Weightage Rule (Prospectus 2026):</strong>{" "}
            <em>&ldquo;Weightage of HSSC marks shall be calculated based on (whichever is applicable) at the time of compilation of merit list: Marks obtained in HSSC part I and II OR Marks obtained in HSSC part I if HSSC part II not available OR Marks/Percentage given in IBCC equivalence certificate of A-level OR Marks/Percentage given in IBCC equivalence certificate of O-level.&rdquo;</em>
          </li>
        </ul>
      </article>

      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 text-base md:text-lg flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-600" />
          Sources &amp; Related Tools
        </h3>
        <ul className="text-xs md:text-sm text-slate-600 space-y-2 list-disc list-inside">
          <li>
            <strong>FAST-NUCES Prospectus 2026:</strong>{" "}
            <a href={FAST_ELIGIBILITY_URL} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">
              Eligibility Criteria &amp; Selection Criteria
            </a>
          </li>
        </ul>
        <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs font-semibold">
          <Link href="/gpa-calculator/fast" className="text-amber-600 hover:underline">FAST GPA Calculator &amp; Scale &rarr;</Link>
          <Link href="/merit-calculator" className="text-amber-600 hover:underline">All University Merit Calculators &rarr;</Link>
          <Link href="/admission-calculator" className="text-amber-600 hover:underline">Custom Aggregate &amp; Target Planner &rarr;</Link>
        </div>
      </div>
    </div>
  );
}

function buildUetMeritSeoContent(scale) {
  return (
    <div className="space-y-8">
      <GeoAnswerCard
        question="What is the UET Lahore ECAT merit formula (Spring 2027)?"
        answer="Under Determination of Merit (Section 1, Page 19) of the UET Lahore Undergraduate Prospectus Spring 2027, ECAT-based Intermediate candidates are evaluated with 33% Entrance Test (ET) Percentage Marks, 50% First Year Percentage Marks, and 17% Matric Percentage Marks, while O/A-Level candidates use 33% ET and 67% 11th Class (O-Level or equivalent) marks. Confirm with the official UET admission notice."
      />

      <article className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5 text-slate-700 leading-relaxed text-sm md:text-base">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-2xl font-bold text-slate-900">
            UET Lahore Determination of Merit (UG Prospectus Spring 2027)
          </h2>
          <span className="text-xs text-slate-400 font-medium">
            Last reviewed: {scale.lastReviewedDisplay}
          </span>
        </div>

        <p className="text-xs md:text-sm text-slate-600">
          Prospectus &amp; Term: <strong>Undergraduate Prospectus Spring 2027</strong>. Source:{" "}
          <a href={UET_PROSPECTUS_URL} target="_blank" rel="noopener noreferrer" className="text-amber-600 font-semibold hover:underline inline-flex items-center gap-1">
            UET UG Prospectus Spring 2027 PDF (Pages 15, 19–20) <ExternalLink className="w-3.5 h-3.5" />
          </a>
          . Confirm with the official UET admission notice.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase tracking-wider text-[11px]">
                <th className="p-3">Admission Stream (Page 19)</th>
                <th className="p-3">Entrance Test (ET)</th>
                <th className="p-3">First Year / 11th Class</th>
                <th className="p-3">Matric</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              <tr>
                <td className="p-3 font-bold text-slate-800">ECAT — Intermediate Stream</td>
                <td className="p-3 font-mono text-amber-700 font-semibold">33%</td>
                <td className="p-3 font-mono">50% (First Year / Part-I)</td>
                <td className="p-3 font-mono">17%</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">ECAT — O/A-Level or Equivalent</td>
                <td className="p-3 font-mono text-amber-700 font-semibold">33%</td>
                <td className="p-3 font-mono">67% (11th Class / O-Level)</td>
                <td className="p-3 text-xs text-slate-500">—</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-800">Non-ECAT Programs</td>
                <td className="p-3 text-xs text-slate-500">—</td>
                <td className="p-3 font-mono">75% (First Year / 100% if no Matric)</td>
                <td className="p-3 font-mono">25%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <ul className="space-y-2 list-disc list-inside text-slate-600 text-xs md:text-sm">
          <li>
            <strong>Non-ECAT Programs (Page 19, Section 1):</strong>{" "}
            <em>&ldquo;The merit will be determined by the results in the matric and first-year intermediate (or equivalent) examinations with 25% and 75% weights, respectively. For the cases in which the applicant has not appeared in the matric examination, the weight of the intermediate or equivalent examination, defined above in (b), will be 100%.&rdquo;</em>
          </li>
          <li>
            <strong>Part-I Rule (Page 19, Notes a):</strong>{" "}
            <em>&ldquo;In case the candidate has already completed his/her intermediate or equivalent qualification, their Part-I result would be used in computation of Aggregate / merit score.&rdquo;</em>
          </li>
          <li>
            <strong>Minimum Aggregate (Page 19, Notes e):</strong>{" "}
            <em>&ldquo;In all the cases minimum aggregate / merit score must be 50% for eligibility to admission in Undergraduate Programs&rdquo;</em> (see also Page 15).
          </li>
          <li>
            <strong>Tie-Breaker / Precision (Page 20, Section 5):</strong>{" "}
            <em>&ldquo;If two or more applicants have equal percentage of admission marks (up to four places of decimal after truncation), they shall be treated at par for the purpose of admission.&rdquo;</em>
          </li>
        </ul>
      </article>

      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 text-base md:text-lg flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-600" />
          Sources &amp; Related Tools
        </h3>
        <ul className="text-xs md:text-sm text-slate-600 space-y-2 list-disc list-inside">
          <li>
            <strong>UET Lahore Undergraduate Prospectus Spring 2027:</strong> Pages 15, 19–20 (
            <a href={UET_PROSPECTUS_URL} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:underline">
              Official Prospectus PDF
            </a>
            ).
          </li>
        </ul>
        <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs font-semibold">
          <Link href="/gpa-calculator/uet" className="text-amber-600 hover:underline">UET GPA Calculator &amp; Scale &rarr;</Link>
          <Link href="/merit-calculator" className="text-amber-600 hover:underline">All University Merit Calculators &rarr;</Link>
          <Link href="/admission-calculator" className="text-amber-600 hover:underline">Custom Aggregate &amp; Target Planner &rarr;</Link>
        </div>
      </div>
    </div>
  );
}

function buildComsatsMeritSeoContent(scale) {
  return (
    <div className="space-y-8">
      <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 text-xs md:text-sm text-amber-900 leading-relaxed space-y-2">
        <div>
          <strong>Estimate Notice (2026):</strong> On its{" "}
          <a href={COMSATS_MERIT_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            Admission Portal Merit Calculator
          </a>
          , COMSATS describes its own estimate as <em>&ldquo;An unofficial estimate to get a feel for where you stand&rdquo;</em> and notes it is not COMSATS&apos; actual merit formula. The 50% entry test / 40% HSSC / 10% SSC weights used here are an illustrative estimate and are not verified. Confirm with COMSATS.
        </div>
      </div>

      <GeoAnswerCard
        question="What does COMSATS say about merit estimation on its Admission Portal?"
        answer={'On its 2026 Admission Portal (admissions.comsats.edu.pk/merit-calculator), COMSATS describes its own calculator as "An unofficial estimate to get a feel for where you stand" and states it is not COMSATS\' actual merit formula. The 50% entry test, 40% HSSC, and 10% SSC weights used here are an illustrative estimate and are not verified. Confirm with COMSATS.'}
      />

      <article className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-2xl font-bold text-slate-900">
            Illustrative Formula Used in This Estimator
          </h2>
          <span className="text-xs text-slate-400 font-medium">
            Last reviewed: {scale.lastReviewedDisplay}
          </span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 font-mono text-xs md:text-sm text-slate-800">
          Estimate (%) = (Matric % &times; 0.10) + (FSc % &times; 0.40) + ((NTS-NAT / 100) &times; 50)
        </div>
        <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs font-semibold">
          <Link href="/gpa-calculator/comsats" className="text-amber-600 hover:underline">COMSATS GPA Calculator &rarr;</Link>
          <Link href="/merit-calculator" className="text-amber-600 hover:underline">All University Merit Calculators &rarr;</Link>
          <Link href="/admission-calculator" className="text-amber-600 hover:underline">Custom Aggregate &amp; Target Planner &rarr;</Link>
        </div>
      </article>
    </div>
  );
}

function buildNustMeritSeoContent(scale) {
  return (
    <div className="space-y-8">
      <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 text-xs md:text-sm text-amber-900 leading-relaxed">
        <strong>Verification Note:</strong> These weights have not been verified against NUST&apos;s current official merit criteria. Confirm with NUST ({" "}
        <a href={NUST_MERIT_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
          NUST NET Merit Criteria Page
        </a>
        ).
      </div>

      <GeoAnswerCard
        question="What weights are used in this NUST Merit Calculator?"
        answer="This calculator uses 75% NET (out of 200), 15% FSc/A-Level, and 10% Matric/O-Level. These weights have not been verified against NUST's current official merit criteria. Confirm with NUST."
      />

      <article className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-2xl font-bold text-slate-900">
            Preset Aggregate Formula (Unverified)
          </h2>
          <span className="text-xs text-slate-400 font-medium">
            Last reviewed: {scale.lastReviewedDisplay}
          </span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 font-mono text-xs md:text-sm text-slate-800">
          Aggregate (%) = (Matric % &times; 0.10) + (FSc % &times; 0.15) + ((NET Score / 200) &times; 75)
        </div>
        <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 text-xs font-semibold">
          <Link href="/gpa-calculator/nust" className="text-amber-600 hover:underline">NUST GPA Calculator &amp; Scale &rarr;</Link>
          <Link href="/merit-calculator" className="text-amber-600 hover:underline">All University Merit Calculators &rarr;</Link>
          <Link href="/admission-calculator" className="text-amber-600 hover:underline">Custom Aggregate &amp; Target Planner &rarr;</Link>
        </div>
      </article>
    </div>
  );
}

// Pre-render static pages at build time
export function generateStaticParams() {
  return [
    { slug: "fast" },
    { slug: "comsats" },
    { slug: "uet" }
  ];
}

// Generate dynamic SEO metadata
export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (slug === "nust") return {};
  const config = MERIT_SCALES[slug];
  const content = UNIVERSITY_MERIT_CONTENT[slug];

  if (!config || !content) return {};

  return {
    title: content.title,
    description: content.description,
    alternates: {
      canonical: `https://www.snapfreetools.com/merit-calculator/${slug}`
    }
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (slug === "nust") {
    notFound();
  }
  const config = MERIT_SCALES[slug];
  const content = UNIVERSITY_MERIT_CONTENT[slug];

  if (!config || !content) {
    notFound();
  }

  const graphSchema = buildMeritGraphSchema(slug, content, config);
  const seoContent =
    slug === "fast"
      ? buildFastMeritSeoContent(config)
      : slug === "uet"
        ? buildUetMeritSeoContent(config)
        : slug === "comsats"
          ? buildComsatsMeritSeoContent(config)
          : buildNustMeritSeoContent(config);

  return (
    <>
      <JsonLd schema={graphSchema} />
      <MeritCalculatorFeature
        faqs={content.faqs}
        initialPreset={slug}
        h1Title={content.h1}
        subheading={content.subheading}
        seoContent={seoContent}
        disableSchema={true}
      />
    </>
  );
}
