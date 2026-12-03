import NustHubFeature from "@/features/nust/components/NustHubFeature";

const PAGE_URL = "https://www.snapfreetools.com/nust";

export const metadata = {
  title: "NUST Calculators Hub – Aggregate, GPA & Merit",
  description:
    "Use free NUST calculators for NET admission aggregate, target NET score, O/A Level merit rules, and NUST 4.0 GPA with verified nust.edu.pk sources.",
  keywords: [
    "nust calculators",
    "nust aggregate calculator",
    "nust merit calculator",
    "nust gpa calculator",
    "nust net score calculator"
  ],
  alternates: {
    canonical: PAGE_URL
  },
  openGraph: {
    title: "NUST Calculators Hub – Aggregate, GPA & Merit | SnapFreeTools",
    description:
      "Free NUST admission aggregate calculator, target NET planner, and 4.0 GPA calculator built from verified nust.edu.pk rules.",
    url: PAGE_URL,
    siteName: "SnapFreeTools",
    type: "website"
  }
};

const nustHubSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#collection`,
      name: "NUST Calculators Hub",
      url: PAGE_URL,
      description:
        "Hub of free NUST calculators including the NUST NET Aggregate Calculator and NUST 4.0 GPA Calculator."
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "NUST Calculators Hub – Aggregate, GPA & Merit",
      isPartOf: {
        "@type": "WebSite",
        url: "https://www.snapfreetools.com"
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
          item: PAGE_URL
        }
      ]
    }
  ]
};

export default function NustHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(nustHubSchema) }}
      />
      <NustHubFeature />
    </>
  );
}
