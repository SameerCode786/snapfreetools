import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import QuarterSemesterCreditCalculatorFeature from "@/features/calculators/student-admission/quarter-semester-credit-calculator";
import { QUARTER_SEMESTER_CREDIT_FAQS } from "@/features/calculators/student-admission/quarter-semester-credit-calculator/content/faqs";

const PAGE_URL = "https://www.snapfreetools.com/quarter-to-semester-credit-calculator";
const LAST_REVIEWED = "2026-12-16";

export function generateMetadata() {
  return generatePageMetadata("quarter-to-semester-credit-calculator");
}

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        "url": PAGE_URL,
        "name": "Quarter Credits to Semester Credits Calculator | SnapFreeTools",
        "description": "Convert quarter credits to semester credits or semester credits to quarter credits with a free, instant calculator.",
        "dateModified": LAST_REVIEWED,
        "breadcrumb": {
          "@id": `${PAGE_URL}#breadcrumb`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${PAGE_URL}#application`,
        "name": "SnapFreeTools Quarter Credits to Semester Credits Calculator",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
        },
        "description": "A browser-based calculator for estimating quarter-to-semester and semester-to-quarter credit conversions.",
        "url": PAGE_URL,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.snapfreetools.com",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Calculators",
            "item": "https://www.snapfreetools.com/calculators",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Quarter Credits to Semester Credits Calculator",
            "item": PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <QuarterSemesterCreditCalculatorFeature
        faqs={QUARTER_SEMESTER_CREDIT_FAQS}
        lastReviewed="December 16, 2026"
      />
    </>
  );
}
