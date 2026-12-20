import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import ReadingTimeCalculatorFeature from "@/features/reading-time-calculator";

const PAGE_URL = "https://www.snapfreetools.com/reading-time-calculator";
const LAST_REVIEWED = "2026-12-20";

export function generateMetadata() {
  return generatePageMetadata("reading-time-calculator");
}

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        "url": PAGE_URL,
        "name": "Reading Time Calculator – Words to Minutes | SnapFreeTools",
        "description": "Estimate reading time from a word count or pasted text, or calculate how many words fit your available reading time.",
        "dateModified": LAST_REVIEWED,
        "breadcrumb": {
          "@id": `${PAGE_URL}#breadcrumb`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${PAGE_URL}#application`,
        "name": "SnapFreeTools Reading Time Calculator",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
        },
        "description": "A browser-based calculator for estimating reading duration or words readable at a selected words-per-minute rate.",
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
            "name": "Tools",
            "item": "https://www.snapfreetools.com/tools",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Reading Time Calculator",
            "item": PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <ReadingTimeCalculatorFeature />
    </>
  );
}
