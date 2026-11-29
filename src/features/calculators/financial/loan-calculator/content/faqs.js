export const LOAN_CALCULATOR_FAQS = [
  {
    question: "How is a fixed-rate loan payment calculated?",
    answer:
      "For a fixed-rate amortizing loan, the regular payment is calculated as P × r(1+r)^n / ((1+r)^n - 1), where P is the loan amount, r is the periodic interest rate (annual rate divided by periods per year), and n is the total number of payments."
  },
  {
    question: "How do extra monthly, yearly, and one-time payments reduce interest?",
    answer:
      "Each extra payment is applied directly to your remaining principal balance in the period it is made. Because interest for the next period is calculated on the reduced balance (balance × periodic rate), your total interest drops and your loan pays off in fewer payments."
  },
  {
    question: "What is the difference between Payment mode and Extra Pay mode?",
    answer:
      "Payment mode calculates a full loan from the start and lets you add optional extra monthly, yearly (every 12 months), and one-time extra payments plus an optional start date. Extra Pay mode is a quick calculator for an existing loan where you enter your current remaining balance, remaining months, and an extra monthly payment."
  },
  {
    question: "How do biweekly and weekly payment frequencies work in this calculator?",
    answer:
      "Biweekly uses 26 periods per year (annual rate divided by 26 over years × 26 periods) and weekly uses 52 periods per year (annual rate divided by 52 over years × 52 periods). If you enter a term in months, the calculator converts it to years (months / 12) and rounds to the nearest whole number of periods."
  },
  {
    question: "What happens if my interest rate is 0%?",
    answer:
      "At 0% interest, the base periodic payment is simply the loan amount divided by the number of periods (P / n), and total interest is 0.00."
  },
  {
    question: "Does changing the currency selector convert exchange rates?",
    answer:
      "No. Selecting a currency (such as USD, PKR, GBP, EUR, or INR) only changes the currency symbol and formatting. It does not apply foreign exchange rates."
  },
  {
    question: "Why might my lender statement differ slightly from this schedule?",
    answer:
      "This calculator assumes a fixed interest rate, periodic compounding matching your payment frequency, and zero lender fees, taxes, escrow, or insurance. Actual lender statements may differ due to daily interest accrual, payment timing, lender-specific rounding, or added fees."
  }
];
