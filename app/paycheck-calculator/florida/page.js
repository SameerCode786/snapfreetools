import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import PaycheckCalculatorFeature from "@/features/calculators/financial/paycheck-calculator";
import { getStatePayrollConfig } from "@/features/calculators/financial/paycheck-calculator/constants/stateConfigs";

export function generateMetadata() {
  return generatePageMetadata("paycheck-calculator-florida");
}

const FLORIDA_FAQS = [
  {
    question: "Does Florida withhold state or local income tax from paychecks?",
    answer:
      "No. Florida has no state personal income tax and no city or county employee income tax on W-2 wages.",
  },
  {
    question: "Is Florida Reemployment Tax taken out of an employee's paycheck?",
    answer:
      "No. Florida Reemployment Tax (administered by the Florida Department of Revenue on the first $7,000 of annual wages per employee) is strictly an employer-paid tax.",
  },
  {
    question: "How do Section 125 HSA contributions affect a Florida paycheck?",
    answer:
      "Section 125 cafeteria-plan HSA contributions reduce both your federal income tax withholding wages and your Social Security and Medicare (FICA) taxable wages.",
  },
  {
    question: "What if I work in Florida hospitality or seasonal jobs with tips?",
    answer:
      "This calculator models ordinary hourly and salaried W-2 wages. Variable cash tips, reported tip allocations, and supplemental bonus rates require separate employer payroll handling.",
  },
];

export default function FloridaPaycheckCalculatorPage() {
  const flConfig = getStatePayrollConfig("florida");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/paycheck-calculator/florida/#webpage",
        url: "https://www.snapfreetools.com/paycheck-calculator/florida",
        name: "Florida Paycheck Calculator – 2026 & 2027 Take-Home Pay",
        description:
          "Calculate your 2026 or 2027 Florida take-home pay with $0 state income tax, IRS Publication 15-T federal withholding, Social Security, Medicare, and pre-tax deductions.",
      },
      {
        "@type": "SoftwareApplication",
        name: "SnapFreeTools Florida Paycheck Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        url: "https://www.snapfreetools.com/paycheck-calculator/florida",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "US Paycheck Calculator", item: "https://www.snapfreetools.com/paycheck-calculator" },
          { "@type": "ListItem", position: 4, name: "Florida Paycheck Calculator", item: "https://www.snapfreetools.com/paycheck-calculator/florida" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FLORIDA_FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <JsonLd data={schema} />
      <div className="max-w-5xl mx-auto space-y-10">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-600 flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-emerald-700 font-medium">Home</Link>
          <span>/</span>
          <Link href="/calculators" className="hover:text-emerald-700 font-medium">Calculators</Link>
          <span>/</span>
          <Link href="/paycheck-calculator" className="hover:text-emerald-700 font-medium">US Paycheck Calculator</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Florida</span>
        </nav>

        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            Florida • $0 State Income Tax • 2026 &amp; 2027 IRS Pub 15-T
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Florida Paycheck Calculator
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl">
            Plan your 2026 or 2027 Florida take-home pay across weekly, biweekly, semimonthly, and monthly pay
            schedules. With zero Florida state or local personal income tax, your net paycheck reflects federal IRS
            Publication 15-T withholding, FICA, and Section 125 HSA or retirement elections.
          </p>
        </header>

        <PaycheckCalculatorFeature stateConfig={flConfig} />

        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-2">
          <h2 className="text-lg font-bold text-amber-950">Florida Payroll Scope &amp; Limitations</h2>
          <p className="text-sm text-amber-900 leading-relaxed">
            {flConfig.scopeNote} Estimates represent paycheck withholding for ordinary Florida W-2 employment, not final
            annual federal tax liability. Tips, commissions, and supplemental bonus withholding are outside automatic scope.
          </p>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Worked Florida Weekly Paycheck Examples (Salaried &amp; Hourly)
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="font-bold text-slate-900">2027 Salaried Example: $52,000/yr (Weekly, Single)</div>
              <p className="text-slate-600">Gross: <strong>$1,000.00</strong> • Section 125 HSA: <strong>$50.00</strong></p>
              <ul className="space-y-1 text-slate-700">
                <li>Federal Income Tax (IRS Pub 15-T): <strong>$70.77</strong></li>
                <li>Social Security (6.2%): <strong>$58.90</strong> • Medicare (1.45%): <strong>$13.78</strong></li>
                <li>Florida State &amp; Local Tax: <strong>$0.00</strong></li>
              </ul>
              <p className="font-bold text-emerald-800 pt-1">Estimated Remaining Pay: $806.55</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="font-bold text-slate-900">2026 Hourly Example: $22/hr (40h Weekly, Single)</div>
              <p className="text-slate-600">40 regular hours = <strong>$880.00</strong> gross • $0 deductions</p>
              <ul className="space-y-1 text-slate-700">
                <li>Federal Income Tax (IRS Pub 15-T): <strong>$63.68</strong></li>
                <li>Social Security (6.2%): <strong>$54.56</strong> • Medicare (1.45%): <strong>$12.76</strong></li>
                <li>Florida State &amp; Local Tax: <strong>$0.00</strong></li>
              </ul>
              <p className="font-bold text-emerald-800 pt-1">Estimated Remaining Pay: $749.00</p>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            <strong>Assumptions:</strong> W-4 Step 2 unchecked, Step 3/4 = $0, YTD Social Security &amp; Medicare = $0,
            Florida state &amp; local withholding = $0.00.
          </p>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            $52,000 Florida Pay Frequency Comparison (2027, Single)
          </h2>
          <p className="text-sm text-slate-600">
            Assuming $52,000 annual salary, Single, W-4 Step 2 unchecked, $0 extra deductions (excluding HSA
            contributions, unlike the separate weekly HSA example above), and $0 YTD wages. Actual annual totals may
            differ slightly due to per-paycheck rounding:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border border-slate-200 rounded-xl">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                <tr>
                  <th className="p-3 font-bold">Pay Frequency</th>
                  <th className="p-3 font-bold">Periods / Yr</th>
                  <th className="p-3 font-bold">Gross Pay</th>
                  <th className="p-3 font-bold">Federal Tax</th>
                  <th className="p-3 font-bold">FICA (SS + Med)</th>
                  <th className="p-3 font-bold">Est. Net Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr><td className="p-3 font-semibold text-slate-900">Weekly</td><td className="p-3">52</td><td className="p-3">$1,000.00</td><td className="p-3">$76.77</td><td className="p-3">$76.50</td><td className="p-3 font-semibold text-emerald-800">$846.73</td></tr>
                <tr><td className="p-3 font-semibold text-slate-900">Biweekly</td><td className="p-3">26</td><td className="p-3">$2,000.00</td><td className="p-3">$153.54</td><td className="p-3">$153.00</td><td className="p-3 font-semibold text-emerald-800">$1,693.46</td></tr>
                <tr><td className="p-3 font-semibold text-slate-900">Semimonthly</td><td className="p-3">24</td><td className="p-3">$2,166.67</td><td className="p-3">$166.33</td><td className="p-3">$165.75</td><td className="p-3 font-semibold text-emerald-800">$1,834.59</td></tr>
                <tr><td className="p-3 font-semibold text-slate-900">Monthly</td><td className="p-3">12</td><td className="p-3">$4,333.33</td><td className="p-3">$332.67</td><td className="p-3">$331.50</td><td className="p-3 font-semibold text-emerald-800">$3,669.16</td></tr>
              </tbody>
            </table>
          </div>
          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-4 text-sm">
            <Link href="/paycheck-calculator" className="text-emerald-700 font-semibold hover:underline">
              ← US Paycheck Calculator
            </Link>
            <Link href="/paycheck-calculator/california" className="text-emerald-700 font-semibold hover:underline">
              California Paycheck Calculator →
            </Link>
            <Link href="/time-card-calculator" className="text-emerald-700 font-semibold hover:underline">
              Time Card Calculator →
            </Link>
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">Florida Paycheck Calculator FAQs</h2>
          <div className="space-y-4">
            {FLORIDA_FAQS.map((faq) => (
              <div key={faq.question} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                <h3 className="font-bold text-slate-900 mb-1">{faq.question}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="text-xs text-slate-500 space-y-1.5">
          <p className="font-semibold text-slate-700">Official Sources:</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            <li><a href="https://www.irs.gov/publications/p15t" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">IRS Publication 15-T</a></li>
            <li><a href="https://www.irs.gov/publications/p15" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">IRS Publication 15</a></li>
            <li><a href="https://www.irs.gov/publications/p15b" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">IRS Publication 15-B</a></li>
            <li><a href="https://www.ssa.gov/oact/COLA/cbb.html" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">SSA Contribution &amp; Benefit Base</a></li>
            <li><a href="https://floridarevenue.com/taxes/taxesfees/Pages/reemployment.aspx" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">Florida Dept. of Revenue Reemployment Tax</a></li>
          </ul>
        </section>
      </div>
    </main>
  );
}
