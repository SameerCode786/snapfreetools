import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import ImageCompressorFeature from "@/features/image-compressor";
import { IMAGE_COMPRESSOR_FAQS } from "@/features/image-compressor/content/faqs";

export function generateMetadata() {
  return generatePageMetadata("image-compressor");
}

const LAST_REVIEWED = "2026-12-02";

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/image-compressor/#webpage",
        "url": "https://www.snapfreetools.com/image-compressor",
        "name": "Compress Image to 20KB, 50KB, 100KB, 200KB Online Free",
        "description": "Compress JPG, PNG, WebP, and AVIF images to target sizes like 20KB, 50KB, 100KB, or 200KB free. Private in-browser compression with no file uploads.",
        "dateModified": LAST_REVIEWED,
        "breadcrumb": {
          "@id": "https://www.snapfreetools.com/image-compressor/#breadcrumb"
        }
      },
      {
        "@type": "SoftwareApplication",
        "name": "SnapFree Image Compressor",
        "url": "https://www.snapfreetools.com/image-compressor",
        "applicationCategory": "MultimediaApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": "Compress JPG, PNG, WebP, and AVIF images to target file sizes like 20KB, 50KB, 100KB, or 200KB online for free with private in-browser compression."
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.snapfreetools.com/image-compressor/#breadcrumb",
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
            "name": "Image Compressor",
            "item": "https://www.snapfreetools.com/image-compressor"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": IMAGE_COMPRESSOR_FAQS.map((faq) => ({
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
      <ImageCompressorFeature />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-sm text-slate-600">
        <p className="leading-relaxed">
          Compression reduces file size by adjusting quality and encoding, while resizing changes pixel dimensions. Need to change width and height first? Use{" "}
          <Link href="/image-resizer" className="text-amber-700 font-semibold hover:underline">
            Resize images
          </Link>{" "}
          before or after compressing.
        </p>
      </section>
    </>
  );
}
