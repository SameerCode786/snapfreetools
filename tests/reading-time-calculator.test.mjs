import test from "node:test";
import assert from "node:assert/strict";
import { countWords } from "../src/features/word-counter/utils/countWords.js";
import { calculateTextStats } from "../src/features/word-counter/utils/counter-engine.js";
import { ALL_TOOLS } from "../src/features/tools-hub/constants/allToolsRegistry.js";
import { generatePageMetadata, METADATA_CONFIG } from "../src/seo/metadata.js";
import {
  calculateReadingTime,
  calculateWordsForDuration,
  formatCompactDuration,
  formatDuration,
  parseDurationInput,
  parseReadingSpeedInput,
  parseWordCountInput,
} from "../src/features/reading-time-calculator/utils/reading-time.js";

test("word counts convert to estimated durations at each research-backed speed", () => {
  assert.deepEqual(calculateReadingTime(1000, 238), { status: "valid", value: 252 });
  assert.deepEqual(calculateReadingTime(1000, 260), { status: "valid", value: 231 });
  assert.deepEqual(calculateReadingTime(1000, 183), { status: "valid", value: 328 });
  assert.deepEqual(calculateReadingTime(1000, 200), { status: "valid", value: 300 });
});

test("reverse conversion rounds down and supports decimal durations", () => {
  assert.deepEqual(calculateWordsForDuration(5, 238), { status: "valid", value: 1190 });
  assert.deepEqual(calculateWordsForDuration(1.5, 200), { status: "valid", value: 300 });
  assert.deepEqual(calculateWordsForDuration(0.01, 183), { status: "valid", value: 1 });
});

test("zero counts and durations are valid results", () => {
  assert.deepEqual(calculateReadingTime(0, 238), { status: "valid", value: 0 });
  assert.deepEqual(calculateWordsForDuration(0, 238), { status: "valid", value: 0 });
  assert.deepEqual(parseWordCountInput("0"), { status: "valid", value: 0 });
  assert.deepEqual(parseDurationInput("0"), { status: "valid", value: 0 });
});

test("input parsing accepts decimals only where allowed and rejects invalid or excessive values", () => {
  assert.deepEqual(parseWordCountInput("1000000"), { status: "valid", value: 1_000_000 });
  assert.equal(parseWordCountInput("1.5").status, "invalid");
  assert.equal(parseWordCountInput("-1").status, "invalid");
  assert.equal(parseWordCountInput("1e3").status, "invalid");
  assert.equal(parseWordCountInput("1000001").status, "invalid");
  assert.deepEqual(parseDurationInput("2.5"), { status: "valid", value: 2.5 });
  assert.equal(parseDurationInput("-1").status, "invalid");
  assert.equal(parseDurationInput("501").status, "invalid");
  assert.equal(parseReadingSpeedInput("0").status, "invalid");
  assert.equal(parseReadingSpeedInput("-5").status, "invalid");
  assert.deepEqual(parseReadingSpeedInput("2000"), { status: "valid", value: 2000 });
  assert.equal(parseReadingSpeedInput("2001").status, "invalid");
  assert.equal(parseWordCountInput("").status, "empty");
});

test("time formatting includes hours, minutes, seconds, and zero", () => {
  assert.equal(formatDuration(0), "0 seconds");
  assert.equal(formatDuration(252), "4 minutes 12 seconds");
  assert.equal(formatDuration(3661), "1 hour 1 minute 1 second");
  assert.equal(formatCompactDuration(252), "4m 12s");
  assert.equal(formatCompactDuration(3661), "1h 1m 1s");
});

test("pasted text uses the same word-count helper as the Word Counter", () => {
  const sample = "Hello, reader!\nA second line with 238 WPM.";
  assert.equal(countWords(sample), 8);
  assert.deepEqual(calculateReadingTime(countWords(sample), 238), {
    status: "valid",
    value: 2,
  });
});

test("Word Counter keeps its existing 275 WPM reading estimate", () => {
  assert.equal(calculateTextStats("word ".repeat(275)).readingTime, "1 min");
});

test("new route metadata and live text-tool registry expose the canonical route", () => {
  const key = "reading-time-calculator";
  const metadata = generatePageMetadata(key);
  const tool = ALL_TOOLS.find((entry) => entry.slug === key);

  assert.equal(METADATA_CONFIG[key].path, "/reading-time-calculator");
  assert.equal(metadata.alternates.canonical, "https://www.snapfreetools.com/reading-time-calculator");
  assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
  assert.equal(metadata.twitter.card, "summary_large_image");
  assert.equal(tool.group, "Text Tools");
  assert.equal(tool.status, "live");
  assert.equal(tool.future, false);
});
