import test from "node:test";
import assert from "node:assert/strict";
import { calculateCaliforniaPaycheck } from "../src/features/calculators/financial/paycheck-calculator/utils/californiaPaycheckMath.js";
import { getStatePayrollConfig } from "../src/features/calculators/financial/paycheck-calculator/constants/stateConfigs.js";

test("California state config is registered", () => {
  const ca = getStatePayrollConfig("california");
  assert.ok(ca);
  assert.equal(ca.code, "CA");
  assert.equal(ca.hasStateIncomeTax, true);
  assert.equal(ca.hasSdi, true);
});

test("Official 2026 EDD Method B, page 2, Example B: Biweekly $1,600 Married (2 reg + 1 est) = $2.38", () => {
  const res = calculateCaliforniaPaycheck({
    taxYear: 2026,
    payType: "gross",
    directGrossPay: 1600,
    payFrequency: "biweekly",
    filingStatus: "married",
    de4FilingStatus: "married",
    de4RegularAllowances: 2,
    de4EstimatedDeductions: 1,
    de4ExtraWithholding: 0,
  });
  assert.equal(res.error, null);
  assert.equal(res.californiaPitSupported, true);
  assert.equal(res.californiaPit, 2.38);
  assert.equal(res.californiaSdi, 20.8); // 1.3% of $1,600
});

test("Official 2027 EDD Method B, page 2, Example B: Biweekly $1,600 Married (2 reg + 1 est) = $1.33", () => {
  const res = calculateCaliforniaPaycheck({
    taxYear: 2027,
    payType: "gross",
    directGrossPay: 1600,
    payFrequency: "biweekly",
    filingStatus: "married",
    de4FilingStatus: "married",
    de4RegularAllowances: 2,
    de4EstimatedDeductions: 1,
    de4ExtraWithholding: 0,
  });
  assert.equal(res.error, null);
  assert.equal(res.californiaPitSupported, true);
  assert.equal(res.californiaPit, 1.33);
  assert.equal(res.californiaSdi, 22.4); // 1.4% of $1,600
});

test("2026 California Low-Income Exemption ($727 Biweekly Single) yields $0 CA PIT", () => {
  const res = calculateCaliforniaPaycheck({
    taxYear: 2026,
    payType: "gross",
    directGrossPay: 727,
    payFrequency: "biweekly",
    filingStatus: "single",
    de4RegularAllowances: 0,
  });
  assert.equal(res.error, null);
  assert.equal(res.californiaPit, 0);
  assert.equal(res.californiaSdi, 9.45);
});

test("2026 California SDI has NO wage cap on high earner ($260,000 / $10,000 biweekly)", () => {
  const res = calculateCaliforniaPaycheck({
    taxYear: 2026,
    payType: "salary",
    annualSalary: 260000,
    payFrequency: "biweekly",
    filingStatus: "single",
    de4RegularAllowances: 1,
  });
  assert.equal(res.error, null);
  assert.equal(res.grossPay, 10000);
  assert.equal(res.californiaSdi, 130); // 1.3% of $10,000
});

test("2026 California HSA non-conformity: Section 125 HSA reduces Federal/FICA but NOT CA PIT or SDI", () => {
  const base = calculateCaliforniaPaycheck({
    taxYear: 2026,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
    de4RegularAllowances: 1,
  });
  const withHsa = calculateCaliforniaPaycheck({
    taxYear: 2026,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
    de4RegularAllowances: 1,
    section125Hsa: 200,
  });
  assert.ok(withHsa.federalWithholding < base.federalWithholding);
  assert.equal(withHsa.californiaSdi, base.californiaSdi);
  assert.equal(withHsa.californiaPit, base.californiaPit);
});

test("2026 California Traditional 401(k) reduces BOTH Federal and CA PIT", () => {
  const base = calculateCaliforniaPaycheck({
    taxYear: 2026,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
    de4RegularAllowances: 1,
  });
  const with401k = calculateCaliforniaPaycheck({
    taxYear: 2026,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
    de4RegularAllowances: 1,
    traditional401k: 200,
  });
  assert.ok(with401k.federalWithholding < base.federalWithholding);
  assert.ok(with401k.californiaPit < base.californiaPit);
});

test("Unsupported tax year (2025) returns error", () => {
  const res = calculateCaliforniaPaycheck({
    taxYear: 2025,
    payType: "salary",
    annualSalary: 62400,
    payFrequency: "biweekly",
    filingStatus: "single",
  });
  assert.ok(res.error);
});
