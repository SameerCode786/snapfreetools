import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import PowerPointToPDFFeature from "@/features/powerpoint-to-pdf";
import { FAQS_DATA } from "@/features/powerpoint-to-pdf/content/faqData";

export function generateMetadata() {
  return generatePageMetadata("powerpoint-to-pdf");
}

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "SnapFree PowerPoint to PDF Converter",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": "Convert PowerPoint presentations (.pptx) into PDF documents online for free. 100% private in-browser conversion without file uploads."
      },
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/powerpoint-to-pdf/#webpage",
        "url": "https://www.snapfreetools.com/powerpoint-to-pdf",
        "name": "PowerPoint to PDF Converter Free – Convert PPTX to PDF | SnapFreeTools",
        "description": "Convert PowerPoint to PDF online for free. Turn PPTX presentations into PDF documents while preserving slide layout and formatting. Fast and easy conversion with SnapFreeTools.",
        "breadcrumb": {
          "@id": "https://www.snapfreetools.com/powerpoint-to-pdf/#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.snapfreetools.com/powerpoint-to-pdf/#breadcrumb",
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
            "name": "PowerPoint to PDF",
            "item": "https://www.snapfreetools.com/powerpoint-to-pdf"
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
      <PowerPointToPDFFeature faqs={FAQS_DATA} />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">How PowerPoint to PDF Conversion Works</h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Upload a <code>.pptx</code> or <code>.ppt</code> presentation to export each slide as a fixed-layout PDF
            page. Converting slides to PDF preserves layout for printing, email sharing, and LMS submissions.
          </p>
          <h3 className="text-lg font-bold text-slate-900 pt-2">Formatting, Fonts &amp; Multimedia Limitations</h3>
          <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1.5">
            <li><strong>Static Output:</strong> Slide animations, transitions, embedded audio, and video do not play in standard PDF files.</li>
            <li><strong>Fonts &amp; Charts:</strong> Custom or proprietary fonts not available in the rendering environment may fall back to standard system fonts.</li>
            <li><strong>Reverse Conversion:</strong> Need to turn a PDF back into slides? Use our <a href="/pdf-to-powerpoint" className="text-emerald-700 font-semibold hover:underline">PDF to PowerPoint Converter →</a></li>
          </ul>
        </div>
      </section>
    </>
  );
}
