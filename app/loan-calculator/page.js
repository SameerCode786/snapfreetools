import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import { LOAN_CALCULATOR_FAQS } from "@/features/calculators/financial/loan-calculator/content/faqs";
import LoanCalculatorFeature from "@/features/calculators/financial/loan-calculator";

export function generateMetadata() {
  return generatePageMetadata("loan-calculator");
}

export default function Page() {
  const pageUrl = "https://www.snapfreetools.com/loan-calculator";
  const title = "Loan Calculator & Amortization Schedule with Extra Payments | SnapFreeTools";
  const description =
    "Calculate loan payments, view a yearly or monthly amortization schedule, and model extra monthly, yearly, or one-time payments with interest and time saved.";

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
        name: "Loan Calculator & Amortization Schedule with Extra Payments",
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
          { "@type": "ListItem", position: 3, name: "Loan Calculator", item: pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: LOAN_CALCULATOR_FAQS.map((f) => ({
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
      <LoanCalculatorFeature faqs={LOAN_CALCULATOR_FAQS} disableSchema={true} />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-sm text-slate-600">
        <p className="leading-relaxed">
          Want to compare standard installment schedules or review step-by-step inputs? Try our{" "}
          <Link href="/emi-calculator" className="text-amber-700 font-semibold hover:underline">
            EMI calculator
          </Link>{" "}
          or read{" "}
          <Link href="/blog/how-to-use-a-loan-calculator" className="text-amber-700 font-semibold hover:underline">
            How to use a loan calculator
          </Link>{" "}
          for repayment planning tips.
        </p>
      </section>
    </>
  );
}
