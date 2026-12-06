import Link from "next/link";

export function CumulativeSeoContent() {
  return (
    <div className="space-y-8">
      <section className="bg-amber-50/60 border border-amber-200/70 rounded-3xl p-6 space-y-2">
        <h2 className="text-lg font-extrabold text-slate-900">Quick Answer: Cumulative &amp; Target GPA Formulas</h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          To update your <strong>cumulative GPA</strong>, multiply your prior GPA by completed credits, add the quality points from your new courses, and divide by total credits. To find your <strong>target GPA</strong>, compute <code>(Target GPA &times; Total Credits &minus; Current GPA &times; Completed Credits) / Upcoming Credits</code>.
        </p>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-sm text-slate-600">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-xl font-extrabold text-slate-900">Worked Examples</h2>
          <span className="text-xs text-slate-400 font-medium">Last verified: December 2026</span>
        </div>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Cumulative GPA:</strong> Prior <code>3.20</code> across <code>45</code> credits (<code>144.0</code> quality points) + <code>11</code> new credits with <code>39.3</code> quality points = <code>183.3 / 56</code> = <strong>3.27</strong>.
          </li>
          <li>
            <strong>Target GPA (Feasible):</strong> Current <code>2.50</code> across <code>30</code> credits, targeting <code>3.00</code> with <code>15</code> upcoming credits = <code>(3.00 &times; 45 &minus; 2.50 &times; 30) / 15</code> = <code>60 / 15</code> = <strong>4.00</strong> required.
          </li>
        </ul>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4 text-sm text-slate-600">
        <h2 className="text-xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
        <div>
          <h3 className="font-bold text-slate-900">How is this different from a semester-by-semester CGPA calculator?</h3>
          <p className="mt-1">
            This US calculator combines your prior cumulative GPA and individual new courses on the US 4.0 plus/minus scale, and includes a Target GPA planner. For multi-semester international CGPA tracking, use our{" "}
            <Link href="/cgpa-calculator" className="text-amber-700 font-semibold hover:underline">CGPA Calculator</Link>.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-3 text-xs sm:text-sm text-slate-600">
        <p>
          <strong>Source &amp; Disclaimer (Last verified: December 2026):</strong> Standard credit-weighted 4.0 GPA calculation; confirm your institution&apos;s repeat and rounding policies on your official transcript.
        </p>
        <div className="flex flex-wrap gap-4 font-semibold text-xs pt-2 border-t border-slate-200">
          <Link href="/us-gpa" className="text-amber-700 hover:underline">US GPA Hub &rarr;</Link>
          <Link href="/us-gpa/high-school-gpa-calculator" className="text-amber-700 hover:underline">High School GPA Calculator &rarr;</Link>
          <Link href="/cgpa-calculator" className="text-amber-700 hover:underline">General CGPA Calculator &rarr;</Link>
        </div>
      </section>
    </div>
  );
}
