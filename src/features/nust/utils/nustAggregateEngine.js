/**
 * Verified NUST Undergraduate Merit Calculation Engine
 * Sources verified on 2026-12-03:
 * - https://nust.edu.pk/admissions/undergraduates/merit-criteria-for-admission-on-net-basis/
 * - https://nust.edu.pk/admissions/undergraduates/eligibility-criteria-for-ug-programmes/
 * - https://nust.edu.pk/faq-category/ug-admission/ (200 MCQs total)
 */

export const NET_MAX_SCORE = 200;
export const WEIGHT_NET = 0.75;
export const WEIGHT_HSSC = 0.15;
export const WEIGHT_SSC = 0.10;
export const WEIGHT_OLEVEL_FINAL_YEAR = 0.25;
export const AGGREGATE_PER_NET_MARK = (WEIGHT_NET * 100) / NET_MAX_SCORE; // 0.375%

function round2(n) {
  return Math.round((n + 1e-9) * 100) / 100;
}

/**
 * Parses a qualification input in either percentage mode or obtained/total marks mode.
 * Returns { empty, valid, error, percentage, obtained, total }
 */
export function parseQualificationInput(input, label) {
  if (!input) {
    return { empty: true, valid: false, error: null, percentage: null };
  }

  const mode = input.mode === "percentage" ? "percentage" : "marks";

  if (mode === "percentage") {
    const rawPct = input.percentage === undefined || input.percentage === null ? "" : String(input.percentage).trim();
    if (rawPct === "") {
      return { empty: true, valid: false, error: null, percentage: null };
    }
    const pct = Number(rawPct.replace(/,/g, ""));
    if (!Number.isFinite(pct) || pct < 0 || pct > 100) {
      return {
        empty: false,
        valid: false,
        error: `${label} percentage must be between 0 and 100.`,
        percentage: null
      };
    }
    return { empty: false, valid: true, error: null, percentage: pct };
  }

  const rawObt = input.obtained === undefined || input.obtained === null ? "" : String(input.obtained).trim();
  const rawTot = input.total === undefined || input.total === null ? "" : String(input.total).trim();

  if (rawObt === "" && rawTot === "") {
    return { empty: true, valid: false, error: null, percentage: null };
  }
  if (rawObt === "" || rawTot === "") {
    return {
      empty: false,
      valid: false,
      error: `Enter both obtained and total marks for ${label}.`,
      percentage: null
    };
  }

  const obt = Number(rawObt.replace(/,/g, ""));
  const tot = Number(rawTot.replace(/,/g, ""));

  if (!Number.isFinite(obt) || !Number.isFinite(tot)) {
    return { empty: false, valid: false, error: `${label} marks must be valid numbers.`, percentage: null };
  }
  if (tot <= 0) {
    return { empty: false, valid: false, error: `${label} total marks must be greater than 0.`, percentage: null };
  }
  if (obt < 0) {
    return { empty: false, valid: false, error: `${label} obtained marks cannot be negative.`, percentage: null };
  }
  if (obt > tot) {
    return {
      empty: false,
      valid: false,
      error: `${label} obtained marks (${obt}) cannot exceed total marks (${tot}).`,
      percentage: null
    };
  }

  return {
    empty: false,
    valid: true,
    error: null,
    percentage: (obt / tot) * 100,
    obtained: obt,
    total: tot
  };
}

/**
 * Evaluates academic eligibility notes against both official NUST 60% statements.
 */
function buildEligibilityCheck(sscPct, hsscPct, stream) {
  const checks = [];
  if (sscPct !== null) {
    checks.push({
      label: "SSC / O-Level Equivalence",
      pct: round2(sscPct),
      meetsMin60: sscPct >= 60,
      strictlyAbove60: sscPct > 60
    });
  }
  if (stream !== "olevel_final_year" && hsscPct !== null) {
    checks.push({
      label: "HSSC / FSc / A-Level Equivalence",
      pct: round2(hsscPct),
      meetsMin60: hsscPct >= 60,
      strictlyAbove60: hsscPct > 60
    });
  }

  const below60 = checks.some((c) => !c.meetsMin60);
  const exact60 = !below60 && checks.some((c) => c.meetsMin60 && !c.strictlyAbove60);

  return {
    checks,
    status: below60 ? "below_60" : exact60 ? "exact_60" : "above_60"
  };
}

/**
 * Computes NUST Admission Aggregate from:
 * - stream: "general" (75% NET + 15% HSSC + 10% SSC) | "olevel_final_year" (75% NET + 25% O-Level IBCC)
 * - ssc: { mode: "marks"|"percentage", obtained, total, percentage }
 * - hssc: { mode: "marks"|"percentage", obtained, total, percentage } (not needed when stream === "olevel_final_year")
 * - netScore: number | string (0 to 200)
 */
export function calculateNustAggregate({ stream = "general", ssc, hssc, netScore }) {
  const isOlevelFinal = stream === "olevel_final_year";
  const sscLabel = isOlevelFinal ? "O-Level IBCC Equivalence" : "Matric / SSC / O-Level";
  const sscParsed = parseQualificationInput(ssc, sscLabel);
  const hsscParsed = isOlevelFinal
    ? { empty: true, valid: true, error: null, percentage: null }
    : parseQualificationInput(hssc, "FSc / HSSC / A-Level");

  const rawNet = netScore === undefined || netScore === null ? "" : String(netScore).trim();
  let netParsed;
  if (rawNet === "") {
    netParsed = { empty: true, valid: false, error: null, score: null };
  } else {
    const val = Number(rawNet.replace(/,/g, ""));
    if (!Number.isFinite(val)) {
      netParsed = { empty: false, valid: false, error: "NET score must be a valid number.", score: null };
    } else if (val < 0 || val > NET_MAX_SCORE) {
      netParsed = {
        empty: false,
        valid: false,
        error: `NET score must be between 0 and ${NET_MAX_SCORE}.`,
        score: null
      };
    } else {
      netParsed = { empty: false, valid: true, error: null, score: val };
    }
  }

  const allEmpty = sscParsed.empty && (isOlevelFinal || hsscParsed.empty) && netParsed.empty;
  if (allEmpty) {
    return { status: "empty", aggregate: null, errors: [], breakdown: null };
  }

  const errors = [];
  if (sscParsed.error) errors.push(sscParsed.error);
  if (!isOlevelFinal && hsscParsed.error) errors.push(hsscParsed.error);
  if (netParsed.error) errors.push(netParsed.error);

  if (errors.length > 0) {
    return { status: "invalid", aggregate: null, errors, breakdown: null };
  }

  if (!sscParsed.valid || (!isOlevelFinal && !hsscParsed.valid) || !netParsed.valid) {
    return {
      status: "incomplete",
      aggregate: null,
      errors: [],
      breakdown: null
    };
  }

  const netPct = (netParsed.score / NET_MAX_SCORE) * 100;
  const netContribution = round2(netPct * WEIGHT_NET);

  if (isOlevelFinal) {
    const olevelContribution = round2(sscParsed.percentage * WEIGHT_OLEVEL_FINAL_YEAR);
    const aggregate = round2(olevelContribution + netContribution);

    return {
      status: "complete",
      stream,
      aggregate: aggregate.toFixed(2),
      aggregateNumber: aggregate,
      errors: [],
      eligibility: buildEligibilityCheck(sscParsed.percentage, null, stream),
      breakdown: [
        {
          key: "ssc",
          label: "O-Level IBCC Equivalence",
          rawPct: round2(sscParsed.percentage).toFixed(2),
          weightPct: "25%",
          contribution: olevelContribution.toFixed(2)
        },
        {
          key: "net",
          label: `NUST Entry Test (${netParsed.score}/${NET_MAX_SCORE})`,
          rawPct: round2(netPct).toFixed(2),
          weightPct: "75%",
          contribution: netContribution.toFixed(2)
        }
      ],
      oneNetMarkImpact: AGGREGATE_PER_NET_MARK
    };
  }

  const sscContribution = round2(sscParsed.percentage * WEIGHT_SSC);
  const hsscContribution = round2(hsscParsed.percentage * WEIGHT_HSSC);
  const aggregate = round2(sscContribution + hsscContribution + netContribution);

  return {
    status: "complete",
    stream,
    aggregate: aggregate.toFixed(2),
    aggregateNumber: aggregate,
    errors: [],
    eligibility: buildEligibilityCheck(sscParsed.percentage, hsscParsed.percentage, stream),
    breakdown: [
      {
        key: "ssc",
        label: "Matric / SSC / O-Level",
        rawPct: round2(sscParsed.percentage).toFixed(2),
        weightPct: "10%",
        contribution: sscContribution.toFixed(2)
      },
      {
        key: "hssc",
        label: "FSc / HSSC / A-Level",
        rawPct: round2(hsscParsed.percentage).toFixed(2),
        weightPct: "15%",
        contribution: hsscContribution.toFixed(2)
      },
      {
        key: "net",
        label: `NUST Entry Test (${netParsed.score}/${NET_MAX_SCORE})`,
        rawPct: round2(netPct).toFixed(2),
        weightPct: "75%",
        contribution: netContribution.toFixed(2)
      }
    ],
    oneNetMarkImpact: AGGREGATE_PER_NET_MARK
  };
}

/**
 * Target NET Score Calculator:
 * Given school/college qualification marks and target aggregate %, calculates required NET marks out of 200.
 */
export function calculateRequiredNetScore({ stream = "general", ssc, hssc, targetAggregate }) {
  const isOlevelFinal = stream === "olevel_final_year";
  const sscLabel = isOlevelFinal ? "O-Level IBCC Equivalence" : "Matric / SSC / O-Level";
  const sscParsed = parseQualificationInput(ssc, sscLabel);
  const hsscParsed = isOlevelFinal
    ? { empty: true, valid: true, error: null, percentage: null }
    : parseQualificationInput(hssc, "FSc / HSSC / A-Level");

  const rawTarget =
    targetAggregate === undefined || targetAggregate === null ? "" : String(targetAggregate).trim();
  let targetParsed;
  if (rawTarget === "") {
    targetParsed = { empty: true, valid: false, error: null, value: null };
  } else {
    const tVal = Number(rawTarget.replace(/,/g, ""));
    if (!Number.isFinite(tVal) || tVal <= 0 || tVal > 100) {
      targetParsed = {
        empty: false,
        valid: false,
        error: "Target aggregate must be between 1 and 100%.",
        value: null
      };
    } else {
      targetParsed = { empty: false, valid: true, error: null, value: tVal };
    }
  }

  const allEmpty = sscParsed.empty && (isOlevelFinal || hsscParsed.empty) && targetParsed.empty;
  if (allEmpty) {
    return { status: "empty", requiredNet: null, errors: [] };
  }

  const errors = [];
  if (sscParsed.error) errors.push(sscParsed.error);
  if (!isOlevelFinal && hsscParsed.error) errors.push(hsscParsed.error);
  if (targetParsed.error) errors.push(targetParsed.error);

  if (errors.length > 0) {
    return { status: "invalid", requiredNet: null, errors };
  }

  if (!sscParsed.valid || (!isOlevelFinal && !hsscParsed.valid) || !targetParsed.valid) {
    return { status: "incomplete", requiredNet: null, errors: [] };
  }

  const academicContribution = isOlevelFinal
    ? round2(sscParsed.percentage * WEIGHT_OLEVEL_FINAL_YEAR)
    : round2(sscParsed.percentage * WEIGHT_SSC) + round2(hsscParsed.percentage * WEIGHT_HSSC);

  const exactAcademic = round2(academicContribution);
  const maxPossibleAggregate = round2(exactAcademic + 75);
  const requiredExact = ((targetParsed.value - exactAcademic) / (WEIGHT_NET * 100)) * NET_MAX_SCORE;
  const requiredRounded = round2(requiredExact);
  const requiredCeilInt = Math.max(0, Math.ceil(requiredExact - 1e-9));

  return {
    status: "complete",
    stream,
    academicContribution: exactAcademic.toFixed(2),
    maxPossibleAggregate: maxPossibleAggregate.toFixed(2),
    requiredNetExact: requiredRounded.toFixed(2),
    requiredNetScore: Math.max(0, requiredRounded),
    requiredNetInteger: requiredCeilInt,
    achievable: requiredExact <= NET_MAX_SCORE && requiredExact >= 0,
    alreadySecured: requiredExact <= 0,
    errors: []
  };
}

const ALLOWED_PREFILL_STREAMS = new Set(["general", "olevel_final_year"]);

function readSingleSearchParam(searchParams, key) {
  if (!searchParams) return null;
  if (typeof searchParams.getAll === "function") {
    const all = searchParams.getAll(key);
    if (all.length !== 1) return null; // Ignore missing or repeated query params
    return all[0];
  }
  if (typeof searchParams.get === "function") {
    return searchParams.get(key);
  }
  return null;
}

function parsePercentageParam(raw) {
  if (raw === null || raw === undefined) return null;
  const trimmed = String(raw).trim();
  if (!trimmed || !/^\d+(\.\d+)?$/.test(trimmed)) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num < 0 || num > 100) return null;
  return trimmed;
}

/**
 * Validates and extracts optional query-param prefill values passed from /nust/ibcc-equivalence-calculator.
 * Rejects repeated parameters, out-of-range (<0 or >100) percentages, unknown streams, and unknown sources.
 */
export function parseIbccPrefillParams(input) {
  const params = typeof input === "string" ? new URLSearchParams(input) : input;
  if (!params) {
    return { stream: null, sscPct: null, hsscPct: null, showNotice: false };
  }

  const rawStream = readSingleSearchParam(params, "stream");
  const trimmedStream = rawStream !== null ? String(rawStream).trim() : null;
  const stream = trimmedStream && ALLOWED_PREFILL_STREAMS.has(trimmedStream) ? trimmedStream : null;

  const sscPct = parsePercentageParam(readSingleSearchParam(params, "sscPct"));
  const hsscPct = parsePercentageParam(readSingleSearchParam(params, "hsscPct"));

  const rawFrom = readSingleSearchParam(params, "from");
  const hasValidPct = sscPct !== null || hsscPct !== null;
  const showNotice = rawFrom === "ibcc" && hasValidPct;

  return { stream, sscPct, hsscPct, showNotice };
}
