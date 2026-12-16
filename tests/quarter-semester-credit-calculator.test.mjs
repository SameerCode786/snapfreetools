import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateCourseConversions,
  CONVERSION_DIRECTIONS,
  convertCredits,
  formatCredits,
  parseCreditInput,
} from "../src/features/calculators/student-admission/quarter-semester-credit-calculator/utils/conversion.js";

const QUARTER_TO_SEMESTER = CONVERSION_DIRECTIONS.QUARTER_TO_SEMESTER;
const SEMESTER_TO_QUARTER = CONVERSION_DIRECTIONS.SEMESTER_TO_QUARTER;

test("quarter-to-semester conversions use the two-thirds ratio", () => {
  assert.equal(convertCredits(90, QUARTER_TO_SEMESTER).value, 60);
  assert.equal(convertCredits(180, QUARTER_TO_SEMESTER).value, 120);
  assert.equal(formatCredits(convertCredits(4, QUARTER_TO_SEMESTER).value), "2.67");
});

test("semester-to-quarter conversion uses the 1.5 ratio", () => {
  assert.equal(convertCredits(60, SEMESTER_TO_QUARTER).value, 90);
});

test("zero and decimal credit values are valid in both directions", () => {
  assert.equal(convertCredits(0, QUARTER_TO_SEMESTER).value, 0);
  assert.equal(convertCredits(0, SEMESTER_TO_QUARTER).value, 0);
  assert.equal(convertCredits(0.75, QUARTER_TO_SEMESTER).value, 0.5);
  assert.equal(formatCredits(convertCredits(0.75, SEMESTER_TO_QUARTER).value), "1.13");
});

test("empty, malformed, negative, and overflow-producing inputs are rejected distinctly", () => {
  assert.equal(parseCreditInput("").status, "empty");
  assert.equal(parseCreditInput("   ").status, "empty");
  assert.equal(parseCreditInput("abc").status, "invalid");
  assert.equal(parseCreditInput("-2").status, "invalid");
  assert.equal(parseCreditInput("1e309").status, "overflow");
  assert.equal(convertCredits(Number.MAX_VALUE, SEMESTER_TO_QUARTER).status, "overflow");
});

test("multiple course total converts the unrounded source sum, not rounded row outputs", () => {
  const result = calculateCourseConversions(
    [
      { id: 1, name: "Course 1", credits: "0.1" },
      { id: 2, name: "Course 2", credits: "0.1" },
      { id: 3, name: "Course 3", credits: "0.1" },
    ],
    QUARTER_TO_SEMESTER
  );

  assert.equal(result.status, "valid");
  assert.equal(formatCredits(result.courses[0].convertedValue), "0.07");
  assert.equal(formatCredits(result.sourceTotal), "0.3");
  assert.equal(formatCredits(result.convertedTotal), "0.2");
});

test("multiple courses ignore untouched rows, and empty rows with names are invalid", () => {
  const valid = calculateCourseConversions(
    [{ id: 1, name: "", credits: "5" }, { id: 2, name: "", credits: "" }],
    QUARTER_TO_SEMESTER
  );
  assert.equal(valid.status, "valid");
  assert.equal(formatCredits(valid.convertedTotal), "3.33");

  const missingCredits = calculateCourseConversions(
    [{ id: 1, name: "Biology", credits: "" }],
    QUARTER_TO_SEMESTER
  );
  assert.equal(missingCredits.status, "invalid");
  assert.match(missingCredits.errors[0].message, /Enter credits/);
});

test("multiple course calculations reject invalid rows and overflowing totals", () => {
  const invalidCourse = calculateCourseConversions(
    [{ id: 1, name: "Course", credits: "-1" }],
    QUARTER_TO_SEMESTER
  );
  assert.equal(invalidCourse.status, "invalid");

  const overflowTotal = calculateCourseConversions(
    [{ id: 1, name: "", credits: "1e308" }, { id: 2, name: "", credits: "1e308" }],
    QUARTER_TO_SEMESTER
  );
  assert.equal(overflowTotal.status, "invalid");
  assert.match(overflowTotal.errors[0].message, /combined course credits/);
});

test("empty course lists and invalid conversion directions are handled explicitly", () => {
  assert.equal(calculateCourseConversions([], QUARTER_TO_SEMESTER).status, "empty");
  assert.equal(convertCredits(2, "other-direction").status, "invalid");
});
