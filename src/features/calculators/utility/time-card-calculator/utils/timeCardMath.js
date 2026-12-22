import { calculateDuration } from "../../hours-calculator/utils/hoursMath.js";

/**
 * Pure integer-minute calculation engine for Time Card Calculator.
 * Reuses Hours Calculator's validated single-shift duration math.
 */

export function calculateDayRow(row) {
  const start = (row.startTime || "").trim();
  const end = (row.endTime || "").trim();
  const breakMin = row.breakMinutes === "" || row.breakMinutes == null ? 0 : Number(row.breakMinutes);

  if (!start && !end) {
    return {
      isEmpty: true,
      error: null,
      grossMinutes: 0,
      breakMinutes: 0,
      netMinutes: 0,
      hours: 0,
      minutes: 0,
      decimalHours: 0,
    };
  }

  if (!start || !end) {
    return {
      isEmpty: false,
      error: "Both clock-in and clock-out times are required.",
      grossMinutes: 0,
      breakMinutes: 0,
      netMinutes: 0,
      hours: 0,
      minutes: 0,
      decimalHours: 0,
    };
  }

  const res = calculateDuration({
    startTime: start,
    endTime: end,
    isNextDay: Boolean(row.isNextDay),
    breakMinutes: breakMin,
  });

  if (res.error) {
    return {
      isEmpty: false,
      error: res.error,
      grossMinutes: 0,
      breakMinutes: 0,
      netMinutes: 0,
      hours: 0,
      minutes: 0,
      decimalHours: 0,
    };
  }

  return {
    isEmpty: false,
    error: null,
    grossMinutes: res.elapsedMinutes,
    breakMinutes: res.breakMinutes,
    netMinutes: res.netMinutes,
    hours: res.hours,
    minutes: res.minutes,
    decimalHours: res.decimalHours,
  };
}

export function calculateWeekSummary(rows = [], weeklyThresholdHours = 40) {
  let totalGrossMinutes = 0;
  let totalBreakMinutes = 0;
  let totalNetMinutes = 0;
  let daysWorked = 0;
  const dayResults = [];

  for (const row of rows) {
    const dayRes = calculateDayRow(row);
    dayResults.push(dayRes);
    if (!dayRes.isEmpty && !dayRes.error) {
      totalGrossMinutes += dayRes.grossMinutes;
      totalBreakMinutes += dayRes.breakMinutes;
      totalNetMinutes += dayRes.netMinutes;
      if (dayRes.netMinutes > 0) daysWorked += 1;
    }
  }

  const thresholdMinutes = Math.max(0, Number(weeklyThresholdHours || 0)) * 60;
  const regularMinutes = thresholdMinutes > 0 ? Math.min(totalNetMinutes, thresholdMinutes) : totalNetMinutes;
  const overtimeMinutes = thresholdMinutes > 0 ? Math.max(0, totalNetMinutes - thresholdMinutes) : 0;

  return {
    dayResults,
    totalGrossMinutes,
    totalBreakMinutes,
    totalNetMinutes,
    daysWorked,
    regularMinutes,
    overtimeMinutes,
    decimalHours: Number((totalNetMinutes / 60).toFixed(2)),
    regularDecimalHours: Number((regularMinutes / 60).toFixed(2)),
    overtimeDecimalHours: Number((overtimeMinutes / 60).toFixed(2)),
  };
}

export function calculateBiweeklySummary(week1Rows = [], week2Rows = [], weeklyThresholdHours = 40) {
  const week1 = calculateWeekSummary(week1Rows, weeklyThresholdHours);
  const week2 = calculateWeekSummary(week2Rows, weeklyThresholdHours);

  const totalNetMinutes = week1.totalNetMinutes + week2.totalNetMinutes;
  const totalBreakMinutes = week1.totalBreakMinutes + week2.totalBreakMinutes;
  const totalGrossMinutes = week1.totalGrossMinutes + week2.totalGrossMinutes;
  const regularMinutes = week1.regularMinutes + week2.regularMinutes;
  const overtimeMinutes = week1.overtimeMinutes + week2.overtimeMinutes;

  return {
    week1,
    week2,
    totalGrossMinutes,
    totalBreakMinutes,
    totalNetMinutes,
    daysWorked: week1.daysWorked + week2.daysWorked,
    regularMinutes,
    overtimeMinutes,
    decimalHours: Number((totalNetMinutes / 60).toFixed(2)),
  };
}

export function escapeCsvCell(val) {
  const str = String(val ?? "");
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}
