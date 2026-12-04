import assert from "node:assert/strict";
import test from "node:test";
import {
  resolveIbccSubjectMark,
  calculateIbccEquivalence,
  OLEVEL_ASTAR_TABLE,
  ALEVEL_ASTAR_TABLE
} from "../src/features/nust/utils/ibccEquivalenceEngine.js";

test("1. All years 2021-2026 O-Level and A-Level A* marks match official ibcc.edu.pk PDFs", () => {
  // 2021
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "math", grade: "A*", session: "2021" }).marks, 95);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "english", grade: "A*", session: "2021" }).marks, 93);
  assert.equal(resolveIbccSubjectMark({ level: "alevel", subjectKey: "biology", grade: "A*", session: "2021" }).marks, 94);
  assert.equal(resolveIbccSubjectMark({ level: "alevel", subjectKey: "physics", grade: "A*", session: "2021" }).marks, 93);

  // 2022
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "computer", grade: "A*", session: "2022" }).marks, 96);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "english", grade: "A*", session: "2022" }).marks, 95);
  assert.equal(resolveIbccSubjectMark({ level: "alevel", subjectKey: "physics", grade: "A*", session: "2022" }).marks, 95);
  assert.equal(resolveIbccSubjectMark({ level: "alevel", subjectKey: "math", grade: "A*", session: "2022" }).marks, 94);

  // 2023
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "islamiyat", grade: "A*", session: "2023" }).marks, 95);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "urdu", grade: "A*", session: "2023" }).marks, 93);
  assert.equal(resolveIbccSubjectMark({ level: "alevel", subjectKey: "physics", grade: "A*", session: "2023" }).marks, 95);

  // 2024 vs 2025 vs 2026 changes
  assert.equal(OLEVEL_ASTAR_TABLE["2025"].pak_studies, 93);
  assert.equal(OLEVEL_ASTAR_TABLE["2026"].pak_studies, 94);
  assert.equal(ALEVEL_ASTAR_TABLE["2024"].computer, 94);
  assert.equal(ALEVEL_ASTAR_TABLE["2025"].computer, 93);
  assert.equal(ALEVEL_ASTAR_TABLE["2024"].math, 95);
  assert.equal(ALEVEL_ASTAR_TABLE["2026"].math, 94);
});

test("2. IGCSE numeric grades 9-1 map Grade 9 identically to A* and 8..2 per IBCC table", () => {
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "english", grade: "9", session: "2026" }).marks, 93);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "pak_studies", grade: "9", session: "2026" }).marks, 94);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "pak_studies", grade: "9", session: "2025" }).marks, 93);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "physics", grade: "8", session: "2026" }).marks, 87);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "physics", grade: "7", session: "2026" }).marks, 82);
  assert.equal(resolveIbccSubjectMark({ level: "olevel", subjectKey: "physics", grade: "2", session: "2026" }).marks, 40);
});

test("3. O-Level Domestic (8 subjects -> /800) & Overseas (5 subjects -> /500) exact percentage without scaling", () => {
  // Exact 2026 all A* (Pakistan): 93+94+93+94+94 + 94+94+94 = 750 / 800 = 93.75%
  const domestic = calculateIbccEquivalence({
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
  assert.equal(domestic.status, "complete");
  assert.equal(domestic.rawSum, 750);
  assert.equal(domestic.maxMarks, 800);
  assert.equal(domestic.equivalencePercentage, "93.75");

  // Exact 2026 all A* (Overseas): English(93)+Math(94)+Phys(94)+Chem(94)+Bio(94) = 469 / 500 = 93.80%
  const overseas = calculateIbccEquivalence({
    track: "olevel",
    residency: "overseas",
    oLevelSession: "2026",
    rows: [
      { id: "o-english", grade: "A*" },
      { id: "o-math", grade: "A*" },
      { id: "o-elec-1", subjectKey: "physics", grade: "A*" },
      { id: "o-elec-2", subjectKey: "chemistry", grade: "A*" },
      { id: "o-elec-3", subjectKey: "biology", grade: "A*" }
    ]
  });
  assert.equal(overseas.status, "complete");
  assert.equal(overseas.rawSum, 469);
  assert.equal(overseas.maxMarks, 500);
  assert.equal(overseas.equivalencePercentage, "93.80");
});

test("4. Full A-Level Legacy (8+3 = /1100) vs EC-176 2026+ Science Group (5+3 = /800) with separate & split sessions", () => {
  // Split sessions: O-Level Pak Studies sat in 2023 (94), Urdu in 2024 (93), rest O-Level 2024; A-Level in 2026 (Phys 95, Math 94, Chem 94 -> 283)
  const legacyRes = calculateIbccEquivalence({
    track: "alevel",
    residency: "pakistan",
    aLevelRule: "legacy",
    oLevelSession: "2024",
    aLevelSession: "2026",
    rows: [
      { id: "o-english", grade: "A*" }, // 93 (2024)
      { id: "o-math", grade: "A*", sessionOverride: "2023" }, // 95 (override 2023!)
      { id: "o-urdu", grade: "A" }, // 85
      { id: "o-islamiyat", grade: "A*", sessionOverride: "2023" }, // 95 (override 2023!)
      { id: "o-pak_studies", grade: "B" }, // 75
      { id: "o-elec-1", subjectKey: "physics", grade: "A*" }, // 94
      { id: "o-elec-2", subjectKey: "chemistry", grade: "A" }, // 85
      { id: "o-elec-3", subjectKey: "computer", grade: "A*" }, // 94
      { id: "a-subj-1", subjectKey: "physics", grade: "A*" }, // 95 (2026)
      { id: "a-subj-2", subjectKey: "math", grade: "A*" }, // 94 (2026)
      { id: "a-subj-3", subjectKey: "chemistry", grade: "A*" } // 94 (2026)
    ]
  });
  // O-Level sum = 93+95+85+95+75+94+85+94 = 716 / 800 = 89.50%
  // Total = (716 + 283) = 999 / 1100 = 90.82%
  assert.equal(legacyRes.status, "complete");
  assert.equal(legacyRes.rawSum, 999);
  assert.equal(legacyRes.maxMarks, 1100);
  assert.equal(legacyRes.equivalencePercentage, "90.82");
  assert.equal(legacyRes.oLevelSummary.rawSum, 716);
  assert.equal(legacyRes.oLevelSummary.equivalencePercentage, "89.50");

  // EC-176 (2026+ Science Group): 5 compulsory O-Level (2026) + 3 A-Level (2026) = /800
  const ec176Res = calculateIbccEquivalence({
    track: "alevel",
    residency: "pakistan",
    aLevelRule: "ec176_2026",
    oLevelSession: "2026",
    aLevelSession: "2026",
    rows: [
      { id: "o-english", grade: "A*" }, // 93
      { id: "o-math", grade: "A*" }, // 94
      { id: "o-urdu", grade: "A" }, // 85
      { id: "o-islamiyat", grade: "A*" }, // 94
      { id: "o-pak_studies", grade: "A*" }, // 94
      { id: "a-subj-1", subjectKey: "physics", grade: "A*" }, // 95
      { id: "a-subj-2", subjectKey: "math", grade: "A*" }, // 94
      { id: "a-subj-3", subjectKey: "computer", grade: "A*" } // 93
    ]
  });
  // O-compulsory = 460, A-level = 282 => 742 / 800 = 92.75%
  assert.equal(ec176Res.status, "complete");
  assert.equal(ec176Res.rawSum, 742);
  assert.equal(ec176Res.maxMarks, 800);
  assert.equal(ec176Res.equivalencePercentage, "92.75");
  assert.equal(ec176Res.oLevelSummary, null);
});

test("5. Invalid grades (F, G, U, 1) and empty/incomplete states behave cleanly", () => {
  const emptyRes = calculateIbccEquivalence({ track: "olevel", residency: "pakistan", rows: [] });
  assert.equal(emptyRes.status, "empty");
  assert.equal(emptyRes.equivalencePercentage, null);

  const incompleteRes = calculateIbccEquivalence({
    track: "olevel",
    residency: "pakistan",
    rows: [{ id: "o-english", grade: "A" }]
  });
  assert.equal(incompleteRes.status, "incomplete");
  assert.equal(incompleteRes.missingCount, 7);

  const invalidRes = calculateIbccEquivalence({
    track: "olevel",
    residency: "pakistan",
    rows: [{ id: "o-english", grade: "F" }]
  });
  assert.equal(invalidRes.status, "invalid");
  assert.match(invalidRes.errors[0], /not applicable for IBCC equivalence/i);
});
