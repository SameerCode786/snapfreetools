/**
 * Reusable state-specific payroll configuration for US Paycheck Calculator routes.
 * Add new states here without duplicating the core federal calculation engine.
 */
export const STATE_PAYROLL_CONFIGS = {
  texas: {
    code: "TX",
    name: "Texas",
    slug: "texas",
    hasStateIncomeTax: false,
    hasLocalIncomeTax: false,
    defaultStateTax: "0",
    defaultLocalTax: "0",
    badgeText: "Texas • $0 State Income Tax",
    coverageLabel: "Texas Ordinary W-2 Estimate (No State/Local Income Tax)",
    scopeNote:
      "Texas levies no state personal income tax and no local employee income tax. Employer-only Texas Workforce Commission (TWC) unemployment tax is not deducted from employee pay. If you live or physically work in another state, that state's withholding rules may apply.",
  },
  california: {
    code: "CA",
    name: "California",
    slug: "california",
    hasStateIncomeTax: true,
    hasLocalIncomeTax: false,
    hasSdi: true,
    badgeText: "California • EDD Method B + SDI",
    coverageLabel: "California Ordinary W-2 Estimate (Federal + FICA + CA PIT + CA SDI)",
    scopeNote:
      "California applies EDD Method B Personal Income Tax withholding and State Disability Insurance (1.3% in 2026, 1.4% in 2027, no wage cap). Employer-only UI and ETT are not deducted. California does not conform to federal HSA pre-tax rules.",
  },
  florida: {
    code: "FL",
    name: "Florida",
    slug: "florida",
    hasStateIncomeTax: false,
    hasLocalIncomeTax: false,
    defaultStateTax: "0",
    defaultLocalTax: "0",
    badgeText: "Florida • $0 State Income Tax",
    coverageLabel: "Florida Ordinary W-2 Estimate (No State/Local Income Tax)",
    scopeNote:
      "Florida levies no state personal income tax and no local employee income tax. Employer-only Florida Reemployment Tax (on the first $7,000 of wages) is never deducted from employee pay. If you live or physically work in another state, that state's withholding rules may apply.",
  },
};

export function getStatePayrollConfig(stateSlug) {
  if (!stateSlug) return null;
  return STATE_PAYROLL_CONFIGS[stateSlug.toLowerCase()] || null;
}
