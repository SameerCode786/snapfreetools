import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import { CREDIT_HOUR_CALCULATOR_FAQS } from "@/features/calculators/student-admission/credit-hour-calculator/content/faqs";
import CreditHourCalculatorFeature from "@/features/calculators/student-admission/credit-hour-calculator";

export function generateMetadata() {
  return generatePageMetadata("credit-hour-calculator");
}

// Last reviewed date — update here and in educationalContent.js together
const LAST_REVIEWED = "2026-11-30";

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/credit-hour-calculator/#webpage",
        "url": "https://www.snapfreetools.com/credit-hour-calculator",
        "name": "Credit Hour Calculator – Calculate College Credits & Degree Progress",
        "description": "Calculate how many credit hours you have, sum semester course credits, and find remaining credits to graduate with our free credits calculator.",
        "dateModified": LAST_REVIEWED,
        "breadcrumb": {
          "@id": "https://www.snapfreetools.com/credit-hour-calculator/#breadcrumb"
        }
      },
      {
        "@type": "SoftwareApplication",
        "name": "SnapFree Credit Hour Calculator",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": "Calculate your total college credit hours, semester workload, and track your degree progress instantly.",
        "url": "https://www.snapfreetools.com/credit-hour-calculator"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.snapfreetools.com/credit-hour-calculator/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.snapfreetools.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Calculators",
            "item": "https://www.snapfreetools.com/calculators"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Credit Hour Calculator",
            "item": "https://www.snapfreetools.com/credit-hour-calculator"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": CREDIT_HOUR_CALCULATOR_FAQS.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  return (
    <>
      <JsonLd schema={schema} />
      <CreditHourCalculatorFeature faqs={CREDIT_HOUR_CALCULATOR_FAQS} lastReviewed={LAST_REVIEWED} />
    </>
  );
}
