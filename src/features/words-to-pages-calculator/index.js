import Link from "next/link";
import WordsToPagesCalculator from "./components/WordsToPagesCalculator";
import EducationalContent from "./content/EducationalContent";
import { WORDS_TO_PAGES_FAQS } from "./content/faqs";

export default function WordsToPagesCalculatorFeature({ lastReviewed }) {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        <Link href="/" className="hover:text-amber-700">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/tools" className="hover:text-amber-700">Tools</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-slate-700">Words to Pages Calculator</span>
      </nav>

      <div className="space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Words to Pages Calculator
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            Estimate page count or find how many words fit your target. Adjust the formatting
            assumptions; results are estimates, not exact document pagination.
          </p>
        </header>

        <WordsToPagesCalculator />

        <EducationalContent lastReviewed={lastReviewed} />

        <section aria-labelledby="words-pages-faq" className="space-y-4">
          <h2 id="words-pages-faq" className="text-lg font-extrabold text-slate-900">
            Frequently asked questions
          </h2>
          <div className="space-y-2">
            {WORDS_TO_PAGES_FAQS.map((faq) => (
              <details key={faq.question} className="group rounded-xl border border-slate-200 bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-bold text-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100">
                  {faq.question}
                  <span aria-hidden="true" className="text-amber-700">+</span>
                </summary>
                <p className="border-t border-slate-100 px-4 py-3 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="related-text-tools" className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <h2 id="related-text-tools" className="text-lg font-extrabold text-slate-900">
            Related text tools
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Link
              href="/word-counter"
              className="rounded-xl border border-slate-200 p-3 transition hover:border-amber-300 hover:bg-amber-50/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100"
            >
              <span className="font-bold text-slate-900">Word Counter</span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-600">
                Count words in text before estimating its page length.
              </span>
            </Link>
            <Link
              href="/case-converter"
              className="rounded-xl border border-slate-200 p-3 transition hover:border-amber-300 hover:bg-amber-50/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100"
            >
              <span className="font-bold text-slate-900">Case Converter</span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-600">
                Change text capitalization in your writing.
              </span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
