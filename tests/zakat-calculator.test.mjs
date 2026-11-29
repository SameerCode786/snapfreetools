import test from "node:test";
import assert from "node:assert/strict";
import { calculateZakat } from "../src/features/calculators/financial/zakat-calculator/utils/calculations.js";
import { ZAKAT_CONFIG } from "../src/features/calculators/financial/zakat-calculator/constants/zakatConfig.js";

const DEFAULT_RATES = {
  gold24kRate: String(ZAKAT_CONFIG.defaultGold24kPerTola),
  silverRate: String(ZAKAT_CONFIG.defaultSilverPerTola)
};

test("1. 5 tola 24K gold + 20 tola silver -> 50,905", () => {
  const res = calculateZakat({
    ...DEFAULT_RATES,
    goldAmount: "5",
    goldUnit: "tola",
    goldKarat: 24,
    silverAmount: "20",
    silverUnit: "tola",
    nisabMode: "auto"
  });
  assert.equal(res.hasResult, true);
  assert.equal(res.eligible, true);
  assert.match(res.nisabBasis, /Silver/);
  assert.equal(Math.round(res.zakatPayable), 50905);
});

test("2. Cash 100,000 -> 0 (below silver nisab)", () => {
  const res = calculateZakat({
    ...DEFAULT_RATES,
    cash: "100000",
    nisabMode: "auto"
  });
  assert.equal(res.hasResult, true);
  assert.equal(res.eligible, false);
  assert.equal(Math.round(res.zakatPayable), 0);
});

test("3. Cash 1,000,000 -> 25,000", () => {
  const res = calculateZakat({
    ...DEFAULT_RATES,
    cash: "1000000",
    nisabMode: "auto"
  });
  assert.equal(res.hasResult, true);
  assert.equal(res.eligible, true);
  assert.equal(Math.round(res.zakatPayable), 25000);
});

test("4. 1 tola 24K gold only -> 0 (below gold nisab)", () => {
  const res = calculateZakat({
    ...DEFAULT_RATES,
    goldAmount: "1",
    goldUnit: "tola",
    goldKarat: 24,
    nisabMode: "auto"
  });
  assert.equal(res.hasResult, true);
  assert.equal(res.eligible, false);
  assert.match(res.nisabBasis, /Gold/);
  assert.equal(Math.round(res.zakatPayable), 0);
});

test("5. 7.5 tola 24K gold only -> 72,719", () => {
  const res = calculateZakat({
    ...DEFAULT_RATES,
    goldAmount: "7.5",
    goldUnit: "tola",
    goldKarat: 24,
    nisabMode: "auto"
  });
  assert.equal(res.hasResult, true);
  assert.equal(res.eligible, true);
  assert.match(res.nisabBasis, /Gold/);
  assert.equal(Math.round(res.zakatPayable), 72719);
});

test("6. Cash 300,000, debts 100,000 -> 0 (net 200,000 < silver nisab)", () => {
  const res = calculateZakat({
    ...DEFAULT_RATES,
    cash: "300000",
    debtsDue: "100000",
    nisabMode: "auto"
  });
  assert.equal(res.hasResult, true);
  assert.equal(res.eligible, false);
  assert.equal(Math.round(res.zakatPayable), 0);
});

test("7. Cash 254,677.50 -> 6,367 (exact silver nisab boundary)", () => {
  const res = calculateZakat({
    ...DEFAULT_RATES,
    cash: "254677.50",
    nisabMode: "auto"
  });
  assert.equal(res.hasResult, true);
  assert.equal(res.eligible, true);
  assert.equal(Math.round(res.zakatPayable), 6367);
});

test("8. Cash 50,000, debts 80,000 -> 0 (net wealth floored at 0)", () => {
  const res = calculateZakat({
    ...DEFAULT_RATES,
    cash: "50000",
    debtsDue: "80000",
    nisabMode: "auto"
  });
  assert.equal(res.hasResult, true);
  assert.equal(res.netWealth, 0);
  assert.equal(res.eligible, false);
  assert.equal(Math.round(res.zakatPayable), 0);
});

test("9. Missing or 0 silver rate blocks result when Silver or Auto (non-gold-only) applies", () => {
  for (const badRate of ["", "0"]) {
    const res = calculateZakat({
      gold24kRate: DEFAULT_RATES.gold24kRate,
      silverRate: badRate,
      cash: "500000",
      nisabMode: "auto"
    });
    assert.equal(res.hasResult, false);
    assert.ok(res.errors.silverRate);
    assert.equal(res.eligible, null);
    assert.equal(res.zakatPayable, null);
  }
});

test("10. Missing or 0 gold rate blocks result when gold is entered or Gold nisab applies", () => {
  const resGoldEntered = calculateZakat({
    gold24kRate: "0",
    silverRate: DEFAULT_RATES.silverRate,
    goldAmount: "2",
    nisabMode: "auto"
  });
  assert.equal(resGoldEntered.hasResult, false);
  assert.ok(resGoldEntered.errors.gold24kRate);
  assert.equal(resGoldEntered.zakatPayable, null);

  const resGoldNisab = calculateZakat({
    gold24kRate: "",
    silverRate: DEFAULT_RATES.silverRate,
    cash: "3000000",
    nisabMode: "gold"
  });
  assert.equal(resGoldNisab.hasResult, false);
  assert.ok(resGoldNisab.errors.gold24kRate);
  assert.equal(resGoldNisab.eligible, null);
});

test("11. Gram input at exactly 87.48 g (gold) and 612.36 g (silver)", () => {
  const resGold = calculateZakat({
    ...DEFAULT_RATES,
    goldAmount: "87.48",
    goldUnit: "gram",
    goldKarat: 24,
    nisabMode: "auto"
  });
  assert.equal(resGold.hasResult, true);
  assert.equal(resGold.eligible, true);
  assert.equal(Math.round(resGold.zakatPayable), 72719);

  const resSilver = calculateZakat({
    ...DEFAULT_RATES,
    silverAmount: "612.36",
    silverUnit: "gram",
    nisabMode: "auto"
  });
  assert.equal(resSilver.hasResult, true);
  assert.equal(resSilver.eligible, true);
  assert.equal(Math.round(resSilver.zakatPayable), 6367);
});

test("12. Gold-only with debts reduces effective tola below 7.5", () => {
  const res = calculateZakat({
    ...DEFAULT_RATES,
    goldAmount: "8",
    goldUnit: "tola",
    goldKarat: 24,
    debtsDue: "300000",
    nisabMode: "auto"
  });
  assert.equal(res.hasResult, true);
  assert.equal(res.eligible, false);
  assert.equal(Math.round(res.zakatPayable), 0);
});

test("13. 22K gold-only valuation, nisab label/value, and Auto gold-only eligibility", () => {
  const res = calculateZakat({
    ...DEFAULT_RATES,
    goldAmount: "8",
    goldUnit: "tola",
    goldKarat: 22,
    nisabMode: "auto"
  });
  // 8 * 387836 * (22/24) = 2,844,130.67 -> 8 tola >= 7.5 tola -> eligible
  assert.equal(res.hasResult, true);
  assert.equal(res.eligible, true);
  assert.equal(res.nisabBasis, "Gold, 7.5 tola by weight");
  assert.equal(Math.round(res.nisabThreshold), Math.round(7.5 * 387836 * (22 / 24)));
  assert.equal(Math.round(res.zakatPayable), Math.round(8 * 387836 * (22 / 24) * 0.025));

  const res7 = calculateZakat({
    ...DEFAULT_RATES,
    goldAmount: "7",
    goldUnit: "tola",
    goldKarat: 22,
    nisabMode: "auto"
  });
  assert.equal(res7.eligible, false);
  assert.equal(res7.nisabBasis, "Gold, 7.5 tola by weight");
});

test("14. Comma-formatted inputs (1,000,000 and 10,00,000)", () => {
  const resIntl = calculateZakat({
    ...DEFAULT_RATES,
    cash: "1,000,000",
    nisabMode: "auto"
  });
  assert.equal(resIntl.hasResult, true);
  assert.equal(Math.round(resIntl.zakatPayable), 25000);

  const resSouthAsian = calculateZakat({
    ...DEFAULT_RATES,
    bank: "10,00,000",
    nisabMode: "auto"
  });
  assert.equal(resSouthAsian.hasResult, true);
  assert.equal(Math.round(resSouthAsian.zakatPayable), 25000);
});

test("15. Negative input returns readable field error and no result", () => {
  const res = calculateZakat({
    ...DEFAULT_RATES,
    foreignCurrency: "-500",
    nisabMode: "auto"
  });
  assert.equal(res.hasResult, false);
  assert.equal(res.errors.foreignCurrency, "Foreign currency cannot be negative.");
  assert.equal(res.zakatPayable, null);
  assert.equal(res.eligible, null);
});
