import { JsonLd } from "@/seo/structured-data";
import UsGpaHubFeature from "@/features/us-gpa/components/UsGpaHubFeature";

const PAGE_URL = "https://www.snapfreetools.com/us-gpa";

export const metadata = {
  title: "US GPA Calculators – High School, College & UC",
  description:
    "Free US GPA calculators for high school (weighted & unweighted), college, UC GPA, and target GPA planning with verified College Board and UC rules.",
  alternates: { canonical: PAGE_URL },
};

export default function UsGpaHubPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#collection`,
        url: PAGE_URL,
        name: "US GPA Calculators",
        description: metadata.description,
      },
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: metadata.title,
        description: metadata.description,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "US GPA Calculators", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <UsGpaHubFeature />
    </>
  );
}
