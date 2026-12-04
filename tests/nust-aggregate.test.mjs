import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateNustAggregate,
  calculateRequiredNetScore,
  parseIbccPrefillParams,
  AGGREGATE_PER_NET_MARK
} from "../src/features/nust/utils/nustAggregateEngine.js";

test("1. General NET hand-worked example: Matric 900/1100, FSc 950/1100, NET 150/200 -> 77.38", () => {
  const res = calculateNustAggregate({
    stream: "general",
    ssc: { mode: "marks", obtained: "900", total: "1100" },
    hssc: { mode: "marks", obtained: "950", total: "1100" },
    netScore: "150"
  });

  assert.equal(res.status, "complete");
  assert.equal(res.aggregate, "77.38");
  assert.equal(res.breakdown[0].rawPct, "81.82");
  assert.equal(res.breakdown[0].contribution, "8.18");
  assert.equal(res.breakdown[1].rawPct, "86.36");
  assert.equal(res.breakdown[1].contribution, "12.95");
  assert.equal(res.breakdown[2].rawPct, "75.00");
  assert.equal(res.breakdown[2].contribution, "56.25");
  assert.equal(res.eligibility.status, "above_60");
  assert.equal(AGGREGATE_PER_NET_MARK, 0.375);
});

test("2. FSc Part-I pending marks: Matric 990/1100 (90%), FSc Part-I 495/550 (90%), NET 160/200 -> 82.50", () => {
  const res = calculateNustAggregate({
    stream: "general",
    ssc: { mode: "marks", obtained: "990", total: "1100" },
    hssc: { mode: "marks", obtained: "495", total: "550" },
    netScore: "160"
  });

  assert.equal(res.status, "complete");
  assert.equal(res.aggregate, "82.50");
  assert.equal(res.breakdown[0].contribution, "9.00");
  assert.equal(res.breakdown[1].contribution, "13.50");
  assert.equal(res.breakdown[2].contribution, "60.00");
});

test("3. O/A Level final year (A-Level result pending): 25% O-Level IBCC + 75% NET", () => {
  const res = calculateNustAggregate({
    stream: "olevel_final_year",
    ssc: { mode: "percentage", percentage: "85" },
    hssc: { mode: "percentage", percentage: "" },
    netScore: "160"
  });

  assert.equal(res.status, "complete");
  assert.equal(res.aggregate, "81.25");
  assert.equal(res.breakdown.length, 2);
  assert.equal(res.breakdown[0].weightPct, "25%");
  assert.equal(res.breakdown[0].contribution, "21.25");
  assert.equal(res.breakdown[1].contribution, "60.00");
});

test("4. Target NET round trip (General & O/A Level final year)", () => {
  const targetRes = calculateRequiredNetScore({
    stream: "general",
    ssc: { mode: "marks", obtained: "900", total: "1100" },
    hssc: { mode: "marks", obtained: "950", total: "1100" },
    targetAggregate: "77.38"
  });

  assert.equal(targetRes.status, "complete");
  assert.equal(targetRes.academicContribution, "21.13");
  assert.equal(targetRes.requiredNetExact, "150.00");
  assert.equal(targetRes.requiredNetInteger, 150);
  assert.equal(targetRes.achievable, true);

  const forward = calculateNustAggregate({
    stream: "general",
    ssc: { mode: "marks", obtained: "900", total: "1100" },
    hssc: { mode: "marks", obtained: "950", total: "1100" },
    netScore: String(targetRes.requiredNetScore)
  });
  assert.equal(forward.aggregate, "77.38");

  const olevelTarget = calculateRequiredNetScore({
    stream: "olevel_final_year",
    ssc: { mode: "percentage", percentage: "85" },
    targetAggregate: "81.25"
  });
  assert.equal(olevelTarget.requiredNetExact, "160.00");
  assert.equal(olevelTarget.requiredNetInteger, 160);

  const impossible = calculateRequiredNetScore({
    stream: "general",
    ssc: { mode: "percentage", percentage: "70" },
    hssc: { mode: "percentage", percentage: "70" },
    targetAggregate: "95"
  });
  assert.equal(impossible.achievable, false);
});

test("5. Empty and incomplete inputs return clean states without NaN", () => {
  const empty = calculateNustAggregate({
    stream: "general",
    ssc: { mode: "marks", obtained: "", total: "" },
    hssc: { mode: "marks", obtained: "", total: "" },
    netScore: ""
  });
  assert.equal(empty.status, "empty");
  assert.equal(empty.aggregate, null);
  assert.deepEqual(empty.errors, []);

  const partial = calculateNustAggregate({
    stream: "general",
    ssc: { mode: "marks", obtained: "900", total: "1100" },
    hssc: { mode: "marks", obtained: "", total: "" },
    netScore: ""
  });
  assert.equal(partial.status, "incomplete");
  assert.equal(partial.aggregate, null);
});

test("6. Invalid inputs return descriptive errors and never NaN", () => {
  const negative = calculateNustAggregate({
    stream: "general",
    ssc: { mode: "marks", obtained: "-10", total: "1100" },
    hssc: { mode: "marks", obtained: "950", total: "1100" },
    netScore: "150"
  });
  assert.equal(negative.status, "invalid");
  assert.match(negative.errors[0], /cannot be negative/i);

  const obtainedGreater = calculateNustAggregate({
    stream: "general",
    ssc: { mode: "marks", obtained: "1200", total: "1100" },
    hssc: { mode: "marks", obtained: "950", total: "1100" },
    netScore: "150"
  });
  assert.equal(obtainedGreater.status, "invalid");
  assert.match(obtainedGreater.errors[0], /cannot exceed total marks/i);

  const netTooHigh = calculateNustAggregate({
    stream: "general",
    ssc: { mode: "marks", obtained: "900", total: "1100" },
    hssc: { mode: "marks", obtained: "950", total: "1100" },
    netScore: "205"
  });
  assert.equal(netTooHigh.status, "invalid");
  assert.match(netTooHigh.errors[0], /between 0 and 200/i);

  const nonNumeric = calculateRequiredNetScore({
    stream: "general",
    ssc: { mode: "percentage", percentage: "abc" },
    hssc: { mode: "percentage", percentage: "80" },
    targetAggregate: "105"
  });
  assert.equal(nonNumeric.status, "invalid");
  assert.equal(nonNumeric.errors.length, 2);
});

test("7. Eligibility check reflects both 60% and >60% thresholds accurately", () => {
  const below = calculateNustAggregate({
    stream: "general",
    ssc: { mode: "percentage", percentage: "59" },
    hssc: { mode: "percentage", percentage: "80" },
    netScore: "150"
  });
  assert.equal(below.eligibility.status, "below_60");

  const exact = calculateNustAggregate({
    stream: "general",
    ssc: { mode: "percentage", percentage: "60" },
    hssc: { mode: "percentage", percentage: "80" },
    netScore: "150"
  });
  assert.equal(exact.eligibility.status, "exact_60");
});

test("8. IBCC query-param validation: valid vs abc, -5, 500, empty, unknown stream, and repeated params", () => {
  // Valid handoff
  assert.deepEqual(parseIbccPrefillParams("?stream=olevel_final_year&sscPct=93.75&from=ibcc"), {
    stream: "olevel_final_year",
    sscPct: "93.75",
    hsscPct: null,
    showNotice: true
  });

  // Boundary valid 0 and 100
  assert.deepEqual(parseIbccPrefillParams("?stream=general&sscPct=0&hsscPct=100&from=ibcc"), {
    stream: "general",
    sscPct: "0",
    hsscPct: "100",
    showNotice: true
  });

  // Non-numeric sscPct=abc
  assert.deepEqual(parseIbccPrefillParams("?stream=olevel_final_year&sscPct=abc&from=ibcc"), {
    stream: "olevel_final_year",
    sscPct: null,
    hsscPct: null,
    showNotice: false
  });

  // Negative sscPct=-5
  assert.deepEqual(parseIbccPrefillParams("?stream=olevel_final_year&sscPct=-5&from=ibcc"), {
    stream: "olevel_final_year",
    sscPct: null,
    hsscPct: null,
    showNotice: false
  });

  // Out of range sscPct=500
  assert.deepEqual(parseIbccPrefillParams("?stream=olevel_final_year&sscPct=500&from=ibcc"), {
    stream: "olevel_final_year",
    sscPct: null,
    hsscPct: null,
    showNotice: false
  });

  // Empty sscPct=
  assert.deepEqual(parseIbccPrefillParams("?stream=olevel_final_year&sscPct=&from=ibcc"), {
    stream: "olevel_final_year",
    sscPct: null,
    hsscPct: null,
    showNotice: false
  });

  // Repeated params (?sscPct=80&sscPct=95 and repeated stream) must be ignored
  assert.deepEqual(parseIbccPrefillParams("?stream=general&stream=olevel_final_year&sscPct=80&sscPct=95&from=ibcc"), {
    stream: null,
    sscPct: null,
    hsscPct: null,
    showNotice: false
  });

  // Unknown stream and unknown from value
  assert.deepEqual(parseIbccPrefillParams("?stream=hacked&sscPct=85&from=other"), {
    stream: null,
    sscPct: "85",
    hsscPct: null,
    showNotice: false
  });
});
