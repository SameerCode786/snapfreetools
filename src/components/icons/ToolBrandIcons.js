import React from "react";

/**
 * Centralized multicolor SVG icon registry for SnapFreeTools.
 * Lightweight, locally bundled SVGs with zero external requests.
 */

function ConversionBadge({ fromLabel, fromColor, toLabel, toColor, className = "w-8 h-5" }) {
  return (
    <svg viewBox="0 0 38 22" className={className} aria-hidden="true">
      <rect x="1" y="2.5" width="14" height="17" rx="2.8" fill={fromColor} />
      <text x="8" y="13.2" textAnchor="middle" fontSize={fromLabel.length > 3 ? "4.2" : "5"} fontWeight="bold" fill="#FFFFFF">
        {fromLabel}
      </text>
      <path d="M16.5 11h5m0 0-1.8-1.8M21.5 11l-1.8 1.8" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="23" y="2.5" width="14" height="17" rx="2.8" fill={toColor} />
      <text x="30" y="13.2" textAnchor="middle" fontSize={toLabel.length > 3 ? "4.2" : "5"} fontWeight="bold" fill="#FFFFFF">
        {toLabel}
      </text>
    </svg>
  );
}

export function getCategoryIcon(group, className = "w-5 h-5") {
  switch (group) {
    case "Calculators":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="2.5" width="16" height="19" rx="3.5" fill="#2563EB" />
          <rect x="6.5" y="5" width="11" height="4" rx="1.2" fill="#DBEAFE" />
          <circle cx="8" cy="12" r="1.2" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="1.2" fill="#FFFFFF" />
          <circle cx="16" cy="12" r="1.2" fill="#FFFFFF" />
          <circle cx="8" cy="15.5" r="1.2" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.2" fill="#FFFFFF" />
          <rect x="14.8" y="14.3" width="2.4" height="4.8" rx="1" fill="#F59E0B" />
          <circle cx="8" cy="18.8" r="1.2" fill="#FFFFFF" />
          <circle cx="12" cy="18.8" r="1.2" fill="#FFFFFF" />
        </svg>
      );
    case "PDF Tools":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M5 3.5A1.5 1.5 0 0 1 6.5 2h7.879a1.5 1.5 0 0 1 1.06.44l3.122 3.12A1.5 1.5 0 0 1 19 6.622V20.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20.5v-17Z" fill="#EF4444" />
          <path d="M14 2v4a1 1 0 0 0 1 1h4" fill="#FCA5A5" />
          <rect x="6.5" y="11" width="11" height="6" rx="1.5" fill="#FFFFFF" />
          <text x="12" y="15.4" textAnchor="middle" fontSize="4.6" fontWeight="bold" fill="#DC2626">PDF</text>
        </svg>
      );
    case "Text Tools":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="#10B981" />
          <path d="M7.5 8h9v2h-3.5v7h-2v-7H7.5V8Z" fill="#FFFFFF" />
        </svg>
      );
    case "Image Tools":
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3.5" fill="#8B5CF6" />
          <circle cx="8.5" cy="9.2" r="1.8" fill="#FDE047" />
          <path d="M5.5 17.5L10 13l3.2 3.2 2.6-2.4L18.5 17.5h-13Z" fill="#EDE9FE" />
        </svg>
      );
  }
}

export function getToolBrandIcon(toolId, group, className = "w-6 h-5") {
  // 1. Conversion PDF Tools (Source -> Arrow -> Destination)
  const conversionMap = {
    "pdf-to-word": { fromLabel: "PDF", fromColor: "#EF4444", toLabel: "W", toColor: "#2563EB" },
    "word-to-pdf": { fromLabel: "W", fromColor: "#2563EB", toLabel: "PDF", toColor: "#EF4444" },
    "pdf-to-excel": { fromLabel: "PDF", fromColor: "#EF4444", toLabel: "XLS", toColor: "#10B981" },
    "excel-to-pdf": { fromLabel: "XLS", fromColor: "#10B981", toLabel: "PDF", toColor: "#EF4444" },
    "pdf-to-powerpoint": { fromLabel: "PDF", fromColor: "#EF4444", toLabel: "PPT", toColor: "#F97316" },
    "powerpoint-to-pdf": { fromLabel: "PPT", fromColor: "#F97316", toLabel: "PDF", toColor: "#EF4444" },
    "pdf-to-png": { fromLabel: "PDF", fromColor: "#EF4444", toLabel: "PNG", toColor: "#8B5CF6" },
    "png-to-pdf": { fromLabel: "PNG", fromColor: "#8B5CF6", toLabel: "PDF", toColor: "#EF4444" },
    "pdf-to-jpg": { fromLabel: "PDF", fromColor: "#EF4444", toLabel: "JPG", toColor: "#0EA5E9" },
    "jpg-to-pdf": { fromLabel: "JPG", fromColor: "#0EA5E9", toLabel: "PDF", toColor: "#EF4444" },
    "pdf-to-text": { fromLabel: "PDF", fromColor: "#EF4444", toLabel: "TXT", toColor: "#10B981" },
    "html-to-pdf": { fromLabel: "</>", fromColor: "#F59E0B", toLabel: "PDF", toColor: "#EF4444" },
    "pdf-to-pdfa": { fromLabel: "PDF", fromColor: "#EF4444", toLabel: "PDFA", toColor: "#475569" },
    "pdf-to-grayscale": { fromLabel: "PDF", fromColor: "#EF4444", toLabel: "B&W", toColor: "#64748B" },
  };

  if (conversionMap[toolId]) {
    return <ConversionBadge {...conversionMap[toolId]} className="w-8 h-5" />;
  }

  // 2. Functionality-Based PDF Tools
  if (toolId === "merge-pdf") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2.5" y="3" width="9" height="12" rx="2" fill="#FCA5A5" />
        <rect x="12.5" y="3" width="9" height="12" rx="2" fill="#F87171" />
        <rect x="6.5" y="9" width="11" height="12" rx="2.2" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.2" />
        <path d="M12 12v6m-2.5-2.5L12 18l2.5-2.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  if (toolId === "split-pdf") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3" y="4" width="8" height="16" rx="2" fill="#EF4444" />
        <rect x="13" y="4" width="8" height="16" rx="2" fill="#F87171" />
        <path d="M12 2.5v19" stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="2.5 2" strokeLinecap="round" />
      </svg>
    );
  }

  if (toolId === "compress-pdf") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#EF4444" />
        <path d="M8 8l3 3m0 0H8.5m2.5 0V8.5M16 16l-3-3m0 0h2.5m-2.5 0v2.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (toolId === "delete-pdf-pages") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="14" height="17" rx="2.8" fill="#EF4444" />
        <circle cx="17.5" cy="17.5" r="4.5" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.2" />
        <path d="M15.8 15.8l3.4 3.4m0-3.4l-3.4 3.4" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (toolId === "extract-pdf-pages") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3.5" y="4" width="13" height="16" rx="2.5" fill="#FCA5A5" />
        <rect x="7.5" y="4" width="13" height="16" rx="2.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.2" />
        <path d="M12 12h5m0 0-2-2m2 2-2 2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  if (toolId === "extract-pdf-images") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3.5" y="3.5" width="14" height="17" rx="2.5" fill="#EF4444" />
        <rect x="10.5" y="10.5" width="10.5" height="9.5" rx="2" fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="13.5" cy="13.5" r="1.2" fill="#FDE047" />
        <path d="M12 18l2.5-2.5 2 2 1.5-1.5 2 2h-8Z" fill="#EDE9FE" />
      </svg>
    );
  }

  if (toolId === "organize-pdf" || toolId === "pdf-page-sorter" || toolId === "reverse-pdf-pages") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3.5" y="4" width="8" height="7" rx="1.5" fill="#EF4444" />
        <rect x="12.5" y="4" width="8" height="7" rx="1.5" fill="#FCA5A5" />
        <rect x="3.5" y="13" width="8" height="7" rx="1.5" fill="#FCA5A5" />
        <rect x="12.5" y="13" width="8" height="7" rx="1.5" fill="#EF4444" />
      </svg>
    );
  }

  if (toolId === "rotate-pdf") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#EF4444" />
        <path d="M15.5 10.5a4 4 0 1 0 .5 3.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M16 8v3h-3" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  if (toolId === "protect-pdf" || toolId === "unlock-pdf" || toolId === "remove-pdf-password") {
    const isUnlock = toolId !== "protect-pdf";
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#EF4444" />
        <rect x="8.5" y="11" width="7" height="5.5" rx="1.2" fill="#FFFFFF" />
        <path
          d={isUnlock ? "M10 11V9a2 2 0 0 1 3.8-.8" : "M10 11V9a2 2 0 0 1 4 0v2"}
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  if (toolId === "redact-pdf") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#EF4444" />
        <rect x="7" y="8" width="10" height="2.4" rx="1" fill="#0F172A" />
        <rect x="7" y="12" width="7" height="2.4" rx="1" fill="#0F172A" />
        <rect x="7" y="16" width="9" height="2.4" rx="1" fill="#FFFFFF" />
      </svg>
    );
  }

  if (toolId === "sign-pdf") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#EF4444" />
        <path d="M7.5 15.5c1.5-2 2.5-2 3.5 0s2 1.5 3.5-.5l2-2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" fill="none" />
        <path d="M14.5 7.5l2 2-3.5 3.5-2-.2-.2-1.8 3.7-3.5Z" fill="#FDE047" />
      </svg>
    );
  }

  if (toolId === "watermark-pdf") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#EF4444" />
        <circle cx="12" cy="12" r="4.5" stroke="#FCA5A5" strokeWidth="1.8" fill="none" />
        <path d="M9 15l6-6" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (toolId === "add-page-numbers-pdf") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#EF4444" />
        <rect x="11" y="13.5" width="7" height="5" rx="1.2" fill="#FFFFFF" />
        <text x="14.5" y="17.3" textAnchor="middle" fontSize="4.2" fontWeight="bold" fill="#DC2626">#1</text>
      </svg>
    );
  }

  if (toolId === "crop-pdf" || toolId === "resize-pdf") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#EF4444" />
        <path d="M8 7v9h9M16 17V8H7" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  if (
    toolId === "add-text-to-pdf" ||
    toolId === "highlight-pdf" ||
    toolId === "draw-on-pdf" ||
    toolId === "fill-pdf-forms" ||
    toolId === "edit-pdf-metadata" ||
    toolId === "flatten-pdf" ||
    toolId === "repair-pdf"
  ) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#EF4444" />
        <path d="M8 16l1.2-3.5L15 6.8a1.2 1.2 0 0 1 1.7 0l.5.5a1.2 1.2 0 0 1 0 1.7L11.5 14.8 8 16Z" fill="#FDE047" />
      </svg>
    );
  }

  // 3. Calculators
  if (
    toolId === "gpa-calculator" ||
    toolId.includes("gpa") ||
    toolId === "grade-calculator" ||
    toolId === "final-grade-calculator"
  ) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="8" width="16" height="13" rx="2.8" fill="#2563EB" />
        <rect x="6.5" y="10.5" width="11" height="3" rx="1" fill="#DBEAFE" />
        <circle cx="8" cy="16" r="1" fill="#FFFFFF" />
        <circle cx="12" cy="16" r="1" fill="#FFFFFF" />
        <circle cx="16" cy="16" r="1" fill="#F59E0B" />
        <path d="M12 2L4 5.8L12 9.5L20 5.8L12 2Z" fill="#1E40AF" />
        <path d="M18 7v3.2" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (toolId === "attendance-calculator" || toolId === "age-calculator") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3.5" y="4.5" width="17" height="16" rx="3" fill="#3B82F6" />
        <rect x="3.5" y="4.5" width="17" height="5" rx="2" fill="#1D4ED8" />
        <rect x="6" y="11.5" width="12" height="7" rx="1.5" fill="#EFF6FF" />
        <path d="M9 15l2 2 4-4" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  if (
    toolId.includes("merit") ||
    toolId.includes("admission") ||
    toolId.includes("scholarship") ||
    toolId.includes("hub") ||
    toolId.includes("ucas") ||
    toolId.includes("degree") ||
    toolId === "credit-hour-calculator"
  ) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="3" fill="#0EA5E9" />
        <rect x="7" y="7" width="10" height="2" rx="1" fill="#FFFFFF" />
        <rect x="7" y="11" width="7" height="2" rx="1" fill="#E0F2FE" />
        <circle cx="16" cy="16" r="3.5" fill="#F59E0B" />
        <path d="M14.8 16l.8.8 1.6-1.6" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  if (toolId === "zakat-calculator" || toolId === "loan-calculator" || toolId === "emi-calculator") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3.5" y="4" width="13" height="16" rx="2.8" fill="#10B981" />
        <path d="M7.5 9h5l-3 3.2L12.5 15.5h-5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="17" cy="16.5" r="4.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.2" />
        <path d="M17 14.3v4.4M15.6 15.5h2.6M15.6 17.5h2.6" stroke="#FFFFFF" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  if (toolId === "investment-calculator" || toolId === "savings-calculator") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" fill="#059669" />
        <path d="M6.5 15.5l3.5-3.5 3 2.5 4.5-5.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="17.5" cy="9" r="1.8" fill="#FDE047" />
      </svg>
    );
  }

  if (
    toolId === "percentage-calculator" ||
    toolId === "discount-calculator" ||
    toolId === "gpa-to-percentage" ||
    toolId === "percentage-to-gpa" ||
    toolId === "cgpa-to-percentage-formula"
  ) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="#6366F1" />
        <circle cx="8.5" cy="8.5" r="1.8" fill="#FFFFFF" />
        <circle cx="15.5" cy="15.5" r="1.8" fill="#FDE047" />
        <path d="M16 8L8 16" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (toolId === "bmi-calculator") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3.5" y="4" width="17" height="16" rx="4" fill="#0284C7" />
        <path d="M7 15a5 5 0 0 1 10 0" stroke="#BAE6FD" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M12 15l2.5-3.5" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // 4. Text Tools
  if (toolId === "word-counter") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3.5" y="3" width="15" height="18" rx="3" fill="#10B981" />
        <rect x="6.5" y="7" width="9" height="1.8" rx="0.9" fill="#FFFFFF" />
        <rect x="6.5" y="10.5" width="7" height="1.8" rx="0.9" fill="#D1FAE5" />
        <rect x="6.5" y="14" width="5" height="1.8" rx="0.9" fill="#D1FAE5" />
        <circle cx="17" cy="17" r="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.2" />
        <text x="17" y="18.5" textAnchor="middle" fontSize="4.2" fontWeight="bold" fill="#FFFFFF">123</text>
      </svg>
    );
  }

  if (toolId === "case-converter") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3" y="3.5" width="18" height="17" rx="3.5" fill="#059669" />
        <text x="12" y="14.5" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#FFFFFF">Aa</text>
      </svg>
    );
  }

  // 5. Image Tools
  if (toolId === "image-compressor") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3.5" fill="#8B5CF6" />
        <circle cx="8.5" cy="9" r="1.7" fill="#FDE047" />
        <path d="M5.5 17L10 12.5l3 3 2.5-2.2L18.5 17h-13Z" fill="#EDE9FE" />
      </svg>
    );
  }

  if (toolId === "image-resizer") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3.5" fill="#7C3AED" />
        <path d="M7 9V7h2M15 7h2v2M17 15v2h-2M9 17H7v-2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    );
  }

  return getCategoryIcon(group, className);
}

export function getFeaturedIllustration(group) {
  switch (group) {
    case "Calculators":
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-14 opacity-90" aria-hidden="true">
          <rect x="12" y="10" width="44" height="52" rx="8" fill="#1D4ED8" />
          <rect x="18" y="16" width="32" height="10" rx="3" fill="#BFDBFE" />
          <circle cx="23" cy="34" r="3" fill="#FFFFFF" />
          <circle cx="34" cy="34" r="3" fill="#FFFFFF" />
          <circle cx="45" cy="34" r="3" fill="#F59E0B" />
          <circle cx="23" cy="44" r="3" fill="#FFFFFF" />
          <circle cx="34" cy="44" r="3" fill="#FFFFFF" />
          <rect x="42" y="41" width="6" height="13" rx="2.5" fill="#F59E0B" />
          <path d="M74 48L86 32L96 40L108 22" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="108" cy="22" r="4" fill="#F59E0B" />
        </svg>
      );
    case "PDF Tools":
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-14 opacity-90" aria-hidden="true">
          <rect x="16" y="10" width="38" height="48" rx="7" fill="#EF4444" />
          <text x="35" y="38" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFFFFF">PDF</text>
          <path d="M58 36h12m0 0l-4-4m4 4l-4 4" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="74" y="14" width="34" height="44" rx="7" fill="#2563EB" />
          <text x="91" y="41" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#FFFFFF">W</text>
        </svg>
      );
    case "Text Tools":
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-14 opacity-90" aria-hidden="true">
          <rect x="20" y="10" width="46" height="52" rx="8" fill="#10B981" />
          <rect x="28" y="20" width="30" height="4" rx="2" fill="#FFFFFF" />
          <rect x="28" y="29" width="22" height="4" rx="2" fill="#D1FAE5" />
          <rect x="28" y="38" width="18" height="4" rx="2" fill="#D1FAE5" />
          <circle cx="78" cy="44" r="14" fill="#F59E0B" />
          <text x="78" y="48" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFFFFF">123</text>
        </svg>
      );
    case "Image Tools":
    default:
      return (
        <svg viewBox="0 0 120 72" className="w-24 h-14 opacity-90" aria-hidden="true">
          <rect x="22" y="12" width="64" height="48" rx="9" fill="#8B5CF6" />
          <circle cx="40" cy="28" r="5" fill="#FDE047" />
          <path d="M30 50L44 36l10 10 8-7 14 11H30Z" fill="#EDE9FE" />
          <circle cx="92" cy="48" r="11" fill="#10B981" />
          <path d="M88 48l3 3 5-5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
  }
}
