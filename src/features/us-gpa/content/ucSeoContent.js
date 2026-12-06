import Link from "next/link";

export function UcSeoContent() {
  return (
    <div className="space-y-8">
      <section className="bg-amber-50/60 border border-amber-200/70 rounded-3xl p-6 space-y-2">
        <h2 className="text-lg font-extrabold text-slate-900">Quick Answer: How UC GPA Is Calculated</h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          UC counts only A–G courses completed between the <strong>summer after 9th grade through the summer after 11th grade</strong>. Plus/minus modifiers are ignored (A = 4, B = 3, C = 2, D = 1, F = 0). You earn <strong>+1 extra point</strong> per semester of UC-approved honors/AP/IB/college coursework (grade C or better), capped at <strong>8 honors points total</strong> with no more than <strong>4 from 10th grade</strong>.
        </p>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-sm text-slate-600">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-xl font-extrabold text-slate-900">Official UC GPA Rules Summary</h2>
          <span className="text-xs text-slate-400 font-medium">Last verified: December 2026</span>
        </div>
        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase text-[11px]">
                <th className="p-3">Rule</th>
                <th className="p-3">UC Policy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-3 font-bold text-slate-900">Grade Points</td>
                <td className="p-3">A = 4, B = 3, C = 2, D = 1, F = 0 (pluses and minuses do not count)</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900">Eligible Years &amp; Summers</td>
                <td className="p-3">10th &amp; 11th grade A–G courses; summer after 9th &amp; 10th count as 10th; summer after 11th counts as 11th</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900">Honors Cap</td>
                <td className="p-3">Max 8 semesters (+1 each) across 10th &amp; 11th; max 4 from 10th grade; D or F earns no extra point</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-slate-900">Minimum Eligibility &amp; Rounding</td>
                <td className="p-3">3.00 GPA for California residents; 3.40 GPA for non-residents. UC states: &ldquo;Do not round up or down.&rdquo; (displayed to 2 decimals without rounding up).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3 text-sm text-slate-600">
        <h2 className="text-xl font-extrabold text-slate-900">Worked Example (10th-Grade Cap Applied)</h2>
        <p>
          Suppose a student takes <strong>5 UC honors semesters in 10th grade</strong> (all A = 4) and <strong>5 regular semesters in 11th grade</strong> (all B = 3), for 10 semesters total:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li><strong>Unweighted UC GPA:</strong> (5×4 + 5×3) / 10 = 35 / 10 = <strong>3.50</strong></li>
          <li><strong>Weighted &amp; Capped UC GPA:</strong> 10th-grade honors are capped at 4 points, so (35 + 4) / 10 = <strong>3.90</strong></li>
          <li><strong>Fully Weighted UC GPA:</strong> All 5 eligible honors points count, so (35 + 5) / 10 = <strong>4.00</strong></li>
        </ul>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-sm text-slate-600">
        <h2 className="text-xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
        <div>
          <h3 className="font-bold text-slate-900">Do 9th or 12th grade courses count in UC GPA?</h3>
          <p className="mt-1">
            No. Only A–G courses taken from the summer after 9th grade through the summer after 11th grade are used in the UC GPA calculation.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Do non-California residents get honors points for school-honors courses?</h3>
          <p className="mt-1">
            For non-residents, UC grants honors weight for AP, IB, or UC-transferable college courses only, not school-designated honors courses.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-3 text-xs sm:text-sm text-slate-600">
        <p>
          <strong>Source &amp; Disclaimer (Last verified: December 2026):</strong>{" "}
          <a href="https://admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/gpa-requirement.html" target="_blank" rel="noopener noreferrer" className="text-amber-700 font-semibold hover:underline">
            University of California Admissions – GPA Requirement
          </a>
          . Confirm A–G course eligibility on your official UC application.
        </p>
        <div className="flex flex-wrap gap-4 font-semibold text-xs pt-2 border-t border-slate-200">
          <Link href="/us-gpa" className="text-amber-700 hover:underline">US GPA Hub &rarr;</Link>
          <Link href="/us-gpa/high-school-gpa-calculator" className="text-amber-700 hover:underline">High School GPA Calculator &rarr;</Link>
          <Link href="/gpa-calculator" className="text-amber-700 hover:underline">General GPA Calculator &rarr;</Link>
        </div>
      </section>
    </div>
  );
}
