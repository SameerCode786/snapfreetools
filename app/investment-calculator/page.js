import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import { INVESTMENT_FAQS } from "@/features/calculators/financial/investment-calculator/content/faqs";
import InvestmentCalculatorSuite from "@/features/calculators/financial/investment-calculator";

export function generateMetadata() {
  return generatePageMetadata("investment-calculator");
}

export default function InvestmentCalculatorPage() {
  const pageUrl = "https://www.snapfreetools.com/investment-calculator";
  const title = "Investment Calculator & Growth Analysis Suite | SnapFreeTools";
  const description =
    "Calculate compound interest, future value, and monthly investment growth. Our premium investment calculator includes inflation analysis and goal planning.";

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
          { "@type": "ListItem", position: 3, name: "Investment Calculator", item: pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: INVESTMENT_FAQS.map((f) => ({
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
      <InvestmentCalculatorSuite disableSchema={true} />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-sm text-slate-600">
        <p className="leading-relaxed">
          Want to understand the math behind long-term investment growth? Read{" "}
          <Link href="/blog/how-to-calculate-compound-interest" className="text-amber-700 font-semibold hover:underline">
            How to calculate compound interest
          </Link>{" "}
          for formulas and examples.
        </p>
      </section>
    </>
  );
}
