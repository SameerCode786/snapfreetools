import Link from "next/link";
import { COLLEGE_BOARD_FIVE_GRADE_SCALE, COLLEGE_BOARD_UNWEIGHTED_SCALE } from "../utils/usGpaEngine";

export function HighSchoolSeoContent() {
  const cbRows = Object.entries(COLLEGE_BOARD_FIVE_GRADE_SCALE);
  const rows = Object.entries(COLLEGE_BOARD_UNWEIGHTED_SCALE);

  return (
    <div className="space-y-8">
      <section className="bg-amber-50/60 border border-amber-200/70 rounded-3xl p-6 space-y-2">
        <h2 className="text-lg font-extrabold text-slate-900">Quick Answer: How High School GPA Works</h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          An <strong>unweighted GPA</strong> converts each grade to a standard 4.0 scale (A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0) and averages them by credit hours. A <strong>weighted GPA</strong> adds extra points for Honors (commonly +0.5) and AP/IB courses (commonly +1.0), though exact weights vary by school district. All results are rounded to 2 decimal places.
        </p>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-xl font-extrabold text-slate-900">College Board 5-Grade Unweighted Scale</h2>
          <span className="text-xs text-slate-400 font-medium">Last verified: December 2026</span>
        </div>
        <p className="text-sm text-slate-600">
          <a
            href="https://bigfuture.collegeboard.org/plan-for-college/get-started/how-to-calculate-gpa-4.0-scale"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-700 font-semibold hover:underline"
          >
            College Board BigFuture (checked 6 December 2026)
          </a>{" "}
          publishes a 5-grade unweighted scale and notes: <em>&ldquo;Some schools don&rsquo;t use pluses and minuses, and others have different grade cutoffs.&rdquo;</em>
        </p>
        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase text-[11px]">
                <th className="p-3">Letter Grade</th>
                <th className="p-3">Percent Range</th>
                <th className="p-3">GPA Points (4.0)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {cbRows.map(([grade, info]) => (
                <tr key={grade}>
                  <td className="p-3 font-bold text-slate-900">{grade}</td>
                  <td className="p-3 font-mono">{info.range}%</td>
                  <td className="p-3 font-mono">{info.points.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">Common Plus/Minus 4.0 Scale (Common preset +0.5 / +1.0)</h2>
        <p className="text-sm text-slate-600">
          Many US high schools use a plus/minus 4.0 scale (a common scale; schools vary — not attributed to College Board). Use the preset selector above to match your school&apos;s handbook.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase text-[11px]">
                <th className="p-3">Letter Grade</th>
                <th className="p-3">Unweighted (4.0)</th>
                <th className="p-3">Honors (+0.5)</th>
                <th className="p-3">AP / IB (+1.0)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {rows.map(([grade, pts]) => (
                <tr key={grade}>
                  <td className="p-3 font-bold text-slate-900">{grade}</td>
                  <td className="p-3 font-mono">{pts.toFixed(1)}</td>
                  <td className="p-3 font-mono">{pts > 0 ? (pts + 0.5).toFixed(1) : "0.0"}</td>
                  <td className="p-3 font-mono">{pts > 0 ? (pts + 1.0).toFixed(1) : "0.0"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3 text-sm text-slate-600">
        <h2 className="text-xl font-extrabold text-slate-900">Worked Example (+0.5 Honors / +1.0 AP)</h2>
        <p>
          Suppose a student takes three 1-credit courses: <strong>A in AP Calculus (5.0 weighted / 4.0 unweighted)</strong>, <strong>B in Honors English (3.5 weighted / 3.0 unweighted)</strong>, and <strong>C in Regular US History (2.0 / 2.0)</strong>:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li><strong>Weighted GPA:</strong> (5.0 + 3.5 + 2.0) / 3 = 10.5 / 3 = <strong>3.50</strong></li>
          <li><strong>Unweighted GPA:</strong> (4.0 + 3.0 + 2.0) / 3 = 9.0 / 3 = <strong>3.00</strong></li>
        </ul>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-sm text-slate-600">
        <h2 className="text-xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
        <div>
          <h3 className="font-bold text-slate-900">Do colleges look at weighted or unweighted GPA?</h3>
          <p className="mt-1">
            Colleges review both your GPA and course rigor. Many admissions offices recalculate your GPA on an unweighted 4.0 scale using core academic subjects so applicants from different high schools can be compared fairly.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Do F grades get Honors or AP weight?</h3>
          <p className="mt-1">
            No. A failing grade (F = 0.0) does not earn extra Honors or AP weighting points.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-3 text-xs sm:text-sm text-slate-600">
        <p>
          <strong>Source &amp; Disclaimer (Last verified: December 2026):</strong> Unweighted 4.0 scale per{" "}
          <a href="https://bigfuture.collegeboard.org/plan-for-college/get-started/how-to-calculate-gpa-4.0-scale" target="_blank" rel="noopener noreferrer" className="text-amber-700 font-semibold hover:underline">
            College Board BigFuture
          </a>
          . Weighting policies differ by school district; confirm your official GPA on your school transcript.
        </p>
        <div className="flex flex-wrap gap-4 font-semibold text-xs pt-2 border-t border-slate-200">
          <Link href="/us-gpa" className="text-amber-700 hover:underline">US GPA Hub &rarr;</Link>
          <Link href="/us-gpa/uc-gpa-calculator" className="text-amber-700 hover:underline">UC GPA Calculator &rarr;</Link>
          <Link href="/gpa-calculator" className="text-amber-700 hover:underline">General GPA Calculator &rarr;</Link>
        </div>
      </section>
    </div>
  );
}
