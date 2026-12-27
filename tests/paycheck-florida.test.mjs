import test from "node:test";
import assert from "node:assert/strict";
import { calculatePaycheck } from "../src/features/calculators/financial/paycheck-calculator/utils/paycheckMath.js";
import { getStatePayrollConfig } from "../src/features/calculators/financial/paycheck-calculator/constants/stateConfigs.js";

test("Florida state config: $0 state and local income tax", () => {
  const fl = getStatePayrollConfig("florida");
  assert.ok(fl);
  assert.equal(fl.code, "FL");
  assert.equal(fl.hasStateIncomeTax, false);
  assert.equal(fl.hasLocalIncomeTax, false);
  assert.equal(fl.defaultStateTax, "0");
  assert.equal(fl.defaultLocalTax, "0");
});

test("Florida 2027 salary biweekly ($62,400): federal + FICA only, $0 state/local", () => {
  const res = calculatePaycheck({
    taxYear: 2027,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
    multipleJobs: false,
    manualStateTax: 0,
    manualLocalTax: 0,
  });
  assert.equal(res.error, null);
  assert.equal(res.grossPay, 2400);
  assert.equal(res.federalWithholding, 201.54);
  assert.equal(res.socialSecurity, 148.8);
  assert.equal(res.medicare, 34.8);
  assert.equal(res.stateTax, 0);
  assert.equal(res.localTax, 0);
  assert.equal(res.netPay, 2014.86);
});

test("Florida 2026 hourly with overtime: $30/hr, 80 reg + 10 OT biweekly", () => {
  const res = calculatePaycheck({
    taxYear: 2026,
    payType: "hourly",
    hourlyRate: 30,
    regularHours: 80,
    overtimeHours: 10,
    payFrequency: "biweekly",
    filingStatus: "single",
    manualStateTax: 0,
    manualLocalTax: 0,
  });
  assert.equal(res.error, null);
  assert.equal(res.grossPay, 2850);
  assert.equal(res.stateTax, 0);
  assert.equal(res.localTax, 0);
  assert.ok(res.netPay > 0 && res.netPay < res.grossPay);
});

test("Florida 2026 YTD Social Security cap ($184,500) & Additional Medicare", () => {
  const res = calculatePaycheck({
    taxYear: 2026,
    payType: "gross",
    directGrossPay: 5000,
    payFrequency: "biweekly",
    filingStatus: "single",
    ytdSocialSecurityWages: 184500,
    ytdMedicareWages: 200000,
    manualStateTax: 0,
    manualLocalTax: 0,
  });
  assert.equal(res.error, null);
  assert.equal(res.socialSecurity, 0);
  assert.equal(res.additionalMedicare, 45); // 0.9% of $5,000
});

test("Florida Traditional 401(k) vs Roth 401(k) & Section 125 HSA", () => {
  const base = calculatePaycheck({
    taxYear: 2027,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
    manualStateTax: 0,
    manualLocalTax: 0,
  });
  const withTrad = calculatePaycheck({
    taxYear: 2027,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
    traditional401k: 200,
    manualStateTax: 0,
    manualLocalTax: 0,
  });
  const withHsa = calculatePaycheck({
    taxYear: 2027,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
    section125Hsa: 200,
    manualStateTax: 0,
    manualLocalTax: 0,
  });
  assert.ok(withTrad.federalWithholding < base.federalWithholding);
  assert.equal(withTrad.socialSecurity, base.socialSecurity);
  assert.ok(withHsa.federalWithholding < base.federalWithholding);
  assert.ok(withHsa.socialSecurity < base.socialSecurity);
});
