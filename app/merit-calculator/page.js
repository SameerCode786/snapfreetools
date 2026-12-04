import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import MeritCalculatorFeature from "@/features/student-hub/calculators/merit";
import GeoAnswerCard from "@/features/student-hub/shared/components/GeoAnswerCard";
import { MERIT_SCALES, MERIT_HUB_META } from "@/features/student-hub/shared/constants/meritScales";

export function generateMetadata() {
  return generatePageMetadata("merit-calculator");
}

function buildMeritHubGraphSchema(faqs) {
  const pageUrl = "https://www.snapfreetools.com/merit-calculator";
  const title = "Merit Calculator - Pakistani University Admission Aggregate Hub";
  const description =
    "Calculate your university admission merit aggregate for NUST, FAST, UET, and COMSATS using preset university weights.";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-US",
        dateModified: MERIT_HUB_META.lastReviewed,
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
        name: "Merit Calculator",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: pageUrl,
        description,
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
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "Merit Calculator", item: pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((f) => ({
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

export default function Page() {
  const faqs = [
    {
      question: "What is an admission merit calculator?",
      answer:
        "A merit calculator computes academic aggregates using scores from Matric/O-Levels, Intermediate/FSc/A-Levels, and university entry tests to estimate admission eligibility."
    },
    {
      question: "Do Pakistani universities use the same merit weights?",
      answer:
        "No. Weights vary by university and degree program. For example, FAST-NUCES Prospectus 2026 uses 50% test / 40% HSSC / 10% SSC for Computing & Business and 33% test / 50% HSSC / 17% SSC for Engineering, while UET Spring 2027 uses 33% ECAT / 50% First Year / 17% Matric for Intermediate ECAT programs."
    },
    {
      question: "Where can I enter custom merit weights?",
      answer:
        "Use our Custom Admission Aggregate & Target Score Planner at /admission-calculator to set your own SSC, HSSC, and entry test weights or calculate required entry test marks."
    }
  ];

  const graphSchema = buildMeritHubGraphSchema(faqs);

  const seoContent = (
    <div className="space-y-8">
      <GeoAnswerCard
        question="How does a Pakistani university merit calculator work?"
        answer="University merit aggregates combine weighted percentages from Matric/SSC, Intermediate/HSSC, and the relevant entry test (such as NET, NU Test, ECAT, or NTS NAT). Because weights differ by university and program, select your target university below and always confirm with the official admission notice."
      />

      <article className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5 text-slate-700 leading-relaxed text-sm md:text-base">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-2xl font-bold text-slate-900">
            Pakistani University Merit Calculators
          </h2>
          <span className="text-xs text-slate-400 font-medium">
            Last reviewed: {MERIT_HUB_META.lastReviewedDisplay}
          </span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 font-mono text-xs md:text-sm text-slate-800">
          Aggregate (%) = (SSC % &times; SSC Weight) + (HSSC % &times; HSSC Weight) + (Entry Test % &times; Test Weight)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Object.entries(MERIT_SCALES).map(([slug, item]) => (
            <Link
              key={slug}
              href={item.href || `/merit-calculator/${slug}`}
              className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 hover:border-amber-300 hover:bg-amber-50/40 transition-all space-y-1"
            >
              <div className="font-bold text-slate-900 text-sm">{item.name} &rarr;</div>
              <p className="text-xs text-slate-600">{item.description}</p>
            </Link>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            Need custom SSC, HSSC, and entry test weights or a target-score planner?{" "}
            <Link href="/admission-calculator" className="text-amber-600 font-semibold hover:underline">
              Open the Custom Admission Aggregate &amp; Target Score Planner &rarr;
            </Link>
          </p>
          <p>
            Applying to NUST?{" "}
            <Link href="/nust" className="text-amber-600 font-semibold hover:underline">
              Visit the NUST Calculators Hub &rarr;
            </Link>
          </p>
        </div>
      </article>
    </div>
  );

  return (
    <>
      <JsonLd schema={graphSchema} />
      <MeritCalculatorFeature
        faqs={faqs}
        h1Title="Merit Calculator"
        subheading="Calculate university admission merit aggregates for FAST, UET, NUST, and COMSATS, or jump to a dedicated university calculator below."
        seoContent={seoContent}
        disableSchema={true}
      />
    </>
  );
}
