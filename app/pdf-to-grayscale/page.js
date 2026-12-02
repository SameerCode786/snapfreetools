import PdfToGrayscaleFeature from "@/features/pdf-to-grayscale";
import { JsonLd } from "@/seo/structured-data";
import Link from "next/link";

const LAST_REVIEWED = "2026-12-02";

export const metadata = {
  title: "PDF to Grayscale Online Free – Grayscale PDF Converter",
  description:
    "Convert color PDF pages to grayscale online free in your browser. Choose 150 or 300 DPI and JPEG quality with no uploads — your PDF stays in your browser.",
  alternates: {
    canonical: "https://www.snapfreetools.com/pdf-to-grayscale",
  },
};

const GRAYSCALE_FAQS = [
  {
    question: "What does this tool actually do to my PDF?",
    answer:
      "The tool renders each PDF page to a canvas using pdfjs-dist, applies the ITU-R BT.601 luminance formula (Y = 0.299R + 0.587G + 0.114B) pixel-by-pixel to convert color to shades of gray, then embeds the result as a JPEG image into a new PDF page using pdf-lib. The output is an 8-bit grayscale PDF — not a black-and-white (1-bit) document."
  },
  {
    question: "What DPI and quality options are available?",
    answer:
      "You can choose between 150 DPI (smaller file, faster processing) and 300 DPI (larger file, sharper detail). Quality controls the JPEG compression level applied to each page image. Higher quality produces a larger output file with less compression artifact."
  },
  {
    question: "Is grayscale the same as black and white?",
    answer:
      "No. Grayscale images use a continuous range of shades from pure black to pure white. Black-and-white (1-bit) images contain only solid black or solid white pixels with no intermediate shades. Grayscale is commonly used for monochrome printing while keeping visual detail."
  },
  {
    question: "Are my PDF files uploaded to a server?",
    answer:
      "No. All PDF processing happens locally inside your web browser using pdfjs-dist and pdf-lib. Your file is never uploaded to any server."
  },
  {
    question: "Does the tool support password-protected PDFs?",
    answer:
      "Password-protected PDFs cannot be processed. You will need to unlock the PDF first using our Unlock PDF tool, then convert it to grayscale."
  },
  {
    question: "Will the grayscale PDF look the same as the original layout?",
    answer:
      "The page layout and content are preserved. Because each page is rendered to a canvas image and re-embedded as JPEG, the output is a raster PDF rather than a vector PDF — selectable text and vector graphics are replaced by their pixel-rendered equivalents."
  }
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.snapfreetools.com/pdf-to-grayscale/#webpage",
      "url": "https://www.snapfreetools.com/pdf-to-grayscale",
      "name": "PDF to Grayscale Online Free – Grayscale PDF Converter",
      "description":
        "Convert color PDF pages to grayscale online free in your browser. Choose 150 or 300 DPI and JPEG quality with no uploads — your PDF stays in your browser.",
      "dateModified": LAST_REVIEWED,
      "breadcrumb": {
        "@id": "https://www.snapfreetools.com/pdf-to-grayscale/#breadcrumb"
      }
    },
    {
      "@type": "SoftwareApplication",
      "name": "SnapFree PDF to Grayscale",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "All",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "description":
        "Convert color PDF pages to grayscale online free inside your browser using the ITU-R BT.601 luminance formula. Choose 150 or 300 DPI and JPEG quality. No uploads required.",
      "url": "https://www.snapfreetools.com/pdf-to-grayscale"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.snapfreetools.com/pdf-to-grayscale/#breadcrumb",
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
          "name": "PDF to Grayscale",
          "item": "https://www.snapfreetools.com/pdf-to-grayscale"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": GRAYSCALE_FAQS.map((faq) => ({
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

export default function PdfToGrayscalePage() {
  return (
    <>
      <JsonLd schema={schema} />

      {/* Visible H1 and description — prerendered in HTML */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-2">
        <h1 className="text-3xl font-black text-slate-900 mb-3">PDF to Grayscale</h1>
        <p className="text-slate-600 text-base leading-relaxed mb-4">
          Convert color PDF pages to grayscale (shades of gray) entirely inside your browser — no uploads, no servers. Each page is rendered at your chosen DPI (150 or 300) and re-encoded at your selected JPEG quality. The output uses the ITU-R BT.601 luminance formula, producing 8-bit grayscale pages suitable for monochrome printing while preserving visual detail.
        </p>
        {/* Inbound links from related PDF pages */}
        <div className="flex flex-wrap gap-2 mb-4 text-xs">
          <span className="text-slate-500 font-semibold self-center">Related:</span>
          <Link href="/compress-pdf" className="px-3 py-1.5 bg-slate-100 hover:bg-amber-50 border border-slate-200 hover:border-amber-200 text-slate-700 hover:text-amber-700 font-bold rounded-lg transition-all">Compress PDF</Link>
          <Link href="/pdf-to-jpg" className="px-3 py-1.5 bg-slate-100 hover:bg-amber-50 border border-slate-200 hover:border-amber-200 text-slate-700 hover:text-amber-700 font-bold rounded-lg transition-all">PDF to JPG</Link>
          <Link href="/extract-pdf-images" className="px-3 py-1.5 bg-slate-100 hover:bg-amber-50 border border-slate-200 hover:border-amber-200 text-slate-700 hover:text-amber-700 font-bold rounded-lg transition-all">Extract PDF Images</Link>
        </div>
      </div>

      <PdfToGrayscaleFeature />

      {/* Visible FAQ section — prerendered in HTML, matches schema text exactly */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {GRAYSCALE_FAQS.map((faq, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
              <h3 className="font-bold text-slate-800 text-sm">{faq.question}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
