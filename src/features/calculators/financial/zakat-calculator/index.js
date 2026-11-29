"use client";

import React, { useState, useMemo } from "react";
import { ZAKAT_CONFIG } from "./constants/zakatConfig";
import { calculateZakat, formatPKR } from "./utils/calculations";
import ZakatInputForm from "./components/ZakatInputForm";
import ZakatResultCard from "./components/ZakatResultCard";
import ShareSystem from "@/components/share";

const INITIAL_FORM = {
  gold24kRate: ZAKAT_CONFIG.defaultGold24kPerTola.toLocaleString("en-US"),
  silverRate: ZAKAT_CONFIG.defaultSilverPerTola.toLocaleString("en-US"),
  nisabMode: "auto",
  goldUnit: "tola",
  goldAmount: "",
  goldKarat: 24,
  silverUnit: "tola",
  silverAmount: "",
  cash: "",
  bank: "",
  wallet: "",
  foreignCurrency: "",
  recoverableLoans: "",
  committeeDeposits: "",
  shares: "",
  mutualFunds: "",
  prizeBonds: "",
  resalePlot: "",
  businessStock: "",
  debtsDue: "",
  bills: "",
  rent: "",
  wages: "",
  instalments12Months: ""
};

export default function ZakatCalculatorFeature() {
  const [form, setForm] = useState(INITIAL_FORM);

  const result = useMemo(() => calculateZakat(form), [form]);

  const handleReset = () => setForm(INITIAL_FORM);

  return (
    <div className="space-y-10">
      <div className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <ZakatInputForm form={form} onChange={setForm} errors={result.errors} />
          </div>
          <div className="lg:col-span-5 lg:sticky lg:top-6">
            <ZakatResultCard result={result} onReset={handleReset} />
          </div>
        </div>

        {/* Mobile Sticky Bottom Result Bar (stays within calculator section, never overlaps footer) */}
        <div className="lg:hidden sticky bottom-0 z-40 mt-4 bg-slate-900 text-white border border-slate-700 rounded-2xl px-4 py-3 shadow-lg no-print">
          <div className="flex items-center justify-between gap-3">
            <div>
              {!result.hasResult ? (
                <>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
                    Input Error
                  </div>
                  <div className="text-sm font-black">Fix highlighted field</div>
                </>
              ) : !result.hasAssets ? (
                <>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    Zakat Calculator
                  </div>
                  <div className="text-sm font-bold text-slate-100">
                    Enter your assets to calculate Zakat
                  </div>
                </>
              ) : (
                <>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    {result.eligible ? "Zakat Payable (2.5%)" : "Below Nisab"}
                  </div>
                  <div className="text-lg font-black">{formatPKR(result.zakatPayable)}</div>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer shrink-0"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Share This Tool (matches other calculator pages) */}
      <div className="no-print">
        <ShareSystem
          toolName="Zakat Calculator Pakistan"
          toolSlug="zakat-calculator"
          result={result.hasResult && result.hasAssets ? result : null}
          customHeading="Share this Zakat calculator"
          hideFeedback={true}
        />
      </div>
    </div>
  );
}
