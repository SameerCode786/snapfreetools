"use client";

import React, { useState, useMemo } from "react";
import { ZAKAT_CONFIG } from "./constants/zakatConfig";
import { calculateZakat, formatPKR } from "./utils/calculations";
import ZakatInputForm from "./components/ZakatInputForm";
import ZakatResultCard from "./components/ZakatResultCard";

const INITIAL_FORM = {
  gold24kRate: String(ZAKAT_CONFIG.defaultGold24kPerTola),
  silverRate: String(ZAKAT_CONFIG.defaultSilverPerTola),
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
    <div className="pb-20 lg:pb-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <ZakatInputForm form={form} onChange={setForm} errors={result.errors} />
        </div>
        <div className="lg:col-span-5 lg:sticky lg:top-6">
          <ZakatResultCard result={result} onReset={handleReset} />
        </div>
      </div>

      {/* Mobile Fixed Bottom Result Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-900 text-white border-t border-slate-700 px-4 py-3 shadow-lg no-print">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              {result.hasResult
                ? result.eligible
                  ? "Zakat Payable (2.5%)"
                  : "Below Nisab"
                : "Input Error"}
            </div>
            <div className="text-lg font-black">
              {result.hasResult ? formatPKR(result.zakatPayable) : "Fix highlighted field"}
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
