export const MERIT_HUB_META = {
  lastReviewed: "2026-11-29",
  lastReviewedDisplay: "29 November 2026"
};

export const MERIT_SCALES = {
  "nust": {
    name: "NUST Aggregate Calculator",
    href: "/nust/aggregate-calculator",
    university: "National University of Sciences and Technology (NUST)",
    description: "Verified 75% NET (out of 200), 15% HSSC / Part-I, and 10% SSC weights (or 25% O-Level IBCC for A-Level final year) on the NUST Aggregate Calculator.",
    lastReviewed: "2026-12-03",
    lastReviewedDisplay: "3 December 2026",
    fields: [
      { id: "matric", label: "Matric / O-Level (%)", weight: 0.10, min: 0, max: 100, placeholder: "e.g. 85" },
      { id: "fsc", label: "FSc / A-Level (%)", weight: 0.15, min: 0, max: 100, placeholder: "e.g. 80" },
      { id: "test", label: "NUST Entry Test (NET) Score (out of 200)", weight: 0.75, min: 0, max: 200, isScore: true, outOf: 200, placeholder: "e.g. 145" }
    ]
  },
  "fast": {
    name: "FAST Merit Calculator",
    university: "FAST National University of Computer and Emerging Sciences",
    description: "FAST-NUCES 2026 selection criteria: Computing & Business (50% Test, 40% HSSC, 10% SSC) and Engineering (33% Test, 50% HSSC, 17% SSC)",
    lastReviewed: "2026-11-29",
    lastReviewedDisplay: "29 November 2026",
    defaultProgram: "computing",
    programs: {
      computing: {
        label: "Computing & Business (50% Test / 40% HSSC / 10% SSC)",
        description: "BS Computing (CS, SE, AI, DS, Cyber Security) & BBA / BS (AF, Business Analytics, FinTech) — Prospectus 2026",
        fields: [
          { id: "matric", label: "SSC / Matric or Equivalent (%)", weight: 0.10, min: 0, max: 100, placeholder: "e.g. 80" },
          { id: "fsc", label: "HSSC / FSc or Equivalent (%)", weight: 0.40, min: 0, max: 100, placeholder: "e.g. 70" },
          { id: "test", label: "Admission Test Score (%)", weight: 0.50, min: 0, max: 100, placeholder: "e.g. 60" }
        ]
      },
      engineering: {
        label: "Engineering (33% Test / 50% HSSC / 17% SSC)",
        description: "BS Engineering (Civil, Electrical, Computer Engineering) — Prospectus 2026",
        fields: [
          { id: "matric", label: "SSC / Matric or Equivalent (%)", weight: 0.17, min: 0, max: 100, placeholder: "e.g. 80" },
          { id: "fsc", label: "HSSC / FSc or Equivalent (%)", weight: 0.50, min: 0, max: 100, placeholder: "e.g. 70" },
          { id: "test", label: "Admission Test Score (%)", weight: 0.33, min: 0, max: 100, placeholder: "e.g. 60" }
        ]
      }
    },
    fields: [
      { id: "matric", label: "SSC / Matric or Equivalent (%)", weight: 0.10, min: 0, max: 100, placeholder: "e.g. 80" },
      { id: "fsc", label: "HSSC / FSc or Equivalent (%)", weight: 0.40, min: 0, max: 100, placeholder: "e.g. 70" },
      { id: "test", label: "Admission Test Score (%)", weight: 0.50, min: 0, max: 100, placeholder: "e.g. 60" }
    ]
  },
  "comsats": {
    name: "COMSATS Merit Calculator (Estimate)",
    university: "COMSATS University Islamabad",
    description: "Illustrative estimate (50% NTS NAT, 40% HSSC/FSc, 10% SSC/Matric) — not an official COMSATS formula",
    lastReviewed: "2026-11-29",
    lastReviewedDisplay: "29 November 2026",
    fields: [
      { id: "matric", label: "Matric / O-Level (%)", weight: 0.10, min: 0, max: 100, placeholder: "e.g. 85" },
      { id: "fsc", label: "FSc / A-Level (%)", weight: 0.40, min: 0, max: 100, placeholder: "e.g. 80" },
      { id: "test", label: "NTS NTS-NAT Score (out of 100)", weight: 0.50, min: 0, max: 100, isScore: true, outOf: 100, placeholder: "e.g. 78" }
    ]
  },
  "uet": {
    name: "UET Merit Calculator",
    university: "University of Engineering and Technology (UET) Lahore",
    description: "UET Lahore UG Prospectus Spring 2027 merit weights: ECAT Intermediate (50% First Year, 33% ET, 17% Matric), ECAT O/A-Level (67% 11th Class / O-Level, 33% ET), and Non-ECAT (75% First Year, 25% Matric)",
    lastReviewed: "2026-11-29",
    lastReviewedDisplay: "29 November 2026",
    defaultProgram: "ecat_inter",
    programs: {
      ecat_inter: {
        label: "ECAT — Intermediate (50% First Year / 33% ET / 17% Matric)",
        description: "Intermediate stream for ECAT-based programs (UG Prospectus Spring 2027, Page 19)",
        fields: [
          { id: "matric", label: "Matric (%)", weight: 0.17, min: 0, max: 100, placeholder: "e.g. 80" },
          { id: "fsc", label: "First Year / Part-I (%)", weight: 0.50, min: 0, max: 100, placeholder: "e.g. 70" },
          { id: "test", label: "Entrance Test (ECAT) (%)", weight: 0.33, min: 0, max: 100, placeholder: "e.g. 60" }
        ]
      },
      ecat_oalevel: {
        label: "ECAT — O/A-Level (67% 11th Class / 33% ET)",
        description: "O and A Level qualification or equivalent for ECAT-based programs (UG Prospectus Spring 2027, Page 19)",
        fields: [
          { id: "fsc", label: "11th Class (O-Level or Equivalent) (%)", weight: 0.67, min: 0, max: 100, placeholder: "e.g. 70" },
          { id: "test", label: "Entrance Test (ECAT) (%)", weight: 0.33, min: 0, max: 100, placeholder: "e.g. 60" }
        ]
      },
      non_ecat: {
        label: "Non-ECAT (25% Matric / 75% First Year)",
        description: "Non-ECAT programs (UG Prospectus Spring 2027, Page 19): 25% Matric and 75% First-Year Intermediate (or 100% Intermediate if no Matric)",
        supportsNoMatric: true,
        fields: [
          { id: "matric", label: "Matric (%)", weight: 0.25, min: 0, max: 100, placeholder: "e.g. 80" },
          { id: "fsc", label: "First Year / Part-I (%)", weight: 0.75, min: 0, max: 100, placeholder: "e.g. 70" }
        ],
        noMatricFields: [
          { id: "fsc", label: "First Year / Part-I (%)", weight: 1.00, min: 0, max: 100, placeholder: "e.g. 70" }
        ]
      }
    },
    fields: [
      { id: "matric", label: "Matric (%)", weight: 0.17, min: 0, max: 100, placeholder: "e.g. 80" },
      { id: "fsc", label: "First Year / Part-I (%)", weight: 0.50, min: 0, max: 100, placeholder: "e.g. 70" },
      { id: "test", label: "Entrance Test (ECAT) (%)", weight: 0.33, min: 0, max: 100, placeholder: "e.g. 60" }
    ]
  }
};
export const DEFAULT_MERIT_FIELDS = [
  { id: "matric", label: "Matric / O-Level (%)", weight: 0.20, min: 0, max: 100, placeholder: "e.g. 85" },
  { id: "fsc", label: "FSc / A-Level (%)", weight: 0.30, min: 0, max: 100, placeholder: "e.g. 80" },
  { id: "test", label: "Entry Test Marks (%)", weight: 0.50, min: 0, max: 100, placeholder: "e.g. 75" }
];
