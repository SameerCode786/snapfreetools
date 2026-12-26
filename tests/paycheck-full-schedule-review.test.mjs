import test from 'node:test';
import assert from 'node:assert/strict';
import {reference} from './irs-reference.mjs';
import {TAX_YEAR_CONFIGS} from '../src/features/calculators/financial/paycheck-calculator/constants/taxTables.js';
import {calculatePaycheck, calculateFederalWithholdingAnnual} from '../src/features/calculators/financial/paycheck-calculator/utils/paycheckMath.js';
const round = n => Math.round((n + Number.EPSILON)*100)/100;
for(const [year, schedules] of Object.entries(reference)){
 const config=TAX_YEAR_CONFIGS[year];
 for(const [type, statuses] of Object.entries(schedules)){
  const multipleJobs=type==='step2Schedules';
  for(const [status, rows] of Object.entries(statuses)){
   for(const [i,[min,base,rate]] of rows.entries()){
    const max=rows[i+1]?.[0]??Infinity;
    test(`Table ${year} ${type} ${status} row ${i+1}`,()=>{
      assert.deepEqual(config[type][status][i],{min,max,base,rate:rate/100});
    });
    // Just above threshold, interior, just below next; exact threshold included.
    for(const [label, x] of [['lower',min],['above',min+.01],['interior',Number.isFinite(max)?(min+max)/2:min+50000],['upper-minus-cent',Number.isFinite(max)?max-.01:min+100000]]){
     test(`Annual ${year} ${type} ${status} row ${i+1} ${label}`,()=>{
      const expected=base+(x-min)*rate/100;
      const actual=calculateFederalWithholdingAnnual(x,status,multipleJobs,config);
      assert.ok(Math.abs(actual-expected)<1e-7,`expected ${expected}, got ${actual}`);
     });
    }
   }
  }
 }
}
for(const [name,input,expected] of [
 ['2027 HoH checked', {taxYear:2027,annualSalary:62400,filingStatus:'hoh',multipleJobs:true},281.58],
 ['2027 Single mid-high income', {taxYear:2027,payType:'gross',directGrossPay:5769.23},round((18549+(5769.23*26-8600-117125)*.24)/26)],
 ['2026 Single high income checked', {taxYear:2026,payType:'gross',directGrossPay:15384.62,multipleJobs:true},round((96489.63+(15384.62*26-328350)*.37)/26)],
]){
 test(name,()=>assert.equal(calculatePaycheck(input).federalWithholding,expected));
}
for(const [name,input] of [
 ['string checkbox', {multipleJobs:'false'}],
 ['unsupported year property', {taxYear:'constructor'}],
 ['unsupported frequency property',{payFrequency:'constructor'}],
 ['overflow in gross',{payType:'hourly',hourlyRate:1e308,regularHours:50}],
 ['taxes exceed wages',{manualStateTax:3000}],
]){
 test(name,()=>assert.ok(calculatePaycheck({annualSalary:62400,...input}).error));
}
