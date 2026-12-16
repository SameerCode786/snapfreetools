export const CONVERSION_DIRECTIONS = {
  QUARTER_TO_SEMESTER: "quarter-to-semester",
  SEMESTER_TO_QUARTER: "semester-to-quarter",
};

const CREDIT_VALUE_PATTERN = /^-?(?:(?:\d+\.?\d*)|(?:\.\d+))(?:[eE][+-]?\d+)?$/;

export function parseCreditInput(rawValue) {
  if (typeof rawValue !== "string") {
    return { status: "invalid", message: "Enter a valid credit amount." };
  }

  const value = rawValue.trim();
  if (value === "") return { status: "empty" };

  if (!CREDIT_VALUE_PATTERN.test(value)) {
    return { status: "invalid", message: "Enter a valid number, such as 4 or 3.5." };
  }

  const number = Number(value);
  if (!Number.isFinite(number)) {
    return { status: "overflow", message: "That amount is too large to calculate safely." };
  }

  if (number < 0) {
    return { status: "invalid", message: "Credit amounts cannot be negative." };
  }

  return { status: "valid", value: number };
}

export function convertCredits(value, direction) {
  if (!Number.isFinite(value) || value < 0) {
    return { status: "invalid", message: "Enter a finite, non-negative credit amount." };
  }

  let convertedValue;
  if (direction === CONVERSION_DIRECTIONS.QUARTER_TO_SEMESTER) {
    convertedValue = value * (2 / 3);
  } else if (direction === CONVERSION_DIRECTIONS.SEMESTER_TO_QUARTER) {
    convertedValue = value * 1.5;
  } else {
    return { status: "invalid", message: "Choose a valid conversion direction." };
  }

  if (!Number.isFinite(convertedValue)) {
    return { status: "overflow", message: "The converted amount is too large to calculate safely." };
  }

  return { status: "valid", value: convertedValue };
}

export function calculateCourseConversions(courses, direction) {
  if (!Array.isArray(courses)) {
    return { status: "invalid", errors: [{ id: null, message: "Course entries must be a list." }] };
  }

  const results = [];
  const errors = [];
  let sourceTotal = 0;

  for (const course of courses) {
    const rawValue = typeof course?.credits === "string" ? course.credits : "";
    const hasName = typeof course?.name === "string" && course.name.trim() !== "";

    if (rawValue.trim() === "") {
      if (hasName) {
        errors.push({
          id: course.id,
          message: "Enter credits for this course or remove the row.",
        });
      }
      continue;
    }

    const parsed = parseCreditInput(rawValue);
    if (parsed.status !== "valid") {
      errors.push({ id: course.id, message: parsed.message });
      continue;
    }

    const converted = convertCredits(parsed.value, direction);
    if (converted.status !== "valid") {
      errors.push({ id: course.id, message: converted.message });
      continue;
    }

    const nextTotal = sourceTotal + parsed.value;
    if (!Number.isFinite(nextTotal)) {
      errors.push({
        id: course.id,
        message: "The combined course credits are too large to calculate safely.",
      });
      continue;
    }

    sourceTotal = nextTotal;
    results.push({
      id: course.id,
      name: hasName ? course.name.trim() : "",
      sourceValue: parsed.value,
      convertedValue: converted.value,
    });
  }

  if (errors.length > 0) return { status: "invalid", errors };
  if (results.length === 0) return { status: "empty", courses: [] };

  const convertedTotal = convertCredits(sourceTotal, direction);
  if (convertedTotal.status !== "valid") {
    return { status: "invalid", errors: [{ id: null, message: convertedTotal.message }] };
  }

  return {
    status: "valid",
    courses: results,
    sourceTotal,
    convertedTotal: convertedTotal.value,
  };
}

export function formatCredits(value) {
  if (!Number.isFinite(value)) return "";

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value);
}
