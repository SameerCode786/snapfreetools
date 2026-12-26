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
};

export function getStatePayrollConfig(stateSlug) {
  if (!stateSlug) return null;
  return STATE_PAYROLL_CONFIGS[stateSlug.toLowerCase()] || null;
}
