import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateCaliforniaPaycheck as calc} from '../src/features/calculators/financial/paycheck-calculator/utils/californiaPaycheckMath.js';
import {CALIFORNIA_TAX_CONFIG as configs} from '../src/features/calculators/financial/paycheck-calculator/constants/californiaTaxTables.js';
// Independent numeric transcription from EDD Method B pp. 9–10, Tables 17–19, 23–28 for both years.
// Columns: year, frequency, status, standard deduction, low income cutoff, lower thresholds, base amounts.
const rows=[
[2026,'weekly','single',110,363,[0,213,505,797,1107,1399,7144,8573,14288,19231],[0,2.34,8.76,21.61,42.07,67.77,655.48,817.39,1527.76,2196.55]],
[2026,'weekly','married',110,363,[0,426,1010,1594,2214,2798,14288,17146,19231,28575],[0,4.69,17.54,43.24,84.16,135.55,1310.98,1634.79,1893.96,3158.20]],
[2026,'weekly','hoh',219,727,[0,426,1010,1302,1612,1904,9716,11659,19231,19431],[0,4.69,17.54,30.39,50.85,76.55,875.72,1095.86,2037.06,2064.12]],
[2026,'biweekly','single',219,727,[0,426,1010,1594,2214,2798,14288,17146,28576,38462],[0,4.69,17.54,43.24,84.16,135.55,1310.98,1634.79,3055.54,4393.12]],
[2026,'biweekly','married',219,727,[0,852,2020,3188,4428,5596,28576,34292,38462,57150],[0,9.37,35.07,86.46,168.30,271.08,2621.93,3269.55,3787.88,6316.37]],
[2026,'biweekly','hoh',439,1454,[0,852,2020,2604,3224,3808,19432,23318,38462,38862],[0,9.37,35.07,60.77,101.69,153.08,1751.42,2191.70,4074.10,4128.22]],
[2026,'semimonthly','single',238,787,[0,462,1094,1727,2398,3030,15478,18574,30956,41667],[0,5.08,18.98,46.83,91.12,146.74,1420.17,1770.95,3310.03,4759.23]],
[2026,'semimonthly','married',238,787,[0,924,2188,3454,4796,6060,30956,37148,41667,61913],[0,10.16,37.97,93.67,182.24,293.47,2840.33,3541.88,4103.59,6842.87]],
[2026,'semimonthly','hoh',476,1575,[0,924,2189,2822,3492,4125,21050,25260,41667,42101],[0,10.16,37.99,65.84,110.06,165.76,1897.19,2374.18,4413.57,4472.29]],
[2027,'weekly','single',113,376,[0,220,522,824,1144,1446,7387,8864,14773,19231],[0,2.42,9.06,22.35,43.47,70.05,677.81,845.15,1579.64,2182.81]],
[2027,'weekly','married',113,376,[0,440,1044,1648,2288,2892,14774,17728,19231,29547],[0,4.84,18.13,44.71,86.95,140.10,1355.63,1690.32,1877.14,3272.89]],
[2027,'weekly','hoh',227,751,[0,441,1045,1347,1666,1968,10046,12055,19231,19885],[0,4.85,18.14,31.43,52.48,79.06,905.44,1133.06,2025.04,2113.53]],
[2027,'biweekly','single',227,751,[0,440,1044,1648,2288,2892,14774,17728,29546,38462],[0,4.84,18.13,44.71,86.95,140.10,1355.63,1690.32,3159.30,4365.63]],
[2027,'biweekly','married',227,751,[0,880,2088,3296,4576,5784,29548,35456,38462,59094],[0,9.68,36.26,89.41,173.89,280.19,2711.25,3380.63,3754.28,6545.79]],
[2027,'biweekly','hoh',454,1502,[0,882,2090,2694,3332,3936,20092,24110,38462,39770],[0,9.70,36.28,62.86,104.97,158.12,1810.88,2266.12,4050.07,4227.04]],
[2027,'semimonthly','single',246,814,[0,477,1132,1786,2479,3133,16005,19205,32009,41667],[0,5.25,19.66,48.44,94.18,151.73,1468.54,1831.10,3422.64,4729.37]],
[2027,'semimonthly','married',246,814,[0,954,2264,3572,4958,6266,32010,38410,41667,64018],[0,10.49,39.31,96.86,188.34,303.44,2937.05,3662.17,4067.02,7091.11]],
[2027,'semimonthly','hoh',492,1627,[0,955,2263,2917,3611,4265,21766,26119,41667,43083],[0,10.51,39.29,68.07,113.87,171.42,1961.77,2454.96,4387.58,4579.16]]
];
const rateBps=[110,220,440,660,880,1023,1133,1243,1353,1463];
const base={taxYear:2026,payType:'gross',directGrossPay:2400,payFrequency:'biweekly',filingStatus:'single',de4FilingStatus:'single',de4RegularAllowances:0,ytdSocialSecurityWages:0,ytdMedicareWages:0};
for(const [year,freq,status,std,low,bounds,amounts] of rows){
 const input={...base,taxYear:year,payFrequency:freq,filingStatus:status,de4FilingStatus:status};
 test(`official table ${year} ${freq} ${status}`,()=>{
  const expected=bounds.map((over,i)=>({over,notOver:bounds[i+1]??Infinity,baseTax:amounts[i],rate:rateBps[i]/10000}));
  assert.deepEqual(configs[year].periodSchedules[freq][status],expected);
 });
 test(`low income ${year} ${freq} ${status}`,()=>assert.equal(calc({...input,directGrossPay:low}).californiaPit,0));
 for(let i=0;i<bounds.length;i++){
  // A quarter-dollar over each lower boundary, and one cent below the next upper boundary.
  const points=[bounds[i]+.25,(bounds[i+1]??(bounds[i]+1000))-.01];
  for (const taxable of points){
   const gross=taxable+std;
   if(gross<=low)continue;
   const offsetCents=Math.round((taxable-bounds[i])*100);
   const expected=(Math.round(amounts[i]*100)+Math.floor((offsetCents*rateBps[i]+5000)/10000))/100;
   test(`PIT ${year} ${freq} ${status} gross ${gross}`,()=>assert.equal(calc({...input,directGrossPay:gross}).californiaPit,expected));
  }
 }
}
for(const year of [2026,2027]){
 const rate=year===2026?.013:.014;
 test(`EDD DE231TP HSA under Section 125 is subject to SDI, ${year}`,()=>{
  const r=calc({...base,taxYear:year,section125Hsa:200});
  assert.equal(r.sdiWagesPerPeriod,2400);
  assert.equal(r.californiaSdi,Math.round(2400*rate*100)/100);
 });
 test(`ordinary employee traditional 401k does not reduce SDI ${year}`,()=>{
  const r=calc({...base,taxYear:year,traditional401k:200});
  assert.equal(r.sdiWagesPerPeriod,2400);
 });
}
for(const field of ['de4RegularAllowances','de4EstimatedDeductions','de4ExtraWithholding']){
 for(const value of [true,[],[2],{},'  ']){
  test(`reject malformed ${field} ${JSON.stringify(value)}`,()=>assert.ok(calc({...base,[field]:value}).error));
 }
}
