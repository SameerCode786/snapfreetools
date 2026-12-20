export const PAPER_SIZES = Object.freeze({
  letter: Object.freeze({ label: "US Letter", width: 8.5, height: 11 }),
  a4: Object.freeze({ label: "A4", width: 8.27, height: 11.69 }),
});

export const DEFAULT_FORMATTING = Object.freeze({
  font: "Times New Roman",
  fontSize: 12,
  lineSpacing: 2,
  paperSize: "letter",
  marginInches: 1,
  fontWidthRatio: 1,
});

export const MAX_WORD_COUNT = 10_000_000;
export const MAX_PAGE_COUNT = 1_000_000;
export const BASE_WORDS_PER_PAGE = 250;

const BASE_PRINTABLE_WIDTH = 6.5;
const BASE_PRINTABLE_HEIGHT = 9;
const ALLOWED_LINE_SPACING = new Set([1, 1.5, 2]);
const MIN_PRINTABLE_DIMENSION = 1;

export function parseWordCountInput(input) {
  const value = String(input ?? "").trim();
  if (!value) return { status: "empty" };
  if (!/^\d+$/.test(value)) return { status: "invalid" };

  const words = Number(value);
  if (!Number.isSafeInteger(words) || words > MAX_WORD_COUNT) {
    return { status: "invalid" };
  }

  return { status: "valid", value: words };
}

export function parsePageCountInput(input) {
  const value = String(input ?? "").trim();
  if (!value) return { status: "empty" };
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) {
    return { status: "invalid" };
  }

  const pages = Number(value);
  if (!Number.isFinite(pages) || pages > MAX_PAGE_COUNT) {
    return { status: "invalid" };
  }

  return { status: "valid", value: pages };
}

export function parseMarginInput(input) {
  const parsed = parsePageCountInput(input);
  if (parsed.status !== "valid" || parsed.value > 3.5) {
    return { status: "invalid" };
  }

  return parsed;
}

export function calculateWordsPerPage(formatting = {}) {
  const fontSize = Number(formatting.fontSize ?? DEFAULT_FORMATTING.fontSize);
  const lineSpacing = Number(formatting.lineSpacing ?? DEFAULT_FORMATTING.lineSpacing);
  const marginInches = Number(formatting.marginInches ?? DEFAULT_FORMATTING.marginInches);
  const fontWidthRatio = Number(formatting.fontWidthRatio ?? DEFAULT_FORMATTING.fontWidthRatio);
  const paper = PAPER_SIZES[formatting.paperSize ?? DEFAULT_FORMATTING.paperSize];

  if (
    !paper ||
    !Number.isFinite(fontSize) ||
    fontSize < 8 ||
    fontSize > 24 ||
    !ALLOWED_LINE_SPACING.has(lineSpacing) ||
    !Number.isFinite(marginInches) ||
    marginInches < 0 ||
    marginInches > 3.5 ||
    !Number.isFinite(fontWidthRatio) ||
    fontWidthRatio <= 0 ||
    fontWidthRatio > 4
  ) {
    return { status: "invalid" };
  }

  const printableWidth = paper.width - marginInches * 2;
  const printableHeight = paper.height - marginInches * 2;
  if (
    printableWidth < MIN_PRINTABLE_DIMENSION ||
    printableHeight < MIN_PRINTABLE_DIMENSION
  ) {
    return { status: "invalid" };
  }

  const wordsPerPage =
    BASE_WORDS_PER_PAGE *
    (printableWidth / BASE_PRINTABLE_WIDTH) *
    (printableHeight / BASE_PRINTABLE_HEIGHT) *
    (12 / fontSize) ** 2 *
    (2 / lineSpacing) /
    fontWidthRatio;

  if (!Number.isFinite(wordsPerPage) || wordsPerPage <= 0) {
    return { status: "invalid" };
  }

  return {
    status: "valid",
    value: wordsPerPage,
    printableWidth,
    printableHeight,
  };
}

export function estimatePages(wordCount, formatting = {}) {
  if (!Number.isSafeInteger(wordCount) || wordCount < 0 || wordCount > MAX_WORD_COUNT) {
    return { status: "invalid" };
  }

  const capacity = calculateWordsPerPage(formatting);
  if (capacity.status !== "valid") return capacity;

  return {
    status: "valid",
    value: wordCount / capacity.value,
    wordsPerPage: capacity.value,
  };
}

export function estimateWords(pageCount, formatting = {}) {
  if (
    !Number.isFinite(pageCount) ||
    pageCount < 0 ||
    pageCount > MAX_PAGE_COUNT
  ) {
    return { status: "invalid" };
  }

  const capacity = calculateWordsPerPage(formatting);
  if (capacity.status !== "valid") return capacity;

  const value = pageCount * capacity.value;
  if (!Number.isFinite(value) || value > Number.MAX_SAFE_INTEGER) {
    return { status: "invalid" };
  }

  return {
    status: "valid",
    value,
    wordsPerPage: capacity.value,
  };
}
