import { PAY_FREQUENCIES, TAX_YEAR_CONFIGS } from "../constants/taxTables.js";

function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function isValidFiniteNumber(val) {
  return typeof val === "number" && Number.isFinite(val);
}

export function calculateFederalWithholdingAnnual(annualTaxableWages, filingStatus, multipleJobs, config) {
  if (annualTaxableWages <= 0) return 0;
  const schedules = multipleJobs ? config.step2Schedules : config.standardSchedules;
  const table = schedules[filingStatus];
  for (const row of table) {
    if (annualTaxableWages >= row.min && annualTaxableWages < row.max) {
      return row.base + (annualTaxableWages - row.min) * row.rate;
    }
  }
  return 0;
}

export function calculatePaycheck({
  taxYear = 2026,
  payType = "salary", // "salary" | "hourly" | "gross"
  annualSalary = 0,
  hourlyRate = 0,
  regularHours = 0,
  overtimeHours = 0,
  overtimeMultiplier = 1.5,
  directGrossPay = 0,
  payFrequency = "biweekly",
  filingStatus = "single", // "single" | "married" | "hoh"
  multipleJobs = false,
  annualCredits = 0,
  otherIncome = 0,
  extraDeductions = 0,
  extraWithholding = 0,
  ytdWages = null,
  ytdSocialSecurityWages = null,
  ytdMedicareWages = null,
  traditional401k = 0,
  roth401k = 0,
  section125Hsa = 0,
  nonCafeteriaHsa = 0,
  postTaxDeductions = 0,
  manualStateTax = null,
  manualLocalTax = null,
}) {
  const config = TAX_YEAR_CONFIGS[taxYear];
  if (!Object.hasOwn(TAX_YEAR_CONFIGS, taxYear) || !config) {
    return { error: `Tax year ${taxYear} is not supported.` };
  }

  const periods = PAY_FREQUENCIES[payFrequency];
  if (!Object.hasOwn(PAY_FREQUENCIES, payFrequency) || !periods) {
    return { error: `Pay frequency "${payFrequency}" is not supported.` };
  }

  if (!["single", "married", "hoh"].includes(filingStatus)) {
    return { error: `Filing status "${filingStatus}" is not supported.` };
  }

  if (typeof multipleJobs !== "boolean") return { error: "Multiple jobs must be a boolean." };

  const stateTaxKnown = manualStateTax !== null;
  const localTaxKnown = manualLocalTax !== null;
  const ssYtdKnown = ytdSocialSecurityWages !== null || ytdWages !== null;
  const medYtdKnown = ytdMedicareWages !== null || ytdWages !== null;
  const stateTaxAmount = manualStateTax ?? 0;
  const localTaxAmount = manualLocalTax ?? 0;
  const coverage = {stateTaxKnown, localTaxKnown, ssYtdKnown, medYtdKnown, isCompleteEstimate: stateTaxKnown && localTaxKnown && ssYtdKnown && medYtdKnown};
  const numericFields = [
    annualSalary,
    hourlyRate,
    regularHours,
    overtimeHours,
    overtimeMultiplier,
    directGrossPay,
    annualCredits,
    otherIncome,
    extraDeductions,
    extraWithholding,
    ytdWages ?? 0,
    traditional401k,
    roth401k,
    section125Hsa,
    nonCafeteriaHsa,
    postTaxDeductions,
    stateTaxAmount,
    localTaxAmount,
  ];
  if (numericFields.some((v) => !isValidFiniteNumber(v))) {
    return { error: "All numeric inputs must be finite numbers." };
  }

  if (
    annualCredits < 0 ||
    otherIncome < 0 ||
    extraDeductions < 0 ||
    extraWithholding < 0 ||
    overtimeMultiplier < 0
  ) {
    return { error: "W-4 adjustments and overtime multiplier cannot be negative." };
  }

  // Compute gross pay for this paycheck
  let grossPay = 0;
  if (payType === "salary") {
    if (annualSalary < 0) return { error: "Annual salary cannot be negative." };
    grossPay = annualSalary / periods;
  } else if (payType === "hourly") {
    if (hourlyRate < 0 || regularHours < 0 || overtimeHours < 0) {
      return { error: "Hourly rate and hours cannot be negative." };
    }
    grossPay = hourlyRate * regularHours + hourlyRate * overtimeMultiplier * overtimeHours;
  } else if (payType === "gross") {
    if (directGrossPay < 0) return { error: "Gross pay cannot be negative." };
    grossPay = directGrossPay;
  } else {
    return { error: `Unsupported payType "${payType}".` };
  }

  if (!Number.isFinite(grossPay) || grossPay < 0) return {error: "Gross pay is outside the supported range."};

  grossPay = round2(grossPay);
  const effectiveYtdSs = ytdSocialSecurityWages ?? ytdWages ?? 0;
  const effectiveYtdMed = ytdMedicareWages ?? ytdWages ?? 0;

  if (!isValidFiniteNumber(effectiveYtdSs) || !isValidFiniteNumber(effectiveYtdMed)) {
    return { error: "YTD wage inputs must be finite numbers." };
  }

  if (
    traditional401k < 0 ||
    roth401k < 0 ||
    section125Hsa < 0 ||
    nonCafeteriaHsa < 0 ||
    postTaxDeductions < 0 ||
    stateTaxAmount < 0 ||
    localTaxAmount < 0 ||
    effectiveYtdSs < 0 ||
    effectiveYtdMed < 0
  ) {
    return { error: "Deductions, taxes, and YTD wages cannot be negative." };
  }

  const totalDeductions = round2(
    traditional401k + roth401k + section125Hsa + nonCafeteriaHsa + postTaxDeductions
  );

  if (totalDeductions > grossPay) {
    return { error: "Total deductions cannot exceed gross pay." };
  }

  if (grossPay === 0) {
    if (extraWithholding || stateTaxAmount || localTaxAmount) return {error: "Withholding cannot be taken from a zero paycheck."};
    return {
      error: null,
      grossPay: 0,
      federalTaxableWages: 0,
      ficaTaxableWages: 0,
      federalWithholding: 0,
      socialSecurity: 0,
      medicare: 0,
      additionalMedicare: 0,
      stateTax: stateTaxKnown ? 0 : null,
      localTax: localTaxKnown ? 0 : null,
      coverage,
      totalTaxes: 0,
      totalDeductions: 0,
      netPay: 0,
    };
  }

  // IRS Pub 15-B: Section 125 / cafeteria HSA / FSA reduces both Federal and FICA wages.
  // Traditional 401(k) reduces Federal income tax wages, NOT FICA wages.
  // Ordinary non-cafeteria HSA payroll contributions do NOT reduce Federal or FICA withholding wages.
  const ficaTaxableWages = Math.max(0, grossPay - section125Hsa);
  const federalTaxableWagesPerPeriod = Math.max(0, grossPay - section125Hsa - traditional401k);

  // IRS Pub 15-T Worksheet 1A
  const annualizedWages = federalTaxableWagesPerPeriod * periods;
  if (!Number.isFinite(annualizedWages + otherIncome)) return {error: "Annualized wages exceed the supported range."};
  const step2Adj = multipleJobs ? 0 : config.worksheet1AAdjustment[filingStatus];
  const adjustedAnnualWage = Math.max(0, annualizedWages + otherIncome - step2Adj - extraDeductions);

  const annualFedTaxBeforeCredits = calculateFederalWithholdingAnnual(
    adjustedAnnualWage,
    filingStatus,
    multipleJobs,
    config
  );
  const annualFedTaxAfterCredits = Math.max(0, annualFedTaxBeforeCredits - annualCredits);
  const federalWithholding = round2(annualFedTaxAfterCredits / periods + extraWithholding);

  // Social Security (6.2% up to wage base)
  const remainingSsCap = Math.max(0, config.socialSecurityWageBase - effectiveYtdSs);
  const ssTaxableThisPeriod = Math.min(ficaTaxableWages, remainingSsCap);
  const socialSecurity = round2(ssTaxableThisPeriod * config.socialSecurityRate);

  // Medicare (1.45% on all FICA wages)
  const medicare = round2(ficaTaxableWages * config.medicareRate);

  // Additional Medicare (0.9% above $200,000 YTD regardless of filing status)
  const newYtdMed = effectiveYtdMed + ficaTaxableWages;
  const addMedTaxable = Math.max(0, newYtdMed - Math.max(effectiveYtdMed, config.additionalMedicareThreshold));
  const additionalMedicare = round2(addMedTaxable * config.additionalMedicareRate);

  const totalTaxes = round2(
    federalWithholding + socialSecurity + medicare + additionalMedicare + stateTaxAmount + localTaxAmount
  );
  const netPay = round2(grossPay - totalTaxes - totalDeductions);

  if (![grossPay, federalWithholding, socialSecurity, medicare, additionalMedicare, totalTaxes, totalDeductions, netPay].every(Number.isFinite) || netPay < 0) {
    return {error: "Invalid calculation or taxes and deductions exceed gross pay."};
  }

  return {
    error: null,
    grossPay: round2(grossPay),
    federalTaxableWages: round2(federalTaxableWagesPerPeriod),
    ficaTaxableWages: round2(ficaTaxableWages),
    federalWithholding,
    socialSecurity,
    medicare,
    additionalMedicare,
    stateTax: stateTaxKnown ? round2(stateTaxAmount) : null,
    localTax: localTaxKnown ? round2(localTaxAmount) : null,
    coverage,
    totalTaxes,
    totalDeductions,
    netPay,
  };
}
