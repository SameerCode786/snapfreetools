import {
  DEFAULT_FORMATTING,
  estimatePages,
} from "../utils/page-estimator";

const COMMON_WORD_COUNTS = [250, 500, 750, 1000, 1500, 2000, 3000, 5000];

function formatPages(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

export default function EducationalContent({ lastReviewed }) {
  const rows = COMMON_WORD_COUNTS.map((words) => ({
    words,
    single: estimatePages(words, { ...DEFAULT_FORMATTING, lineSpacing: 1 }).value,
    onePointFive: estimatePages(words, { ...DEFAULT_FORMATTING, lineSpacing: 1.5 }).value,
    double: estimatePages(words, { ...DEFAULT_FORMATTING, lineSpacing: 2 }).value,
  }));

  return (
    <article className="space-y-8 text-slate-700">
      <section aria-labelledby="direct-page-answer" className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <h2 id="direct-page-answer" className="text-lg font-extrabold text-slate-900">
          How many pages is 500 words?
        </h2>
        <p className="mt-2 text-sm leading-relaxed">
          With 12-point Times New Roman, US Letter paper, one-inch margins, and double spacing,
          500 words is about <strong>2 pages</strong>. At the same settings, 1,000 words is about
          4 pages, and 1,500 words is about 6. These are estimates, not fixed pagination.
        </p>
      </section>

      <section aria-labelledby="words-per-page-table">
        <div className="mb-3">
          <h2 id="words-per-page-table" className="text-lg font-extrabold text-slate-900">
            Common words-to-pages estimates
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Baseline: Times New Roman, 12 pt, US Letter, and one-inch margins. Values are rounded to one decimal page.
          </p>
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[460px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Estimated page counts by word count and line spacing using the stated default formatting
            </caption>
            <thead className="bg-slate-50 text-xs font-bold text-slate-700">
              <tr>
                <th scope="col" className="px-3 py-2.5">Words</th>
                <th scope="col" className="px-3 py-2.5">Single</th>
                <th scope="col" className="px-3 py-2.5">1.5 spacing</th>
                <th scope="col" className="px-3 py-2.5">Double</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {rows.map((row) => (
                <tr key={row.words}>
                  <th scope="row" className="px-3 py-2.5 font-semibold text-slate-900">
                    {row.words.toLocaleString("en-US")}
                  </th>
                  <td className="px-3 py-2.5 tabular-nums">{formatPages(row.single)}</td>
                  <td className="px-3 py-2.5 tabular-nums">{formatPages(row.onePointFive)}</td>
                  <td className="px-3 py-2.5 tabular-nums">{formatPages(row.double)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="page-estimate-method">
        <h2 id="page-estimate-method" className="text-lg font-extrabold text-slate-900">
          How the page estimate is calculated
        </h2>
        <p className="mt-2 text-sm leading-relaxed">
          The model uses a fixed estimate of 250 words per double-spaced page for the default layout.
          It scales that capacity for printable page area, selected font width, font size, and line
          spacing. Pages are estimated by dividing the word count by words per page; the reverse
          estimate multiplies pages by that same capacity. Pasted text and manual counts use the same
          model, so the same word count produces the same estimate.
        </p>
      </section>

      <section aria-labelledby="estimate-limitations">
        <h2 id="estimate-limitations" className="text-lg font-extrabold text-slate-900">
          Why page counts can differ
        </h2>
        <p className="mt-2 text-sm leading-relaxed">
          The 250-word figure is a common planning heuristic, not an official page-count standard.
          Real documents also contain headings, paragraph breaks, lists, headers, footers, images,
          and editor-specific page-break rules. Font availability and substitution can change text
          width. This calculator does not reproduce Microsoft Word or Google Docs pagination.
        </p>
      </section>

      <section aria-labelledby="formatting-reference">
        <h2 id="formatting-reference" className="text-lg font-extrabold text-slate-900">
          Formatting reference
        </h2>
        <p className="mt-2 text-sm leading-relaxed">
          Purdue OWL describes a common MLA setup using 12-point Times New Roman (or a similar
          readable font), double spacing, and one-inch margins. That guidance describes document
          formatting; it does not prescribe a words-per-page conversion rate.{" "}
          <a
            href="https://owl.purdue.edu/owl/research_and_citation/mla_style/mla_formatting_and_style_guide/mla_general_format.html"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-800 underline decoration-amber-300 underline-offset-2 hover:text-amber-950"
          >
            Read Purdue OWL&apos;s MLA General Format guidance
          </a>
          .
        </p>
        <p className="mt-2 text-xs text-slate-500">Last reviewed: {lastReviewed}</p>
      </section>
    </article>
  );
}
