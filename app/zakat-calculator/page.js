import Link from "next/link";
import { JsonLd } from "@/seo/structured-data";
import ZakatCalculatorFeature from "@/features/calculators/financial/zakat-calculator";
import ZakatContent from "@/features/calculators/financial/zakat-calculator/content/zakatContent";
import { ZAKAT_CONFIG } from "@/features/calculators/financial/zakat-calculator/constants/zakatConfig";

const PAGE_URL = "https://www.snapfreetools.com/zakat-calculator";
const TITLE = "Zakat Calculator Pakistan 2027 – Gold, Silver & Cash";
const DESCRIPTION =
  "Calculate zakat on gold, silver, cash and savings in PKR. Free Zakat calculator with tola input, nisab check and 2027 guidance.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "zakat calculator pakistan",
    "zakat calculator on gold",
    "zakat calculator tola",
    "zakat calculator on silver",
    "zakat calculator pkr",
    "zakat calculator ramadan"
  ],
  alternates: {
    canonical: PAGE_URL
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "SnapFreeTools",
    type: "website",
    images: [
      {
        url: "https://www.snapfreetools.com/images/zakat/zakat-calculator-pakistan-og.png",
        width: 1200,
        height: 630,
        alt: "Zakat Calculator Pakistan by SnapFreeTools"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://www.snapfreetools.com/images/zakat/zakat-calculator-pakistan-og.png"]
  }
};

export default function ZakatCalculatorPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Zakat Calculator Pakistan",
    url: PAGE_URL,
    description: DESCRIPTION,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "PKR"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snapfreetools.com" },
      { "@type": "ListItem", position: 2, name: "Calculators", item: "https://www.snapfreetools.com/calculators" },
      { "@type": "ListItem", position: 3, name: "Zakat Calculator Pakistan", item: PAGE_URL }
    ]
  };

  return (
    <main className="min-h-screen bg-slate-50/50 py-8 md:py-12">
      <JsonLd schema={webAppSchema} />
      <JsonLd schema={breadcrumbSchema} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider no-print">
          <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/calculators" className="hover:text-amber-600 transition-colors">Calculators</Link>
          <span>/</span>
          <span className="text-slate-800">Zakat Calculator Pakistan</span>
        </nav>

        {/* Server-rendered Header */}
        <div className="space-y-3 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Zakat Calculator Pakistan
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed no-print">
            Zakat is 2.5% of your net zakatable wealth when it reaches the nisab and a lunar year has passed. Enter your gold, silver, cash and debts to see your amount in PKR. Your figures stay in your browser.
          </p>
          <p className="text-xs text-slate-500 font-medium">
            Default gold &amp; silver rates: {ZAKAT_CONFIG.rateDate}{" "}
            <span className="no-print">
              ·{" "}
              <a
                href={ZAKAT_CONFIG.rateSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:underline font-semibold"
              >
                Check today&apos;s rate (UrduPoint)
              </a>
            </span>
          </p>
        </div>

        {/* Interactive Client Calculator */}
        <ZakatCalculatorFeature />

        {/* Server-rendered Guide, Nisab Table, Images, FAQs & Disclaimer */}
        <ZakatContent />
      </div>
    </main>
  );
}
