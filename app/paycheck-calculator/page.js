import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import PaycheckCalculatorFeature from "@/features/calculators/financial/paycheck-calculator";

export function generateMetadata() {
  return generatePageMetadata("paycheck-calculator");
}

const FAQS = [
  {
    question: "How is federal income tax withholding calculated?",
    answer:
      "Federal income tax withholding is calculated using IRS Publication 15-T Worksheet 1A for automated payroll systems, annualizing per-paycheck taxable wages, applying W-4 Step 2, Step 3, and Step 4 adjustments, and looking up the corresponding 2026 or 2027 withholding schedule.",
  },
  {
    question: "What is the difference between Traditional 401(k) and Roth 401(k) on a paycheck?",
    answer:
      "Traditional 401(k) contributions reduce federal income tax withholding wages but do not reduce Social Security or Medicare (FICA) wages. Roth 401(k) contributions are post-tax and do not reduce federal or FICA taxable wages.",
  },
  {
    question: "When does Additional Medicare Tax apply?",
    answer:
      "Employers must withhold an extra 0.9% Additional Medicare Tax on applicable wages paid to an employee in excess of $200,000 in a calendar year, regardless of the employee's W-4 filing status.",
  },
  {
    question: "Does this calculator include state and local income taxes?",
    answer:
      "Automatic state and local income tax calculations are not included. You can enter manual state or local withholding amounts in the Advanced section; otherwise, the result is labeled as Estimated Remaining Pay (Federal & FICA Only).",
  },
];

export default function PaycheckCalculatorPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/paycheck-calculator/#webpage",
        url: "https://www.snapfreetools.com/paycheck-calculator",
        name: "US Paycheck Calculator – 2026 & 2027 Take-Home Pay",
        description:
          "Estimate your 2026 or 2027 US paycheck with IRS Publication 15-T federal withholding, Social Security, Medicare, W-4 adjustments, and pre-tax deductions.",
      },
      {
        "@type": "SoftwareApplication",
        name: "SnapFree US Paycheck Calculator",
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        url: "https://www.snapfreetools.com/paycheck-calculator",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "US Paycheck Calculator", item: "https://www.snapfreetools.com/paycheck-calculator" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <JsonLd schema={schema} />

      <header className="space-y-3">
        <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-emerald-600">Home</Link>
          <span>/</span>
          <Link href="/calculators" className="hover:text-emerald-600">Calculators</Link>
          <span>/</span>
          <span className="text-slate-800">US Paycheck Calculator</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          US Paycheck Calculator
        </h1>
        <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
          Estimate your 2026 or 2027 federal income tax withholding (IRS Publication 15-T Worksheet 1A), Social Security, Medicare, and estimated remaining pay directly in your browser.{" "}
          <Link href="/paycheck-calculator/texas" className="text-emerald-700 font-semibold hover:underline">
            Texas Paycheck Calculator ($0 State Tax) →
          </Link>{" "}
          •{" "}
          <Link href="/paycheck-calculator/california" className="text-emerald-700 font-semibold hover:underline">
            California Paycheck Calculator (EDD Method B + SDI) →
          </Link>{" "}
          •{" "}
          <Link href="/paycheck-calculator/florida" className="text-emerald-700 font-semibold hover:underline">
            Florida Paycheck Calculator ($0 State Tax) →
          </Link>
        </p>
      </header>

      <PaycheckCalculatorFeature />

      <section className="space-y-4 text-slate-600 leading-relaxed">
        <h2 className="text-2xl font-bold text-slate-900">How US Paycheck Withholding Works</h2>
        <p>
          Your gross paycheck is reduced by federal income tax withholding (per{" "}
          <a href="https://www.irs.gov/publications/p15t" target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-semibold hover:underline">
            IRS Publication 15-T
          </a>
          ), Social Security (6.2% up to the{" "}
          <a href="https://www.ssa.gov/oact/COLA/cbb.html" target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-semibold hover:underline">
            SSA annual wage base
          </a>
          : $184,500 in 2026 and $192,300 in 2027), and Medicare (1.45%, plus 0.9% Additional Medicare above $200,000 YTD).
        </p>
        <h3 className="text-xl font-bold text-slate-900 pt-2">Worked Example (2027 Biweekly, Single)</h3>
        <p className="text-sm">
          For a <strong>$62,400</strong> annual salary paid biweekly (<strong>$2,400.00</strong> gross) with W-4 Step 2 unchecked and no extra adjustments: Federal withholding is <strong>$201.54</strong>, Social Security is <strong>$148.80</strong>, and Medicare is <strong>$34.80</strong>, leaving <strong>$2,014.86</strong> before any state or local taxes.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-1.5">
              <h3 className="font-bold text-slate-900">{faq.question}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="text-sm text-slate-600 border-t border-slate-200 pt-6">
        <p>
          Tracking hourly shifts before calculating your paycheck? Use our{" "}
          <Link href="/time-card-calculator" className="text-emerald-700 font-semibold hover:underline">Time Card Calculator</Link>{" "}
          or{" "}
          <Link href="/hours-calculator" className="text-emerald-700 font-semibold hover:underline">Hours Calculator</Link>.
        </p>
      </section>
    </div>
  );
}
