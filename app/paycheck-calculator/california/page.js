import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import PaycheckCalculatorFeature from "@/features/calculators/financial/paycheck-calculator";
import { getStatePayrollConfig } from "@/features/calculators/financial/paycheck-calculator/constants/stateConfigs";

export function generateMetadata() {
  return generatePageMetadata("paycheck-calculator-california");
}

const CALIFORNIA_FAQS = [
  {
    question: "How is California state income tax (PIT) withheld from my paycheck?",
    answer:
      "California Personal Income Tax (PIT) withholding is calculated using the Employment Development Department (EDD) Method B Exact Calculation Method, which applies pay-period Low-Income Exemption, Estimated Deduction, Standard Deduction, Tax Rate Tables, and Exemption Allowance Credits from your Form DE 4.",
  },
  {
    question: "What is the California SDI tax rate and wage limit for 2026 and 2027?",
    answer:
      "California State Disability Insurance (SDI) is 1.3% in 2026 and 1.4% in 2027. There is no annual taxable wage cap (the cap was eliminated starting January 1, 2024 under SB 951).",
  },
  {
    question: "Does California tax HSA contributions?",
    answer:
      "Yes. California does not conform to federal Health Savings Account (HSA) rules. Pre-tax Section 125 HSA contributions reduce federal income tax and FICA wages, but remain subject to California PIT and California SDI (per EDD DE 231TP).",
  },
  {
    question: "Do Traditional 401(k) contributions reduce California state income tax?",
    answer:
      "Yes. California conforms to federal 401(k) rules, so Traditional 401(k) deferrals reduce both federal and California PIT taxable wages (though not FICA or SDI).",
  },
  {
    question: "Are California UI and ETT deducted from employee paychecks?",
    answer:
      "No. Unemployment Insurance (UI) and Employment Training Tax (ETT) are employer-paid taxes in California and are never deducted from employee wages.",
  },
];

export default function CaliforniaPaycheckCalculatorPage() {
  const caConfig = getStatePayrollConfig("california");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/paycheck-calculator/california/#webpage",
        url: "https://www.snapfreetools.com/paycheck-calculator/california",
        name: "California Paycheck Calculator – 2026 & 2027 Take-Home Pay",
        description:
          "Calculate your 2026 or 2027 California take-home pay with EDD Method B Personal Income Tax, State Disability Insurance (SDI), IRS Pub 15-T federal withholding, and FICA.",
      },
      {
        "@type": "SoftwareApplication",
        name: "SnapFree California Paycheck Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        url: "https://www.snapfreetools.com/paycheck-calculator/california",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "US Paycheck Calculator", item: "https://www.snapfreetools.com/paycheck-calculator" },
          { "@type": "ListItem", position: 4, name: "California Paycheck Calculator", item: "https://www.snapfreetools.com/paycheck-calculator/california" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: CALIFORNIA_FAQS.map((f) => ({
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
          <span className="text-slate-900 font-semibold">California</span>
        </nav>

        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            California • EDD Method B + SDI • 2026 &amp; 2027
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            California Paycheck Calculator
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl">
            Estimate your 2026 or 2027 California take-home pay using official EDD Method B Personal Income Tax
            withholding, State Disability Insurance (1.3% in 2026 / 1.4% in 2027, no wage cap), IRS Publication 15-T
            federal withholding, and FICA.
          </p>
        </header>

        <PaycheckCalculatorFeature stateConfig={caConfig} />

        {/* Scope & Limitations */}
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-2">
          <h2 className="text-lg font-bold text-amber-950">California Payroll Scope &amp; Limitations</h2>
          <p className="text-sm text-amber-900 leading-relaxed">
            {caConfig.scopeNote} Estimates apply to ordinary California W-2 employment only and represent paycheck
            withholding, not final annual tax liability. Interstate or multi-state employment is outside automatic scope.
          </p>
        </section>

        {/* Worked Example */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Official EDD Method B Worked Example (2026 &amp; 2027)
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Per California EDD Method B (page 2, Example B), for a Married employee earning <strong>$1,600.00</strong>{" "}
            biweekly with <strong>2 regular allowances</strong> and <strong>1 estimated deduction allowance</strong>:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-slate-900">2026 Tax Year</div>
              <p className="text-slate-600">California PIT Withholding: <strong>$2.38</strong></p>
              <p className="text-slate-600">California SDI (1.3%): <strong>$20.80</strong></p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-slate-900">2027 Tax Year</div>
              <p className="text-slate-600">California PIT Withholding: <strong>$1.33</strong></p>
              <p className="text-slate-600">California SDI (1.4%): <strong>$22.40</strong></p>
            </div>
          </div>
        </section>

        {/* Educational Content */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            How California Paycheck Taxes &amp; Deductions Work
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            California paychecks deduct federal income tax (IRS Pub 15-T), FICA (6.2% Social Security up to $184,500 in
            2026 / $192,300 in 2027, plus 1.45% Medicare), California Personal Income Tax (EDD Method B via Form DE 4),
            and California State Disability Insurance (1.3% in 2026, 1.4% in 2027, with no wage cap). Unlike federal
            rules, California does not conform to HSA tax-free treatment: Section 125 HSA contributions reduce Federal
            and FICA wages, but remain taxable for California PIT and California SDI (per EDD DE 231TP).
          </p>
          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-4 text-sm">
            <Link href="/paycheck-calculator" className="text-emerald-700 font-semibold hover:underline">
              ← US Paycheck Calculator (All States)
            </Link>
            <Link href="/paycheck-calculator/texas" className="text-emerald-700 font-semibold hover:underline">
              Texas Paycheck Calculator ($0 State Tax) →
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
          <h2 className="text-2xl font-bold text-slate-900">California Paycheck Calculator FAQs</h2>
          <div className="space-y-4">
            {CALIFORNIA_FAQS.map((faq) => (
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
            California EDD Method B 2026 &amp; 2027 (edd.ca.gov) • EDD Payroll Tax Rates &amp; Withholding •
            EDD DE 231TP • California Form DE 4 • IRS Publication 15-T &amp; 15 • SSA Wage Base (ssa.gov/oact/COLA/cbb.html)
          </p>
        </section>
      </div>
    </main>
  );
}
