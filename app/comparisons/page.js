import { Suspense } from "react";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import { COMPARISON_FAQS } from "@/features/comparisons/data/comparisonMetadata";

import ComparisonsFeature from "@/features/comparisons";

export function generateMetadata() {
  return generatePageMetadata("comparisons");
}

export default function Page() {
  const faqSchemaItems = COMPARISON_FAQS.map((faq) => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/comparisons/#webpage",
        "url": "https://www.snapfreetools.com/comparisons",
        "name": "Tool Comparisons - Compare PDF, Image & Utility Tools | SnapFreeTools",
        "description": "Compare SnapFreeTools tools side by side to find the right PDF, image, text, and utility tool for your needs. Compare features, privacy, formats, and capabilities.",
        "breadcrumb": {
          "@id": "https://www.snapfreetools.com/comparisons/#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.snapfreetools.com/comparisons/#breadcrumb",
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
            "name": "Tool Comparisons",
            "item": "https://www.snapfreetools.com/comparisons"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.snapfreetools.com/comparisons/#faqpage",
        "mainEntity": faqSchemaItems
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
        <ComparisonsFeature />
      </Suspense>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">Practical Tool Comparisons</h2>
          <p className="text-sm text-slate-600">
            Choose the right SnapFreeTools utility for your exact workflow based on output format, use case, and privacy.
          </p>
        </div>
        <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
              <tr>
                <th className="p-4 font-bold">Comparison</th>
                <th className="p-4 font-bold">Option A</th>
                <th className="p-4 font-bold">Option B</th>
                <th className="p-4 font-bold">Best Choice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              <tr>
                <td className="p-4 font-semibold text-slate-900">PDF to JPG vs PDF to PNG</td>
                <td className="p-4"><a href="/pdf-to-jpg" className="text-emerald-700 hover:underline font-medium">PDF to JPG</a> (smaller, lossy)</td>
                <td className="p-4"><a href="/pdf-to-png" className="text-emerald-700 hover:underline font-medium">PDF to PNG</a> (lossless, crisp text)</td>
                <td className="p-4">Use JPG for photos/web; PNG for diagrams and sharp text.</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-900">Extract PDF Images vs PDF to JPG</td>
                <td className="p-4"><a href="/extract-pdf-images" className="text-emerald-700 hover:underline font-medium">Extract PDF Images</a> (embedded assets)</td>
                <td className="p-4"><a href="/pdf-to-jpg" className="text-emerald-700 hover:underline font-medium">PDF to JPG</a> (full-page render)</td>
                <td className="p-4">Use Extract Images for original photos; PDF to JPG for whole pages.</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-900">GPA vs CGPA</td>
                <td className="p-4"><a href="/gpa-calculator" className="text-emerald-700 hover:underline font-medium">GPA Calculator</a> (single term)</td>
                <td className="p-4"><a href="/cgpa-calculator" className="text-emerald-700 hover:underline font-medium">CGPA Calculator</a> (cumulative)</td>
                <td className="p-4">Use GPA for one semester; CGPA for overall degree standing.</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-900">Grade vs Final Grade Calculator</td>
                <td className="p-4"><a href="/grade-calculator" className="text-emerald-700 hover:underline font-medium">Grade Calculator</a> (current average)</td>
                <td className="p-4"><a href="/final-grade-calculator" className="text-emerald-700 hover:underline font-medium">Final Grade Calculator</a> (target score)</td>
                <td className="p-4">Use Grade to check current standing; Final Grade to plan exam targets.</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-slate-900">Hours vs Time Card Calculator</td>
                <td className="p-4"><a href="/hours-calculator" className="text-emerald-700 hover:underline font-medium">Hours Calculator</a> (single shift)</td>
                <td className="p-4"><a href="/time-card-calculator" className="text-emerald-700 hover:underline font-medium">Time Card Calculator</a> (weekly/biweekly)</td>
                <td className="p-4">Use Hours for quick duration; Time Card for multi-day timesheets &amp; CSV.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
