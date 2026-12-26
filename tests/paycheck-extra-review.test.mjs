import test from 'node:test';
import assert from 'node:assert/strict';
import {calculatePaycheck as c} from '../src/features/calculators/financial/paycheck-calculator/utils/paycheckMath.js';
const base={taxYear:2027,annualSalary:62400,payFrequency:'biweekly',filingStatus:'single',ytdSocialSecurityWages:0,ytdMedicareWages:0,manualStateTax:0,manualLocalTax:0};
for(const [name,changes,expected] of [
 ['traditional 401k',{traditional401k:100},{federalWithholding:189.54,socialSecurity:148.8,medicare:34.8,netPay:1926.86}],
 ['Roth 401k',{roth401k:100},{federalWithholding:201.54,socialSecurity:148.8,medicare:34.8,netPay:1914.86}],
 ['cafeteria HSA',{section125Hsa:100},{federalWithholding:189.54,socialSecurity:142.6,medicare:33.35,netPay:1934.51}],
 ['ordinary HSA',{nonCafeteriaHsa:100},{federalWithholding:201.54,socialSecurity:148.8,medicare:34.8,netPay:1914.86}],
 ['2027 SS threshold',{payType:'gross',directGrossPay:1000,ytdSocialSecurityWages:192000},{socialSecurity:18.6}],
 ['Medicare threshold',{payType:'gross',directGrossPay:1000,ytdMedicareWages:199800},{additionalMedicare:7.2,medicare:14.5}],
 ['both caps already exceeded',{ytdSocialSecurityWages:200000,ytdMedicareWages:200000},{socialSecurity:0,additionalMedicare:21.6}],
 ['manual state/local',{manualStateTax:100,manualLocalTax:20},{netPay:1894.86}],
]) test(name,()=>{const r=c({...base,...changes});assert.equal(r.error,null);for(const [k,v] of Object.entries(expected))assert.equal(r[k],v,k)});
test('missing taxes and YTD flag incomplete',()=>{const r=c({taxYear:2027,annualSalary:62400});assert.equal(r.stateTax,null);assert.equal(r.localTax,null);assert.equal(r.coverage.isCompleteEstimate,false);assert.equal(r.coverage.ssYtdKnown,false);assert.equal(r.coverage.medYtdKnown,false)});
test('explicit zero inputs confirmed',()=>assert.equal(c(base).coverage.isCompleteEstimate,true));
test('zero paycheck with extra withholding rejected',()=>assert.ok(c({...base,annualSalary:0,extraWithholding:20}).error));
test('cent-level result reconciliation',()=>{const r=c({...base,annualSalary:61789.13});assert.equal(Math.round((r.grossPay-r.totalTaxes-r.totalDeductions-r.netPay)*100),0)});
