import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import TimeCardCalculatorFeature from "@/features/calculators/utility/time-card-calculator";

export function generateMetadata() {
  return generatePageMetadata("time-card-calculator");
}

const FAQS = [
  {
    question: "How do I calculate my weekly work hours?",
    answer:
      "Enter your clock-in time, clock-out time, and unpaid break minutes for each day of the week. The calculator sums your daily net working minutes into total weekly hours and decimal hours.",
  },
  {
    question: "How many hours is a 9-to-5 workweek with a 30-minute lunch break?",
    answer:
      "Five days of 9:00 AM to 5:00 PM equals 40 gross hours. Subtracting a 30-minute unpaid break each day (150 minutes total) results in 37 hours 30 minutes (37.50 decimal hours).",
  },
  {
    question: "How does biweekly overtime threshold calculation work?",
    answer:
      "In biweekly mode, the weekly threshold (default 40 hours) is evaluated separately for Week 1 and Week 2 rather than against the combined 14-day total. For example, 45 hours in Week 1 and 35 hours in Week 2 equals 80 total hours with 5 hours above the weekly threshold.",
  },
  {
    question: "Can I download or print my timesheet?",
    answer:
      "Yes. You can export your weekly or biweekly timesheet as a CSV file or use the Print button for a clean printable summary. All data stays in your browser.",
  },
];

export default function TimeCardCalculatorPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/time-card-calculator/#webpage",
        url: "https://www.snapfreetools.com/time-card-calculator",
        name: "Time Card Calculator – Free Weekly Timesheet Calculator",
        description:
          "Calculate weekly or biweekly work hours with our free Time Card Calculator. Deduct breaks, track daily hours and export your timesheet.",
      },
      {
        "@type": "SoftwareApplication",
        name: "SnapFree Time Card Calculator",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        url: "https://www.snapfreetools.com/time-card-calculator",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "Time Card Calculator", item: "https://www.snapfreetools.com/time-card-calculator" },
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

      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-500 flex items-center gap-2">
            <Link href="/" className="hover:text-emerald-600">Home</Link>
            <span>/</span>
            <Link href="/calculators" className="hover:text-emerald-600">Calculators</Link>
            <span>/</span>
            <span className="text-slate-800">Time Card Calculator</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Time Card Calculator
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Calculate weekly or biweekly work hours, deduct unpaid breaks, track hours above a weekly threshold, and export your timesheet as CSV.
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-emerald-700 pt-1">
            <span>✓ Free to use</span>
            <span>✓ Saved locally in browser</span>
            <span>✓ CSV &amp; Print ready</span>
          </div>
        </div>
        <div className="shrink-0 hidden sm:block" aria-hidden="true">
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="20" width="88" height="80" rx="16" fill="#ECFDF5" stroke="#10B981" strokeWidth="4" />
            <path d="M16 42H104" stroke="#10B981" strokeWidth="3" />
            <rect x="30" y="54" width="60" height="10" rx="5" fill="#10B981" fillOpacity="0.3" />
            <rect x="30" y="72" width="44" height="10" rx="5" fill="#F59E0B" />
          </svg>
        </div>
      </header>

      <TimeCardCalculatorFeature />

      <section className="space-y-4 text-slate-600 leading-relaxed">
        <h2 className="text-2xl font-bold text-slate-900">How Weekly &amp; Biweekly Time Cards Work</h2>
        <p>
          Each daily shift is converted to integer minutes from midnight, with unpaid breaks subtracted from gross elapsed time. In biweekly mode, weekly overtime thresholds (default 40 hours per week, referencing{" "}
          <a
            href="https://www.dol.gov/agencies/whd/overtime"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-700 font-semibold hover:underline"
          >
            U.S. Department of Labor FLSA guidance
          </a>
          ) are calculated separately for Week 1 and Week 2. Actual overtime eligibility depends on applicable laws and employment classification.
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
          Need to calculate a single shift or add/subtract durations? Use our{" "}
          <Link href="/hours-calculator" className="text-emerald-700 font-semibold hover:underline">
            Hours Calculator
          </Link>.
        </p>
      </section>
    </div>
  );
}
