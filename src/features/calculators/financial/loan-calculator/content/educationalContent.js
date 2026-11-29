import React from "react";
import Link from "next/link";
import GeoAnswerCard from "@/features/student-hub/shared/components/GeoAnswerCard";

export const EDUCATIONAL_CONTENT = () => {
  return (
    <div className="space-y-8 no-print">
      <GeoAnswerCard
        question="How does an extra payment change a loan amortization schedule?"
        answer="In a fixed-rate loan, each payment covers periodic interest (remaining balance × periodic rate) first and reduces principal with the remainder. Any extra monthly, yearly, or one-time payment reduces the principal immediately, which lowers interest in every subsequent period and shortens the payoff timeline."
      />

      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-5 text-slate-600 text-sm md:text-base leading-relaxed">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-2xl font-black text-slate-900">
            Loan Amortization Formula &amp; Worked Example
          </h2>
          <span className="text-xs text-slate-400 font-medium">
            Last reviewed: 29 November 2026
          </span>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 font-mono text-xs md:text-sm text-slate-800">
          Regular Payment = P &times; r(1 + r)^n / ((1 + r)^n &minus; 1)
        </div>
        <p className="text-xs md:text-sm">
          Where <strong>P</strong> is the loan principal, <strong>r</strong> is the periodic rate (annual rate / 100 / periods per year), and <strong>n</strong> is the total number of payment periods. When the annual rate is 0%, the base payment is <code>P / n</code>.
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2 text-xs md:text-sm">
          <p className="font-bold text-slate-800">Worked Example ($200,000 at 6% for 30 years, monthly):</p>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <strong>Base Monthly Loan:</strong> <code>n = 360</code>, <code>r = 0.06 / 12 = 0.005</code> &rarr; Regular payment <strong>$1,199.10</strong>, total interest <strong>$231,676.38</strong>.
            </li>
            <li>
              <strong>With $200/month extra:</strong> Total paid per month is <strong>$1,399.10</strong>; the loan pays off in <strong>252</strong> payments (<strong>108</strong> payments saved) with <strong>$151,875.87</strong> total interest (<strong>$79,800.51</strong> interest saved).
            </li>
          </ul>
        </div>

        <h3 className="text-lg font-bold text-slate-800 pt-2">How Extra Payments Reduce Interest</h3>
        <p>
          Extra monthly, yearly (applied every 12 months), and one-time payments go straight toward principal after that period&apos;s interest is paid. On the final payment, the payment amount is capped at the remaining balance plus that period&apos;s interest so the ending balance reaches <strong>$0.00</strong>.
        </p>

        <h3 className="text-lg font-bold text-slate-800 pt-2">Biweekly &amp; Weekly Frequencies in This Calculator</h3>
        <p>
          Selecting <strong>Biweekly</strong> divides the annual interest rate by <code>26</code> over <code>years &times; 26</code> periods. Selecting <strong>Weekly</strong> divides the annual interest rate by <code>52</code> over <code>years &times; 52</code> periods. If a term is entered in months, it is converted to years (<code>months / 12</code>) and rounded to the nearest whole number of periods. Different lenders may structure biweekly billing differently (for example, collecting half a monthly payment every two weeks to make 13 monthly payments per year).
        </p>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-4 text-slate-600 text-xs md:text-sm leading-relaxed">
        <h2 className="text-xl font-black text-slate-900">
          Assumptions, Currency &amp; Disclaimer
        </h2>
        <ul className="list-disc list-inside space-y-1.5">
          <li><strong>Fixed rate &amp; periodic compounding:</strong> Assumes a constant annual interest rate with interest calculated per payment period on the remaining principal balance.</li>
          <li><strong>Principal &amp; interest only:</strong> Excludes origination fees, closing costs, property taxes, escrow, and insurance.</li>
          <li><strong>Rounding:</strong> Schedule rows are computed in floating point and formatted to 2 decimal places; actual lender statements may vary slightly due to lender rounding or day-count conventions.</li>
          <li><strong>Currency selector:</strong> Changing the currency changes only the display symbol and number formatting; no foreign exchange conversion is applied.</li>
        </ul>
        <p className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-medium">
          <strong>Not financial advice:</strong> This calculator provides mathematical estimates for educational and planning purposes only. Confirm exact terms, fees, and payoff figures with your lender.
        </p>
        <div className="pt-2 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-semibold">
          <Link href="/emi-calculator" className="text-indigo-600 hover:underline">
            Need fixed monthly EMI &amp; prepayment planning in India/South Asia? Try the EMI Calculator &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
};
