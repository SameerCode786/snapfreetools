import { JsonLd } from "@/seo/structured-data";
import UcGpaCalculator from "@/features/us-gpa/components/UcGpaCalculator";
import { UcSeoContent } from "@/features/us-gpa/content/ucSeoContent";

const PAGE_URL = "https://www.snapfreetools.com/us-gpa/uc-gpa-calculator";

export const metadata = {
  title: "UC GPA Calculator – Unweighted, Weighted & Capped",
  description:
    "Calculate your University of California (UC) unweighted, weighted-capped (8-semester limit), and fully weighted GPA from 10th–11th A–G grades.",
  alternates: { canonical: PAGE_URL },
};

export default function UcGpaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}#app`,
        name: "UC GPA Calculator",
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
          { "@type": "ListItem", position: 4, name: "UC GPA Calculator", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <UcGpaCalculator seoContent={<UcSeoContent />} />
    </>
  );
}
