import { JsonLd } from "@/seo/structured-data";
import DegreeClassificationCalculator from "@/features/uk-grade/components/DegreeClassificationCalculator";
import { DegreeSeoContent } from "@/features/uk-grade/content/degreeSeoContent";

const PAGE_URL = "https://www.snapfreetools.com/uk-grade/degree-classification-calculator";

export const metadata = {
  title: "UK Degree Classification Calculator (First, 2:1)",
  description:
    "Calculate your UK Honours degree classification (First, 2:1, 2:2, Third) with selectable Year 2 and Year 3 weightings.",
  alternates: { canonical: PAGE_URL },
};

export default function DegreeClassificationPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}#app`,
        name: "UK Degree Classification Calculator",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: PAGE_URL,
        description: metadata.description,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "UK Grade", item: "https://www.snapfreetools.com/uk-grade" },
          { "@type": "ListItem", position: 4, name: "Degree Classification Calculator", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <DegreeClassificationCalculator seoContent={<DegreeSeoContent />} />
    </>
  );
}
