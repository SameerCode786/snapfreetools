import test from "node:test";
import assert from "node:assert/strict";
import { calculatePaycheck } from "../src/features/calculators/financial/paycheck-calculator/utils/paycheckMath.js";

test("1. Zero income returns all zeros", () => {
  const res = calculatePaycheck({ payType: "salary", annualSalary: 0, payFrequency: "biweekly" });
  assert.equal(res.error, null);
  assert.equal(res.grossPay, 0);
  assert.equal(res.netPay, 0);
});

test("2. Unsupported tax year returns error", () => {
  const res = calculatePaycheck({ taxYear: 2020, annualSalary: 60000 });
  assert.ok(res.error);
});

test("3. Negative inputs return error", () => {
  assert.ok(calculatePaycheck({ annualSalary: -5000 }).error);
  assert.ok(calculatePaycheck({ payType: "hourly", hourlyRate: -20, regularHours: 40 }).error);
});

test("4. Traditional 401(k) reduces Federal wages but NOT FICA wages", () => {
  const res = calculatePaycheck({
    payType: "gross",
    directGrossPay: 2000,
    payFrequency: "biweekly",
    traditional401k: 200,
  });
  assert.equal(res.federalTaxableWages, 1800);
  assert.equal(res.ficaTaxableWages, 2000);
  assert.equal(res.socialSecurity, 124); // 2000 * 6.2%
  assert.equal(res.medicare, 29); // 2000 * 1.45%
});

test("5. Roth 401(k) does NOT reduce Federal or FICA wages", () => {
  const res = calculatePaycheck({
    payType: "gross",
    directGrossPay: 2000,
    payFrequency: "biweekly",
    roth401k: 200,
  });
  assert.equal(res.federalTaxableWages, 2000);
  assert.equal(res.ficaTaxableWages, 2000);
});

test("6. Section 125 / HSA reduces BOTH Federal and FICA wages", () => {
  const res = calculatePaycheck({
    payType: "gross",
    directGrossPay: 2000,
    payFrequency: "biweekly",
    section125Hsa: 200,
  });
  assert.equal(res.federalTaxableWages, 1800);
  assert.equal(res.ficaTaxableWages, 1800);
  assert.equal(res.socialSecurity, 111.6); // 1800 * 6.2%
});

test("7. 2026 Social Security wage cap ($184,500) crossing: $184,000 prior + $1,000 = $31.00", () => {
  const res = calculatePaycheck({
    taxYear: 2026,
    payType: "gross",
    directGrossPay: 1000,
    payFrequency: "biweekly",
    ytdSocialSecurityWages: 184000,
  });
  assert.equal(res.socialSecurity, 31); // $500 * 6.2% = $31.00
});

test("8. 2027 Social Security wage cap ($192,300) crossing: $192,000 prior + $1,000 = $18.60", () => {
  const res = calculatePaycheck({
    taxYear: 2027,
    payType: "gross",
    directGrossPay: 1000,
    payFrequency: "biweekly",
    ytdSocialSecurityWages: 192000,
  });
  assert.equal(res.socialSecurity, 18.6); // $300 * 6.2% = $18.60
  assert.ok(res.federalWithholding !== null);
});

test("9. Additional Medicare 0.9%: $199,800 prior + $1,000 = $7.20 regardless of filing status", () => {
  const res = calculatePaycheck({
    taxYear: 2026,
    payType: "gross",
    directGrossPay: 1000,
    payFrequency: "biweekly",
    filingStatus: "married",
    ytdMedicareWages: 199800,
  });
  assert.equal(res.additionalMedicare, 7.2); // $800 * 0.9% = $7.20
});

test("10. Non-cafeteria HSA does NOT reduce Federal or FICA withholding wages, only cash net pay", () => {
  const res = calculatePaycheck({
    taxYear: 2026,
    payType: "gross",
    directGrossPay: 2000,
    payFrequency: "biweekly",
    nonCafeteriaHsa: 200,
  });
  assert.equal(res.federalTaxableWages, 2000);
  assert.equal(res.ficaTaxableWages, 2000);
  assert.equal(res.socialSecurity, 124);
  assert.equal(res.totalDeductions, 200);
});

test("11. 2027 Biweekly Single $62,400 ($2,400 gross) independent Worksheet 1A check", () => {
  const res = calculatePaycheck({
    taxYear: 2027,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
  });
  assert.equal(res.grossPay, 2400);
  assert.equal(res.federalWithholding, 201.54);
  assert.equal(res.socialSecurity, 148.8);
  assert.equal(res.medicare, 34.8);
  assert.equal(res.netPay, 2014.86);
});
