export const FONT_OPTIONS = [
  {
    label: "Times New Roman",
    value: "Times New Roman",
    stack: '"Times New Roman", Times, serif',
    fallback: "serif",
  },
  {
    label: "Arial",
    value: "Arial",
    stack: "Arial, sans-serif",
    fallback: "sans-serif",
  },
  {
    label: "Calibri",
    value: "Calibri",
    stack: "Calibri, sans-serif",
    fallback: "sans-serif",
  },
  {
    label: "Georgia",
    value: "Georgia",
    stack: "Georgia, serif",
    fallback: "serif",
  },
  {
    label: "Verdana",
    value: "Verdana",
    stack: "Verdana, sans-serif",
    fallback: "sans-serif",
  },
  {
    label: "Courier New",
    value: "Courier New",
    stack: '"Courier New", Courier, monospace',
    fallback: "monospace",
  },
];

const FONT_SAMPLE = "The quick brown fox jumps over the lazy dog 0123456789";
const FONT_WIDTH_TOLERANCE = 0.01;
const ESTIMATE_CHANGE_TOLERANCE = 0.000001;

export function fontFallbackAffectsEstimate({ widthRatio, substituted }) {
  return (
    substituted === true &&
    Number.isFinite(widthRatio) &&
    Math.abs(widthRatio - 1) > ESTIMATE_CHANGE_TOLERANCE
  );
}

export function measureFontMetrics(fontFamily) {
  if (typeof document === "undefined") {
    return { widthRatio: 1, substituted: false };
  }

  const font = FONT_OPTIONS.find((option) => option.value === fontFamily);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!font || !context) {
    return { widthRatio: 1, substituted: true };
  }

  context.font = `12px ${font.stack}`;
  const selectedWidth = context.measureText(FONT_SAMPLE).width;
  context.font = `12px ${font.fallback}`;
  const fallbackWidth = context.measureText(FONT_SAMPLE).width;

  const referenceFont = FONT_OPTIONS[0];
  context.font = `12px ${referenceFont.stack}`;
  const referenceWidth = context.measureText(FONT_SAMPLE).width;

  if (
    !Number.isFinite(selectedWidth) ||
    !Number.isFinite(referenceWidth) ||
    selectedWidth <= 0 ||
    referenceWidth <= 0
  ) {
    return { widthRatio: 1, substituted: true };
  }

  return {
    widthRatio: selectedWidth / referenceWidth,
    substituted: Math.abs(selectedWidth - fallbackWidth) < FONT_WIDTH_TOLERANCE,
  };
}
