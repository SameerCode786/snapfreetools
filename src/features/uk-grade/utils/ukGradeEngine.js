export const UCAS_A_LEVEL_POINTS = {
  "A*": 56,
  A: 48,
  B: 40,
  C: 32,
  D: 24,
  E: 16,
};

export const UCAS_AS_LEVEL_POINTS = {
  A: 20,
  B: 16,
  C: 12,
  D: 10,
  E: 6,
};

/**
 * Calculate UCAS Tariff points for A-level and AS-level entries.
 * If the same subject name is entered for both AS and A-level, only the A-level counts.
 */
export function calculateUcasPoints(entries) {
  const valid = (entries || []).filter((e) => {
    if (!e || !e.level || !e.grade) return false;
    if (e.level === "a_level") return e.grade in UCAS_A_LEVEL_POINTS;
    if (e.level === "as_level") return e.grade in UCAS_AS_LEVEL_POINTS;
    return false;
  });

  if (valid.length === 0) {
    return {
      status: "empty",
      totalPoints: 0,
      countedEntries: [],
      excludedAsSubjects: [],
    };
  }

  const aLevelSubjects = new Set(
    valid
      .filter((e) => e.level === "a_level" && (e.subject || "").trim() !== "")
      .map((e) => e.subject.trim().toLowerCase())
  );

  const excludedAsSubjects = [];
  const countedEntries = [];
  let totalPoints = 0;

  for (const e of valid) {
    const subj = (e.subject || "").trim();
    if (e.level === "as_level" && subj && aLevelSubjects.has(subj.toLowerCase())) {
      excludedAsSubjects.push(subj);
      continue;
    }
    const pts = e.level === "a_level" ? UCAS_A_LEVEL_POINTS[e.grade] : UCAS_AS_LEVEL_POINTS[e.grade];
    totalPoints += pts;
    countedEntries.push({ ...e, points: pts });
  }

  return {
    status: "ok",
    totalPoints,
    countedEntries,
    excludedAsSubjects: Array.from(new Set(excludedAsSubjects)),
  };
}

export const UK_YEAR_WEIGHT_PRESETS = {
  w33_67: { id: "w33_67", label: "33% Year 2 / 67% Year 3 (0.33 / 0.67)", y2: 0.33, y3: 0.67 },
  w13_23: { id: "w13_23", label: "Exact 1/3 Year 2 & 2/3 Year 3", y2: 1 / 3, y3: 2 / 3 },
  w50_50: { id: "w50_50", label: "50% Year 2 / 50% Year 3", y2: 0.5, y3: 0.5 },
  w40_60: { id: "w40_60", label: "40% Year 2 / 60% Year 3", y2: 0.4, y3: 0.6 },
  custom: { id: "custom", label: "Custom Weighting", y2: 0.33, y3: 0.67 },
};

export function isUkBorderlineMark(weightedAverage) {
  const v = parseFloat(weightedAverage);
  if (isNaN(v)) return false;
  return [70, 60, 50, 40].some((b) => v < b && v >= b - 2);
}

export function getCommonUkClassification(avg) {
  if (avg >= 70) return "First-Class Honours (1st)";
  if (avg >= 60) return "Upper Second-Class Honours (2:1)";
  if (avg >= 50) return "Lower Second-Class Honours (2:2)";
  if (avg >= 40) return "Third-Class Honours (3rd)";
  return "Below Third-Class Honours";
}

export function calculateUkDegreeClassification({ year2Mark, year3Mark, y2Weight, y3Weight }) {
  const y2 = parseFloat(year2Mark);
  const y3 = parseFloat(year3Mark);
  const w2 = parseFloat(y2Weight);
  const w3 = parseFloat(y3Weight);

  if (
    [y2, y3, w2, w3].some((v) => isNaN(v)) ||
    y2 < 0 || y2 > 100 ||
    y3 < 0 || y3 > 100 ||
    w2 < 0 || w3 < 0 ||
    w2 + w3 <= 0
  ) {
    return { status: "empty", weightedAverage: null, classification: null };
  }

  const raw = (y2 * w2 + y3 * w3) / (w2 + w3);
  const rounded = Math.round((raw + 1e-9) * 100) / 100;

  return {
    status: "ok",
    weightedAverage: rounded.toFixed(2),
    classification: getCommonUkClassification(rounded),
  };
}
