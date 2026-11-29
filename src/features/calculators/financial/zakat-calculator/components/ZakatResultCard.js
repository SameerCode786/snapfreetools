"use client";

import React, { useState } from "react";
import { Copy, Check, Printer, RotateCcw, Share2 } from "lucide-react";
import { formatPKR } from "../utils/calculations";

export default function ZakatResultCard({ result, onReset }) {
  const [copied, setCopied] = useState(false);

  const hasActiveResult = result.hasResult && result.hasAssets;

  const summaryText = hasActiveResult
    ? [
        "Zakat Calculator Pakistan (SnapFreeTools)",
        `Total Assets: ${formatPKR(result.totalAssets)}`,
        `Total Deductions: ${formatPKR(result.totalDeductions)}`,
        `Net Zakatable Wealth: ${formatPKR(result.netWealth)}`,
        `Nisab used: ${result.nisabBasis} (${formatPKR(result.nisabThreshold)})`,
        `Status: ${result.eligible ? "Zakat Payable" : "Below Nisab"}`,
        `Zakat Payable (2.5%): ${formatPKR(result.zakatPayable)}`
      ].join("\n")
    : "";

  const handleCopy = async () => {
    if (!summaryText || typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const whatsappUrl = summaryText
    ? `https://wa.me/?text=${encodeURIComponent(summaryText)}`
    : "#";

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-5 print-schedule">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-base font-black text-slate-900">Your Zakat Summary</h2>
        {hasActiveResult && (
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-bold ${
              result.eligible
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-slate-100 text-slate-600 border border-slate-200"
            }`}
          >
            {result.eligible ? "Eligible (Above Nisab)" : "Below Nisab"}
          </span>
        )}
      </div>

      {!result.hasResult ? (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-semibold space-y-1">
          <p>Please fix the highlighted input error(s) to view eligibility and Zakat payable.</p>
        </div>
      ) : !result.hasAssets ? (
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1.5">
          <p className="text-sm font-bold text-slate-800">
            Enter your assets to calculate Zakat
          </p>
          <p className="text-xs text-slate-500">
            Nisab used: {result.nisabBasis} ({formatPKR(result.nisabThreshold)})
          </p>
        </div>
      ) : (
        <>
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Zakat Payable (2.5%)
            </span>
            <div className="text-3xl sm:text-4xl font-black tracking-tight">
              {formatPKR(result.zakatPayable)}
            </div>
            <p className="text-xs text-slate-300">
              {result.eligible
                ? "Your net wealth meets the nisab threshold."
                : "Your net wealth is below the applicable nisab threshold."}
            </p>
          </div>

          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500 font-medium">Total Zakatable Assets</dt>
              <dd className="font-bold text-slate-900">{formatPKR(result.totalAssets)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500 font-medium">Deductible Liabilities</dt>
              <dd className="font-bold text-slate-900">{formatPKR(result.totalDeductions)}</dd>
            </div>
            <div className="flex justify-between gap-3 pt-2 border-t border-slate-100">
              <dt className="text-slate-700 font-bold">Net Zakatable Wealth</dt>
              <dd className="font-black text-slate-900">{formatPKR(result.netWealth)}</dd>
            </div>
            <div className="flex justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
              <dt className="text-slate-500 font-medium">Nisab used: {result.nisabBasis}</dt>
              <dd className="font-bold text-slate-800">{formatPKR(result.nisabThreshold)}</dd>
            </div>
          </dl>
        </>
      )}

      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 no-print">
        <button
          type="button"
          onClick={handleCopy}
          disabled={!hasActiveResult}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
        >
          {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!hasActiveResult}
          className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-emerald-700 hover:bg-emerald-50 ${
            !hasActiveResult ? "pointer-events-none opacity-40" : ""
          }`}
        >
          <Share2 size={14} />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => typeof window !== "undefined" && window.print()}
          disabled={!hasActiveResult}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
        >
          <Printer size={14} />
          Print
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>
    </div>
  );
}
