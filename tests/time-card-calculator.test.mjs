import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateDayRow,
  calculateWeekSummary,
  calculateBiweeklySummary,
  escapeCsvCell,
} from "../src/features/calculators/utility/time-card-calculator/utils/timeCardMath.js";

const makeWeek = (start, end, breakMin = 0, days = 5) =>
  Array.from({ length: 7 }, (_, i) =>
    i < days ? { day: `Day ${i + 1}`, startTime: start, endTime: end, breakMinutes: breakMin } : { day: `Day ${i + 1}`, startTime: "", endTime: "", breakMinutes: 0 }
  );

test("1. Five 8-hour workdays = 40 hours", () => {
  const res = calculateWeekSummary(makeWeek("9:00 AM", "5:00 PM", 0, 5), 40);
  assert.equal(res.totalNetMinutes, 2400);
  assert.equal(res.decimalHours, 40);
  assert.equal(res.daysWorked, 5);
});

test("2. Five 9 AM-5 PM shifts with 30-min breaks = 37.5 hours", () => {
  const res = calculateWeekSummary(makeWeek("9:00 AM", "5:00 PM", 30, 5), 40);
  assert.equal(res.totalNetMinutes, 2250);
  assert.equal(res.decimalHours, 37.5);
});

test("3. Five 9 AM-5:30 PM shifts with 30-min breaks = 40 hours", () => {
  const res = calculateWeekSummary(makeWeek("9:00 AM", "5:30 PM", 30, 5), 40);
  assert.equal(res.totalNetMinutes, 2400);
  assert.equal(res.decimalHours, 40);
});

test("4. Overnight 9 PM-5 AM with 30-min break = 7.5 hours", () => {
  const res = calculateDayRow({ startTime: "9:00 PM", endTime: "5:00 AM", isNextDay: true, breakMinutes: 30 });
  assert.equal(res.error, null);
  assert.equal(res.decimalHours, 7.5);
});

test("5. Empty day = zero contribution, no error", () => {
  const res = calculateDayRow({ startTime: "", endTime: "", breakMinutes: 0 });
  assert.equal(res.isEmpty, true);
  assert.equal(res.error, null);
  assert.equal(res.netMinutes, 0);
});

test("6. Incomplete day = validation error", () => {
  const res = calculateDayRow({ startTime: "9:00 AM", endTime: "", breakMinutes: 0 });
  assert.ok(res.error);
});

test("7. Break exceeding gross duration = validation error", () => {
  const res = calculateDayRow({ startTime: "9:00 AM", endTime: "10:00 AM", breakMinutes: 90 });
  assert.ok(res.error);
});

test("8. Earlier end time without next-day selection = validation error", () => {
  const res = calculateDayRow({ startTime: "9:00 PM", endTime: "5:00 AM", isNextDay: false, breakMinutes: 0 });
  assert.ok(res.error);
});

test("9. Identical times: 0h same-day, 24h next-day", () => {
  assert.equal(calculateDayRow({ startTime: "9:00 AM", endTime: "9:00 AM", isNextDay: false }).netMinutes, 0);
  assert.equal(calculateDayRow({ startTime: "9:00 AM", endTime: "9:00 AM", isNextDay: true }).netMinutes, 1440);
});

test("10. Weekly 45h with 40h threshold = 5h overtime", () => {
  const w = makeWeek("8:00 AM", "5:00 PM", 0, 5); // 5 * 9h = 45h
  const res = calculateWeekSummary(w, 40);
  assert.equal(res.decimalHours, 45);
  assert.equal(res.regularDecimalHours, 40);
  assert.equal(res.overtimeDecimalHours, 5);
});

test("11. Biweekly 45h + 35h = 80h total, 5h above weekly threshold (separate per week)", () => {
  const w1 = makeWeek("8:00 AM", "5:00 PM", 0, 5); // 45h
  const w2 = makeWeek("9:00 AM", "4:00 PM", 0, 5); // 35h
  const res = calculateBiweeklySummary(w1, w2, 40);
  assert.equal(res.decimalHours, 80);
  assert.equal(res.overtimeMinutes, 300); // 5 hours
});

test("12. CSV formula injection escaping", () => {
  assert.equal(escapeCsvCell("=SUM(A1)"), `"'=SUM(A1)"`);
  assert.equal(escapeCsvCell("Monday"), `"Monday"`);
});
