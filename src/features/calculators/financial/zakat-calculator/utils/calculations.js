import { ZAKAT_CONFIG } from "../constants/zakatConfig.js";

/**
 * Parses a numeric string allowing optional commas (e.g. "1,000,000" or "10,00,000").
 * Empty / whitespace-only strings return { value: 0, isEmpty: true, error: null }.
 * Negative or malformed values return { value: NaN, isEmpty: false, error: "..." }.
 */
export function parseNumericInput(raw, fieldLabel = "Value") {
  if (raw === null || raw === undefined) {
    return { value: 0, isEmpty: true, error: null };
  }
  const str = String(raw).trim();
  if (str === "") {
    return { value: 0, isEmpty: true, error: null };
  }

  const cleaned = str.replace(/,/g, "").replace(/\s+/g, "");
  if (cleaned.startsWith("-")) {
    return { value: NaN, isEmpty: false, error: `${fieldLabel} cannot be negative.` };
  }
  if (!/^\d+(\.\d+)?$/.test(cleaned)) {
    return { value: NaN, isEmpty: false, error: `${fieldLabel} must be a valid non-negative number.` };
  }

  const num = Number(cleaned);
  if (!Number.isFinite(num)) {
    return { value: NaN, isEmpty: false, error: `${fieldLabel} must be a finite number.` };
  }
  return { value: num, isEmpty: false, error: null };
}

/**
 * Formats a number in comma-grouped PKR style (or standard en-US/en-PK grouping).
 */
export function formatPKR(amount, decimals = 0) {
  if (!Number.isFinite(amount)) return "Rs 0";
  const rounded = decimals === 0 ? Math.round(amount) : Number(amount.toFixed(decimals));
  return `Rs ${rounded.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })}`;
}

export const FIELD_LABELS = {
  cash: "Cash in hand",
  bank: "Bank balances",
  wallet: "Mobile wallets",
  foreignCurrency: "Foreign currency",
  recoverableLoans: "Recoverable loans",
  committeeDeposits: "Committee deposits",
  shares: "Shares / stocks",
  mutualFunds: "Mutual funds",
  prizeBonds: "Prize bonds",
  resalePlot: "Property / plot for resale",
  businessStock: "Business trade stock",
  debtsDue: "Debts & loans due",
  bills: "Utility & tax bills due",
  rent: "Rent due",
  wages: "Staff wages due",
  instalments12Months: "Instalments due within 12 months"
};

export const ASSET_FIELDS = [
  "cash",
  "bank",
  "wallet",
  "foreignCurrency",
  "recoverableLoans",
  "committeeDeposits",
  "shares",
  "mutualFunds",
  "prizeBonds",
  "resalePlot",
  "businessStock"
];

export const DEDUCTION_FIELDS = [
  "debtsDue",
  "bills",
  "rent",
  "wages",
  "instalments12Months"
];

/**
 * Pure client-side Zakat calculation.
 * Never returns NaN or Infinity. Enforces >0 rates whenever required.
 */
export function calculateZakat(input = {}) {
  const errors = {};

  const goldUnit = input.goldUnit === "gram" ? "gram" : "tola";
  const silverUnit = input.silverUnit === "gram" ? "gram" : "tola";
  const karat = ZAKAT_CONFIG.karatOptions.includes(Number(input.goldKarat))
    ? Number(input.goldKarat)
    : 24;
  const nisabMode = ["auto", "gold", "silver"].includes(input.nisabMode)
    ? input.nisabMode
    : "auto";

  const parsedGoldQty = parseNumericInput(input.goldAmount, "Gold weight");
  if (parsedGoldQty.error) errors.goldAmount = parsedGoldQty.error;

  const parsedSilverQty = parseNumericInput(input.silverAmount, "Silver weight");
  if (parsedSilverQty.error) errors.silverAmount = parsedSilverQty.error;

  const parsedGoldRate = parseNumericInput(input.gold24kRate, "24K Gold rate");
  if (parsedGoldRate.error) errors.gold24kRate = parsedGoldRate.error;

  const parsedSilverRate = parseNumericInput(input.silverRate, "Silver rate");
  if (parsedSilverRate.error) errors.silverRate = parsedSilverRate.error;

  let otherAssetsTotal = 0;
  for (const key of ASSET_FIELDS) {
    const res = parseNumericInput(input[key], FIELD_LABELS[key] || key);
    if (res.error) {
      errors[key] = res.error;
    } else {
      otherAssetsTotal += res.value;
    }
  }

  let totalDeductions = 0;
  for (const key of DEDUCTION_FIELDS) {
    const res = parseNumericInput(input[key], FIELD_LABELS[key] || key);
    if (res.error) {
      errors[key] = res.error;
    } else {
      totalDeductions += res.value;
    }
  }

  const goldQtyRaw = Number.isFinite(parsedGoldQty.value) ? parsedGoldQty.value : 0;
  const silverQtyRaw = Number.isFinite(parsedSilverQty.value) ? parsedSilverQty.value : 0;

  const goldTola = goldUnit === "gram" ? goldQtyRaw / ZAKAT_CONFIG.tolaToGrams : goldQtyRaw;
  const silverTola = silverUnit === "gram" ? silverQtyRaw / ZAKAT_CONFIG.tolaToGrams : silverQtyRaw;

  const isGoldOnlyAsset = goldTola > 0 && silverTola === 0 && otherAssetsTotal === 0;

  const needsGoldRate = goldTola > 0 || nisabMode === "gold";
  const needsSilverRate =
    silverTola > 0 ||
    nisabMode === "silver" ||
    (nisabMode === "auto" && !isGoldOnlyAsset);

  if (needsGoldRate && !errors.gold24kRate && (parsedGoldRate.isEmpty || parsedGoldRate.value <= 0)) {
    errors.gold24kRate = "24K gold rate must be greater than 0 when gold or Gold nisab is used.";
  }

  if (needsSilverRate && !errors.silverRate && (parsedSilverRate.isEmpty || parsedSilverRate.value <= 0)) {
    errors.silverRate = "Silver rate must be greater than 0 when silver or Silver/Auto nisab is used.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      hasResult: false,
      hasAssets: false,
      errors,
      totalAssets: null,
      totalDeductions: null,
      netWealth: null,
      nisabBasis: null,
      nisabThreshold: null,
      eligible: null,
      zakatPayable: null,
      goldValue: null,
      silverValue: null,
      goldTola,
      silverTola
    };
  }

  const gold24kRate = parsedGoldRate.value;
  const silverRate = parsedSilverRate.value;

  const goldValue = goldTola * gold24kRate * (karat / 24);
  const silverValue = silverTola * silverRate;
  const totalAssets = goldValue + silverValue + otherAssetsTotal;
  const netWealth = Math.max(0, totalAssets - totalDeductions);

  let nisabBasis = "Silver, 52.5 tola";
  let nisabThreshold = ZAKAT_CONFIG.silverNisabTola * silverRate;
  let eligible = false;

  if (nisabMode === "gold") {
    nisabBasis = "Gold, 7.5 tola";
    nisabThreshold = ZAKAT_CONFIG.goldNisabTola * gold24kRate;
    eligible = netWealth >= nisabThreshold;
  } else if (nisabMode === "silver") {
    nisabBasis = "Silver, 52.5 tola";
    nisabThreshold = ZAKAT_CONFIG.silverNisabTola * silverRate;
    eligible = netWealth >= nisabThreshold;
  } else if (isGoldOnlyAsset) {
    nisabBasis = "Gold, 7.5 tola by weight";
    nisabThreshold = ZAKAT_CONFIG.goldNisabTola * gold24kRate * (karat / 24);
    const effectiveGoldTola = goldValue > 0 ? goldTola * (netWealth / goldValue) : 0;
    eligible = effectiveGoldTola >= ZAKAT_CONFIG.goldNisabTola;
  } else {
    nisabBasis = "Silver, 52.5 tola";
    nisabThreshold = ZAKAT_CONFIG.silverNisabTola * silverRate;
    eligible = netWealth >= nisabThreshold;
  }

  const zakatPayable = eligible && netWealth > 0 ? netWealth * ZAKAT_CONFIG.zakatRate : 0;

  return {
    hasResult: true,
    hasAssets: totalAssets > 0,
    errors: {},
    totalAssets,
    totalDeductions,
    netWealth,
    nisabBasis,
    nisabThreshold,
    eligible,
    zakatPayable,
    goldValue,
    silverValue,
    goldTola,
    silverTola
  };
}
