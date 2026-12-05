import test from "node:test";
import assert from "node:assert/strict";
import { calculateGPA, calculateCGPA } from "../src/features/student-hub/utils/formulaEngine.js";
import { GRADE_SCALES } from "../src/features/student-hub/shared/constants/gradeScales.js";

test("GRADE_SCALES.nust matches Fall 2026 NUST 4.00 grade point scale", () => {
  assert.deepEqual(GRADE_SCALES.nust.grades, {
    "A": 4.0,
    "B+": 3.5,
    "B": 3.0,
    "C+": 2.5,
    "C": 2.0,
    "D+": 1.5,
    "D": 1.0,
    "F": 0.0,
  });
});

test("calculateGPA hand-worked NUST example: 3 CH A, 3 CH B, 3 CH C = 3.00", () => {
  const courses = [
    { name: "Calculus", grade: "A", credits: "3" },
    { name: "Physics", grade: "B", credits: "3" },
    { name: "English", grade: "C", credits: "3" },
  ];
  assert.equal(calculateGPA(courses, "nust"), "3.00");
});

test("calculateGPA handles NUST UG-only grades (D+, D) and F", () => {
  const courses = [
    { name: "Course 1", grade: "B+", credits: "3" }, // 10.5
    { name: "Course 2", grade: "D+", credits: "2" }, // 3.0
    { name: "Course 3", grade: "D", credits: "2" },  // 2.0
    { name: "Course 4", grade: "F", credits: "3" },  // 0.0
  ];
  // (10.5 + 3.0 + 2.0 + 0.0) / 10 = 1.55
  assert.equal(calculateGPA(courses, "nust"), "1.55");
});

test("calculateCGPA weighted average across semesters", () => {
  const semesters = [
    { gpa: "3.00", credits: "15" },
    { gpa: "3.40", credits: "15" },
  ];
  assert.equal(calculateCGPA(semesters), "3.20");
});
