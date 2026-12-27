/**
 * California Paycheck Calculation Engine (EDD Method B + SDI)
 *
 * Official Sources:
 * - 2026 EDD Method B: https://edd.ca.gov/siteassets/files/pdf_pub_ctr/26methb.pdf
 * - 2027 EDD Method B: https://edd.ca.gov/siteassets/files/pdf_pub_ctr/27methb.pdf
 * - EDD Rates & Withholding: https://edd.ca.gov/en/Payroll_Taxes/Rates_and_Withholding/
 */

import { calculatePaycheck } from "./paycheckMath.js";
import { CALIFORNIA_TAX_CONFIG } from "../constants/californiaTaxTables.js";

const VALID_DE4_STATUSES = new Set(["single", "married", "hoh"]);

function roundCents(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function parseNonNegInt(val, defaultVal, label) {
  if (val === undefined || val === null || val === "") return { value: defaultVal, error: null };
  const n = typeof val === "number" ? val : (typeof val === "string" && /^\d+(?:\.\d+)?$/.test(val) ? Number(val) : NaN);
  if (!Number.isFinite(n) || n < 0 || !Number.isSafeInteger(n)) {
    return { value: null, error: `${label} must be a non-negative whole number.` };
  }
  return { value: n, error: null };
}

function parseNonNegNum(val, defaultVal, label) {
  if (val === undefined || val === null || val === "") return { value: defaultVal, error: null };
  const n = typeof val === "number" ? val : (typeof val === "string" && /^\d+(?:\.\d+)?$/.test(val) ? Number(val) : NaN);
  if (!Number.isFinite(n) || n < 0) {
    return { value: null, error: `${label} must be a non-negative finite number.` };
  }
  return { value: n, error: null };
}

function lookupAllowanceTable(table, count) {
  if (count <= 10) return table[count];
  return roundCents(count * table[1]);
}

function computeBracketTax(periodTaxable, schedule) {
  if (periodTaxable <= 0) return 0;
  for (const row of schedule) {
    if (periodTaxable <= row.notOver) {
      return roundCents(row.baseTax + (periodTaxable - row.over) * row.rate);
    }
  }
  const last = schedule[schedule.length - 1];
  return roundCents(last.baseTax + (periodTaxable - last.over) * last.rate);
}

export function calculateCaliforniaPaycheck(input = {}) {
  const fedResult = calculatePaycheck({
    ...input,
    manualStateTax: 0,
    manualLocalTax: 0,
  });

  if (fedResult.error) {
    return {
      ...fedResult,
      californiaPit: 0,
      californiaSdi: 0,
      californiaPitSupported: false,
      californiaSdiSupported: false,
    };
  }

  const taxYear = input.taxYear === undefined ? 2026 : Number(input.taxYear);
  const caConfig = CALIFORNIA_TAX_CONFIG[taxYear];
  if (!caConfig) {
    return {
      ...fedResult,
      error: `Unsupported California tax year: ${taxYear}. Supported years: 2026, 2027.`,
      californiaPit: 0,
      californiaSdi: 0,
      californiaPitSupported: false,
      californiaSdiSupported: false,
    };
  }

  // Independent DE 4 defaults when omitted: Single, 0 allowances
  const de4Status = input.de4FilingStatus === undefined ? "single" : input.de4FilingStatus;
  if (!VALID_DE4_STATUSES.has(de4Status)) {
    return {
      ...fedResult,
      error: `Unsupported California DE 4 filing status: ${de4Status}.`,
      californiaPit: 0,
      californiaSdi: 0,
      californiaPitSupported: false,
      californiaSdiSupported: false,
    };
  }

  const regParsed = parseNonNegInt(input.de4RegularAllowances, 0, "DE 4 regular allowances");
  if (regParsed.error) return { ...fedResult, error: regParsed.error, californiaPit: 0, californiaSdi: 0 };

  const estParsed = parseNonNegInt(input.de4EstimatedDeductions, 0, "DE 4 estimated deductions");
  if (estParsed.error) return { ...fedResult, error: estParsed.error, californiaPit: 0, californiaSdi: 0 };

  const extraParsed = parseNonNegNum(input.de4ExtraWithholding, 0, "DE 4 extra withholding");
  if (extraParsed.error) return { ...fedResult, error: extraParsed.error, californiaPit: 0, californiaSdi: 0 };

  const regularAllowances = regParsed.value;
  const estimatedDeductions = estParsed.value;
  const extraCaWithholding = extraParsed.value;

  const freq = input.payFrequency || "biweekly";
  const grossPay = fedResult.grossPay;

  if (grossPay === 0 && extraCaWithholding > 0) {
    return {
      ...fedResult,
      error: "Extra California withholding cannot be applied to a $0.00 paycheck.",
      californiaPit: 0,
      californiaSdi: 0,
    };
  }

  const trad401k = Number(input.traditional401k || 0);

  // California SDI: 1.3% (2026) / 1.4% (2027), no wage cap
  // EDD DE 231TP p.7: HSA contributions under Section 125 remain CA SDI wages.
  // This field supports HSA only; separate qualified health/FSA benefits need separate handling.
  const sdiWages = grossPay;
  const californiaSdi = caConfig.sdiSupported ? roundCents(sdiWages * caConfig.sdiRate) : 0;

  // California PIT Wages: Traditional 401(k) reduces CA PIT wages; HSA does NOT (FTB non-conformity)
  const caPitWagesPerPeriod = Math.max(0, grossPay - trad401k);

  let groupKey = "single";
  let scheduleKey = "single";
  if (de4Status === "married") {
    groupKey = regularAllowances >= 2 ? "married_2_plus" : "married_0_1";
    scheduleKey = "married";
  } else if (de4Status === "hoh") {
    groupKey = "hoh";
    scheduleKey = "hoh";
  }

  const lowIncomeLimit = caConfig.lowIncomeExemption[freq][groupKey];
  let californiaPit = 0;

  if (caPitWagesPerPeriod > lowIncomeLimit) {
    const estDedPerPeriod = lookupAllowanceTable(caConfig.estimatedDeductionTable[freq], estimatedDeductions);
    const wagesAfterEst = Math.max(0, caPitWagesPerPeriod - estDedPerPeriod);
    const stdDedPerPeriod = caConfig.standardDeduction[freq][groupKey];
    const taxablePerPeriod = Math.max(0, wagesAfterEst - stdDedPerPeriod);
    const computedPeriodTax = computeBracketTax(taxablePerPeriod, caConfig.periodSchedules[freq][scheduleKey]);
    const exemptionCreditPerPeriod = lookupAllowanceTable(caConfig.exemptionCreditTable[freq], regularAllowances);
    californiaPit = roundCents(Math.max(0, computedPeriodTax - exemptionCreditPerPeriod) + extraCaWithholding);
  } else if (grossPay > 0 && extraCaWithholding > 0) {
    californiaPit = roundCents(extraCaWithholding);
  }

  const stateTax = roundCents(californiaPit + californiaSdi);
  const totalTaxes = roundCents(
    fedResult.federalWithholding +
      fedResult.socialSecurity +
      fedResult.medicare +
      fedResult.additionalMedicare +
      californiaPit +
      californiaSdi
  );
  const netPay = roundCents(grossPay - totalTaxes - fedResult.totalDeductions);

  if (![stateTax, totalTaxes, netPay, californiaPit, californiaSdi].every(Number.isFinite) || netPay < 0) {
    return {
      ...fedResult,
      error: "Total taxes and deductions exceed gross paycheck.",
      californiaPit,
      californiaSdi,
    };
  }

  const effectiveTaxRate = grossPay > 0 ? roundCents((totalTaxes / grossPay) * 100) : 0;

  return {
    ...fedResult,
    californiaPit,
    californiaSdi,
    stateTax,
    totalTaxes,
    netPay,
    effectiveTaxRate,
    californiaPitSupported: true,
    californiaSdiSupported: true,
    caPitWagesPerPeriod: roundCents(caPitWagesPerPeriod),
    sdiWagesPerPeriod: roundCents(sdiWages),
  };
}
