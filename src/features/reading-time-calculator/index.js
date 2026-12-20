import Link from "next/link";
import ReadingTimeCalculator from "./components/ReadingTimeCalculator";
import { formatCompactDuration } from "./utils/reading-time";

const COMPARISON_WORD_COUNTS = [500, 1000, 2000];
const COMPARISON_SPEEDS = [
  { label: "Read aloud", speed: 183 },
  { label: "Nonfiction", speed: 238 },
  { label: "Fiction", speed: 260 },
];

const FAQS = [
  {
    question: "How long does it take to read 1,000 words?",
    answer: "At 238 words per minute, 1,000 words takes about 4 minutes and 12 seconds. The actual time varies with reading speed and the text.",
  },
  {
    question: "How many words can I read in 5 minutes?",
    answer: "At 238 words per minute, five minutes corresponds to about 1,190 words. Choose a different preset or enter your own speed to adjust the estimate.",
  },
  {
    question: "How is reading time calculated?",
    answer: "The calculator divides the word count by the selected words-per-minute rate. For example, 1,000 words divided by 238 WPM is about 4.2 minutes.",
  },
  {
    question: "Why does this differ from the Word Counter estimate?",
    answer: "The Word Counter keeps its existing fixed 275 WPM estimate. This standalone calculator starts at 238 WPM for silent nonfiction and lets you choose fiction, reading aloud, or a custom rate.",
  },
  {
    question: "Are the reading-speed presets exact for everyone?",
    answer: "No. The presets are averages reported for different reading conditions, not predictions for every person. Familiarity, text difficulty, language, and individual pace can change reading time.",
  },
];

function formatWordsPerMinute(words, speed) {
  const seconds = words === 0 ? 0 : Math.max(1, Math.round((words / speed) * 60));
  return formatCompactDuration(seconds);
}

export default function ReadingTimeCalculatorFeature() {
  return (
    <main className="mx-auto max-w-6xl space-y-7 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        <Link href="/" className="hover:text-amber-700">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/tools" className="hover:text-amber-700">Tools</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-slate-700">Reading Time Calculator</span>
      </nav>

      <header className="space-y-2">
        <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
          Reading Time Calculator
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
          Estimate how long text takes to read or how many words fit your available time.
          Enter a word count, paste text, or choose a custom reading speed.
        </p>
      </header>

      <ReadingTimeCalculator />

      <section aria-labelledby="reading-speed-comparison" className="space-y-3">
        <div>
          <h2 id="reading-speed-comparison" className="text-lg font-extrabold text-slate-900">
            Reading time comparison
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Example estimates at three different rates. Individual reading speeds vary.
          </p>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[500px] border-collapse text-left text-sm">
            <caption className="sr-only">Estimated reading time by word count and reading speed</caption>
            <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-600">
              <tr>
                <th scope="col" className="px-4 py-3">Word count</th>
                {COMPARISON_SPEEDS.map((item) => (
                  <th key={item.label} scope="col" className="px-4 py-3">
                    {item.label} ({item.speed} WPM)
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {COMPARISON_WORD_COUNTS.map((words) => (
                <tr key={words}>
                  <th scope="row" className="px-4 py-3 font-semibold">{words.toLocaleString("en-US")} words</th>
                  {COMPARISON_SPEEDS.map((item) => (
                    <td key={item.label} className="px-4 py-3">
                      {formatWordsPerMinute(words, item.speed)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="reading-time-method" className="space-y-3">
        <h2 id="reading-time-method" className="text-lg font-extrabold text-slate-900">
          How this reading time calculator works
        </h2>
        <div className="space-y-3 text-sm leading-relaxed text-slate-600">
          <p>
            Reading time is estimated by dividing the number of words by a selected reading speed
            in words per minute (WPM). In reverse mode, the calculator multiplies available
            minutes by WPM and rounds down to a whole-word estimate.
          </p>
          <p>
            The nonfiction, fiction, and read-aloud presets use averages reported in a review and
            meta-analysis of English reading rates: 238 WPM for silent nonfiction, 260 WPM for
            silent fiction, and 183 WPM for reading aloud. These are averages, not guaranteed
            personal reading speeds. <a
              href="https://doi.org/10.1016/j.jml.2019.104047"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-800 underline decoration-amber-300 underline-offset-2 hover:text-amber-900"
            >
              Read the published research
            </a>.
          </p>
          <p>
            The Word Counter keeps its existing fixed estimate of 275 WPM. This calculator uses
            238 WPM as its default nonfiction estimate and lets you choose another preset or enter
            a custom speed, so the two tools may show different results.
          </p>
          <p>
            When you paste text, its word count uses the same whitespace-based counting helper as
            the Word Counter. This is a quick estimate and does not adjust for pauses, images,
            specialized vocabulary, or comprehension.
          </p>
        </div>
      </section>

      <section aria-labelledby="reading-time-faq" className="space-y-3">
        <h2 id="reading-time-faq" className="text-lg font-extrabold text-slate-900">
          Frequently asked questions
        </h2>
        <div className="space-y-2">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group rounded-xl border border-slate-200 bg-white">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-bold text-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100">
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

      <section aria-labelledby="related-reading-tools" className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <h2 id="related-reading-tools" className="text-lg font-extrabold text-slate-900">
          Related text tools
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Link
            href="/word-counter"
            className="rounded-xl border border-slate-200 p-3 transition hover:border-amber-300 hover:bg-amber-50/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100"
          >
            <span className="font-bold text-slate-900">Word Counter</span>
            <span className="mt-1 block text-xs leading-relaxed text-slate-600">
              Count words and characters, with its existing quick reading estimate at 275 WPM.
            </span>
          </Link>
          <Link
            href="/words-to-pages-calculator"
            className="rounded-xl border border-slate-200 p-3 transition hover:border-amber-300 hover:bg-amber-50/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100"
          >
            <span className="font-bold text-slate-900">Words to Pages Calculator</span>
            <span className="mt-1 block text-xs leading-relaxed text-slate-600">
              Estimate page count from a word total and document formatting.
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
