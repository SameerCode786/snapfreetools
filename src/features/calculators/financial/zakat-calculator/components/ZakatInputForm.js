"use client";

import React from "react";
import { ZAKAT_CONFIG } from "../constants/zakatConfig";

function NumberField({ id, label, value, onChange, error, placeholder = "0", suffix = "PKR", helpText }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
          {label}
        </label>
        {helpText && <span className="text-[11px] text-slate-500">{helpText}</span>}
      </div>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          className={`w-full rounded-xl border px-4 py-3 text-base font-semibold text-slate-900 bg-white focus:outline-none focus:ring-2 transition-all ${
            error
              ? "border-rose-400 focus:ring-rose-500/20 focus:border-rose-500"
              : "border-slate-200 focus:ring-amber-500/20 focus:border-amber-500"
          }`}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
            {suffix}
          </span>
        )}
      </div>
      {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}
    </div>
  );
}

export default function ZakatInputForm({ form, onChange, errors }) {
  const update = (key, val) => onChange({ ...form, [key]: val });

  return (
    <div className="space-y-6">
      {/* Rate & Nisab Configuration */}
      <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-black text-slate-900">1. Gold, Silver Rates &amp; Nisab</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Default rates: {ZAKAT_CONFIG.rateDate} —{" "}
              <a
                href={ZAKAT_CONFIG.rateSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:underline font-semibold"
              >
                Check today&apos;s rate on UrduPoint
              </a>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField
            id="zakat-gold-rate"
            label="24K Gold Rate (per Tola)"
            value={form.gold24kRate}
            onChange={(v) => update("gold24kRate", v)}
            error={errors.gold24kRate}
            placeholder={String(ZAKAT_CONFIG.defaultGold24kPerTola)}
          />
          <NumberField
            id="zakat-silver-rate"
            label="Silver Rate (per Tola)"
            value={form.silverRate}
            onChange={(v) => update("silverRate", v)}
            error={errors.silverRate}
            placeholder={String(ZAKAT_CONFIG.defaultSilverPerTola)}
          />
        </div>

        <div className="space-y-2">
          <span className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
            Nisab Standard
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {ZAKAT_CONFIG.nisabModes.map((mode) => {
              const active = form.nisabMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => update("nisabMode", mode.id)}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-amber-50 border-amber-500 text-amber-900 ring-2 ring-amber-500/20"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500">
            Auto (Hanafi) uses Gold nisab (7.5 tola / 87.48 g) when gold is your only zakatable asset, and Silver nisab (52.5 tola / 612.36 g) otherwise.
          </p>
        </div>
      </section>

      {/* Gold & Silver Holdings */}
      <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
        <h2 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">
          2. Zakat on Gold &amp; Silver
        </h2>

        {/* Gold */}
        <div className="space-y-3 p-4 rounded-2xl bg-amber-50/40 border border-amber-200/70">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-extrabold text-slate-900">Gold Holdings</span>
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
              {["tola", "gram"].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => update("goldUnit", u)}
                  className={`px-3 py-1 rounded-md text-xs font-bold capitalize cursor-pointer ${
                    form.goldUnit === u ? "bg-amber-500 text-white" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <NumberField
              id="zakat-gold-amount"
              label={`Gold Weight (${form.goldUnit === "gram" ? "Grams" : "Tola"})`}
              value={form.goldAmount}
              onChange={(v) => update("goldAmount", v)}
              error={errors.goldAmount}
              suffix={form.goldUnit === "gram" ? "g" : "tola"}
              helpText="1 tola = 11.664 g"
            />
            <div className="space-y-1.5">
              <label htmlFor="zakat-gold-karat" className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                Gold Purity (Karat)
              </label>
              <select
                id="zakat-gold-karat"
                value={form.goldKarat}
                onChange={(e) => update("goldKarat", Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-base font-semibold text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              >
                {ZAKAT_CONFIG.karatOptions.map((k) => (
                  <option key={k} value={k}>
                    {k}K Gold
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Silver */}
        <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-extrabold text-slate-900">Silver Holdings</span>
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
              {["tola", "gram"].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => update("silverUnit", u)}
                  className={`px-3 py-1 rounded-md text-xs font-bold capitalize cursor-pointer ${
                    form.silverUnit === u ? "bg-slate-800 text-white" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
          <NumberField
            id="zakat-silver-amount"
            label={`Silver Weight (${form.silverUnit === "gram" ? "Grams" : "Tola"})`}
            value={form.silverAmount}
            onChange={(v) => update("silverAmount", v)}
            error={errors.silverAmount}
            suffix={form.silverUnit === "gram" ? "g" : "tola"}
            helpText="1 tola = 11.664 g"
          />
        </div>
      </section>

      {/* Cash, Savings & Investments */}
      <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
        <h2 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">
          3. Cash, Savings &amp; Business Assets (PKR)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField id="zakat-cash" label="Cash in Hand" value={form.cash} onChange={(v) => update("cash", v)} error={errors.cash} />
          <NumberField id="zakat-bank" label="Bank Balances" value={form.bank} onChange={(v) => update("bank", v)} error={errors.bank} />
          <NumberField id="zakat-wallet" label="Mobile Wallets (JazzCash / EasyPaisa)" value={form.wallet} onChange={(v) => update("wallet", v)} error={errors.wallet} />
          <NumberField id="zakat-fx" label="Foreign Currency (PKR Value)" value={form.foreignCurrency} onChange={(v) => update("foreignCurrency", v)} error={errors.foreignCurrency} />
          <NumberField id="zakat-loans" label="Recoverable Loans Given" value={form.recoverableLoans} onChange={(v) => update("recoverableLoans", v)} error={errors.recoverableLoans} />
          <NumberField id="zakat-committee" label="Committee (BC) Deposits" value={form.committeeDeposits} onChange={(v) => update("committeeDeposits", v)} error={errors.committeeDeposits} />
          <NumberField id="zakat-shares" label="Shares / Stocks (Market Value)" value={form.shares} onChange={(v) => update("shares", v)} error={errors.shares} />
          <NumberField id="zakat-funds" label="Mutual Funds / Savings Certificates" value={form.mutualFunds} onChange={(v) => update("mutualFunds", v)} error={errors.mutualFunds} />
          <NumberField id="zakat-bonds" label="Prize Bonds" value={form.prizeBonds} onChange={(v) => update("prizeBonds", v)} error={errors.prizeBonds} />
          <NumberField id="zakat-plot" label="Property / Plot Held for Resale" value={form.resalePlot} onChange={(v) => update("resalePlot", v)} error={errors.resalePlot} />
          <NumberField id="zakat-stock" label="Business Trade Stock / Inventory" value={form.businessStock} onChange={(v) => update("businessStock", v)} error={errors.businessStock} />
        </div>
      </section>

      {/* Deductions */}
      <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
        <h2 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">
          4. Deductible Liabilities Due (PKR)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberField id="zakat-debts" label="Debts &amp; Loans Due Now" value={form.debtsDue} onChange={(v) => update("debtsDue", v)} error={errors.debtsDue} />
          <NumberField id="zakat-bills" label="Utility &amp; Tax Bills Due" value={form.bills} onChange={(v) => update("bills", v)} error={errors.bills} />
          <NumberField id="zakat-rent" label="Rent Due" value={form.rent} onChange={(v) => update("rent", v)} error={errors.rent} />
          <NumberField id="zakat-wages" label="Staff Wages Due" value={form.wages} onChange={(v) => update("wages", v)} error={errors.wages} />
          <NumberField id="zakat-instalments" label="Instalments Due Within 12 Months" value={form.instalments12Months} onChange={(v) => update("instalments12Months", v)} error={errors.instalments12Months} />
        </div>
      </section>
    </div>
  );
}
