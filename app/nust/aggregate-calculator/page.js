import NustAggregateCalculator from "@/features/nust/components/NustAggregateCalculator";
import { NustAggregateSeoContent } from "@/features/nust/content/aggregateSeoContent";

const PAGE_URL = "https://www.snapfreetools.com/nust/aggregate-calculator";

export const metadata = {
  title: "NUST Aggregate Calculator 2026 – NET Merit Formula",
  description:
    "Calculate your NUST NET merit aggregate (75% NET, 15% HSSC, 10% SSC or 25% O-Level IBCC) and target NET score using official nust.edu.pk formulas.",
  keywords: [
    "nust aggregate calculator",
    "net aggregate calculator",
    "nust merit calculator",
    "nust aggregate formula",
    "target net score calculator",
    "nust o level aggregate"
  ],
  alternates: {
    canonical: PAGE_URL
  },
  openGraph: {
    title: "NUST Aggregate Calculator – NET Merit Formula | SnapFreeTools",
    description:
      "Calculate your NUST NET admission aggregate and required target NET score for Matric/FSc, Part-I pending, and O/A Level streams.",
    url: PAGE_URL,
    siteName: "SnapFreeTools",
    type: "website"
  }
};

const nustAggregateSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#app`,
      name: "NUST Aggregate Calculator",
      url: PAGE_URL,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      description:
        "Calculate your NUST NET undergraduate merit aggregate (75% NET, 15% HSSC, 10% SSC or 25% O-Level IBCC for A-Level final year) and solve for target NET marks.",
      browserRequirements: "Requires JavaScript. Runs locally in browser.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.snapfreetools.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Calculators",
          item: "https://www.snapfreetools.com/calculators"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "NUST Calculators",
          item: "https://www.snapfreetools.com/nust"
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "NUST Aggregate Calculator",
          item: PAGE_URL
        }
      ]
    }
  ]
};

export default function NustAggregateCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(nustAggregateSchema) }}
      />
      <NustAggregateCalculator seoContent={<NustAggregateSeoContent />} />
    </>
  );
}
