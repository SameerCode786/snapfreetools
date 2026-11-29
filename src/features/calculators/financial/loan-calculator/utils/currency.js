export const CURRENCIES = [
  { code: "USD", symbol: "$", locale: "en-US", name: "US Dollar" },
  { code: "PKR", symbol: "Rs", locale: "ur-PK", name: "Pakistani Rupee" },
  { code: "GBP", symbol: "£", locale: "en-GB", name: "British Pound" },
  { code: "EUR", symbol: "€", locale: "en-IE", name: "Euro" },
  { code: "CAD", symbol: "CA$", locale: "en-CA", name: "Canadian Dollar" },
  { code: "AUD", symbol: "A$", locale: "en-AU", name: "Australian Dollar" },
  { code: "INR", symbol: "₹", locale: "en-IN", name: "Indian Rupee" },
  { code: "AED", symbol: "AED", locale: "ar-AE", name: "UAE Dirham" },
  { code: "SAR", symbol: "SAR", locale: "ar-SA", name: "Saudi Riyal" }
];

export const formatCurrency = (amount, currencyCode = "USD", minFractionDigits = 0) => {
  if (amount === undefined || amount === null || isNaN(amount) || amount === Infinity) {
    return "-";
  }

  const normalized = Math.abs(Number(amount)) < 1e-9 ? 0 : Number(amount);
  const currency = CURRENCIES.find(c => c.code === currencyCode) || CURRENCIES[0];

  try {
    return new Intl.NumberFormat(currency.locale, {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits: minFractionDigits,
      maximumFractionDigits: 2,
    }).format(normalized);
  } catch (e) {
    // Fallback if locale/currency fails
    return `${currency.symbol}${normalized.toFixed(2)}`;
  }
};

export const formatLoanCurrency = (amount, currencyCode = "USD") => {
  return formatCurrency(amount, currencyCode, 2);
};
