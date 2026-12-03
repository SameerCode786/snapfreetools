import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import ExtractPdfImagesFeature from "@/features/extract-pdf-images";
import { FAQS_DATA } from "@/features/extract-pdf-images/content/educationalContent";
import Link from "next/link";

export function generateMetadata() {
  return generatePageMetadata("extract-pdf-images");
}

const LAST_REVIEWED = "2026-12-03";

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "SnapFree Extract PDF Images",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": "Pull embedded photos, logos, and graphics from any PDF file in your browser. Download individual images or save all as a ZIP with no uploads.",
        "url": "https://www.snapfreetools.com/extract-pdf-images"
      },
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/extract-pdf-images/#webpage",
        "url": "https://www.snapfreetools.com/extract-pdf-images",
        "name": "Extract Images from PDF Free – Save PDF Photos Online",
        "description": "Pull embedded photos, logos, and graphics from any PDF file in your browser. Download individual images or save all as a ZIP with no uploads.",
        "dateModified": LAST_REVIEWED,
        "breadcrumb": {
          "@id": "https://www.snapfreetools.com/extract-pdf-images/#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.snapfreetools.com/extract-pdf-images/#breadcrumb",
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
            "name": "PDF Tools",
            "item": "https://www.snapfreetools.com/pdf-tools"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Extract PDF Images",
            "item": "https://www.snapfreetools.com/extract-pdf-images"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": FAQS_DATA.map((faq) => ({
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
      {/* Visible H1 and inbound links — prerendered in HTML */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-2">
        <h1 className="text-3xl font-black text-slate-900 mb-3">Extract Images from PDF</h1>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          Pull embedded photos, logos, and graphics from any PDF file — directly in your browser with no server uploads. Download individual images or export all as a ZIP.
        </p>
        <div className="flex flex-wrap gap-2 mb-4 text-xs">
          <span className="text-slate-500 font-semibold self-center">Related:</span>
          <Link href="/pdf-to-jpg" className="px-3 py-1.5 bg-slate-100 hover:bg-amber-50 border border-slate-200 hover:border-amber-200 text-slate-700 hover:text-amber-700 font-bold rounded-lg transition-all">PDF to JPG</Link>
          <Link href="/compress-pdf" className="px-3 py-1.5 bg-slate-100 hover:bg-amber-50 border border-slate-200 hover:border-amber-200 text-slate-700 hover:text-amber-700 font-bold rounded-lg transition-all">Compress PDF</Link>
          <Link href="/pdf-to-grayscale" className="px-3 py-1.5 bg-slate-100 hover:bg-amber-50 border border-slate-200 hover:border-amber-200 text-slate-700 hover:text-amber-700 font-bold rounded-lg transition-all">PDF to Grayscale</Link>
        </div>
      </div>
      <ExtractPdfImagesFeature />
    </>
  );
}
