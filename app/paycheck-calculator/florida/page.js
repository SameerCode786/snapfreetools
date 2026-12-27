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
    question: "Does Florida have a state personal income tax on paychecks?",
    answer:
      "No. Florida does not levy a state personal income tax, so employers do not withhold Florida state income tax from employee paychecks.",
  },
  {
    question: "Are there any local or city income taxes in Florida?",
    answer:
      "No. Florida has no local, city, or county employee income tax withholding on wages.",
  },
  {
    question: "Is Florida Reemployment Tax deducted from my paycheck?",
    answer:
      "No. Florida Reemployment Tax (state unemployment tax, administered by the Florida Department of Revenue on the first $7,000 of each employee's annual wages) is an employer-paid tax and is never deducted from employee pay.",
  },
  {
    question: "What taxes are withheld from a Florida paycheck in 2026 and 2027?",
    answer:
      "Florida W-2 employees have federal income tax withheld (IRS Publication 15-T) plus FICA taxes: 6.2% Social Security (up to $184,500 in 2026 and $192,300 in 2027) and 1.45% Medicare (plus 0.9% Additional Medicare Tax over $200,000).",
  },
  {
    question: "What if I live in Florida but work remotely for an employer in another state?",
    answer:
      "Interstate or multi-state employment can trigger income tax withholding rules in the state where work is physically performed or where employer nexus rules apply. This calculator covers ordinary Florida W-2 employment only.",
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
        name: "SnapFree Florida Paycheck Calculator",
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
            Estimate your 2026 or 2027 Florida take-home pay. Florida has no state personal income tax and no local
            employee income tax, so ordinary W-2 paychecks only deduct federal income tax, Social Security, Medicare,
            and your elected pre-tax or post-tax deductions.
          </p>
        </header>

        <PaycheckCalculatorFeature stateConfig={flConfig} />

        {/* Scope & Limitations */}
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-2">
          <h2 className="text-lg font-bold text-amber-950">Florida Payroll Scope &amp; Limitations</h2>
          <p className="text-sm text-amber-900 leading-relaxed">
            {flConfig.scopeNote} Estimates apply to ordinary Florida W-2 employment only and represent paycheck
            withholding, not final annual tax liability.
          </p>
        </section>

        {/* Worked Example */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            2027 Florida Biweekly Paycheck Example ($62,400 Salary)
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            For a Single Florida W-2 employee earning <strong>$62,400/year</strong> paid biweekly (26 pay periods,
            <strong> $2,400.00</strong> gross per paycheck) with W-4 Step 2 unchecked and no extra deductions:
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 text-sm text-slate-700">
            <li className="p-3 rounded-xl bg-slate-50 border border-slate-200">Federal Income Tax (IRS Pub 15-T): <strong>$201.54</strong></li>
            <li className="p-3 rounded-xl bg-slate-50 border border-slate-200">Florida State &amp; Local Income Tax: <strong>$0.00</strong></li>
            <li className="p-3 rounded-xl bg-slate-50 border border-slate-200">Social Security (6.2%): <strong>$148.80</strong></li>
            <li className="p-3 rounded-xl bg-slate-50 border border-slate-200">Medicare (1.45%): <strong>$34.80</strong></li>
          </ul>
          <p className="text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
            Estimated Florida Take-Home Pay: $2,014.86 per biweekly paycheck
          </p>
        </section>

        {/* Educational Content */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">How Florida Paycheck Taxes Work</h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Because Florida has no personal state income tax, your gross-to-net paycheck calculation depends on federal
            IRS Publication 15-T withholding tables, FICA payroll taxes, and any 401(k), HSA, or Section 125 cafeteria
            plan deductions. Employers pay Florida Reemployment Tax separately on the first $7,000 of wages—it is
            never withheld from your paycheck.
          </p>
          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-4 text-sm">
            <Link href="/paycheck-calculator" className="text-emerald-700 font-semibold hover:underline">
              ← US Paycheck Calculator (All States)
            </Link>
            <Link href="/paycheck-calculator/texas" className="text-emerald-700 font-semibold hover:underline">
              Texas Paycheck Calculator →
            </Link>
            <Link href="/paycheck-calculator/california" className="text-emerald-700 font-semibold hover:underline">
              California Paycheck Calculator →
            </Link>
            <Link href="/hours-calculator" className="text-emerald-700 font-semibold hover:underline">
              Hours Calculator →
            </Link>
            <Link href="/time-card-calculator" className="text-emerald-700 font-semibold hover:underline">
              Time Card Calculator →
            </Link>
          </div>
        </section>

        {/* FAQs */}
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

        {/* Official Sources */}
        <section className="text-xs text-slate-500 space-y-1">
          <p className="font-semibold text-slate-700">Official Sources (Verified December 27, 2026):</p>
          <p>
            Florida Department of Revenue (floridarevenue.com) • IRS Publication 15-T &amp; 15 (irs.gov) •
            SSA Wage Base (ssa.gov/oact/COLA/cbb.html)
          </p>
        </section>
      </div>
    </main>
  );
}
