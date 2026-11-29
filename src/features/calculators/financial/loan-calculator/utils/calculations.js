import { safeParseNumber } from "./validation";

export const getFrequencyDetails = (frequency) => {
  switch (frequency) {
    case 'weekly': return { periodsPerYear: 52, label: 'Weekly' };
    case 'biweekly': return { periodsPerYear: 26, label: 'Biweekly' };
    case 'monthly':
    default: return { periodsPerYear: 12, label: 'Monthly' };
  }
};

export const computeTotalPeriods = (term, termUnit, periodsPerYear = 12) => {
  const t = safeParseNumber(term);
  const ppy = safeParseNumber(periodsPerYear, 12);
  if (t <= 0 || ppy <= 0) return 0;
  const years = termUnit === 'months' ? t / 12 : t;
  return Math.max(1, Math.round(years * ppy));
};

function computePeriodDate(startDateStr, periodIndex, periodsPerYear) {
  if (!startDateStr || !/^\d{4}-\d{2}-\d{2}$/.test(startDateStr)) return null;
  const [y, m, d] = startDateStr.split('-').map(Number);
  if (!y || !m || !d) return null;
  if (periodsPerYear === 12) {
    // Advance by periodIndex months in UTC, clamping day to month-end if needed
    const targetMonthIndex = (m - 1) + periodIndex;
    const targetYear = y + Math.floor(targetMonthIndex / 12);
    const targetMonth = ((targetMonthIndex % 12) + 12) % 12;
    const maxDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
    const dt = new Date(Date.UTC(targetYear, targetMonth, Math.min(d, maxDay)));
    return dt.toISOString().slice(0, 10);
  }
  const daysPerPeriod = periodsPerYear === 52 ? 7 : 14;
  const dt = new Date(Date.UTC(y, m - 1, d + periodIndex * daysPerPeriod));
  return dt.toISOString().slice(0, 10);
}

export const calculateStandardAmortization = (principal, annualInterestRate, totalPeriods, periodsPerYear, extraConfig = 0) => {
  const p = safeParseNumber(principal);
  const rAnnual = safeParseNumber(annualInterestRate);
  const n = safeParseNumber(totalPeriods);
  const ppy = safeParseNumber(periodsPerYear, 12);

  let extraMonthly = 0;
  let extraYearly = 0;
  let oneTimeAmount = 0;
  let oneTimePeriod = 0;
  let startDate = "";

  if (typeof extraConfig === 'object' && extraConfig !== null) {
    extraMonthly = Math.max(0, safeParseNumber(extraConfig.extraMonthly));
    extraYearly = Math.max(0, safeParseNumber(extraConfig.extraYearly));
    oneTimeAmount = Math.max(0, safeParseNumber(extraConfig.oneTimeAmount));
    oneTimePeriod = Math.max(0, Math.round(safeParseNumber(extraConfig.oneTimePeriod)));
    startDate = typeof extraConfig.startDate === 'string' ? extraConfig.startDate.trim() : "";
  } else {
    extraMonthly = Math.max(0, safeParseNumber(extraConfig));
  }
  
  if (p <= 0 || n <= 0) return { isEmpty: true };
  
  const rPeriodic = (rAnnual / 100) / ppy;
  
  let basePayment = 0;
  if (rAnnual === 0) {
    basePayment = p / n;
  } else {
    // P = A * (r(1+r)^n) / ((1+r)^n - 1)
    basePayment = p * (rPeriodic * Math.pow(1 + rPeriodic, n)) / (Math.pow(1 + rPeriodic, n) - 1);
  }
  
  const actualPayment = basePayment + extraMonthly;
  
  // Generate schedule
  let balance = p;
  let totalInterest = 0;
  let totalPaid = 0;
  let totalExtraPaid = 0;
  let schedule = [];
  let periodCount = 0;
  const maxPeriods = Math.max(n * 2, 5200);
  
  while (balance > 1e-6 && periodCount < maxPeriods) {
    periodCount++;
    
    const interestPayment = balance * rPeriodic;
    const yearlyBonus = (extraYearly > 0 && periodCount % ppy === 0) ? extraYearly : 0;
    const oneTimeBonus = (oneTimeAmount > 0 && oneTimePeriod > 0 && periodCount === oneTimePeriod) ? oneTimeAmount : 0;
    const periodExtraTarget = extraMonthly + yearlyBonus + oneTimeBonus;
    const targetPayment = basePayment + periodExtraTarget;

    let principalPayment = targetPayment - interestPayment;
    let actualPeriodPayment = targetPayment;
    let actualExtraForPeriod = periodExtraTarget;

    if (balance + interestPayment <= targetPayment + 1e-6) {
      actualPeriodPayment = balance + interestPayment;
      principalPayment = balance;
      actualExtraForPeriod = Math.max(0, actualPeriodPayment - basePayment);
      balance = 0;
    } else {
      balance = balance - principalPayment;
      if (Math.abs(balance) < 1e-6 || balance < 0) balance = 0;
    }
    
    totalInterest += interestPayment;
    totalPaid += actualPeriodPayment;
    totalExtraPaid += actualExtraForPeriod;
    
    schedule.push({
      period: periodCount,
      date: computePeriodDate(startDate, periodCount, ppy),
      payment: actualPeriodPayment,
      principal: principalPayment,
      interest: interestPayment,
      extra: actualExtraForPeriod,
      balance: balance === 0 ? 0 : balance
    });
    
    if (balance <= 0) break;
  }
  
  const interestPercentage = (totalInterest / (p + totalInterest)) * 100;
  const principalPercentage = (p / (p + totalInterest)) * 100;
  const payoffDate = schedule.length > 0 ? schedule[schedule.length - 1].date : null;
  
  return {
    isEmpty: false,
    principal: p,
    regularPayment: basePayment,
    actualPayment: actualPayment,
    totalInterest: totalInterest,
    totalAmountPaid: totalPaid,
    totalExtraPaid: totalExtraPaid,
    interestPercentage: interestPercentage,
    principalPercentage: principalPercentage,
    totalPeriodsActual: periodCount,
    originalPeriods: n,
    payoffDate: payoffDate,
    schedule: schedule,
    periodsPerYear: ppy
  };
};

export const calculateAffordability = (income, expenses, existingDebt, desiredDti, interestRate, termMonths) => {
  const mIncome = safeParseNumber(income);
  const mExpenses = safeParseNumber(expenses); // Note: sometimes DTI only includes debt, but we'll include existing debt explicitly.
  const mDebt = safeParseNumber(existingDebt);
  const dti = safeParseNumber(desiredDti);
  const rAnnual = safeParseNumber(interestRate);
  const n = safeParseNumber(termMonths);
  
  if (mIncome <= 0 || n <= 0) return { isEmpty: true };
  
  const maxTotalDebtPayment = (mIncome * (dti / 100));
  const maxAvailableForLoan = maxTotalDebtPayment - mDebt;
  
  if (maxAvailableForLoan <= 0) {
    return {
      isEmpty: false,
      maxMonthlyPayment: 0,
      maxLoanAmount: 0,
      currentDti: (mDebt / mIncome) * 100,
      estimatedDti: (mDebt / mIncome) * 100,
      isAffordable: false
    };
  }
  
  const rPeriodic = (rAnnual / 100) / 12; // assuming monthly
  let maxLoanAmount = 0;
  
  if (rAnnual === 0) {
    maxLoanAmount = maxAvailableForLoan * n;
  } else {
    // PV = Pmt * (1 - (1+r)^-n) / r
    maxLoanAmount = maxAvailableForLoan * (1 - Math.pow(1 + rPeriodic, -n)) / rPeriodic;
  }
  
  return {
    isEmpty: false,
    maxMonthlyPayment: maxAvailableForLoan,
    maxLoanAmount: maxLoanAmount,
    currentDti: (mDebt / mIncome) * 100,
    estimatedDti: ((mDebt + maxAvailableForLoan) / mIncome) * 100,
    isAffordable: true
  };
};

export const calculateReverseLoan = (payment, interestRate, termMonths) => {
  const pmt = safeParseNumber(payment);
  const rAnnual = safeParseNumber(interestRate);
  const n = safeParseNumber(termMonths);
  
  if (pmt <= 0 || n <= 0) return { isEmpty: true };
  
  const rPeriodic = (rAnnual / 100) / 12; // assuming monthly
  let maxLoanAmount = 0;
  
  if (rAnnual === 0) {
    maxLoanAmount = pmt * n;
  } else {
    maxLoanAmount = pmt * (1 - Math.pow(1 + rPeriodic, -n)) / rPeriodic;
  }
  
  const totalPaid = pmt * n;
  const totalInterest = totalPaid - maxLoanAmount;
  
  return {
    isEmpty: false,
    maxLoanAmount: maxLoanAmount,
    totalInterest: totalInterest,
    totalRepayment: totalPaid,
    payment: pmt,
    termMonths: n
  };
};

export const generateYearlySchedule = (monthlySchedule, periodsPerYear = 12) => {
  if (!monthlySchedule || monthlySchedule.length === 0) return [];
  const ppy = safeParseNumber(periodsPerYear, 12);
  
  const yearlySchedule = [];
  let currentYear = 1;
  let yearPrincipal = 0;
  let yearInterest = 0;
  let yearPayment = 0;
  let yearMonths = [];
  
  monthlySchedule.forEach((month, index) => {
    yearPrincipal += month.principal;
    yearInterest += month.interest;
    yearPayment += month.payment;
    yearMonths.push(month);
    
    if ((index + 1) % ppy === 0 || index === monthlySchedule.length - 1) {
      yearlySchedule.push({
        year: currentYear,
        principal: yearPrincipal,
        interest: yearInterest,
        payment: yearPayment,
        balance: month.balance,
        months: yearMonths
      });
      currentYear++;
      yearPrincipal = 0;
      yearInterest = 0;
      yearPayment = 0;
      yearMonths = [];
    }
  });
  
  return yearlySchedule;
};
