import test from "node:test";
import assert from "node:assert/strict";
import { calculateTextStats } from "../src/features/word-counter/utils/counter-engine.js";
import { countWords } from "../src/features/word-counter/utils/countWords.js";
import { fontFallbackAffectsEstimate } from "../src/features/words-to-pages-calculator/utils/font-metrics.js";
import { ALL_TOOLS } from "../src/features/tools-hub/constants/allToolsRegistry.js";
import { generatePageMetadata, METADATA_CONFIG } from "../src/seo/metadata.js";
import {
  BASE_WORDS_PER_PAGE,
  calculateWordsPerPage,
  DEFAULT_FORMATTING,
  estimatePages,
  estimateWords,
  parseMarginInput,
  parsePageCountInput,
  parseWordCountInput,
} from "../src/features/words-to-pages-calculator/utils/page-estimator.js";

test("default formatting uses the stated 250-word double-spaced estimate", () => {
  assert.equal(calculateWordsPerPage(DEFAULT_FORMATTING).value, BASE_WORDS_PER_PAGE);
  assert.equal(estimatePages(500, DEFAULT_FORMATTING).value, 2);
  assert.equal(estimatePages(1000, DEFAULT_FORMATTING).value, 4);
  assert.equal(estimatePages(1500, DEFAULT_FORMATTING).value, 6);
  assert.equal(estimatePages(2000, DEFAULT_FORMATTING).value, 8);
  assert.equal(estimatePages(750, DEFAULT_FORMATTING).value, 3);
  assert.equal(estimatePages(3000, DEFAULT_FORMATTING).value, 12);
  assert.equal(estimatePages(5000, DEFAULT_FORMATTING).value, 20);
  assert.equal(estimateWords(3, DEFAULT_FORMATTING).value, 750);
  assert.equal(estimatePages(1000, { ...DEFAULT_FORMATTING, lineSpacing: 1 }).value, 2);
});

test("font fallback warning is limited to substitutions that change the estimate", () => {
  assert.equal(fontFallbackAffectsEstimate({ widthRatio: 1, substituted: true }), false);
  assert.equal(fontFallbackAffectsEstimate({ widthRatio: 1.0005, substituted: true }), true);
  assert.equal(fontFallbackAffectsEstimate({ widthRatio: 1.08, substituted: true }), true);
  assert.equal(fontFallbackAffectsEstimate({ widthRatio: 1.08, substituted: false }), false);
});

test("pages-to-words uses the same capacity in reverse", () => {
  assert.equal(estimateWords(2, DEFAULT_FORMATTING).value, 500);
  assert.equal(estimateWords(2.5, DEFAULT_FORMATTING).value, 625);
  assert.equal(estimateWords(0, DEFAULT_FORMATTING).value, 0);
});

test("font, size, spacing, paper, and margin settings affect capacity", () => {
  const baseline = calculateWordsPerPage(DEFAULT_FORMATTING).value;
  assert.ok(calculateWordsPerPage({ ...DEFAULT_FORMATTING, fontWidthRatio: 1.2 }).value < baseline);
  assert.ok(calculateWordsPerPage({ ...DEFAULT_FORMATTING, fontSize: 14 }).value < baseline);
  assert.ok(calculateWordsPerPage({ ...DEFAULT_FORMATTING, lineSpacing: 1 }).value > baseline);
  assert.notEqual(calculateWordsPerPage({ ...DEFAULT_FORMATTING, paperSize: "a4" }).value, baseline);
  assert.ok(calculateWordsPerPage({ ...DEFAULT_FORMATTING, marginInches: 1.25 }).value < baseline);
});

test("impossible formatting and invalid or unreasonable values are rejected", () => {
  assert.equal(calculateWordsPerPage({ ...DEFAULT_FORMATTING, marginInches: 4 }).status, "invalid");
  assert.equal(calculateWordsPerPage({ ...DEFAULT_FORMATTING, marginInches: -0.5 }).status, "invalid");
  assert.equal(calculateWordsPerPage({ ...DEFAULT_FORMATTING, paperSize: "legal" }).status, "invalid");
  assert.equal(calculateWordsPerPage({ ...DEFAULT_FORMATTING, fontSize: 30 }).status, "invalid");
  assert.equal(parseMarginInput("").status, "invalid");
  assert.equal(parseMarginInput("-1").status, "invalid");
  assert.equal(parseMarginInput("4").status, "invalid");
  assert.equal(parseWordCountInput("").status, "empty");
  assert.equal(parseWordCountInput("-5").status, "invalid");
  assert.equal(parseWordCountInput("1.5").status, "invalid");
  assert.equal(parseWordCountInput("1e309").status, "invalid");
  assert.equal(parseWordCountInput("10000001").status, "invalid");
  assert.equal(parsePageCountInput("4.5").value, 4.5);
  assert.equal(parsePageCountInput("Infinity").status, "invalid");
  assert.equal(estimatePages(Number.MAX_SAFE_INTEGER + 1, DEFAULT_FORMATTING).status, "invalid");
});

test("manual and pasted-text word counts retain Word Counter tokenization", () => {
  const samples = [
    "",
    "   \n\t",
    "one two",
    "one,\ntwo!  three?",
    "naïve café\n東京 👋",
    "word\u00a0count",
  ];

  for (const sample of samples) {
    assert.equal(countWords(sample), calculateTextStats(sample).words);
  }
  assert.equal(countWords("naïve café\n東京 👋"), 4);
  assert.equal(
    estimatePages(countWords("one two three"), DEFAULT_FORMATTING).value,
    estimatePages(3, DEFAULT_FORMATTING).value
  );
});

test("page metadata and registry expose the new route to sitemap generation", () => {
  const key = "words-to-pages-calculator";
  const metadata = generatePageMetadata(key);
  const tool = ALL_TOOLS.find((entry) => entry.slug === key);

  assert.equal(METADATA_CONFIG[key].title, "Words to Pages Calculator – Single & Double Spaced | SnapFreeTools");
  assert.equal(metadata.alternates.canonical, "https://www.snapfreetools.com/words-to-pages-calculator");
  assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
  assert.equal(metadata.twitter.card, "summary_large_image");
  assert.equal(tool.group, "Text Tools");
  assert.equal(tool.status, "live");
  assert.equal(tool.future, false);
});
