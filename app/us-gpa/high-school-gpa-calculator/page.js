import { JsonLd } from "@/seo/structured-data";
import HighSchoolGpaCalculator from "@/features/us-gpa/components/HighSchoolGpaCalculator";
import { HighSchoolSeoContent } from "@/features/us-gpa/content/highSchoolSeoContent";

const PAGE_URL = "https://www.snapfreetools.com/us-gpa/high-school-gpa-calculator";

export const metadata = {
  title: "High School GPA Calculator (Weighted & Unweighted)",
  description:
    "Calculate your unweighted 4.0 and weighted high school GPA with Honors, AP, and IB course bumps. Choose your school's weighting scale.",
  alternates: { canonical: PAGE_URL },
};

export default function HighSchoolGpaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}#app`,
        name: "High School GPA Calculator",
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
          { "@type": "ListItem", position: 4, name: "High School GPA Calculator", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <HighSchoolGpaCalculator seoContent={<HighSchoolSeoContent />} />
    </>
  );
}
