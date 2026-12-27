import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateCaliforniaPaycheck as calc} from '../src/features/calculators/financial/paycheck-calculator/utils/californiaPaycheckMath.js';
// EDD Method B page 9, Tables 20–22 (both years).
// Each row: lower boundary, published base tax, published percentage.
const tables=[
[2026,'single',476,[[0,0,1.1],[924,10.16,2.2],[2188,37.97,4.4],[3454,93.67,6.6],[4796,182.24,8.8],[6060,293.47,10.23],[30956,2840.33,11.33],[37148,3541.88,12.43],[61912,6620.05,13.53],[83334,9518.45,14.63]]],
[2026,'married',476,[[0,0,1.1],[1848,20.33,2.2],[4376,75.95,4.4],[6908,187.36,6.6],[9592,364.50,8.8],[12120,586.96,10.23],[61912,5680.68,11.33],[74296,7083.79,12.43],[83334,8207.21,13.53],[123826,13685.78,14.63]]],
[2026,'hoh',951,[[0,0,1.1],[1848,20.33,2.2],[4378,75.99,4.4],[5644,131.69,6.6],[6984,220.13,8.8],[8250,331.54,10.23],[42100,3794.40,11.33],[50520,4748.39,12.43],[83334,8827.17,13.53],[84202,8944.61,14.63]]],
[2027,'single',492,[[0,0,1.1],[954,10.49,2.2],[2264,39.31,4.4],[3572,96.86,6.6],[4958,188.34,8.8],[6266,303.44,10.23],[32010,2937.05,11.33],[38410,3662.17,12.43],[64018,6845.24,13.53],[83334,9458.69,14.63]]],
[2027,'married',492,[[0,0,1.1],[1908,20.99,2.2],[4528,78.63,4.4],[7144,193.73,6.6],[9916,376.68,8.8],[12532,606.89,10.23],[64020,5874.11,11.33],[76820,7324.35,12.43],[83334,8134.04,13.53],[128036,14182.22,14.63]]],
[2027,'hoh',983,[[0,0,1.1],[1910,21.01,2.2],[4526,78.56,4.4],[5834,136.11,6.6],[7222,227.72,8.8],[8530,342.82,10.23],[43532,3923.52,11.33],[52238,4909.91,12.43],[83334,8775.14,13.53],[86166,9158.31,14.63]]]
];
const base={taxYear:2026,payType:'gross',directGrossPay:5000,payFrequency:'monthly',filingStatus:'single',de4FilingStatus:'single',de4RegularAllowances:0,ytdSocialSecurityWages:0,ytdMedicareWages:0};
const cents=n=>Math.round(n*100+1e-7)/100;
for(const [year,status,std,rows] of tables){
 // All taxable income samples strictly above lower bracket boundary; avoid ambiguous exact-boundary overlap in published rounded tables.
 for(let i=0;i<rows.length;i++){
  const [lower,amount,rate]=rows[i];
  for(const offset of [1,100,500]){
   const taxable=lower+offset;
   const gross=taxable+std;
   const low=year===2026?(status==='hoh'?3149:1575):status==='hoh'?3255:1627;
   if(gross<=low || (rows[i+1]&&taxable>=rows[i+1][0]))continue;
   const expected=cents(amount+(taxable-lower)*rate/100);
   test(`${year} monthly ${status} gross ${gross} expected PIT ${expected}`,()=>assert.equal(calc({...base,taxYear:year,filingStatus:status,de4FilingStatus:status,directGrossPay:gross}).californiaPit,expected));
  }
 }
}
test('2027 official monthly Example C (5 allowances)',()=>assert.equal(calc({...base,taxYear:2027,directGrossPay:5500,filingStatus:'married',de4FilingStatus:'married',de4RegularAllowances:5}).californiaPit,5.97));
test('2026 monthly 2 estimated allowances = $167, not $166',()=>assert.equal(calc({...base,directGrossPay:5000,de4EstimatedDeductions:2}).californiaPit, cents(93.67+(5000-476-167-3454)*.066)));
test('2026 monthly 15 regular allowances = $210.45 credit',()=>assert.equal(calc({...base,directGrossPay:10000,de4RegularAllowances:15}).californiaPit,cents(cents(293.47+(10000-476-6060)*.1023)-210.45)));
test('California totalTaxes includes CA PIT and SDI',()=>{const r=calc(base);assert.equal(r.totalTaxes,cents(r.federalWithholding+r.socialSecurity+r.medicare+r.additionalMedicare+r.californiaPit+r.californiaSdi));});
test('Gross minus total taxes and deductions reconciles to net',()=>{const r=calc(base);assert.equal(r.netPay,cents(r.grossPay-r.totalTaxes-r.totalDeductions));});
test('stateTax aggregate reflects CA PIT and SDI',()=>{const r=calc(base);assert.equal(r.stateTax,cents(r.californiaPit+r.californiaSdi));});
for(const [key,value] of [['de4RegularAllowances',-1],['de4RegularAllowances',1.5],['de4RegularAllowances','abc'],['de4EstimatedDeductions',Infinity],['de4ExtraWithholding','abc'],['de4ExtraWithholding',-1],['de4FilingStatus','unknown']]){
test(`reject invalid ${key}=${value}`,()=>assert.ok(calc({...base,[key]:value}).error));}
test('reject CA extra withholding greater than paycheck',()=>assert.ok(calc({...base,de4ExtraWithholding:6000}).error));
test('reject CA extra withholding on zero gross',()=>assert.ok(calc({...base,directGrossPay:0,de4ExtraWithholding:5}).error));
test('default tax year consistent with base engine',()=>{const {taxYear,...input}=base;assert.equal(calc(input).error,null);});
test('missing DE4 defaults independent of federal filing (single zero)',()=>{const {de4FilingStatus,de4RegularAllowances,...input}=base;assert.equal(calc({...input,filingStatus:'married'}).californiaPit,calc(base).californiaPit);});
