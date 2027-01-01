import { Suspense } from "react";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";

import GuidesFeature from "@/features/guides";

export function generateMetadata() {
  return generatePageMetadata("guides");
}

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/guides/#webpage",
        "url": "https://www.snapfreetools.com/guides",
        "name": "Guides & Resources | SnapFreeTools",
        "description": "Learn how to resize, compress, convert, protect, and manage images, PDFs, and files with practical guides from SnapFreeTools.",
        "breadcrumb": {
          "@id": "https://www.snapfreetools.com/guides/#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.snapfreetools.com/guides/#breadcrumb",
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
            "name": "Guides & Resources",
            "item": "https://www.snapfreetools.com/guides"
          }
        ]
      }
    ]
  };

  return (
    <>
      <JsonLd schema={schema} />
      <Suspense fallback={
        <div className="min-h-screen bg-slate-50/50 flex items-center justify-center p-12">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <GuidesFeature />
      </Suspense>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-10">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">Browse Guides &amp; Resources by Category</h2>
          <p className="text-sm text-slate-600">
            Explore practical guides, worked examples, and step-by-step calculators across our core tool categories.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h3 className="font-bold text-slate-900">Student &amp; GPA Guides</h3>
            <p className="text-xs text-slate-600">Understand semester GPA, cumulative CGPA, and weighted final grades.</p>
            <ul className="space-y-1.5 text-sm">
              <li><a href="/guides/how-to-find-college-credits" className="text-emerald-700 hover:underline font-medium">How to Find Your College Credits →</a></li>
              <li><a href="/how-to-calculate-gpa" className="text-emerald-700 hover:underline font-medium">How to Calculate GPA →</a></li>
              <li><a href="/gpa-vs-cgpa" className="text-emerald-700 hover:underline font-medium">GPA vs CGPA Explained →</a></li>
              <li><a href="/what-is-a-good-gpa" className="text-emerald-700 hover:underline font-medium">What Is a Good GPA? →</a></li>
              <li><a href="/blog/top-student-calculators-for-college" className="text-emerald-700 hover:underline font-medium">Top Student Calculators for College →</a></li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h3 className="font-bold text-slate-900">PDF &amp; Document Guides</h3>
            <p className="text-xs text-slate-600">Convert, merge, split, compress, and extract content from PDFs in your browser.</p>
            <ul className="space-y-1.5 text-sm">
              <li><a href="/pdf-to-word" className="text-emerald-700 hover:underline font-medium">PDF to Word with OCR →</a></li>
              <li><a href="/merge-pdf" className="text-emerald-700 hover:underline font-medium">Merge PDF Files →</a></li>
              <li><a href="/compress-pdf" className="text-emerald-700 hover:underline font-medium">Compress PDF Size →</a></li>
              <li><a href="/extract-pdf-images" className="text-emerald-700 hover:underline font-medium">Extract Images from PDF →</a></li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h3 className="font-bold text-slate-900">Financial Calculator Guides</h3>
            <p className="text-xs text-slate-600">Plan loans, compound interest, and 2026–2027 US paycheck withholding.</p>
            <ul className="space-y-1.5 text-sm">
              <li><a href="/blog/how-to-use-a-loan-calculator" className="text-emerald-700 hover:underline font-medium">How to Use a Loan Calculator →</a></li>
              <li><a href="/blog/how-to-calculate-compound-interest" className="text-emerald-700 hover:underline font-medium">How to Calculate Compound Interest →</a></li>
              <li><a href="/paycheck-calculator" className="text-emerald-700 hover:underline font-medium">US Paycheck Calculator (2026 &amp; 2027) →</a></li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h3 className="font-bold text-slate-900">Text &amp; Productivity Guides</h3>
            <p className="text-xs text-slate-600">Count words, estimate reading time, and track work hours accurately.</p>
            <ul className="space-y-1.5 text-sm">
              <li><a href="/word-counter" className="text-emerald-700 hover:underline font-medium">Word &amp; Character Counter →</a></li>
              <li><a href="/hours-calculator" className="text-emerald-700 hover:underline font-medium">Hours Calculator →</a></li>
              <li><a href="/time-card-calculator" className="text-emerald-700 hover:underline font-medium">Time Card Calculator →</a></li>
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
            <h3 className="font-bold text-slate-900">Image Processing Guides</h3>
            <p className="text-xs text-slate-600">Compress, resize, and extract text from images without server uploads.</p>
            <ul className="space-y-1.5 text-sm">
              <li><a href="/image-compressor" className="text-emerald-700 hover:underline font-medium">Image Compressor →</a></li>
              <li><a href="/image-resizer" className="text-emerald-700 hover:underline font-medium">Image Resizer →</a></li>
              <li><a href="/image-to-text" className="text-emerald-700 hover:underline font-medium">Image to Text (OCR) →</a></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
