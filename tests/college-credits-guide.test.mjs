import test from "node:test";
import assert from "node:assert/strict";
import { INITIAL_COURSES, computeTranscriptTotals } from "../src/features/guides/utils/transcriptMath.js";

test("Initial 13-credit transcript: 6 earned, 9 attempted, 4 in progress", () => {
  const totals = computeTranscriptTotals(INITIAL_COURSES);
  assert.deepEqual(totals, { earned: 6, attempted: 9, inProgress: 4 });
});

test("Biology passed: 10 earned, 13 attempted, 0 in progress", () => {
  const next = INITIAL_COURSES.map((c) => (c.id === "bio" ? { ...c, status: "passed" } : c));
  const totals = computeTranscriptTotals(next);
  assert.deepEqual(totals, { earned: 10, attempted: 13, inProgress: 0 });
});

test("All 81 (3^4) status combinations reconcile with independent calculation", () => {
  const statuses = ["passed", "failed", "in_progress"];
  const credits = [3, 3, 4, 3];
  let count = 0;

  for (const s0 of statuses) {
    for (const s1 of statuses) {
      for (const s2 of statuses) {
        for (const s3 of statuses) {
          const combo = [s0, s1, s2, s3];
          const courses = INITIAL_COURSES.map((c, idx) => ({ ...c, status: combo[idx] }));
          const actual = computeTranscriptTotals(courses);

          let expEarned = 0;
          let expAttempted = 0;
          let expInProgress = 0;
          combo.forEach((st, idx) => {
            if (st === "passed") {
              expEarned += credits[idx];
              expAttempted += credits[idx];
            } else if (st === "failed") {
              expAttempted += credits[idx];
            } else if (st === "in_progress") {
              expInProgress += credits[idx];
            }
          });

          assert.deepEqual(actual, {
            earned: expEarned,
            attempted: expAttempted,
            inProgress: expInProgress,
          });
          count++;
        }
      }
    }
  }
  assert.equal(count, 81);
});
