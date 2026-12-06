import { calculateGPA } from "../../student-hub/utils/formulaEngine.js";

/**
 * Shared rounding rule: round to 2 decimal places (half-up via 1e-9 epsilon, matching formulaEngine.js).
 */
export const US_GPA_ROUNDING_NOTE = "All GPAs are rounded to 2 decimal places (e.g., 3.50).";

export const COLLEGE_BOARD_UNWEIGHTED_SCALE = {
  "A+": 4.0,
  "A": 4.0,
  "A-": 3.7,
  "B+": 3.3,
  "B": 3.0,
  "B-": 2.7,
  "C+": 2.3,
  "C": 2.0,
  "C-": 1.7,
  "D+": 1.3,
  "D": 1.0,
  "F": 0.0,
};

export const HIGH_SCHOOL_WEIGHTING_PRESETS = {
  standard_05_10: {
    id: "standard_05_10",
    label: "Common (+0.5 Honors / +1.0 AP & IB)",
    honorsBump: 0.5,
    apIbBump: 1.0,
  },
  equal_05_05: {
    id: "equal_05_05",
    label: "Equal (+0.5 Honors / +0.5 AP & IB)",
    honorsBump: 0.5,
    apIbBump: 0.5,
  },
  custom: {
    id: "custom",
    label: "Custom Weighting",
    honorsBump: 0.5,
    apIbBump: 1.0,
  },
};

/**
 * Calculate High School Unweighted (4.0) and Weighted GPA by reusing formulaEngine.calculateGPA.
 * @param {Array<{name?: string, grade: string, credits: string|number, level: "regular"|"honors"|"ap_ib"}>} courses
 * @param {{honorsBump: number, apIbBump: number}} weights
 */
export function calculateHighSchoolGpa(courses, weights = { honorsBump: 0.5, apIbBump: 1.0 }) {
  const validCourses = (courses || []).filter((c) => {
    const cr = parseFloat(c?.credits);
    return !isNaN(cr) && cr > 0 && c?.grade in COLLEGE_BOARD_UNWEIGHTED_SCALE;
  });

  if (validCourses.length === 0) {
    return { status: "empty", unweighted: null, weighted: null, totalCredits: 0 };
  }

  const unweightedGradesMap = {};
  const unweightedCourses = validCourses.map((c) => {
    const val = COLLEGE_BOARD_UNWEIGHTED_SCALE[c.grade];
    const key = String(val);
    unweightedGradesMap[key] = val;
    return { credits: c.credits, grade: key };
  });

  const honorsBump = Math.max(0, Number(weights?.honorsBump) || 0);
  const apIbBump = Math.max(0, Number(weights?.apIbBump) || 0);

  const weightedGradesMap = {};
  const weightedCourses = validCourses.map((c) => {
    const base = COLLEGE_BOARD_UNWEIGHTED_SCALE[c.grade];
    // F (0.0) does not receive an extra weighting bump
    let bump = 0;
    if (base > 0) {
      if (c.level === "honors") bump = honorsBump;
      else if (c.level === "ap_ib") bump = apIbBump;
    }
    const val = base + bump;
    const key = String(val);
    weightedGradesMap[key] = val;
    return { credits: c.credits, grade: key };
  });

  const maxWeighted = 4.0 + Math.max(honorsBump, apIbBump);
  const totalCredits = validCourses.reduce((sum, c) => sum + parseFloat(c.credits), 0);

  const unweighted = calculateGPA(unweightedCourses, "standard-4", {
    max: 4.0,
    grades: unweightedGradesMap,
  });
  const weighted = calculateGPA(weightedCourses, "standard-4", {
    max: maxWeighted,
    grades: weightedGradesMap,
  });

  return {
    status: "ok",
    unweighted,
    weighted,
    totalCredits: Math.round(totalCredits * 100) / 100,
  };
}

/**
 * UC GPA flat grade-point map (pluses and minuses do not count).
 */
export const UC_GRADE_POINTS = {
  A: 4,
  B: 3,
  C: 2,
  D: 1,
  F: 0,
};

/**
 * Calculate UC Unweighted, Weighted & Capped (8-semester / 4-10th-grade cap), and Fully Weighted GPA.
 * Reuses formulaEngine.calculateGPA for the final division and 2-decimal rounding.
 * @param {Array<{grade: string, gradeLevel: "10"|"11", isHonors: boolean}>} courses
 */
export function calculateUcGpa(courses) {
  const validCourses = (courses || []).filter(
    (c) => c && c.grade in UC_GRADE_POINTS && (c.gradeLevel === "10" || c.gradeLevel === "11")
  );

  if (validCourses.length === 0) {
    return {
      status: "empty",
      unweighted: null,
      weightedCapped: null,
      fullyWeighted: null,
      totalSemesters: 0,
      eligibleHonorsSemesters: 0,
      cappedHonorsPointsUsed: 0,
    };
  }

  let honors10 = 0;
  let honors11 = 0;

  const unweightedRows = [];
  const fullyWeightedRows = [];

  for (const c of validCourses) {
    const base = UC_GRADE_POINTS[c.grade];
    // Grades of D (1) or F (0) in an honors course do not earn an extra point
    const earnsHonor = Boolean(c.isHonors) && base >= 2;
    if (earnsHonor) {
      if (c.gradeLevel === "10") honors10 += 1;
      else honors11 += 1;
    }
    unweightedRows.push({ credits: 1, grade: base });
    fullyWeightedRows.push({ credits: 1, grade: base + (earnsHonor ? 1 : 0) });
  }

  // UC rule: max 4 honors points from 10th grade, max 8 honors points total across 10th & 11th
  const capped10 = Math.min(4, honors10);
  const remainingCap = Math.max(0, 8 - capped10);
  const capped11 = Math.min(remainingCap, honors11);
  const cappedHonorsPointsUsed = capped10 + capped11;

  const ucScaleMap = { "0": 0, "1": 1, "2": 2, "3": 3, "4": 4, "5": 5 };
  const unweighted = calculateGPA(
    unweightedRows.map((r) => ({ ...r, grade: String(r.grade) })),
    "standard-4",
    { max: 4.0, grades: ucScaleMap }
  );
  const fullyWeighted = calculateGPA(
    fullyWeightedRows.map((r) => ({ ...r, grade: String(r.grade) })),
    "standard-4",
    { max: 5.0, grades: ucScaleMap }
  );

  // Build capped rows by adding +1 to the capped number of eligible courses
  const cappedRows = unweightedRows.map((r) => ({ ...r }));
  let extraLeft = cappedHonorsPointsUsed;
  for (let i = 0; i < validCourses.length && extraLeft > 0; i++) {
    const c = validCourses[i];
    if (c.isHonors && UC_GRADE_POINTS[c.grade] >= 2) {
      cappedRows[i].grade += 1;
      extraLeft -= 1;
    }
  }
  const weightedCapped = calculateGPA(
    cappedRows.map((r) => ({ ...r, grade: String(r.grade) })),
    "standard-4",
    { max: 5.0, grades: ucScaleMap }
  );

  return {
    status: "ok",
    unweighted,
    weightedCapped,
    fullyWeighted,
    totalSemesters: validCourses.length,
    eligibleHonorsSemesters: honors10 + honors11,
    cappedHonorsPointsUsed,
  };
}
