import { JsonLd } from "@/seo/structured-data";
import GuideContents from "@/features/guides/components/GuideContents";
import Link from "next/link";
import CollegeCreditsTranscript from "@/features/guides/components/CollegeCreditsTranscript";
import CreditBuddyHero from "@/features/guides/components/CreditBuddyHero";

export const metadata = {
  title: "How to Find Your College Credits | SnapFreeTools",
  description:
    "Learn how to read your college transcript and degree audit to find earned, attempted, and in-progress credits.",
  alternates: {
    canonical: "https://www.snapfreetools.com/guides/how-to-find-college-credits",
  },
  robots: { index: true, follow: true },
};

const FAQS = [
  {
    q: "What is the difference between earned, attempted, and in-progress credits?",
    a: "In this example, earned credits come from passed courses. Attempted credits include passed and failed courses. In-progress courses are listed separately until grades post. Your school may use different definitions.",
  },
  {
    q: "Do withdrawals (W) or repeated courses count toward attempted credits?",
    a: "Check your school’s withdrawal and repeat policies. Ask your registrar which attempts appear on your transcript and your financial aid office how they affect satisfactory academic progress.",
  },
  {
    q: "Why do I have 72 earned credits but only 66 applicable to my degree?",
    a: "A degree audit separates total earned credits from credits that satisfy your specific major, general education, or residency requirements. If a 120-credit degree accepts 66 of your 72 earned credits, you still have 120 − 66 = 54 remaining credits.",
  },
  {
    q: "Why are my transfer credits missing from my transcript?",
    a: "Check whether your school has received and evaluated your prior transcript. Contact your registrar or advising office if an evaluated course does not appear on your degree audit.",
  },
];

export default function HowToFindCollegeCreditsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.snapfreetools.com/guides/how-to-find-college-credits/#article",
        url: "https://www.snapfreetools.com/guides/how-to-find-college-credits",
        headline: "How to Find Your College Credits",
        description: metadata.description,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
          { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.snapfreetools.com/guides" },
          { "@type": "ListItem", position: 3, name: "How to Find Your College Credits", item: "https://www.snapfreetools.com/guides/how-to-find-college-credits" },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <JsonLd schema={schema} />
      {/* Light mint-to-white hero with subtle dotted background */}
      <section
        className="border-b border-slate-200/80 py-10 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage:
            "radial-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 55%, #ffffff 100%)",
          backgroundSize: "20px 20px, 100% 100%",
        }}
      >
        <div className="max-w-5xl mx-auto space-y-6">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-600 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-emerald-700 font-medium">Home</Link>
            <span>/</span>
            <Link href="/guides" className="hover:text-emerald-700 font-medium">Guides</Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold">How to Find Your College Credits</span>
          </nav>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                Student Guide
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                How to Find Your College Credits
              </h1>
              <p className="text-base text-slate-700 leading-relaxed">
                Open your unofficial transcript and look for cumulative earned hours. Then check your degree audit to
                see which credits count toward graduation.
              </p>
              <a
                href="#sample-transcript"
                className="inline-flex items-center px-4 py-2.5 rounded-xl bg-[#FF9900] text-[#0F172A] text-sm font-bold hover:bg-[#e68a00] focus:outline-none focus:ring-2 focus:ring-[#0F172A]"
              >
                Try a sample transcript ↓
              </a>
            </div>
            <CreditBuddyHero />
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto py-10 px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[220px_1fr] gap-8 items-start">
        {/* Desktop sticky Table of Contents */}
        <aside className="hidden lg:block sticky top-24 bg-white rounded-2xl border border-slate-200 p-4 space-y-2 text-xs">
          <div className="font-bold uppercase tracking-wider text-slate-500">On this page</div>
          <GuideContents />
        </aside>

        <div className="space-y-8 min-w-0">
          <CollegeCreditsTranscript />

          <section id="where-to-find" className="scroll-mt-24 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Where to Find Your College Credit Total</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Log into your student portal and open your <strong>unofficial transcript</strong> (under Student Records
              or Registrar). Use cumulative totals for your full record. A term subtotal only covers one term. Look for
              <strong> Earned Hours</strong>, <strong>Attempted Hours</strong>, and <strong>GPA Hours</strong>. Check whether transfer credits are already included before adding them.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>GPA Hours vs. Earned Hours:</strong> Pass/Fail courses, transfer credits, and AP/IB credits often
              add to Earned Hours without counting toward GPA Hours.
            </p>
          </section>

          <section id="degree-audit" className="scroll-mt-24 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
            <svg xmlns="http://www.w3.org/2000/svg" width="112" height="104" viewBox="0 0 112 104" aria-hidden="true" className="shrink-0">
              <defs>
                <linearGradient id="afmint" x1=".25" y1="0" x2=".44" y2="1"><stop stopColor="#91ffdb"/><stop offset=".58" stopColor="#10bd96"/><stop offset="1" stopColor="#007662"/></linearGradient>
                <linearGradient id="afblue" x1=".25" y1="0" x2=".44" y2="1"><stop stopColor="#9bb8ff"/><stop offset=".58" stopColor="#6077e7"/><stop offset="1" stopColor="#283b94"/></linearGradient>
                <linearGradient id="afgold" x1=".25" y1="0" x2=".44" y2="1"><stop stopColor="#fff6a6"/><stop offset=".58" stopColor="#ffb32b"/><stop offset="1" stopColor="#f77b14"/></linearGradient>
                <linearGradient id="afsnow" x1=".25" y1="0" x2=".44" y2="1"><stop stopColor="#ffffff"/><stop offset=".58" stopColor="#f8faff"/><stop offset="1" stopColor="#c3d5e6"/></linearGradient>
              </defs>
              <ellipse cx="55" cy="91" rx="45" ry="7" fill="#143461" opacity=".1"/>
              <g transform="rotate(-8 56 52)">
                <path d="M10 76V26Q10 18 18 18H43L53 29H93Q101 29 101 37V76Z" fill="url(#afblue)"/>
                <rect x="22" y="14" width="68" height="67" rx="7" fill="url(#afsnow)"/>
                <path d="M34 26H76M34 35H57" stroke="#a3bbd0" strokeLinecap="round" strokeWidth="5"/>
                <rect x="9" y="42" width="94" height="43" rx="11" fill="url(#afmint)"/>
                <circle cx="80" cy="73" r="21" fill="url(#afgold)"/>
                <path d="M71 72l6 6 12-12" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round"/>
              </g>
            </svg>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900">How to Check Graduation Progress (72 Earned vs. 66 Applicable)</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your degree audit shows how many earned credits actually apply to your degree. For example, if you have{" "}
                <strong>72 earned credits</strong> but only <strong>66 applicable credits</strong> toward a 120-credit
                degree, you still need <strong>120 − 66 = 54 remaining credits</strong> to graduate.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-sm">
                <Link href="/credit-hour-calculator" className="text-emerald-700 font-semibold hover:underline">
                  Credit Hour Calculator →
                </Link>
                <Link href="/gpa-calculator" className="text-emerald-700 font-semibold hover:underline">
                  GPA Calculator →
                </Link>
              </div>
            </div>
          </section>

          <section id="faqs" className="scroll-mt-24 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group border border-slate-200 rounded-2xl p-4">
                  <summary className="font-bold text-sm text-slate-900 cursor-pointer list-none flex justify-between items-center">
                    <span>{faq.q}</span>
                    <span aria-hidden="true" className="text-emerald-700 ml-2 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
              <p className="font-semibold text-slate-700">University References:</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                <li>
                  <a href="https://advising.wnmu.edu/understanding-your-transcripts/" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">
                    WNMU: Understanding Your Transcripts
                  </a>
                </li>
                <li>
                  <a href="https://registrar.yale.edu/degree-audit-faqs" target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">
                    Yale University Registrar: Degree Audit FAQs
                  </a>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
