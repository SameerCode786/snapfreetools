import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import PaycheckCalculatorFeature from "@/features/calculators/financial/paycheck-calculator";
import { getStatePayrollConfig } from "@/features/calculators/financial/paycheck-calculator/constants/stateConfigs";

export function generateMetadata() {
  return generatePageMetadata("paycheck-calculator-texas");
}

const TEXAS_FAQS = [
  {
    question: "Why does a Texas pay stub show zero state income tax?",
    answer:
      "Texas prohibits a personal state income tax under its state constitution, so Texas employers do not withhold state or local personal income tax from W-2 wages.",
  },
  {
    question: "Is Texas Workforce Commission (TWC) unemployment tax deducted from employee pay?",
    answer:
      "No. Texas State Unemployment Tax (SUTA), administered by the Texas Workforce Commission on the first $9,000 of each employee's annual wages, is an employer-paid tax and is never withheld from employee paychecks.",
  },
  {
    question: "How do Traditional 401(k) contributions affect a Texas paycheck?",
    answer:
      "Traditional 401(k) deferrals reduce your federal income tax withholding wages, but they do not reduce Social Security or Medicare (FICA) taxable wages.",
  },
  {
    question: "What if I work remotely in Texas for an out-of-state employer?",
    answer:
      "If you physically perform all work in Texas, Texas imposes no state income tax. However, some states apply convenience-of-the-employer or multi-state nexus rules if you travel or split work across state lines. This calculator covers ordinary Texas W-2 employment only.",
  },
];

export default function TexasPaycheckCalculatorPage() {
  const texasConfig = getStatePayrollConfig("texas");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/paycheck-calculator/texas/#webpage",
        url: "https://www.snapfreetools.com/paycheck-calculator/texas",
        name: "Texas Paycheck Calculator – 2026 & 2027 Take-Home Pay",
        description:
          "Calculate your 2026 or 2027 Texas paycheck with $0 state income tax, IRS Publication 15-T federal withholding, Social Security, Medicare, and pre-tax deductions.",
      },
      {
        "@type": "SoftwareApplication",
        name: "SnapFreeTools Texas Paycheck Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        url: "https://www.snapfreetools.com/paycheck-calculator/texas",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "US Paycheck Calculator", item: "https://www.snapfreetools.com/paycheck-calculator" },
          { "@type": "ListItem", position: 4, name: "Texas Paycheck Calculator", item: "https://www.snapfreetools.com/paycheck-calculator/texas" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: TEXAS_FAQS.map((f) => ({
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
          <span className="text-slate-900 font-semibold">Texas</span>
        </nav>

        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            Texas • $0 State Income Tax • 2026 &amp; 2027 IRS Pub 15-T
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Texas Paycheck Calculator
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl">
            Calculate your 2026 or 2027 Texas W-2 take-home pay, overtime earnings, and pre-tax 401(k) impact. Because
            Texas levies zero state or local personal income tax, your paycheck deductions come from federal
            withholding, FICA, and any voluntary benefit or retirement elections.
          </p>
        </header>

        <PaycheckCalculatorFeature stateConfig={texasConfig} />

        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-2">
          <h2 className="text-lg font-bold text-amber-950">Texas Payroll Scope &amp; Limitations</h2>
          <p className="text-sm text-amber-900 leading-relaxed">
            {texasConfig.scopeNote} Estimates represent paycheck withholding for ordinary Texas W-2 employment, not
            final annual federal tax liability. Other employer-specific deductions (such as garnishments or union dues)
            are not automatically modeled unless entered as post-tax deductions.
          </p>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Worked Texas Paycheck Examples (Salaried &amp; Hourly Overtime)
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="font-bold text-slate-900">2027 Salaried Example: $78,000/yr (Biweekly, Single)</div>
              <p className="text-slate-600">Gross: <strong>$3,000.00</strong> • Traditional 401(k): <strong>$150.00</strong></p>
              <ul className="space-y-1 text-slate-700">
                <li>Federal Income Tax (IRS Pub 15-T): <strong>$276.60</strong></li>
                <li>Social Security (6.2%): <strong>$186.00</strong> • Medicare (1.45%): <strong>$43.50</strong></li>
                <li>Texas State &amp; Local Tax: <strong>$0.00</strong></li>
              </ul>
              <p className="font-bold text-emerald-800 pt-1">Estimated Remaining Pay: $2,343.90</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="font-bold text-slate-900">2026 Hourly + OT Example: $28/hr (Biweekly, Married Filing Jointly)</div>
              <p className="text-slate-600">80 reg + 10 OT hrs (1.5×) = <strong>$2,660.00</strong> gross • $0 deductions</p>
              <ul className="space-y-1 text-slate-700">
                <li>Federal Income Tax (IRS Pub 15-T): <strong>$151.51</strong></li>
                <li>Social Security (6.2%): <strong>$164.92</strong> • Medicare (1.45%): <strong>$38.57</strong></li>
                <li>Texas State &amp; Local Tax: <strong>$0.00</strong></li>
              </ul>
              <p className="font-bold text-emerald-800 pt-1">Estimated Remaining Pay: $2,305.00</p>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            <strong>Assumptions:</strong> W-4 Step 2 unchecked, Step 3/4 = $0. Prior YTD Social Security and Medicare
            wages are assumed to be $0; the Social Security wage base has not been reached, and Additional Medicare
            withholding does not apply in these examples. Overtime multiplier = 1.5×, Texas state &amp; local
            withholding = $0.00. Actual annual totals may differ slightly due to per-paycheck rounding.
          </p>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Why Federal Taxable Wages Differ from FICA Wages</h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            In the 2027 salaried example above, gross pay is <strong>$3,000.00</strong>. Because Traditional 401(k)
            deferrals (<strong>$150.00</strong>) are excluded from federal income tax withholding, federal taxable
            wages drop to <strong>$2,850.00</strong> (resulting in <strong>$276.60</strong> federal withholding). However,
            401(k) deferrals remain subject to FICA, so Social Security (<strong>$186.00</strong>) and Medicare
            (<strong>$43.50</strong>) are still calculated on the full <strong>$3,000.00</strong>.
          </p>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Employers separately pay Texas Workforce Commission (TWC) unemployment tax on the first $9,000 of each
            employee&apos;s annual wages—this is an employer obligation and never appears as an employee deduction.
          </p>
          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-4 text-sm">
            <Link href="/paycheck-calculator" className="text-emerald-700 font-semibold hover:underline">
              ← US Paycheck Calculator
            </Link>
            <Link href="/time-card-calculator" className="text-emerald-700 font-semibold hover:underline">
              Time Card Calculator →
            </Link>
            <Link href="/hours-calculator" className="text-emerald-700 font-semibold hover:underline">
              Hours Calculator →
            </Link>
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">Texas Paycheck Calculator FAQs</h2>
          <div className="space-y-4">
            {TEXAS_FAQS.map((faq) => (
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
            <li><a href="https://www.twc.texas.gov/programs/unemployment-tax/unemployment-tax-program" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">Texas Workforce Commission Unemployment Tax</a></li>
          </ul>
        </section>
      </div>
    </main>
  );
}
