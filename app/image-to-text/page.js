import { JsonLd } from "@/seo/structured-data";
import { generatePageMetadata } from "@/seo/metadata";
import ImageToTextFeature from "@/features/image-to-text";
import ImageToTextEducationalContent, {
  IMAGE_OCR_FAQS,
} from "@/features/image-to-text/content/educationalContent";

export function generateMetadata() {
  return generatePageMetadata("image-to-text");
}

export default function Page() {
  const url = "https://www.snapfreetools.com/image-to-text";
  const description =
    "Extract editable text from JPG, PNG, WebP images, and screenshots with browser-based OCR. Process images on your device; non-English language data may download.";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#application`,
        "name": "SnapFree Image to Text Converter",
        "url": url,
        "applicationCategory": "MultimediaApplication",
        "operatingSystem": "All",
        "browserRequirements": "Requires a modern browser with JavaScript and WebAssembly support",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "description": description,
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        "url": url,
        "name": "Image to Text Converter – Free Online OCR | SnapFreeTools",
        "description": description,
        "breadcrumb": { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.snapfreetools.com" },
          { "@type": "ListItem", "position": 2, "name": "Image Tools", "item": "https://www.snapfreetools.com/tools" },
          { "@type": "ListItem", "position": 3, "name": "Image to Text", "item": url },
        ],
      },
      {
        "@type": "FAQPage",
        "mainEntity": IMAGE_OCR_FAQS.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <ImageToTextFeature />
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <ImageToTextEducationalContent />
      </section>
    </>
  );
}
