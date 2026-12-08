import Link from "next/link";
import { UCAS_A_LEVEL_POINTS, UCAS_AS_LEVEL_POINTS } from "../utils/ukGradeEngine";

export function UcasSeoContent() {
  const aRows = Object.entries(UCAS_A_LEVEL_POINTS);
  const asRows = Object.entries(UCAS_AS_LEVEL_POINTS);

  return (
    <div className="space-y-8">
      <section className="bg-amber-50/60 border border-amber-200/70 rounded-3xl p-6 space-y-2">
        <h2 className="text-lg font-extrabold text-slate-900">Quick Answer: How UCAS Tariff Points Work</h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          Under the UCAS Tariff scale, A-level grades earn <strong>A* = 56, A = 48, B = 40, C = 32, D = 24, E = 16</strong> points, and AS-level grades earn <strong>A = 20, B = 16, C = 12, D = 10, E = 6</strong> points. If you take both AS and A-level in the same subject, only the A-level counts. Totals are indicative; each university decides which qualifications it accepts.
        </p>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-xl font-extrabold text-slate-900">UCAS Tariff Table (A-Level &amp; AS-Level)</h2>
          <span className="text-xs text-slate-400 font-medium">Last verified: December 2026</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase text-[11px]">
                  <th className="p-3">A-Level Grade</th>
                  <th className="p-3">UCAS Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {aRows.map(([g, pts]) => (
                  <tr key={g}><td className="p-3 font-bold text-slate-900">{g}</td><td className="p-3 font-mono">{pts}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase text-[11px]">
                  <th className="p-3">AS-Level Grade</th>
                  <th className="p-3">UCAS Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {asRows.map(([g, pts]) => (
                  <tr key={g}><td className="p-3 font-bold text-slate-900">{g}</td><td className="p-3 font-mono">{pts}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3 text-sm text-slate-600">
        <h2 className="text-xl font-extrabold text-slate-900">Worked Example</h2>
        <p>
          For <strong>A*AA</strong> at A-level: <code>56 + 48 + 48</code> = <strong>152 UCAS Tariff points</strong>. If you also enter an AS-level in Mathematics (20) alongside A-level Mathematics (48), only the A-level counts (<strong>48</strong>, not 68).
        </p>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-sm text-slate-600">
        <h2 className="text-xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
        <div>
          <h3 className="font-bold text-slate-900">Do all UK universities use UCAS Tariff points?</h3>
          <p className="mt-1">
            No. Many universities make grade-based offers (for example, AAB) rather than Tariff-point offers. Always check the entry requirements for your specific course.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-3 text-xs sm:text-sm text-slate-600">
        <p>
          <strong>Source &amp; Disclaimer (Last verified: December 2026):</strong>{" "}
          <a href="https://www.ucas.com/applying/before-you-apply/what-and-where-to-study/entry-requirements/calculate-your-ucas-tariff-points" target="_blank" rel="noopener noreferrer" className="text-amber-700 font-semibold hover:underline">
            UCAS Tariff Points Calculator &amp; Tables (ucas.com)
          </a>
          . For BTEC, T-level, EPQ, or other Level 3 qualifications, use UCAS&apos;s own Tariff calculator. Totals are indicative only.
        </p>
        <div className="flex flex-wrap gap-4 font-semibold text-xs pt-2 border-t border-slate-200">
          <Link href="/uk-grade" className="text-amber-700 hover:underline">UK Grade Hub &rarr;</Link>
          <Link href="/uk-grade/degree-classification-calculator" className="text-amber-700 hover:underline">UK Degree Classification &rarr;</Link>
        </div>
      </section>
    </div>
  );
}
