// Put in the SnapFreeTools tests/ directory.
// IRS Publication 15-T, section 1, Worksheet 1A and automated payroll tables.
// 2026: https://www.irs.gov/pub/irs-prior/p15t--2026.pdf (printed pp. 10, 12)
// 2027: https://www.irs.gov/publications/p15t (2027 edition, section 1)
// Fixtures independently evaluated at $62,400 annual taxable wages,
// modern W-4, no credits or adjustments unless specified.
import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatePaycheck } from '../src/features/calculators/financial/paycheck-calculator/utils/paycheckMath.js';

const cents = x => Math.round((x + Number.EPSILON) * 100) / 100;
const base = { payType: 'salary', annualSalary: 62400, ytdSocialSecurityWages: 0, ytdMedicareWages: 0, manualStateTax: 0, manualLocalTax: 0 };
// Each row: year, filing status, W-4 Step 2(c), annual withholding dollars.
// Standard adjustment for unchecked Step 2: $8,600 single/HOH; $12,900 joint.
// Checked Step 2: $0 adjustment and dedicated IRS checkbox schedule.
const annual = [
  [2026, 'single', false, 1240 + (53800 - 19900) * .12],
  [2026, 'married', false, 2480 + (49500 - 44100) * .12],
  [2026, 'hoh', false, 1770 + (53800 - 33250) * .12],
  [2026, 'single', true, 8983 + (62400 - 60900) * .24],
  [2026, 'married', true, 1240 + (62400 - 28500) * .12],
  [2026, 'hoh', true, 3870 + (62400 - 45800) * .22],
  [2027, 'single', false, 1280 + (53800 - 20800) * .12],
  [2027, 'married', false, 2560 + (49500 - 45900) * .12],
  [2027, 'hoh', false, 1825 + (53800 - 34575) * .12],
  [2027, 'single', true, 2993.5 + (62400 - 34313) * .22],
  [2027, 'married', true, 1280 + (62400 - 29400) * .12],
  [2027, 'hoh', true, 3996.5 + (62400 - 47288) * .22],
];
for (const [taxYear, filingStatus, multipleJobs, expectedAnnual] of annual) {
  for (const [payFrequency, periods] of Object.entries({weekly:52, biweekly:26, semimonthly:24, monthly:12})) {
    test(`IRS ${taxYear} ${filingStatus} Step2=${multipleJobs} ${payFrequency}`, () => {
      const actual = calculatePaycheck({...base,taxYear,filingStatus,multipleJobs,payFrequency});
      const gross = 62400 / periods;
      const federal = cents(expectedAnnual / periods);
      assert.equal(actual.grossPay, gross);
      assert.equal(actual.federalWithholding, federal);
      assert.equal(actual.socialSecurity, cents(gross * .062));
      assert.equal(actual.medicare, cents(gross * .0145));
      assert.equal(actual.netPay, cents(gross - federal - cents(gross * .062) - cents(gross * .0145)));
    });
  }
}
const w4 = { ...base, taxYear: 2027, filingStatus: 'single', payFrequency: 'biweekly' };
for (const [name, changes, expected] of [
  ['Step 3 annual credit', {annualCredits: 520}, 181.54],
  ['Step 4(a) annual other income', {otherIncome: 2600}, 213.54],
  ['Step 4(b) annual deduction', {extraDeductions: 2600}, 189.54],
  ['Step 4(c) extra per check', {extraWithholding: 20}, 221.54],
  ['Step 3 floor, Step 4(c) added afterward', {annualCredits: 999999, extraWithholding: 20}, 20],
]) {
  test(name, () => assert.equal(calculatePaycheck({...w4,...changes}).federalWithholding,expected));
}

// Input validation acceptance tests. Reject malformed and impossible inputs
// instead of reporting a successful NaN, silent fallback or negative gross.
for (const [name, changes] of [
  ['invalid salary text', {annualSalary:'invalid'}],
  ['non-finite salary', {annualSalary:Infinity}],
  ['invalid filing status', {filingStatus:'invalid'}],
  ['negative credits', {annualCredits:-100}],
  ['negative extra withholding', {extraWithholding:-1}],
  ['deductions exceed gross', {payType:'gross',directGrossPay:100,traditional401k:200}],
  ['negative overtime multiplier', {payType:'hourly',hourlyRate:20,overtimeHours:2,overtimeMultiplier:-1}],
]) {
  test(name, () => assert.ok(calculatePaycheck({...w4,...changes}).error));
}
