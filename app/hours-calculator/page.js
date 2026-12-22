import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import HoursCalculatorFeature from "@/features/calculators/utility/hours-calculator";

export function generateMetadata() {
  return generatePageMetadata("hours-calculator");
}

const FAQS = [
  {
    question: "How do I calculate hours between two times?",
    answer:
      "Enter your start time and end time in either 12-hour (AM/PM) or 24-hour format, add any unpaid break in minutes, and the calculator computes the exact hours, minutes, and decimal hours.",
  },
  {
    question: "How do I calculate overnight hours?",
    answer:
      "Check the 'End time is on the next day' option when your shift crosses midnight (for example, 9:00 PM to 5:00 AM). The calculator adds 24 hours to compute the exact overnight duration.",
  },
  {
    question: "How do you convert minutes into decimal hours?",
    answer:
      "Divide the number of minutes by 60. For example, 15 minutes is 0.25 hours, 30 minutes is 0.50 hours, and 20 minutes is approximately 0.33 hours.",
  },
  {
    question: "Does this calculator account for daylight saving time or time zones?",
    answer:
      "No. It performs wall-clock time calculations between two times without date or time-zone transitions.",
  },
];

export default function HoursCalculatorPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/hours-calculator/#webpage",
        url: "https://www.snapfreetools.com/hours-calculator",
        name: "Hours Calculator – Calculate Time Between Two Times",
        description:
          "Calculate hours and minutes between two times with our free Hours Calculator. Deduct breaks, calculate work hours and convert time to decimal hours.",
      },
      {
        "@type": "SoftwareApplication",
        name: "SnapFree Hours Calculator",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "All",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        url: "https://www.snapfreetools.com/hours-calculator",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
          { "@type": "ListItem", position: 3, name: "Hours Calculator", item: "https://www.snapfreetools.com/hours-calculator" },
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
            <span className="text-slate-800">Hours Calculator</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Hours Calculator
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Calculate exact hours and minutes between two times, deduct unpaid breaks, handle overnight shifts, and convert durations into decimal hours.
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-emerald-700 pt-1">
            <span>✓ Free to use</span>
            <span>✓ Private (runs in browser)</span>
            <span>✓ Instant results</span>
          </div>
        </div>
        <div className="shrink-0 hidden sm:block" aria-hidden="true">
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="60" cy="56" r="44" fill="#ECFDF5" stroke="#10B981" strokeWidth="4" />
            <circle cx="60" cy="56" r="34" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
            <path d="M60 34V56L74 64" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="60" cy="56" r="4" fill="#F59E0B" />
            <rect x="34" y="92" width="52" height="20" rx="10" fill="#F59E0B" />
            <text x="60" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="sans-serif">8 HRS</text>
          </svg>
        </div>
      </header>

      <HoursCalculatorFeature />

      <section className="space-y-4 text-slate-600 leading-relaxed">
        <h2 className="text-2xl font-bold text-slate-900">How to Calculate Hours Between Two Times</h2>
        <p>
          To find the duration between a start time and an end time, convert both times into minutes from midnight, subtract the start time from the end time, and subtract any unpaid break minutes. For overnight shifts, add 24 hours (1,440 minutes) to the end time.
        </p>

        <h3 className="text-xl font-bold text-slate-900 pt-2">Worked Examples</h3>
        <ul className="list-disc pl-6 space-y-1.5 text-sm">
          <li><strong>Standard Shift:</strong> 9:00 AM to 5:30 PM with a 30-minute break = <strong>8 hours 0 minutes</strong> (8.00 decimal hours).</li>
          <li><strong>Overnight Shift:</strong> 9:00 PM to 5:00 AM (next day) with a 30-minute break = <strong>7 hours 30 minutes</strong> (7.50 decimal hours).</li>
          <li><strong>Adding Durations:</strong> 2h 45m + 3h 30m = <strong>6 hours 15 minutes</strong> (6.25 decimal hours).</li>
        </ul>

        <h3 className="text-xl font-bold text-slate-900 pt-2">Common Working Hours Reference Table</h3>
        <div className="overflow-x-auto">
          <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-xl overflow-hidden">
            <thead className="bg-slate-50 text-slate-900 font-bold">
              <tr>
                <th className="px-4 py-2 text-left border-b border-slate-200">Shift</th>
                <th className="px-4 py-2 text-left border-b border-slate-200">Unpaid Break</th>
                <th className="px-4 py-2 text-left border-b border-slate-200">Net Hours</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-4 py-2 border-b border-slate-100">9:00 AM – 5:00 PM</td><td className="px-4 py-2 border-b border-slate-100">None</td><td className="px-4 py-2 border-b border-slate-100 font-semibold">8.00 hrs (8h 00m)</td></tr>
              <tr><td className="px-4 py-2 border-b border-slate-100">9:00 AM – 5:00 PM</td><td className="px-4 py-2 border-b border-slate-100">30 min</td><td className="px-4 py-2 border-b border-slate-100 font-semibold">7.50 hrs (7h 30m)</td></tr>
              <tr><td className="px-4 py-2 border-b border-slate-100">8:00 AM – 5:00 PM</td><td className="px-4 py-2 border-b border-slate-100">60 min</td><td className="px-4 py-2 border-b border-slate-100 font-semibold">8.00 hrs (8h 00m)</td></tr>
              <tr><td className="px-4 py-2 border-b border-slate-100">7:00 AM – 3:00 PM</td><td className="px-4 py-2 border-b border-slate-100">30 min</td><td className="px-4 py-2 border-b border-slate-100 font-semibold">7.50 hrs (7h 30m)</td></tr>
              <tr><td className="px-4 py-2">10:00 PM – 6:00 AM (Next Day)</td><td className="px-4 py-2">30 min</td><td className="px-4 py-2 font-semibold">7.50 hrs (7h 30m)</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-xl font-bold text-slate-900 pt-2">Minutes to Decimal Hours Reference</h3>
        <div className="overflow-x-auto">
          <table className="w-full max-w-md text-sm border border-slate-200 rounded-xl overflow-hidden">
            <thead className="bg-slate-50 text-slate-900 font-bold">
              <tr>
                <th className="px-4 py-2 text-left border-b border-slate-200">Minutes</th>
                <th className="px-4 py-2 text-left border-b border-slate-200">Decimal Hours</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="px-4 py-2 border-b border-slate-100">15 min</td><td className="px-4 py-2 border-b border-slate-100">0.25</td></tr>
              <tr><td className="px-4 py-2 border-b border-slate-100">20 min</td><td className="px-4 py-2 border-b border-slate-100">0.33</td></tr>
              <tr><td className="px-4 py-2 border-b border-slate-100">30 min</td><td className="px-4 py-2 border-b border-slate-100">0.50</td></tr>
              <tr><td className="px-4 py-2">45 min</td><td className="px-4 py-2">0.75</td></tr>
            </tbody>
          </table>
        </div>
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
          Explore more tools:{" "}
          <Link href="/credit-hour-calculator" className="text-emerald-700 font-semibold hover:underline">Credit Hour Calculator</Link>,{" "}
          <Link href="/percentage-calculator" className="text-emerald-700 font-semibold hover:underline">Percentage Calculator</Link>, and{" "}
          <Link href="/word-counter" className="text-emerald-700 font-semibold hover:underline">Word Counter</Link>.
        </p>
      </section>
    </div>
  );
}
