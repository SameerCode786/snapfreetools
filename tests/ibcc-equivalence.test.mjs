import assert from "node:assert/strict";
import test from "node:test";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import {
  resolveIbccSubjectMark,
  calculateIbccEquivalence,
  getAStarTableCell,
  OLEVEL_ASTAR_TABLE,
  ALEVEL_ASTAR_TABLE
} from "../src/features/nust/utils/ibccEquivalenceEngine.js";

test("1. All years 2021-2026 O-Level and A-Level A* marks match ibcc.edu.pk conversion tables", () => {
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "math", grade: "A*", session: "2021" }).marks, 95);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "english", grade: "A*", session: "2021" }).marks, 93);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "physics", grade: "A*", session: "2021" }).marks, 94);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "computer", grade: "A*", session: "2022" }).marks, 96);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "english", grade: "A*", session: "2022" }).marks, 95);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "islamiyat", grade: "A*", session: "2023" }).marks, 95);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "urdu", grade: "A*", session: "2023" }).marks, 93);

  assert.equal(OLEVEL_ASTAR_TABLE["2025"].pak_studies, 93);
  assert.equal(OLEVEL_ASTAR_TABLE["2026"].pak_studies, 94);
  assert.equal(ALEVEL_ASTAR_TABLE["2024"].computer, 94);
  assert.equal(ALEVEL_ASTAR_TABLE["2025"].computer, 93);
  assert.equal(ALEVEL_ASTAR_TABLE["2024"].math, 95);
  assert.equal(ALEVEL_ASTAR_TABLE["2026"].math, 94);
});

test("2. Hand-worked example: all A* in 2026 O-Level (8 subjects Pakistan -> 750/800 = 93.75%)", () => {
  const allAStar2026 = calculateIbccEquivalence({
    track: "olevel",
    residency: "pakistan",
    oLevelSession: "2026",
    rows: [
      { id: "o-english", grade: "A*" },
      { id: "o-math", grade: "A*" },
      { id: "o-urdu", grade: "A*" },
      { id: "o-islamiyat", grade: "A*" },
      { id: "o-pak_studies", grade: "A*" },
      { id: "o-elec-1", subjectKey: "physics", grade: "A*" },
      { id: "o-elec-2", subjectKey: "chemistry", grade: "A*" },
      { id: "o-elec-3", subjectKey: "biology", grade: "A*" }
    ]
  });
  assert.equal(allAStar2026.status, "complete");
  assert.equal(allAStar2026.rawSum, 750);
  assert.equal(allAStar2026.maxMarks, 800);
  assert.equal(allAStar2026.equivalencePercentage, "93.75");
});

test("3. Grade 9 maps identically to A* across 2021-2026 (including full 8-subject 2026 O-Level = 93.75%)", () => {
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "english", grade: "9", session: "2026" }).marks, 93);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "pak_studies", grade: "9", session: "2026" }).marks, 94);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "pak_studies", grade: "9", session: "2025" }).marks, 93);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "computer", grade: "9", session: "2022" }).marks, 96);
  assert.equal(resolveIbccSubjectMark({ level: "alevel", subjectKey: "physics", grade: "9", session: "2026" }).marks, 95);

  const all9s2026 = calculateIbccEquivalence({
    track: "olevel",
    residency: "pakistan",
    oLevelSession: "2026",
    rows: [
      { id: "o-english", grade: "9" },
      { id: "o-math", grade: "9" },
      { id: "o-urdu", grade: "9" },
      { id: "o-islamiyat", grade: "9" },
      { id: "o-pak_studies", grade: "9" },
      { id: "o-elec-1", subjectKey: "physics", grade: "9" },
      { id: "o-elec-2", subjectKey: "chemistry", grade: "9" },
      { id: "o-elec-3", subjectKey: "biology", grade: "9" }
    ]
  });
  assert.equal(all9s2026.status, "complete");
  assert.equal(all9s2026.rawSum, 750);
  assert.equal(all9s2026.maxMarks, 800);
  assert.equal(all9s2026.equivalencePercentage, "93.75");
});

test("4. Mix of A, B, C, F rejects F cleanly (F must be rejected)", () => {
  const mixedWithF = calculateIbccEquivalence({
    track: "olevel",
    residency: "pakistan",
    oLevelSession: "2026",
    rows: [
      { id: "o-english", grade: "A" },
      { id: "o-math", grade: "B" },
      { id: "o-urdu", grade: "C" },
      { id: "o-islamiyat", grade: "F" },
      { id: "o-pak_studies", grade: "A" },
      { id: "o-elec-1", subjectKey: "physics", grade: "B" },
      { id: "o-elec-2", subjectKey: "chemistry", grade: "C" },
      { id: "o-elec-3", subjectKey: "biology", grade: "A" }
    ]
  });
  assert.equal(mixedWithF.status, "invalid");
  assert.equal(mixedWithF.equivalencePercentage, null);
  assert.match(mixedWithF.errors[0], /Grade F is not applicable/i);

  // Mix of A, B, C, E (all passing) succeeds: (85+75+65+85+75+65+85+45) = 580 / 800 = 72.50%
  const mixedPassing = calculateIbccEquivalence({
    track: "olevel",
    residency: "pakistan",
    oLevelSession: "2026",
    rows: [
      { id: "o-english", grade: "A" },
      { id: "o-math", grade: "B" },
      { id: "o-urdu", grade: "C" },
      { id: "o-islamiyat", grade: "A" },
      { id: "o-pak_studies", grade: "B" },
      { id: "o-elec-1", subjectKey: "physics", grade: "C" },
      { id: "o-elec-2", subjectKey: "chemistry", grade: "A" },
      { id: "o-elec-3", subjectKey: "biology", grade: "E" }
    ]
  });
  assert.equal(mixedPassing.status, "complete");
  assert.equal(mixedPassing.rawSum, 580);
  assert.equal(mixedPassing.equivalencePercentage, "72.50");
});

test("5. Empty, incomplete, invalid grades, Check IBCC, and EC-176 non-science notice", () => {
  const emptyRes = calculateIbccEquivalence({ track: "olevel", residency: "pakistan", rows: [] });
  assert.equal(emptyRes.status, "empty");
  assert.equal(emptyRes.equivalencePercentage, null);

  const incompleteRes = calculateIbccEquivalence({
    track: "olevel",
    residency: "pakistan",
    rows: [{ id: "o-english", grade: "A" }]
  });
  assert.equal(incompleteRes.status, "incomplete");

  const unsupportedSession = resolveIbccSubjectMark({
    level: "olevel",
    subjectKey: "math",
    grade: "A*",
    session: "2019"
  });
  assert.equal(unsupportedSession.valid, false);

  const naALevel = resolveIbccSubjectMark({
    level: "alevel",
    subjectKey: "english",
    grade: "A*",
    session: "2026"
  });
  assert.equal(naALevel.valid, false);
  assert.equal(naALevel.checkIbcc, true);
  assert.match(naALevel.error, /Check IBCC/i);
  assert.equal(getAStarTableCell("alevel", "2026", "english"), "Check IBCC");

  const nonScienceEc176 = calculateIbccEquivalence({
    track: "alevel",
    aLevelRule: "ec176_2026",
    studyGroup: "other",
    rows: []
  });
  assert.equal(nonScienceEc176.status, "confirm_ibcc");
  assert.match(nonScienceEc176.message, /Confirm with IBCC/i);
});

test("6. Cross-check code A* tables directly against live IBCC PDFs (3+ subjects x 2+ sessions)", async () => {
  async function fetchPdfText(url) {
    const res = await fetch(url);
    assert.equal(res.ok, true, `Failed to fetch ${url}: HTTP ${res.status}`);
    const buf = new Uint8Array(await res.arrayBuffer());
    const doc = await pdfjsLib.getDocument({ data: buf, verbosity: 0 }).promise;
    let out = "";
    for (let p = 1; p <= doc.numPages; p++) {
      const tc = await (await doc.getPage(p)).getTextContent();
      out += " " + tc.items.map((i) => i.str).join(" ");
    }
    return out.replace(/\s+/g, " ").trim();
  }

  const [o2025, o2026, a2024, a2026] = await Promise.all([
    fetchPdfText("https://ibcc.edu.pk/wp-content/uploads/2025/10/O-Level-2025.pdf"),
    fetchPdfText("https://ibcc.edu.pk/wp-content/uploads/2026/07/O-Level-2026.pdf"),
    fetchPdfText("https://ibcc.edu.pk/wp-content/uploads/2025/06/A-Levels-2024.pdf"),
    fetchPdfText("https://ibcc.edu.pk/wp-content/uploads/2026/07/A-Levels-2026.pdf")
  ]);

  // O-Level 2025 vs 2026: Pakistan Studies (93 vs 94), English (93 vs 93), Mathematics (94 vs 94)
  assert.match(o2025, new RegExp(`Pakistan Studies\\s+${OLEVEL_ASTAR_TABLE["2025"].pak_studies}\\b`));
  assert.match(o2026, new RegExp(`Pakistan Studies\\s+${OLEVEL_ASTAR_TABLE["2026"].pak_studies}\\b`));
  assert.match(o2025, new RegExp(`English\\s+${OLEVEL_ASTAR_TABLE["2025"].english}\\b`));
  assert.match(o2026, new RegExp(`English\\s+${OLEVEL_ASTAR_TABLE["2026"].english}\\b`));
  assert.match(o2025, new RegExp(`Mathematics\\s+${OLEVEL_ASTAR_TABLE["2025"].math}\\b`));
  assert.match(o2026, new RegExp(`Mathematics\\s+${OLEVEL_ASTAR_TABLE["2026"].math}\\b`));

  // A-Level 2024 vs 2026: Physics (95 vs 95), Mathematics (95 vs 94), Computer Studies (94 vs 93)
  assert.match(a2024, new RegExp(`Physics\\s+${ALEVEL_ASTAR_TABLE["2024"].physics}\\b`));
  assert.match(a2026, new RegExp(`Physics\\s+${ALEVEL_ASTAR_TABLE["2026"].physics}\\b`));
  assert.match(a2024, new RegExp(`Mathematics\\s+${ALEVEL_ASTAR_TABLE["2024"].math}\\b`));
  assert.match(a2026, new RegExp(`Mathematics\\s+${ALEVEL_ASTAR_TABLE["2026"].math}\\b`));
  assert.match(a2024, new RegExp(`Computer Studies\\s+${ALEVEL_ASTAR_TABLE["2024"].computer}\\b`));
  assert.match(a2026, new RegExp(`Computer Studies\\s+${ALEVEL_ASTAR_TABLE["2026"].computer}\\b`));
});
