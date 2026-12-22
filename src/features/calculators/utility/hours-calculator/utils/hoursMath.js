/**
 * Pure integer-minute calculation engine for Hours Calculator.
 */

export function parseTimeToMinutes(timeStr) {
  if (typeof timeStr !== "string") return null;
  const trimmed = timeStr.trim();
  if (!trimmed) return null;

  // Match 12-hour format: e.g. "9:00 AM", "12:30 PM"
  const m12 = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (m12) {
    let h = Number(m12[1]);
    const m = Number(m12[2]);
    const period = m12[3].toUpperCase();
    if (h < 1 || h > 12 || m < 0 || m > 59) return null;
    if (period === "AM" && h === 12) h = 0;
    else if (period === "PM" && h !== 12) h += 12;
    return h * 60 + m;
  }

  // Match 24-hour format: e.g. "09:00", "17:30", "00:00"
  const m24 = trimmed.match(/^(\d{1,2}):(\d{2})$/);
  if (m24) {
    const h = Number(m24[1]);
    const m = Number(m24[2]);
    if (h < 0 || h > 23 || m < 0 || m > 59) return null;
    return h * 60 + m;
  }

  return null;
}

export function calculateDuration({
  startTime,
  endTime,
  isNextDay = false,
  breakMinutes = 0,
}) {
  const startMin = parseTimeToMinutes(startTime);
  const endMin = parseTimeToMinutes(endTime);

  if (startMin === null) {
    return { error: "Please enter a valid start time." };
  }
  if (endMin === null) {
    return { error: "Please enter a valid end time." };
  }

  const parsedBreak = Number(breakMinutes);
  if (!Number.isFinite(parsedBreak) || parsedBreak < 0 || !Number.isInteger(parsedBreak)) {
    return { error: "Break duration must be a non-negative whole number of minutes." };
  }

  if (!isNextDay && endMin < startMin) {
    return {
      error: "End time is earlier than start time. Enable 'Next Day' for overnight shifts.",
    };
  }

  const elapsedMinutes = isNextDay ? (1440 - startMin + endMin) : (endMin - startMin);

  if (parsedBreak > elapsedMinutes) {
    return {
      error: "Break duration cannot exceed total elapsed time.",
    };
  }

  const netMinutes = elapsedMinutes - parsedBreak;
  const hours = Math.floor(netMinutes / 60);
  const minutes = netMinutes % 60;
  const decimalHours = Number((netMinutes / 60).toFixed(2));

  return {
    error: null,
    elapsedMinutes,
    breakMinutes: parsedBreak,
    netMinutes,
    hours,
    minutes,
    decimalHours,
  };
}

export function calculateAddSubtract(rows = []) {
  let totalMinutes = 0;

  for (const row of rows) {
    const h = Number(row.hours || 0);
    const m = Number(row.minutes || 0);
    if (!Number.isFinite(h) || !Number.isFinite(m) || h < 0 || m < 0) {
      return { error: "Hours and minutes must be non-negative numbers." };
    }
    const rowMinutes = Math.round(h) * 60 + Math.round(m);
    if (row.op === "-") {
      totalMinutes -= rowMinutes;
    } else {
      totalMinutes += rowMinutes;
    }
  }

  const isNegative = totalMinutes < 0;
  const absMinutes = Math.abs(totalMinutes);
  const hours = Math.floor(absMinutes / 60);
  const minutes = absMinutes % 60;
  const decimalHours = Number((totalMinutes / 60).toFixed(2));

  return {
    error: null,
    isNegative,
    totalMinutes,
    hours,
    minutes,
    decimalHours,
  };
}
