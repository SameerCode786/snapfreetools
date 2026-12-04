/**
 * Verified IBCC Grade-to-Marks & Equivalence Percentage Engine (2021–2026)
 *
 * Primary official sources checked on 2026-12-04:
 * - https://ibcc.edu.pk/conversion-for-equivalence/
 * - https://ibcc.edu.pk/equivalence-grading-2026/ (Notification IBCC/CF/7-51/2024/409, 27 Jul 2026)
 * - https://ibcc.edu.pk/notification-for-calculation-of-a-level-equivalent-qualification-based-on-compulsory-subjects-of-o-level/ (IBCC/EC-176/Imp-05/7-2/2026, 17 Feb 2026)
 * - Per-session PDFs: 2021-O-Levels.pdf, 2021-A-Level.pdf, 2022-O-Levels.pdf, 2022-A-Level.pdf,
 *   O-Levels.pdf (2023), A-Level-.pdf (2023), O-Levels-2024.pdf, A-Levels-2024.pdf,
 *   O-Level-2025.pdf, A-Levels-2025.pdf, O-Level-2026.pdf, A-Levels-2026.pdf
 */

// Supported IBCC examination sessions (2021-2026)
export const SUPPORTED_SESSIONS = ["2026", "2025", "2024", "2023", "2022", "2021"];

export const LETTER_GRADE_OPTIONS = ["A*", "A", "B", "C", "D", "E", "F", "G", "U"];
export const NUMERIC_GRADE_OPTIONS = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];

export const BASE_LETTER_MARKS = {
  A: 85,
  B: 75,
  C: 65,
  D: 55,
  E: 45
};

export const BASE_NUMERIC_MARKS = {
  "8": 87,
  "7": 82,
  "6": 77,
  "5": 70,
  "4": 60,
  "3": 50,
  "2": 40
};

export const INVALID_GRADES = new Set(["F", "G", "U", "1"]);

/**
 * Exact IBCC A* / 9 equivalent marks per session (2021-2026).
 * Mapped identically for letter A* and IGCSE Grade 9 per IBCC base conversion rule & Grading-2026.
 */
export const OLEVEL_ASTAR_TABLE = {
  "2021": { math: 95, pak_studies: 93, english: 93, urdu: 93, other: 94 },
  "2022": { computer: 96, other: 95 },
  "2023": { math: 95, islamiyat: 95, urdu: 93, other: 94 },
  "2024": {
    physics: 94,
    chemistry: 94,
    biology: 94,
    computer: 94,
    math: 94,
    english: 93,
    urdu: 93,
    pak_studies: 93,
    islamiyat: 94,
    other: 94
  },
  "2025": {
    physics: 94,
    chemistry: 94,
    biology: 94,
    computer: 94,
    math: 94,
    english: 93,
    urdu: 93,
    pak_studies: 93,
    islamiyat: 94,
    other: 94
  },
  "2026": {
    physics: 94,
    chemistry: 94,
    biology: 94,
    computer: 94,
    math: 94,
    english: 93,
    urdu: 93,
    pak_studies: 94,
    islamiyat: 94,
    other: 94
  }
};

export const ALEVEL_ASTAR_TABLE = {
  "2021": { biology: 94, english: null, urdu: null, pak_studies: null, islamiyat: null, other: 93 },
  "2022": { biology: 94, computer: 94, math: 94, chemistry: 95, physics: 95, english: null, urdu: null, pak_studies: null, islamiyat: null, other: 95 },
  "2023": { physics: 95, english: null, urdu: null, pak_studies: null, islamiyat: null, other: 94 },
  "2024": {
    physics: 95,
    chemistry: 94,
    biology: 94,
    computer: 94,
    math: 95,
    english: null,
    urdu: null,
    pak_studies: null,
    islamiyat: null,
    other: 94
  },
  "2025": {
    physics: 95,
    chemistry: 94,
    biology: 94,
    computer: 93,
    math: 94,
    english: null,
    urdu: null,
    pak_studies: null,
    islamiyat: null,
    other: 94
  },
  "2026": {
    physics: 95,
    chemistry: 94,
    biology: 94,
    computer: 93,
    math: 94,
    english: null,
    urdu: null,
    pak_studies: null,
    islamiyat: null,
    other: 94
  }
};

export const OLEVEL_ELECTIVE_SUBJECTS = [
  { key: "physics", label: "Physics" },
  { key: "chemistry", label: "Chemistry" },
  { key: "biology", label: "Biology" },
  { key: "computer", label: "Computer Science / Studies" },
  { key: "other", label: "Other Elective Subject" }
];

export const ALEVEL_SUBJECTS = [
  { key: "physics", label: "Physics" },
  { key: "chemistry", label: "Chemistry" },
  { key: "biology", label: "Biology" },
  { key: "math", label: "Mathematics" },
  { key: "computer", label: "Computer Science / Studies" },
  { key: "other", label: "Other Principal Elective" }
];

export const SUBJECT_LABELS = {
  english: "English",
  math: "Mathematics",
  urdu: "Urdu",
  islamiyat: "Islamiyat",
  pak_studies: "Pakistan Studies",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  computer: "Computer Science / Studies",
  other: "Other Elective Subject"
};

function round2(n) {
  return Math.round((n + 1e-9) * 100) / 100;
}

/**
 * Resolves IBCC Pakistani equivalent marks (out of 100) for a single subject grade.
 * Accepts level: "olevel" | "alevel", subjectKey, grade, session ("2021"-"2026").
 * Maps IGCSE Grade 9 identically to A* across 2021-2026.
 */
export function resolveIbccSubjectMark({ level, subjectKey, grade, session }) {
  const normalizedGrade = grade === undefined || grade === null ? "" : String(grade).trim().toUpperCase();
  if (!normalizedGrade) {
    return { empty: true, valid: false, error: null, marks: null };
  }

  if (INVALID_GRADES.has(normalizedGrade)) {
    return {
      empty: false,
      valid: false,
      error: `Grade ${normalizedGrade} is not applicable for IBCC equivalence (minimum passing grade E / 2 required).`,
      marks: null
    };
  }

  if (BASE_LETTER_MARKS[normalizedGrade] !== undefined) {
    return { empty: false, valid: true, error: null, marks: BASE_LETTER_MARKS[normalizedGrade] };
  }

  if (BASE_NUMERIC_MARKS[normalizedGrade] !== undefined) {
    return { empty: false, valid: true, error: null, marks: BASE_NUMERIC_MARKS[normalizedGrade] };
  }

  if (normalizedGrade === "A*" || normalizedGrade === "9") {
    const year = String(session || "").trim();
    const table = level === "alevel" ? ALEVEL_ASTAR_TABLE[year] : OLEVEL_ASTAR_TABLE[year];
    if (!table) {
      return { empty: false, valid: false, error: `Unsupported IBCC exam session "${year}".`, marks: null };
    }
    const key = subjectKey || "other";
    const resolvedVal = key in table ? table[key] : (key in SUBJECT_LABELS ? table.other : undefined);
    if (resolvedVal === null || resolvedVal === undefined) {
      return {
        empty: false,
        valid: false,
        checkIbcc: true,
        error: `Check IBCC — ${SUBJECT_LABELS[key] || key} A*/9 mark is unavailable or NA in ${year}.`,
        marks: null
      };
    }
    return { empty: false, valid: true, error: null, marks: resolvedVal };
  }

  return { empty: false, valid: false, error: `Unrecognized grade "${normalizedGrade}".`, marks: null };
}

/**
 * Helper for UI/SEO tables to read the exact A* value used by the engine (or "Check IBCC" if missing/NA).
 */
export function getAStarTableCell(level, session, subjectKey) {
  const table = level === "alevel" ? ALEVEL_ASTAR_TABLE[String(session)] : OLEVEL_ASTAR_TABLE[String(session)];
  if (!table) return "Check IBCC";
  const val = subjectKey in table ? table[subjectKey] : table.other;
  return val === null || val === undefined ? "Check IBCC" : String(val);
}

/**
 * Builds the default ordered subject rows required for the selected track, residency, and A-Level rule.
 */
export function getRequiredSubjectSlots({
  track = "olevel",
  residency = "pakistan",
  aLevelRule = "legacy"
}) {
  const isOverseas = residency === "overseas";
  const compulsoryOLevel = isOverseas
    ? [
        { id: "o-english", level: "olevel", subjectKey: "english", label: "English", lockedSubject: true, required: true },
        { id: "o-math", level: "olevel", subjectKey: "math", label: "Mathematics", lockedSubject: true, required: true }
      ]
    : [
        { id: "o-english", level: "olevel", subjectKey: "english", label: "English", lockedSubject: true, required: true },
        { id: "o-math", level: "olevel", subjectKey: "math", label: "Mathematics", lockedSubject: true, required: true },
        { id: "o-urdu", level: "olevel", subjectKey: "urdu", label: "Urdu", lockedSubject: true, required: true },
        { id: "o-islamiyat", level: "olevel", subjectKey: "islamiyat", label: "Islamiyat", lockedSubject: true, required: true },
        { id: "o-pak_studies", level: "olevel", subjectKey: "pak_studies", label: "Pakistan Studies", lockedSubject: true, required: true }
      ];

  const electiveOLevel = [
    { id: "o-elec-1", level: "olevel", defaultSubject: "physics", label: "O-Level Elective 1", lockedSubject: false, required: true },
    { id: "o-elec-2", level: "olevel", defaultSubject: "chemistry", label: "O-Level Elective 2", lockedSubject: false, required: true },
    { id: "o-elec-3", level: "olevel", defaultSubject: "computer", label: "O-Level Elective 3", lockedSubject: false, required: true }
  ];

  if (track === "olevel") {
    return { oLevelSlots: [...compulsoryOLevel, ...electiveOLevel], aLevelSlots: [] };
  }

  const aLevelSlots = [
    { id: "a-subj-1", level: "alevel", defaultSubject: "physics", label: "A-Level Principal 1", lockedSubject: false, required: true },
    { id: "a-subj-2", level: "alevel", defaultSubject: "math", label: "A-Level Principal 2", lockedSubject: false, required: true },
    { id: "a-subj-3", level: "alevel", defaultSubject: "chemistry", label: "A-Level Principal 3", lockedSubject: false, required: true }
  ];

  const oLevelSlots = aLevelRule === "ec176_2026" ? compulsoryOLevel : [...compulsoryOLevel, ...electiveOLevel];
  return { oLevelSlots, aLevelSlots };
}

/**
 * Evaluates full IBCC equivalence (percentage only = rawSum / maxMarks * 100, no /900 or /1100 scaled total).
 */
export function calculateIbccEquivalence({
  track = "olevel",
  residency = "pakistan",
  aLevelRule = "legacy",
  studyGroup = "science",
  oLevelSession = "2026",
  aLevelSession = "2026",
  rows = []
}) {
  if (track === "alevel" && aLevelRule === "ec176_2026" && studyGroup !== "science") {
    return {
      status: "confirm_ibcc",
      equivalencePercentage: null,
      rawSum: null,
      maxMarks: null,
      message:
        "Confirm with IBCC: Notification IBCC/EC-176/Imp-05/7-2/2026 specifies Science Groups (Pre-Medical, Pre-Engineering, Computer Science) only and does not define a revised formula for Humanities, Commerce, or other groups.",
      errors: [],
      breakdown: []
    };
  }

  const { oLevelSlots, aLevelSlots } = getRequiredSubjectSlots({ track, residency, aLevelRule });
  const expectedSlots = [...oLevelSlots, ...aLevelSlots];
  const rowMap = new Map((rows || []).map((r) => [r.id, r]));

  let allEmpty = true;
  const errors = [];
  let missingCount = 0;
  const breakdown = [];

  for (const slot of expectedSlots) {
    const inputRow = rowMap.get(slot.id) || {};
    const subjectKey = slot.lockedSubject ? slot.subjectKey : inputRow.subjectKey || slot.defaultSubject;
    const effectiveSession =
      inputRow.sessionOverride && SUPPORTED_SESSIONS.includes(String(inputRow.sessionOverride))
        ? String(inputRow.sessionOverride)
        : slot.level === "alevel"
          ? aLevelSession
          : oLevelSession;

    const resolved = resolveIbccSubjectMark({
      level: slot.level,
      subjectKey,
      grade: inputRow.grade,
      session: effectiveSession
    });

    if (!resolved.empty) allEmpty = false;
    if (resolved.error) errors.push(`${slot.label} (${SUBJECT_LABELS[subjectKey] || subjectKey}): ${resolved.error}`);
    if (resolved.empty) missingCount += 1;

    if (resolved.valid) {
      breakdown.push({
        id: slot.id,
        level: slot.level,
        slotLabel: slot.label,
        subjectKey,
        subjectName: SUBJECT_LABELS[subjectKey] || subjectKey,
        grade: String(inputRow.grade).trim().toUpperCase(),
        session: effectiveSession,
        marks: resolved.marks,
        maxMarks: 100
      });
    }
  }

  if (allEmpty) {
    return { status: "empty", equivalencePercentage: null, rawSum: null, maxMarks: expectedSlots.length * 100, errors: [], breakdown: [] };
  }

  if (errors.length > 0) {
    return { status: "invalid", equivalencePercentage: null, rawSum: null, maxMarks: expectedSlots.length * 100, errors, breakdown: [] };
  }

  if (missingCount > 0) {
    return {
      status: "incomplete",
      equivalencePercentage: null,
      rawSum: null,
      maxMarks: expectedSlots.length * 100,
      missingCount,
      errors: [],
      breakdown
    };
  }

  const rawSum = breakdown.reduce((acc, item) => acc + item.marks, 0);
  const maxMarks = expectedSlots.length * 100;
  const equivalencePercentage = round2((rawSum / maxMarks) * 100);

  let oLevelSummary = null;
  if (track === "alevel" && aLevelRule === "legacy") {
    const oRows = breakdown.filter((r) => r.level === "olevel");
    const oSum = oRows.reduce((acc, r) => acc + r.marks, 0);
    const oMax = oLevelSlots.length * 100;
    oLevelSummary = {
      rawSum: oSum,
      maxMarks: oMax,
      equivalencePercentage: round2((oSum / oMax) * 100)
    };
  }

  return {
    status: "complete",
    track,
    residency,
    aLevelRule,
    rawSum,
    maxMarks,
    equivalencePercentage: equivalencePercentage.toFixed(2),
    equivalencePercentageNumber: equivalencePercentage,
    oLevelSummary: oLevelSummary
      ? {
          rawSum: oLevelSummary.rawSum,
          maxMarks: oLevelSummary.maxMarks,
          equivalencePercentage: oLevelSummary.equivalencePercentage.toFixed(2)
        }
      : null,
    errors: [],
    breakdown
  };
}
