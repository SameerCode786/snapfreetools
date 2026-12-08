import Link from "next/link";

export function DegreeSeoContent() {
  return (
    <div className="space-y-8">
      <section className="bg-amber-50/60 border border-amber-200/70 rounded-3xl p-6 space-y-2">
        <h2 className="text-lg font-extrabold text-slate-900">Quick Answer: UK Honours Classification Bands</h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          Commonly used UK undergraduate honours bands are <strong>First-Class (70%+)</strong>, <strong>Upper Second / 2:1 (60–69%)</strong>, <strong>Lower Second / 2:2 (50–59%)</strong>, and <strong>Third-Class (40–49%)</strong>. Year weightings (such as 33/67, 1/3 &amp; 2/3, or 50/50) and borderline rounding are decided by each university&apos;s own academic regulations.
        </p>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-xl font-extrabold text-slate-900">Commonly Used Classification Bands</h2>
          <span className="text-xs text-slate-400 font-medium">Last verified: December 2026</span>
        </div>
        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase text-[11px]">
                <th className="p-3">Classification</th>
                <th className="p-3">Common Percentage Band</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              <tr><td className="p-3 font-bold text-slate-900">First-Class Honours (1st)</td><td className="p-3 font-mono">70% and above</td></tr>
              <tr><td className="p-3 font-bold text-slate-900">Upper Second-Class (2:1)</td><td className="p-3 font-mono">60% – 69%</td></tr>
              <tr><td className="p-3 font-bold text-slate-900">Lower Second-Class (2:2)</td><td className="p-3 font-mono">50% – 59%</td></tr>
              <tr><td className="p-3 font-bold text-slate-900">Third-Class Honours (3rd)</td><td className="p-3 font-mono">40% – 49%</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3 text-sm text-slate-600">
        <h2 className="text-xl font-extrabold text-slate-900">Worked Example</h2>
        <p>
          With <strong>Year 2 = 65%</strong> and <strong>Year 3 = 72%</strong>:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>At <strong>0.33 / 0.67</strong> weights: <code>65 × 0.33 + 72 × 0.67</code> = <code>21.45 + 48.24</code> = <strong>69.69%</strong> (2:1)</li>
          <li>At exact <strong>1/3 and 2/3</strong> weights: <code>(65 × 1 + 72 × 2) / 3</code> = <code>209 / 3</code> = <strong>69.67%</strong> (2:1)</li>
        </ul>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-sm text-slate-600">
        <h2 className="text-xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
        <div>
          <h3 className="font-bold text-slate-900">Do all UK universities use the same year weighting?</h3>
          <p className="mt-1">
            No. Some universities use 33/67, 1/3 &amp; 2/3, 40/60, or 50/50, and some apply borderline or credit-exit rules. Check your university&apos;s academic regulations.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-3 text-xs sm:text-sm text-slate-600">
        <p>
          <strong>Example University Rules &amp; Disclaimer (Last verified: December 2026):</strong> Each UK university sets its own degree classification rules. Examples include{" "}
          <a href="https://www.bristol.ac.uk/academic-quality/degree-outcomes-statement/degree-classification-guide" target="_blank" rel="noopener noreferrer" className="text-amber-700 font-semibold hover:underline">
            University of Bristol
          </a>{" "}
          (first year marks do not contribute; final mark reflects average attainment across subsequent years) and{" "}
          <a href="https://warwick.ac.uk/services/aro/dar/quality/categories/examinations/conventions/ug20" target="_blank" rel="noopener noreferrer" className="text-amber-700 font-semibold hover:underline">
            University of Warwick
          </a>{" "}
          (module marks combined into First, 2:1, 2:2, Third, Pass, or no degree, with departmental borderline criteria). When a result is close below a boundary (e.g., 69.69%), some universities may award the higher class under their borderline rules, though this is never guaranteed.
        </p>
        <div className="flex flex-wrap gap-4 font-semibold text-xs pt-2 border-t border-slate-200">
          <Link href="/uk-grade" className="text-amber-700 hover:underline">UK Grade Hub &rarr;</Link>
          <Link href="/uk-grade/ucas-points-calculator" className="text-amber-700 hover:underline">UCAS Points Calculator &rarr;</Link>
        </div>
      </section>
    </div>
  );
}
