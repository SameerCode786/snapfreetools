import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import { EMI_CALCULATOR_FAQS } from "@/features/calculators/financial/emi-calculator/content/faqs";
import EMICalculatorFeature from "@/features/calculators/financial/emi-calculator";

export function generateMetadata() {
  return generatePageMetadata("emi-calculator");
}

export default function Page() {
  const pageUrl = "https://www.snapfreetools.com/emi-calculator";
  const title = "EMI Calculator & Loan Repayment Analysis Suite";
  const description =
    "Calculate Equated Monthly Installments (EMI), view detailed amortization schedules, and compare loans with our free advanced EMI calculator.";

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
        name: title,
        applicationCategory: "FinancialApplication",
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
          { "@type": "ListItem", position: 3, name: "EMI Calculator", item: pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: EMI_CALCULATOR_FAQS.map((f) => ({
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
      <EMICalculatorFeature faqs={EMI_CALCULATOR_FAQS} disableSchema={true} />
    </>
  );
}
