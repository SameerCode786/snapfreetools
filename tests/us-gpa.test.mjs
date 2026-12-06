import test from "node:test";
import assert from "node:assert/strict";
import { calculateHighSchoolGpa, calculateUcGpa } from "../src/features/us-gpa/utils/usGpaEngine.js";

test("1. High School hand-worked: A AP (5.0), B Honors (3.5), C Regular (2.0) -> 3.50 weighted, 3.00 unweighted", () => {
  const res = calculateHighSchoolGpa(
    [
      { grade: "A", level: "ap_ib", credits: "1" },
      { grade: "B", level: "honors", credits: "1" },
      { grade: "C", level: "regular", credits: "1" },
    ],
    { honorsBump: 0.5, apIbBump: 1.0 }
  );
  assert.equal(res.status, "ok");
  assert.equal(res.weighted, "3.50");
  assert.equal(res.unweighted, "3.00");
  assert.equal(res.totalCredits, 3);
});

test("2. High School: F = 0.0 receives no Honors/AP bump", () => {
  const res = calculateHighSchoolGpa(
    [
      { grade: "A", level: "ap_ib", credits: "1" },
      { grade: "F", level: "ap_ib", credits: "1" },
    ],
    { honorsBump: 0.5, apIbBump: 1.0 }
  );
  assert.equal(res.weighted, "2.50");
  assert.equal(res.unweighted, "2.00");
});

test("3. High School: empty and invalid inputs return empty status", () => {
  assert.equal(calculateHighSchoolGpa([]).status, "empty");
  assert.equal(calculateHighSchoolGpa([{ grade: "INVALID", level: "regular", credits: "1" }]).status, "empty");
  assert.equal(calculateHighSchoolGpa([{ grade: "A", level: "regular", credits: "0" }]).status, "empty");
});

test("4. UC GPA hand-worked (10th-grade 4-semester cap): 5x10th Honors A + 5x11th Regular B -> 3.50 / 3.90 / 4.00", () => {
  const courses = [
    ...Array.from({ length: 5 }, () => ({ grade: "A", gradeLevel: "10", isHonors: true })),
    ...Array.from({ length: 5 }, () => ({ grade: "B", gradeLevel: "11", isHonors: false })),
  ];
  const res = calculateUcGpa(courses);
  assert.equal(res.status, "ok");
  assert.equal(res.unweighted, "3.50");
  assert.equal(res.weightedCapped, "3.90");
  assert.equal(res.fullyWeighted, "4.00");
  assert.equal(res.cappedHonorsPointsUsed, 4);
});

test("5. UC GPA: D or F in an honors course earns no extra honors point", () => {
  const res = calculateUcGpa([
    { grade: "D", gradeLevel: "10", isHonors: true },
    { grade: "F", gradeLevel: "11", isHonors: true },
  ]);
  assert.equal(res.unweighted, "0.50");
  assert.equal(res.weightedCapped, "0.50");
  assert.equal(res.fullyWeighted, "0.50");
  assert.equal(res.cappedHonorsPointsUsed, 0);
});
