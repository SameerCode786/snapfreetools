import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import { SAVINGS_FAQS } from "@/features/calculators/financial/savings-calculator/content/faqs";
import SavingsCalculatorSuite from "@/features/calculators/financial/savings-calculator";

export function generateMetadata() {
  return generatePageMetadata("savings-calculator");
}

export default function SavingsCalculatorPage() {
  const pageUrl = "https://www.snapfreetools.com/savings-calculator";
  const title = "Savings Calculator & Growth Analysis Suite | SnapFreeTools";
  const description =
    "Calculate your savings growth, monthly contributions, and compound interest. Plan your emergency fund and reach your savings goals faster.";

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
          { "@type": "ListItem", position: 3, name: "Savings Calculator", item: pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: SAVINGS_FAQS.map((f) => ({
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
      <SavingsCalculatorSuite faqs={SAVINGS_FAQS} disableSchema={true} />
    </>
  );
}
