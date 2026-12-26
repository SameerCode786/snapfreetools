import test from "node:test";
import assert from "node:assert/strict";
import { calculatePaycheck } from "../src/features/calculators/financial/paycheck-calculator/utils/paycheckMath.js";
import { getStatePayrollConfig } from "../src/features/calculators/financial/paycheck-calculator/constants/stateConfigs.js";

test("Texas state config: $0 state and local income tax", () => {
  const tx = getStatePayrollConfig("texas");
  assert.ok(tx);
  assert.equal(tx.code, "TX");
  assert.equal(tx.hasStateIncomeTax, false);
  assert.equal(tx.hasLocalIncomeTax, false);
  assert.equal(tx.defaultStateTax, "0");
  assert.equal(tx.defaultLocalTax, "0");
});

test("Texas 2027 salary biweekly ($62,400): federal + FICA only, $0 state/local", () => {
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

test("Texas 2026 hourly with overtime: $30/hr, 80 reg + 10 OT biweekly", () => {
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
  assert.equal(res.grossPay, 2850); // 2400 + 450
  assert.equal(res.stateTax, 0);
  assert.equal(res.localTax, 0);
  assert.ok(res.netPay > 0 && res.netPay < res.grossPay);
});

test("Texas 2026 YTD Social Security cap ($184,500)", () => {
  const res = calculatePaycheck({
    taxYear: 2026,
    payType: "gross",
    directGrossPay: 5000,
    payFrequency: "biweekly",
    filingStatus: "single",
    ytdSocialSecurityWages: 184500,
    manualStateTax: 0,
    manualLocalTax: 0,
  });
  assert.equal(res.error, null);
  assert.equal(res.socialSecurity, 0);
});

test("Texas 2027 pre-tax 401(k) reduces federal withholding but not FICA", () => {
  const base = calculatePaycheck({
    taxYear: 2027,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
    manualStateTax: 0,
    manualLocalTax: 0,
  });
  const with401k = calculatePaycheck({
    taxYear: 2027,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
    traditional401k: 200,
    manualStateTax: 0,
    manualLocalTax: 0,
  });
  assert.ok(with401k.federalWithholding < base.federalWithholding);
  assert.equal(with401k.socialSecurity, base.socialSecurity);
  assert.equal(with401k.medicare, base.medicare);
});

test("Unsupported tax year returns clear error", () => {
  const res = calculatePaycheck({
    taxYear: 2025,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
  });
  assert.ok(res.error);
});
