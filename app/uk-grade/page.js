import { JsonLd } from "@/seo/structured-data";
import UkGradeHubFeature from "@/features/uk-grade/components/UkGradeHubFeature";

const PAGE_URL = "https://www.snapfreetools.com/uk-grade";

export const metadata = {
  title: "UK University Grade & UCAS Calculators",
  description:
    "Free UK university degree classification and UCAS Tariff points calculators for A-level, AS-level, and honours degrees.",
  alternates: { canonical: PAGE_URL },
};

export default function UkGradeHubPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#collection`,
        url: PAGE_URL,
        name: "UK University Grade & UCAS Calculators",
        description: metadata.description,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "UK Grade & UCAS", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd schema={schema} />
      <UkGradeHubFeature />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">UK Undergraduate Degree Classifications &amp; UCAS Tariff Points</h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            UK honours degrees are classified by overall weighted percentage rather than a 4.0 GPA scale. Standard
            honours bands at most UK universities are:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border border-slate-200 rounded-xl">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                <tr>
                  <th className="p-3 font-bold">Classification</th>
                  <th className="p-3 font-bold">Typical Mark</th>
                  <th className="p-3 font-bold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr><td className="p-3 font-semibold text-slate-900">First-Class Honours (1st)</td><td className="p-3">70%+</td><td className="p-3">Highest undergraduate classification</td></tr>
                <tr><td className="p-3 font-semibold text-slate-900">Upper Second-Class (2:1)</td><td className="p-3">60%–69%</td><td className="p-3">Common entry requirement for UK postgraduate study</td></tr>
                <tr><td className="p-3 font-semibold text-slate-900">Lower Second-Class (2:2)</td><td className="p-3">50%–59%</td><td className="p-3">Pass with honours</td></tr>
                <tr><td className="p-3 font-semibold text-slate-900">Third-Class Honours (3rd)</td><td className="p-3">40%–49%</td><td className="p-3">Minimum honours classification at most institutions</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-900 pt-2">UCAS Tariff Points vs. University Grades</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            UCAS Tariff points convert pre-university qualifications (such as A-levels, AS-levels, and BTECs) into a
            numerical score for university admissions (for example, an A* at A-level equals 56 UCAS points, A equals 48,
            and B equals 40). They are not used to calculate university degree classifications, and exact module
            weighting or borderline rules vary by university.
          </p>
          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-4 text-sm">
            <a href="/uk-grade/degree-classification-calculator" className="text-emerald-700 font-semibold hover:underline">UK Degree Classification Calculator →</a>
            <a href="/uk-grade/ucas-points-calculator" className="text-emerald-700 font-semibold hover:underline">UCAS Tariff Points Calculator →</a>
          </div>
        </div>
      </section>
    </>
  );
}
