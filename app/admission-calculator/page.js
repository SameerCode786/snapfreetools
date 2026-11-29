import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import { ADMISSION_CALCULATOR_FAQS } from "@/features/calculators/student-admission/admission-calculator/content/faqs";
import AdmissionCalculatorFeature from "@/features/calculators/student-admission/admission-calculator";

export function generateMetadata() {
  return generatePageMetadata("admission-calculator");
}

export default function Page() {
  const pageUrl = "https://www.snapfreetools.com/admission-calculator";
  const title = "Custom Admission Aggregate & Target Score Planner | SnapFreeTools";
  const description =
    "Calculate your custom weighted admission aggregate, run what-if score simulations, and plan target entry test marks.";

  const graphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en-US",
        dateModified: "2026-11-29",
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://www.snapfreetools.com/#website",
          name: "SnapFreeTools",
          url: "https://www.snapfreetools.com"
        }
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#app`,
        name: "Custom Admission Aggregate & Target Score Planner",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: pageUrl,
        description,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "Custom Admission Aggregate & Target Score Planner", item: pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: ADMISSION_CALCULATOR_FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer
          }
        }))
      }
    ]
  };

  return (
    <>
      <JsonLd schema={graphSchema} />
      <AdmissionCalculatorFeature faqs={ADMISSION_CALCULATOR_FAQS} disableSchema={true} />
    </>
  );
}
