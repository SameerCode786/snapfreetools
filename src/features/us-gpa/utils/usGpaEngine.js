import { calculateGPA, calculateCGPA } from "../../student-hub/utils/formulaEngine.js";

/**
 * Shared rounding rule for High School & Cumulative GPAs: 2 decimal places.
 */
export const US_GPA_ROUNDING_NOTE = "All GPAs are rounded to 2 decimal places (e.g., 3.50).";

/**
 * College Board BigFuture 5-grade unweighted scale (checked 6 December 2026).
 */
export const COLLEGE_BOARD_FIVE_GRADE_SCALE = {
  A: { range: "90–100", points: 4.0 },
  B: { range: "80–89", points: 3.0 },
  C: { range: "70–79", points: 2.0 },
  D: { range: "60–69", points: 1.0 },
  F: { range: "0–59", points: 0.0 },
};

/**
 * Common US plus/minus 4.0 scale (schools vary; not attributed to College Board).
 */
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

export function percentageToCollegeBoardLetter(pctInput) {
  const pct = parseFloat(pctInput);
  if (isNaN(pct) || pct < 0 || pct > 100) return null;
  if (pct >= 90) return "A";
  if (pct >= 80) return "B";
  if (pct >= 70) return "C";
  if (pct >= 60) return "D";
  return "F";
}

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
  five_point: {
    id: "five_point",
    label: "5.0 Scale (+1.0 Honors / +1.0 AP & IB)",
    honorsBump: 1.0,
    apIbBump: 1.0,
  },
  custom: {
    id: "custom",
    label: "Custom Weighting",
    honorsBump: 0.5,
    apIbBump: 1.0,
  },
};

/**
 * Calculate High School Unweighted (4.0) and Weighted GPA by reusing formulaEngine.calculateGPA / calculateCGPA.
 */
export function calculateHighSchoolGpa(
  courses,
  weights = { honorsBump: 0.5, apIbBump: 1.0 },
  options = { noCredits: false, inputMode: "letter", priorGpa: "", priorCredits: "" }
) {
  const noCredits = Boolean(options?.noCredits);
  const inputMode = options?.inputMode === "percentage" ? "percentage" : "letter";

  const validCourses = (courses || [])
    .map((c) => {
      const cr = noCredits ? 1 : parseFloat(c?.credits);
      const letter = inputMode === "percentage" ? percentageToCollegeBoardLetter(c?.percentage) : c?.grade;
      if (isNaN(cr) || cr <= 0 || !letter || !(letter in COLLEGE_BOARD_UNWEIGHTED_SCALE)) return null;
      return { ...c, resolvedGrade: letter, resolvedCredits: cr };
    })
    .filter(Boolean);

  if (validCourses.length === 0) {
    return { status: "empty", unweighted: null, weighted: null, totalCredits: 0 };
  }

  const unweightedGradesMap = {};
  const unweightedCourses = validCourses.map((c) => {
    const val = COLLEGE_BOARD_UNWEIGHTED_SCALE[c.resolvedGrade];
    const key = String(val);
    unweightedGradesMap[key] = val;
    return { credits: c.resolvedCredits, grade: key };
  });

  const honorsBump = Math.max(0, Number(weights?.honorsBump) || 0);
  const apIbBump = Math.max(0, Number(weights?.apIbBump) || 0);

  const weightedGradesMap = {};
  const weightedCourses = validCourses.map((c) => {
    const base = COLLEGE_BOARD_UNWEIGHTED_SCALE[c.resolvedGrade];
    let bump = 0;
    if (base > 0) {
      if (c.level === "honors") bump = honorsBump;
      else if (c.level === "ap_ib") bump = apIbBump;
    }
    const val = base + bump;
    const key = String(val);
    weightedGradesMap[key] = val;
    return { credits: c.resolvedCredits, grade: key };
  });

  const maxWeighted = 4.0 + Math.max(honorsBump, apIbBump);
  const courseCredits = validCourses.reduce((sum, c) => sum + c.resolvedCredits, 0);

  let unweighted = calculateGPA(unweightedCourses, "standard-4", {
    max: 4.0,
    grades: unweightedGradesMap,
  });
  let weighted = calculateGPA(weightedCourses, "standard-4", {
    max: maxWeighted,
    grades: weightedGradesMap,
  });

  const priorGpa = parseFloat(options?.priorGpa);
  const priorCredits = parseFloat(options?.priorCredits);
  let totalCredits = courseCredits;

  if (!isNaN(priorGpa) && priorGpa >= 0 && priorGpa <= 5.0 && !isNaN(priorCredits) && priorCredits > 0) {
    unweighted = calculateCGPA([
      { gpa: Math.min(4.0, priorGpa), credits: priorCredits },
      { gpa: unweighted, credits: courseCredits },
    ]);
    weighted = calculateCGPA([
      { gpa: priorGpa, credits: priorCredits },
      { gpa: weighted, credits: courseCredits },
    ]);
    totalCredits += priorCredits;
  }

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

function formatWithoutRoundingUp(val) {
  const floored = Math.floor((val + 1e-12) * 100) / 100;
  return floored.toFixed(2);
}

/**
 * Calculate UC Unweighted, Weighted & Capped (8-semester / 4-10th-grade cap), and Fully Weighted GPA.
 * Displays 2 decimals without rounding up (per UC's "Do not round up or down." rule).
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
  let unweightedSum = 0;
  let fullyWeightedSum = 0;

  for (const c of validCourses) {
    const base = UC_GRADE_POINTS[c.grade];
    const earnsHonor = Boolean(c.isHonors) && base >= 2;
    if (earnsHonor) {
      if (c.gradeLevel === "10") honors10 += 1;
      else honors11 += 1;
    }
    unweightedSum += base;
    fullyWeightedSum += base + (earnsHonor ? 1 : 0);
  }

  const capped10 = Math.min(4, honors10);
  const remainingCap = Math.max(0, 8 - capped10);
  const capped11 = Math.min(remainingCap, honors11);
  const cappedHonorsPointsUsed = capped10 + capped11;

  const n = validCourses.length;
  return {
    status: "ok",
    unweighted: formatWithoutRoundingUp(unweightedSum / n),
    weightedCapped: formatWithoutRoundingUp((unweightedSum + cappedHonorsPointsUsed) / n),
    fullyWeighted: formatWithoutRoundingUp(fullyWeightedSum / n),
    totalSemesters: n,
    eligibleHonorsSemesters: honors10 + honors11,
    cappedHonorsPointsUsed,
  };
}

/**
 * US Cumulative GPA: combine Prior GPA + Prior Credits with New Semester Courses.
 * Reuses formulaEngine.calculateGPA and formulaEngine.calculateCGPA.
 */
export function calculateUsCumulativeGpa({ priorGpa, priorCredits, courses }) {
  const pGpa = parseFloat(priorGpa);
  const pCred = parseFloat(priorCredits);
  const hasPrior = !isNaN(pGpa) && pGpa >= 0 && pGpa <= 4.0 && !isNaN(pCred) && pCred > 0;

  const validCourses = (courses || []).filter((c) => {
    const cr = parseFloat(c?.credits);
    return !isNaN(cr) && cr > 0 && c?.grade in COLLEGE_BOARD_UNWEIGHTED_SCALE;
  });

  if (!hasPrior && validCourses.length === 0) {
    return { status: "empty", cumulativeGpa: null, semesterGpa: null, totalCredits: 0 };
  }

  if (validCourses.length === 0 && hasPrior) {
    return {
      status: "ok",
      cumulativeGpa: pGpa.toFixed(2),
      semesterGpa: null,
      totalCredits: Math.round(pCred * 100) / 100,
    };
  }

  const gradesMap = {};
  const mappedCourses = validCourses.map((c) => {
    const val = COLLEGE_BOARD_UNWEIGHTED_SCALE[c.grade];
    const key = String(val);
    gradesMap[key] = val;
    return { credits: c.credits, grade: key };
  });

  const semesterGpa = calculateGPA(mappedCourses, "standard-4", { max: 4.0, grades: gradesMap });
  const newCredits = validCourses.reduce((sum, c) => sum + parseFloat(c.credits), 0);

  if (!hasPrior) {
    return {
      status: "ok",
      cumulativeGpa: semesterGpa,
      semesterGpa,
      totalCredits: Math.round(newCredits * 100) / 100,
    };
  }

  const cumulativeGpa = calculateCGPA([
    { gpa: pGpa, credits: pCred },
    { gpa: semesterGpa, credits: newCredits },
  ]);

  return {
    status: "ok",
    cumulativeGpa,
    semesterGpa,
    totalCredits: Math.round((pCred + newCredits) * 100) / 100,
  };
}

/**
 * US Target GPA: calculate required GPA across upcoming credits to hit target cumulative GPA.
 */
export function calculateUsTargetGpa({ currentGpa, completedCredits, targetGpa, upcomingCredits }) {
  const cur = parseFloat(currentGpa);
  const comp = parseFloat(completedCredits);
  const tgt = parseFloat(targetGpa);
  const up = parseFloat(upcomingCredits);

  if ([cur, comp, tgt, up].some((v) => isNaN(v)) || cur < 0 || cur > 4.0 || tgt < 0 || tgt > 4.0 || comp <= 0 || up <= 0) {
    return { status: "empty", requiredGpa: null, error: null };
  }

  const totalQualityNeeded = tgt * (comp + up);
  const currentQuality = cur * comp;
  const required = (totalQualityNeeded - currentQuality) / up;

  if (required > 4.0 + 1e-9) {
    return {
      status: "not_feasible",
      requiredGpa: null,
      error: `Reaching ${tgt.toFixed(2)} with ${up} upcoming credits would require a ${required.toFixed(2)} GPA, which exceeds the 4.00 maximum.`,
    };
  }

  if (required < 0) {
    return { status: "ok", requiredGpa: "0.00", error: null };
  }

  return {
    status: "ok",
    requiredGpa: (Math.round((required + 1e-9) * 100) / 100).toFixed(2),
    error: null,
  };
}
