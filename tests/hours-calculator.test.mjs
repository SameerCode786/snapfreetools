import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateDuration,
  calculateAddSubtract,
} from "../src/features/calculators/utility/hours-calculator/utils/hoursMath.js";

test("1. 9 AM to 5 PM = 8 hours", () => {
  const res = calculateDuration({ startTime: "9:00 AM", endTime: "5:00 PM" });
  assert.equal(res.error, null);
  assert.equal(res.hours, 8);
  assert.equal(res.minutes, 0);
  assert.equal(res.decimalHours, 8);
});

test("2. 9 AM to 5:30 PM with 30-min break = 8 hours", () => {
  const res = calculateDuration({ startTime: "9:00 AM", endTime: "5:30 PM", breakMinutes: 30 });
  assert.equal(res.error, null);
  assert.equal(res.hours, 8);
  assert.equal(res.minutes, 0);
});

test("3. 9 PM to 5 AM next day with 30-min break = 7h 30m", () => {
  const res = calculateDuration({
    startTime: "9:00 PM",
    endTime: "5:00 AM",
    isNextDay: true,
    breakMinutes: 30,
  });
  assert.equal(res.error, null);
  assert.equal(res.hours, 7);
  assert.equal(res.minutes, 30);
  assert.equal(res.decimalHours, 7.5);
});

test("4. 8:15 AM to 4:45 PM with 45-min break = 7h 45m", () => {
  const res = calculateDuration({ startTime: "8:15 AM", endTime: "4:45 PM", breakMinutes: 45 });
  assert.equal(res.error, null);
  assert.equal(res.hours, 7);
  assert.equal(res.minutes, 45);
  assert.equal(res.decimalHours, 7.75);
});

test("5. Noon to midnight same day = 12 hours", () => {
  const res = calculateDuration({ startTime: "12:00 PM", endTime: "11:59 PM" });
  assert.equal(res.hours, 11);
  assert.equal(res.minutes, 59);
  const res24 = calculateDuration({ startTime: "00:00", endTime: "12:00" });
  assert.equal(res24.hours, 12);
});

test("6. Identical start and end times: 0h same-day, 24h next-day", () => {
  const same = calculateDuration({ startTime: "9:00 AM", endTime: "9:00 AM", isNextDay: false });
  assert.equal(same.hours, 0);
  assert.equal(same.minutes, 0);

  const next = calculateDuration({ startTime: "9:00 AM", endTime: "9:00 AM", isNextDay: true });
  assert.equal(next.hours, 24);
  assert.equal(next.minutes, 0);
});

test("7. Earlier end time without next-day selection returns error", () => {
  const res = calculateDuration({ startTime: "9:00 PM", endTime: "5:00 AM", isNextDay: false });
  assert.ok(res.error);
});

test("8. Invalid time inputs, negative break, and break > elapsed", () => {
  assert.ok(calculateDuration({ startTime: "", endTime: "5:00 PM" }).error);
  assert.ok(calculateDuration({ startTime: "9:00 AM", endTime: "5:00 PM", breakMinutes: -10 }).error);
  assert.ok(calculateDuration({ startTime: "9:00 AM", endTime: "10:00 AM", breakMinutes: 90 }).error);
});

test("9. Add/Subtract: 2h 45m + 3h 30m = 6h 15m", () => {
  const res = calculateAddSubtract([
    { op: "+", hours: 2, minutes: 45 },
    { op: "+", hours: 3, minutes: 30 },
  ]);
  assert.equal(res.error, null);
  assert.equal(res.hours, 6);
  assert.equal(res.minutes, 15);
  assert.equal(res.decimalHours, 6.25);
});

test("10. Add/Subtract: 8h - 1h 45m = 6h 15m", () => {
  const res = calculateAddSubtract([
    { op: "+", hours: 8, minutes: 0 },
    { op: "-", hours: 1, minutes: 45 },
  ]);
  assert.equal(res.hours, 6);
  assert.equal(res.minutes, 15);
});

test("11. Decimal hours: 1h 20m = 1.33", () => {
  const res = calculateAddSubtract([{ op: "+", hours: 1, minutes: 20 }]);
  assert.equal(res.decimalHours, 1.33);
});

test("12. Negative result in Add/Subtract", () => {
  const res = calculateAddSubtract([
    { op: "+", hours: 1, minutes: 0 },
    { op: "-", hours: 2, minutes: 30 },
  ]);
  assert.equal(res.isNegative, true);
  assert.equal(res.hours, 1);
  assert.equal(res.minutes, 30);
  assert.equal(res.decimalHours, -1.5);
});
