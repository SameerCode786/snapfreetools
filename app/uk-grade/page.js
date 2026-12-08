import { JsonLd } from "@/seo/structured-data";
import UkGradeHubFeature from "@/features/uk-grade/components/UkGradeHubFeature";

const PAGE_URL = "https://www.snapfreetools.com/uk-grade";

export const metadata = {
  title: "UK University Grade & UCAS Calculators",
  description:
    "Free UK university degree classification and UCAS Tariff points calculators for A-level, AS-level, and honours degrees.",
  alternates: { canonical: PAGE_URL },
};

export default function UkGradeHubPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#collection`,
        url: PAGE_URL,
        name: "UK University Grade & UCAS Calculators",
        description: metadata.description,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "UK Grade & UCAS", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <UkGradeHubFeature />
    </>
  );
}
