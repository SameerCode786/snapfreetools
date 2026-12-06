import { JsonLd } from "@/seo/structured-data";
import CumulativeGpaCalculator from "@/features/us-gpa/components/CumulativeGpaCalculator";
import { CumulativeSeoContent } from "@/features/us-gpa/content/cumulativeSeoContent";

const PAGE_URL = "https://www.snapfreetools.com/us-gpa/cumulative-gpa-calculator";

export const metadata = {
  title: "US Cumulative GPA & Target GPA Calculator (4.0)",
  description:
    "Combine your prior GPA and credits with new semester courses on the US 4.0 scale, or find the required GPA to reach your target cumulative GPA.",
  alternates: { canonical: PAGE_URL },
};

export default function CumulativeGpaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}#app`,
        name: "US Cumulative & Target GPA Calculator",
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
          { "@type": "ListItem", position: 3, name: "US GPA", item: "https://www.snapfreetools.com/us-gpa" },
          { "@type": "ListItem", position: 4, name: "Cumulative GPA Calculator", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <CumulativeGpaCalculator seoContent={<CumulativeSeoContent />} />
    </>
  );
}
