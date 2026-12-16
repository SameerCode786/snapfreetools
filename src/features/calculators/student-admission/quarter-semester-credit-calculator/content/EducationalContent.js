const QUARTER_TO_SEMESTER_ROWS = [
  [1, "0.67"],
  [2, "1.33"],
  [3, "2"],
  [4, "2.67"],
  [5, "3.33"],
  [6, "4"],
  [9, "6"],
  [12, "8"],
  [15, "10"],
  [18, "12"],
  [24, "16"],
  [45, "30"],
  [60, "40"],
  [90, "60"],
  [135, "90"],
  [180, "120"],
];

export default function EducationalContent({ lastReviewed }) {
  return (
    <article className="space-y-10 text-slate-700">
      <section aria-labelledby="conversion-answer">
        <h2 id="conversion-answer" className="text-2xl font-extrabold text-slate-900">
          The quarter-to-semester credit conversion
        </h2>
        <p className="mt-3 leading-relaxed">
          A common U.S. estimate is that <strong>one quarter credit equals two-thirds of a semester credit</strong>.
          Multiply quarter credits by 2/3 (or divide by 1.5) to estimate semester credits. To convert in the
          other direction, multiply semester credits by 1.5. Individual colleges decide their own transfer
          evaluations.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="font-bold text-slate-900">Quarter to semester</h3>
            <p className="mt-1 font-mono text-sm">Semester credits = quarter credits × 2/3</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="font-bold text-slate-900">Semester to quarter</h3>
            <p className="mt-1 font-mono text-sm">Quarter credits = semester credits × 1.5</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="conversion-examples">
        <h2 id="conversion-examples" className="text-2xl font-extrabold text-slate-900">
          Quarter-credit conversion examples
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <p className="rounded-xl bg-slate-50 p-4">
            <strong>90 quarter credits:</strong> 90 × 2/3 = 60 semester credits.
          </p>
          <p className="rounded-xl bg-slate-50 p-4">
            <strong>180 quarter credits:</strong> 180 × 2/3 = 120 semester credits.
          </p>
          <p className="rounded-xl bg-slate-50 p-4">
            <strong>4 quarter credits:</strong> 4 × 2/3 = 2.666… semester credits, displayed as 2.67.
          </p>
          <p className="rounded-xl bg-slate-50 p-4">
            <strong>Several courses:</strong> 5 + 4 + 3 = 12 quarter credits; 12 × 2/3 = 8 semester credits.
          </p>
        </div>
      </section>

      <section aria-labelledby="conversion-table">
        <h2 id="conversion-table" className="text-2xl font-extrabold text-slate-900">
          Common quarter hours to semester hours
        </h2>
        <p className="mt-2 leading-relaxed">
          These values use the common two-thirds estimate and are rounded to two decimal places where needed.
          Your college may apply a different rounding policy.
        </p>
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <div className="lg:hidden">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Common quarter-credit to semester-credit conversions</caption>
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th scope="col" className="px-3 py-2.5 font-bold sm:px-4">Quarter credits</th>
                  <th scope="col" className="px-3 py-2.5 font-bold sm:px-4">Semester credits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {QUARTER_TO_SEMESTER_ROWS.map(([quarter, semester]) => (
                  <tr key={quarter}>
                    <th scope="row" className="px-3 py-2 font-semibold text-slate-900 sm:px-4">{quarter}</th>
                    <td className="px-3 py-2 tabular-nums sm:px-4">{semester}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="hidden lg:block">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Common quarter-credit to semester-credit conversions in two side-by-side pairs</caption>
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th scope="col" className="px-3 py-2.5 font-bold">Quarter credits</th>
                  <th scope="col" className="px-3 py-2.5 font-bold">Semester credits</th>
                  <th scope="col" className="px-3 py-2.5 font-bold">Quarter credits</th>
                  <th scope="col" className="px-3 py-2.5 font-bold">Semester credits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {Array.from({ length: QUARTER_TO_SEMESTER_ROWS.length / 2 }, (_, index) => {
                  const [quarterOne, semesterOne] = QUARTER_TO_SEMESTER_ROWS[index];
                  const [quarterTwo, semesterTwo] = QUARTER_TO_SEMESTER_ROWS[index + QUARTER_TO_SEMESTER_ROWS.length / 2];
                  return (
                    <tr key={quarterOne}>
                      <th scope="row" className="px-3 py-2 font-semibold text-slate-900">{quarterOne}</th>
                      <td className="px-3 py-2 tabular-nums">{semesterOne}</td>
                      <th scope="row" className="px-3 py-2 font-semibold text-slate-900">{quarterTwo}</th>
                      <td className="px-3 py-2 tabular-nums">{semesterTwo}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="transfer-credit-acceptance">
        <h2 id="transfer-credit-acceptance" className="text-2xl font-extrabold text-slate-900">
          Credit Conversion vs. Transfer Credit Acceptance
        </h2>
        <p className="mt-3 leading-relaxed">
          A credit conversion is not an official transfer evaluation. A receiving institution may assess
          courses individually, apply its own rounding rules, decline credit, or decide that accepted credits
          do not satisfy a particular program requirement. Confirm the result with the receiving school&apos;s
          registrar or admissions office before making academic or financial decisions.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          <li>
            The{" "}
            <a
              href="https://www.uwb.edu/admissions/apply/transfer/transfer-credit-policies"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-800 underline decoration-amber-300 underline-offset-2 hover:text-amber-950"
            >
              University of Washington Bothell transfer-credit policy
            </a>{" "}
            states the two-thirds and 1.5 conversion factors and describes course-by-course transfer evaluation.
          </li>
          <li>
            <a
              href="https://ecampus.oregonstate.edu/ask-ecampus/how-will-my-semester-credits-transfer-to-osu/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-800 underline decoration-amber-300 underline-offset-2 hover:text-amber-950"
            >
              Oregon State Ecampus
            </a>{" "}
            calls its quarter-to-semester conversion a rough estimate and notes that universities may differ.
          </li>
          <li>
            <a
              href="https://transfer.wisc.edu/pre-transfer-resources/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-800 underline decoration-amber-300 underline-offset-2 hover:text-amber-950"
            >
              University of Wisconsin–Madison transfer resources
            </a>{" "}
            describes its use of 0.67 and illustrates whole-credit rounding.
          </li>
          <li>
            <a
              href="https://grad.uiowa.edu/academics/manual/academic-program/section-v-credits"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-800 underline decoration-amber-300 underline-offset-2 hover:text-amber-950"
            >
              University of Iowa Graduate College
            </a>{" "}
            documents dividing quarter hours by 1.5 to estimate semester hours.
          </li>
        </ul>
        <p className="mt-4 text-xs text-slate-500">Last reviewed: {lastReviewed}</p>
      </section>

    </article>
  );
}
