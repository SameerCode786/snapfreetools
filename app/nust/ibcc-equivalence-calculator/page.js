import NustIbccCalculator from "@/features/nust/components/NustIbccCalculator";
import { NustIbccSeoContent } from "@/features/nust/content/ibccSeoContent";

const PAGE_URL = "https://www.snapfreetools.com/nust/ibcc-equivalence-calculator";

export const metadata = {
  title: "NUST IBCC Equivalence Calculator – O & A Level",
  description:
    "Calculate official IBCC O-Level and A-Level equivalence percentage (2021–2026 A* tables) and send your score straight to the NUST Aggregate Calculator.",
  keywords: [
    "nust ibcc equivalence calculator",
    "ibcc equivalence calculator",
    "o level equivalence calculator",
    "a level equivalence calculator",
    "ibcc a star conversion 2026",
    "ibcc percentage formula"
  ],
  alternates: {
    canonical: PAGE_URL
  },
  openGraph: {
    title: "NUST IBCC Equivalence Calculator – O & A Level | SnapFreeTools",
    description:
      "Convert GCE O-Level, IGCSE 9-1, and A-Level grades to IBCC equivalence percentage using official 2021-2026 ibcc.edu.pk tables.",
    url: PAGE_URL,
    siteName: "SnapFreeTools",
    type: "website"
  }
};

const nustIbccSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#app`,
      name: "NUST IBCC Equivalence Calculator",
      url: PAGE_URL,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      description:
        "Calculate IBCC O-Level and A-Level equivalence percentage using official 2021-2026 subject-wise A*/9 schedules and send it directly to the NUST Aggregate Calculator.",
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
          name: "NUST IBCC Equivalence Calculator",
          item: PAGE_URL
        }
      ]
    }
  ]
};

export default function NustIbccEquivalencePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(nustIbccSchema) }}
      />
      <NustIbccCalculator seoContent={<NustIbccSeoContent />} />
    </>
  );
}
