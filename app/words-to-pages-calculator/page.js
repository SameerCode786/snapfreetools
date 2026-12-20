import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import WordsToPagesCalculatorFeature from "@/features/words-to-pages-calculator";

const PAGE_URL = "https://www.snapfreetools.com/words-to-pages-calculator";
const LAST_REVIEWED = "2026-12-17";

export function generateMetadata() {
  return generatePageMetadata("words-to-pages-calculator");
}

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        "url": PAGE_URL,
        "name": "Words to Pages Calculator – Single & Double Spaced | SnapFreeTools",
        "description": "Estimate pages from a word count or words from a page target using adjustable document formatting.",
        "dateModified": LAST_REVIEWED,
        "breadcrumb": {
          "@id": `${PAGE_URL}#breadcrumb`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${PAGE_URL}#application`,
        "name": "SnapFreeTools Words to Pages Calculator",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
        },
        "description": "A browser-based estimator for converting word counts to pages and page targets to words.",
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
            "name": "Words to Pages Calculator",
            "item": PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <WordsToPagesCalculatorFeature lastReviewed="December 17, 2026" />
    </>
  );
}
