import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateHighSchoolGpa,
  calculateUcGpa,
  calculateUsCumulativeGpa,
  calculateUsTargetGpa,
} from "../src/features/us-gpa/utils/usGpaEngine.js";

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

test("6. UC GPA no-round-up rule: 38/9 = 4.2222... displays 4.22 (and 3.999... displays 3.99)", () => {
  // 9 semesters: 8x Honors A (5*8=40? no, 4*9=36 + 2 honors = 38 -> 38/9 = 4.2222...)
  const courses = [
    { grade: "A", gradeLevel: "10", isHonors: true },
    { grade: "A", gradeLevel: "10", isHonors: true },
    ...Array.from({ length: 7 }, () => ({ grade: "A", gradeLevel: "11", isHonors: false })),
  ];
  const res = calculateUcGpa(courses);
  assert.equal(res.weightedCapped, "4.22");
  assert.equal(res.fullyWeighted, "4.22");

  // 27/7 = 3.857142... -> must display 3.85, not 3.86
  const courses27 = [
    ...Array.from({ length: 6 }, () => ({ grade: "A", gradeLevel: "10", isHonors: false })), // 24
    { grade: "B", gradeLevel: "11", isHonors: false }, // +3 = 27 / 7 = 3.857142...
  ];
  assert.equal(calculateUcGpa(courses27).unweighted, "3.85");
});

test("7. High School: percentage mode (90/80/70/60) and no-credits mode", () => {
  const res = calculateHighSchoolGpa(
    [
      { percentage: "92", level: "regular" }, // A = 4.0
      { percentage: "85", level: "regular" }, // B = 3.0
      { percentage: "72", level: "regular" }, // C = 2.0
    ],
    { honorsBump: 0.5, apIbBump: 1.0 },
    { noCredits: true, inputMode: "percentage" }
  );
  assert.equal(res.unweighted, "3.00");
});

test("8. US Cumulative GPA hand-worked: prior 3.20 x 45 + 11 credits with 39.3 quality points = 3.27", () => {
  const res = calculateUsCumulativeGpa({
    priorGpa: "3.20",
    priorCredits: "45",
    courses: [
      { grade: "A-", credits: "3" }, // 11.1
      { grade: "A-", credits: "3" }, // 11.1
      { grade: "A-", credits: "3" }, // 11.1
      { grade: "B", credits: "2" },  // 6.0 -> sum 39.3 / 11
    ],
  });
  assert.equal(res.status, "ok");
  assert.equal(res.cumulativeGpa, "3.27");
  assert.equal(res.totalCredits, 56);
});

test("9. US Target GPA: feasible (4.00), not feasible (4.50 -> error), and empty/invalid", () => {
  const ok = calculateUsTargetGpa({ currentGpa: "2.50", completedCredits: "30", targetGpa: "3.00", upcomingCredits: "15" });
  assert.equal(ok.status, "ok");
  assert.equal(ok.requiredGpa, "4.00");

  const impossible = calculateUsTargetGpa({ currentGpa: "2.50", completedCredits: "30", targetGpa: "3.50", upcomingCredits: "15" });
  assert.equal(impossible.status, "not_feasible");
  assert.equal(impossible.requiredGpa, null);
  assert.ok(impossible.error.includes("5.50"));

  assert.equal(calculateUsTargetGpa({ currentGpa: "", completedCredits: "30", targetGpa: "3.00", upcomingCredits: "15" }).status, "empty");
});
