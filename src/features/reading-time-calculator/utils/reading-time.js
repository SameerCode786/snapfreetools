export const MAX_WORD_COUNT = 1_000_000;
export const MAX_READING_SPEED = 2_000;
export const MAX_DURATION_MINUTES = 500;

const NUMBER_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseNonNegativeNumber(input, maximum, integer = false) {
  const raw = String(input ?? "").trim();
  if (!raw) return { status: "empty" };
  if (!NUMBER_PATTERN.test(raw)) return { status: "invalid" };

  const value = Number(raw);
  if (
    !Number.isFinite(value) ||
    value < 0 ||
    value > maximum ||
    (integer && !Number.isInteger(value))
  ) {
    return { status: "invalid" };
  }

  return { status: "valid", value };
}

export function parseWordCountInput(input) {
  return parseNonNegativeNumber(input, MAX_WORD_COUNT, true);
}

export function parseDurationInput(input) {
  return parseNonNegativeNumber(input, MAX_DURATION_MINUTES);
}

export function parseReadingSpeedInput(input) {
  const result = parseNonNegativeNumber(input, MAX_READING_SPEED);
  if (result.status !== "valid" || result.value === 0) {
    return { status: result.status === "empty" ? "empty" : "invalid" };
  }
  return result;
}

export function calculateReadingTime(wordCount, wordsPerMinute) {
  if (
    !Number.isSafeInteger(wordCount) ||
    wordCount < 0 ||
    wordCount > MAX_WORD_COUNT ||
    !Number.isFinite(wordsPerMinute) ||
    wordsPerMinute <= 0 ||
    wordsPerMinute > MAX_READING_SPEED
  ) {
    return { status: "invalid" };
  }

  const seconds = wordCount === 0
    ? 0
    : Math.max(1, Math.round((wordCount / wordsPerMinute) * 60));

  return { status: "valid", value: seconds };
}

export function calculateWordsForDuration(durationMinutes, wordsPerMinute) {
  if (
    !Number.isFinite(durationMinutes) ||
    durationMinutes < 0 ||
    durationMinutes > MAX_DURATION_MINUTES ||
    !Number.isFinite(wordsPerMinute) ||
    wordsPerMinute <= 0 ||
    wordsPerMinute > MAX_READING_SPEED
  ) {
    return { status: "invalid" };
  }

  const value = Math.floor(durationMinutes * wordsPerMinute);
  if (!Number.isSafeInteger(value) || value > MAX_WORD_COUNT) {
    return { status: "invalid" };
  }

  return { status: "valid", value };
}

export function formatDuration(totalSeconds) {
  if (!Number.isSafeInteger(totalSeconds) || totalSeconds < 0) return "";
  if (totalSeconds === 0) return "0 seconds";

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return [
      `${hours} ${hours === 1 ? "hour" : "hours"}`,
      ...(minutes > 0 ? [`${minutes} ${minutes === 1 ? "minute" : "minutes"}`] : []),
      ...(seconds > 0 ? [`${seconds} ${seconds === 1 ? "second" : "seconds"}`] : []),
    ].join(" ");
  }

  if (minutes > 0) {
    return [
      `${minutes} ${minutes === 1 ? "minute" : "minutes"}`,
      ...(seconds > 0 ? [`${seconds} ${seconds === 1 ? "second" : "seconds"}`] : []),
    ].join(" ");
  }

  return `${seconds} ${seconds === 1 ? "second" : "seconds"}`;
}

export function formatCompactDuration(totalSeconds) {
  if (!Number.isSafeInteger(totalSeconds) || totalSeconds < 0) return "";
  if (totalSeconds === 0) return "0s";

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    ...(hours > 0 ? [`${hours}h`] : []),
    ...(minutes > 0 ? [`${minutes}m`] : []),
    ...(seconds > 0 ? [`${seconds}s`] : []),
  ].join(" ");
}
