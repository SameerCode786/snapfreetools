import { JsonLd } from "@/seo/structured-data";
import UcasPointsCalculator from "@/features/uk-grade/components/UcasPointsCalculator";
import { UcasSeoContent } from "@/features/uk-grade/content/ucasSeoContent";

const PAGE_URL = "https://www.snapfreetools.com/uk-grade/ucas-points-calculator";

export const metadata = {
  title: "UCAS Tariff Points Calculator (A-Level & AS)",
  description:
    "Calculate your indicative UCAS Tariff points for A-level and AS-level grades using the UCAS Tariff scale.",
  alternates: { canonical: PAGE_URL },
};

export default function UcasPointsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}#app`,
        name: "UCAS Tariff Points Calculator",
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
          { "@type": "ListItem", position: 4, name: "UCAS Points Calculator", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <UcasPointsCalculator seoContent={<UcasSeoContent />} />
    </>
  );
}
