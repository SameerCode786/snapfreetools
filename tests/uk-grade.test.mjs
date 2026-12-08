import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateUcasPoints,
  calculateUkDegreeClassification,
  isUkBorderlineMark,
} from "../src/features/uk-grade/utils/ukGradeEngine.js";

test("1. UCAS A*AA = 56 + 48 + 48 = 152", () => {
  const res = calculateUcasPoints([
    { subject: "Maths", level: "a_level", grade: "A*" },
    { subject: "Physics", level: "a_level", grade: "A" },
    { subject: "Chemistry", level: "a_level", grade: "A" },
  ]);
  assert.equal(res.status, "ok");
  assert.equal(res.totalPoints, 152);
});

test("2. UCAS AS A = 20", () => {
  const res = calculateUcasPoints([{ subject: "Biology", level: "as_level", grade: "A" }]);
  assert.equal(res.totalPoints, 20);
});

test("3. UCAS duplicate subject: Maths A-level A + Maths AS A = 48, not 68", () => {
  const res = calculateUcasPoints([
    { subject: "Maths", level: "a_level", grade: "A" },
    { subject: "Maths", level: "as_level", grade: "A" },
  ]);
  assert.equal(res.totalPoints, 48);
  assert.deepEqual(res.excludedAsSubjects, ["Maths"]);
});

test("4. UK Degree Classification: Year 2 = 65, Year 3 = 72 at 0.33/0.67 = 69.69", () => {
  const res = calculateUkDegreeClassification({
    year2Mark: "65",
    year3Mark: "72",
    y2Weight: 0.33,
    y3Weight: 0.67,
  });
  assert.equal(res.status, "ok");
  assert.equal(res.weightedAverage, "69.69");
  assert.equal(res.classification, "Upper Second-Class Honours (2:1)");
});

test("5. UK Degree Classification: Year 2 = 65, Year 3 = 72 at exact 1/3 and 2/3 = 69.67", () => {
  const res = calculateUkDegreeClassification({
    year2Mark: "65",
    year3Mark: "72",
    y2Weight: 1 / 3,
    y3Weight: 2 / 3,
  });
  assert.equal(res.weightedAverage, "69.67");
});

test("6. Empty and invalid inputs return empty status and no NaN", () => {
  assert.equal(calculateUcasPoints([]).status, "empty");
  assert.equal(calculateUcasPoints([{ subject: "X", level: "a_level", grade: "" }]).status, "empty");
  assert.equal(calculateUkDegreeClassification({ year2Mark: "", year3Mark: "72", y2Weight: 0.33, y3Weight: 0.67 }).status, "empty");
  assert.equal(calculateUkDegreeClassification({ year2Mark: "120", year3Mark: "72", y2Weight: 0.33, y3Weight: 0.67 }).status, "empty");
});

test("7. Borderline note: within 2 points below 70/60/50/40 (68.00 true, 67.99 false, 70.00 false)", () => {
  assert.equal(isUkBorderlineMark("68.00"), true);
  assert.equal(isUkBorderlineMark("69.69"), true);
  assert.equal(isUkBorderlineMark("67.99"), false);
  assert.equal(isUkBorderlineMark("70.00"), false);
});
