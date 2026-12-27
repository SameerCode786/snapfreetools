"use client";

import React, { useState, useMemo } from "react";
import { DollarSign, Copy, Check, RotateCcw, Printer, ChevronDown, ChevronUp, AlertCircle, Info } from "lucide-react";
import { calculatePaycheck } from "./utils/paycheckMath";
import { calculateCaliforniaPaycheck } from "./utils/californiaPaycheckMath";

const fmt = (n) =>
  typeof n === "number" && Number.isFinite(n)
    ? n.toLocaleString("en-US", { style: "currency", currency: "USD" })
    : "—";

export default function PaycheckCalculatorFeature({ stateConfig = null } = {}) {
  const [taxYear, setTaxYear] = useState(2026);
  const [payType, setPayType] = useState("salary"); // "salary" | "hourly" | "gross"
  const [annualSalary, setAnnualSalary] = useState("62400");
  const [hourlyRate, setHourlyRate] = useState("30");
  const [regularHours, setRegularHours] = useState("80");
  const [overtimeHours, setOvertimeHours] = useState("0");
  const [directGrossPay, setDirectGrossPay] = useState("2400");
  const [payFrequency, setPayFrequency] = useState("biweekly");
  const [filingStatus, setFilingStatus] = useState("single");
  const [multipleJobs, setMultipleJobs] = useState(false);

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [annualCredits, setAnnualCredits] = useState("0");
  const [otherIncome, setOtherIncome] = useState("0");
  const [extraDeductions, setExtraDeductions] = useState("0");
  const [extraWithholding, setExtraWithholding] = useState("0");
  const [traditional401k, setTraditional401k] = useState("0");
  const [roth401k, setRoth401k] = useState("0");
  const [section125Hsa, setSection125Hsa] = useState("0");
  const [nonCafeteriaHsa, setNonCafeteriaHsa] = useState("0");
  const [postTaxDeductions, setPostTaxDeductions] = useState("0");
  const [ytdSs, setYtdSs] = useState("0");
  const [ytdMed, setYtdMed] = useState("0");
  const [manualStateTax, setManualStateTax] = useState(stateConfig?.defaultStateTax ?? "");
  const [manualLocalTax, setManualLocalTax] = useState(stateConfig?.defaultLocalTax ?? "");

  const [copied, setCopied] = useState(false);

  // Two-paycheck comparison (Scenario B)
  const [showCompare, setShowCompare] = useState(false);
  const [bSalary, setBSalary] = useState("75000");
  const [bFreq, setBFreq] = useState("biweekly");
  const [bStatus, setBStatus] = useState("single");
  const [bStep2, setBStep2] = useState(false);

  const isCalifornia = stateConfig?.slug === "california";
  const [de4FilingStatus, setDe4FilingStatus] = useState("single");
  const [de4RegularAllowances, setDe4RegularAllowances] = useState("1");
  const [de4EstimatedDeductions, setDe4EstimatedDeductions] = useState("0");
  const [de4ExtraWithholding, setDe4ExtraWithholding] = useState("0");

  const hasStateTax = isCalifornia || manualStateTax !== "";
  const hasLocalTax = manualLocalTax !== "";

  const result = useMemo(() => {
    const num = (v) => (v === "" ? 0 : Number(v));
    const baseInput = {
      taxYear: Number(taxYear),
      payType,
      annualSalary: num(annualSalary),
      hourlyRate: num(hourlyRate),
      regularHours: num(regularHours),
      overtimeHours: num(overtimeHours),
      directGrossPay: num(directGrossPay),
      payFrequency,
      filingStatus,
      multipleJobs,
      annualCredits: num(annualCredits),
      otherIncome: num(otherIncome),
      extraDeductions: num(extraDeductions),
      extraWithholding: num(extraWithholding),
      traditional401k: num(traditional401k),
      roth401k: num(roth401k),
      section125Hsa: num(section125Hsa),
      nonCafeteriaHsa: num(nonCafeteriaHsa),
      postTaxDeductions: num(postTaxDeductions),
      ytdSocialSecurityWages: num(ytdSs),
      ytdMedicareWages: num(ytdMed),
      manualStateTax: hasStateTax ? Number(manualStateTax) : 0,
      manualLocalTax: hasLocalTax ? Number(manualLocalTax) : 0,
    };
    if (isCalifornia) {
      return calculateCaliforniaPaycheck({
        ...baseInput,
        de4FilingStatus,
        de4RegularAllowances: de4RegularAllowances === "" ? 0 : Number(de4RegularAllowances),
        de4EstimatedDeductions: de4EstimatedDeductions === "" ? 0 : Number(de4EstimatedDeductions),
        de4ExtraWithholding: de4ExtraWithholding === "" ? 0 : Number(de4ExtraWithholding),
      });
    }
    return calculatePaycheck(baseInput);
  }, [
    isCalifornia, de4FilingStatus, de4RegularAllowances, de4EstimatedDeductions, de4ExtraWithholding,
    taxYear, payType, annualSalary, hourlyRate, regularHours, overtimeHours,
    directGrossPay, payFrequency, filingStatus, multipleJobs, annualCredits,
    otherIncome, extraDeductions, extraWithholding, traditional401k, roth401k,
    section125Hsa, nonCafeteriaHsa, postTaxDeductions, ytdSs, ytdMed,
    manualStateTax, manualLocalTax, hasStateTax, hasLocalTax,
  ]);

  const handleReset = () => {
    setTaxYear(2026);
    setPayType("salary");
    setAnnualSalary("62400");
    setPayFrequency("biweekly");
    setFilingStatus("single");
    setMultipleJobs(false);
    setAnnualCredits("0");
    setOtherIncome("0");
    setExtraDeductions("0");
    setExtraWithholding("0");
    setTraditional401k("0");
    setRoth401k("0");
    setSection125Hsa("0");
    setNonCafeteriaHsa("0");
    setPostTaxDeductions("0");
    setYtdSs("0");
    setYtdMed("0");
    setManualStateTax("");
    setManualLocalTax("");
  };

  const handleCopy = () => {
    if (result.error) return;
    const label = hasStateTax ? "Estimated Net Pay" : "Estimated Remaining Pay (Federal & FICA only)";
    const text = `${label}: ${fmt(result.netPay)} | Gross: ${fmt(result.grossPay)} | Federal: ${fmt(result.federalWithholding)} | Social Security: ${fmt(result.socialSecurity)} | Medicare: ${fmt(result.medicare)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const effectivePct =
    !result.error && result.grossPay > 0
      ? ((result.totalTaxes / result.grossPay) * 100).toFixed(1)
      : "0.0";

  const resultB = useMemo(() => {
    if (!showCompare) return null;
    return calculatePaycheck({
      taxYear: Number(taxYear),
      payType: "salary",
      annualSalary: bSalary === "" ? 0 : Number(bSalary),
      payFrequency: bFreq,
      filingStatus: bStatus,
      multipleJobs: bStep2,
      ytdSocialSecurityWages: 0,
      ytdMedicareWages: 0,
    });
  }, [showCompare, taxYear, bSalary, bFreq, bStatus, bStep2]);

  const chartSegments = useMemo(() => {
    if (result.error || result.grossPay <= 0) return [];
    const fica = result.socialSecurity + result.medicare + result.additionalMedicare;
    const stateLocal = result.stateTax + result.localTax;
    const items = [
      { label: hasStateTax ? "Net Pay" : "Remaining Pay", value: Math.max(0, result.netPay), color: "#10b981" },
      { label: "Federal Tax", value: result.federalWithholding, color: "#f59e0b" },
      { label: "FICA (SS + Med)", value: fica, color: "#3b82f6" },
      { label: "State / Local", value: stateLocal, color: "#8b5cf6" },
      { label: "Deductions", value: result.totalDeductions, color: "#64748b" },
    ].filter((x) => x.value > 0);
    let offset = 0;
    return items.map((item) => {
      const pct = (item.value / result.grossPay) * 100;
      const seg = { ...item, pct, offset };
      offset += pct;
      return seg;
    });
  }, [result, hasStateTax]);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 print:hidden">
        <div className="inline-flex rounded-xl bg-slate-100 p-1" role="tablist" aria-label="Pay Type">
          {[
            ["salary", "Salary"],
            ["hourly", "Hourly"],
            ["gross", "Direct Gross"],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={payType === key}
              onClick={() => setPayType(key)}
              className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${
                payType === key ? "bg-white text-emerald-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="pc-year" className="text-xs font-bold text-slate-600">Tax Year:</label>
          <select
            id="pc-year"
            value={taxYear}
            onChange={(e) => setTaxYear(Number(e.target.value))}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-bold text-slate-900 bg-slate-50"
          >
            <option value={2026}>2026</option>
            <option value={2027}>2027</option>
          </select>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50"
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Primary Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {payType === "salary" && (
          <div>
            <label htmlFor="pc-salary" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Annual Salary ($)
            </label>
            <input
              id="pc-salary"
              type="number"
              min="0"
              value={annualSalary}
              onChange={(e) => setAnnualSalary(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900"
            />
          </div>
        )}

        {payType === "hourly" && (
          <>
            <div>
              <label htmlFor="pc-rate" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Hourly Rate ($)
              </label>
              <input
                id="pc-rate"
                type="number"
                min="0"
                step="0.01"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900"
              />
            </div>
            <div>
              <label htmlFor="pc-reghrs" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Regular Hours
              </label>
              <input
                id="pc-reghrs"
                type="number"
                min="0"
                step="0.5"
                value={regularHours}
                onChange={(e) => setRegularHours(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900"
              />
            </div>
            <div>
              <label htmlFor="pc-othrs" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Overtime Hours (1.5x)
              </label>
              <input
                id="pc-othrs"
                type="number"
                min="0"
                step="0.5"
                value={overtimeHours}
                onChange={(e) => setOvertimeHours(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900"
              />
            </div>
          </>
        )}

        {payType === "gross" && (
          <div>
            <label htmlFor="pc-gross" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Gross Paycheck ($)
            </label>
            <input
              id="pc-gross"
              type="number"
              min="0"
              step="0.01"
              value={directGrossPay}
              onChange={(e) => setDirectGrossPay(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900"
            />
          </div>
        )}

        <div>
          <label htmlFor="pc-freq" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Pay Frequency
          </label>
          <select
            id="pc-freq"
            value={payFrequency}
            onChange={(e) => setPayFrequency(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900 bg-white"
          >
            <option value="weekly">Weekly (52)</option>
            <option value="biweekly">Biweekly (26)</option>
            <option value="semimonthly">Semimonthly (24)</option>
            <option value="monthly">Monthly (12)</option>
          </select>
        </div>

        <div>
          <label htmlFor="pc-status" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Filing Status (W-4)
          </label>
          <select
            id="pc-status"
            value={filingStatus}
            onChange={(e) => setFilingStatus(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900 bg-white"
          >
            <option value="single">Single / Married Filing Separately</option>
            <option value="married">Married Filing Jointly</option>
            <option value="hoh">Head of Household</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          id="pc-step2"
          type="checkbox"
          checked={multipleJobs}
          onChange={(e) => setMultipleJobs(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-emerald-600"
        />
        <label htmlFor="pc-step2" className="text-sm font-medium text-slate-700">
          W-4 Step 2(c) checked (Multiple Jobs or Spouse Works)
        </label>
      </div>

      {/* California Form DE 4 Settings */}
      {isCalifornia && (
        <div className="border border-emerald-200 bg-emerald-50/50 rounded-2xl p-4 space-y-3 print:hidden">
          <div className="text-sm font-bold text-emerald-950">California Form DE 4 Settings</div>
          <div className="grid sm:grid-cols-4 gap-3">
            <div>
              <label htmlFor="ca-de4-status" className="block text-xs font-semibold text-slate-700 mb-1">
                DE 4 Filing Status
              </label>
              <select
                id="ca-de4-status"
                value={de4FilingStatus}
                onChange={(e) => setDe4FilingStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium"
              >
                <option value="single">Single / Dual Income</option>
                <option value="married">Married</option>
                <option value="hoh">Head of Household</option>
              </select>
            </div>
            <div>
              <label htmlFor="ca-de4-reg" className="block text-xs font-semibold text-slate-700 mb-1">
                Regular Allowances (Line 1)
              </label>
              <input
                id="ca-de4-reg"
                type="number"
                min="0"
                step="1"
                value={de4RegularAllowances}
                onChange={(e) => setDe4RegularAllowances(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="ca-de4-est" className="block text-xs font-semibold text-slate-700 mb-1">
                Estimated Deductions (Line 2)
              </label>
              <input
                id="ca-de4-est"
                type="number"
                min="0"
                step="1"
                value={de4EstimatedDeductions}
                onChange={(e) => setDe4EstimatedDeductions(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm"
              />
            </div>
            <div>
              <label htmlFor="ca-de4-extra" className="block text-xs font-semibold text-slate-700 mb-1">
                Extra CA Withholding ($)
              </label>
              <input
                id="ca-de4-extra"
                type="number"
                min="0"
                step="0.01"
                value={de4ExtraWithholding}
                onChange={(e) => setDe4ExtraWithholding(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {/* Collapsible Advanced W-4 & Deductions */}
      <div className="border border-slate-200 rounded-2xl p-4 print:hidden">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          aria-expanded={showAdvanced}
          className="w-full flex items-center justify-between text-sm font-bold text-slate-800"
        >
          <span>Advanced W-4, Pre-Tax Deductions, YTD &amp; State Tax</span>
          {showAdvanced ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {showAdvanced && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 mt-4 border-t border-slate-100 text-sm">
            <div>
              <label htmlFor="pc-t401k" className="block text-xs font-bold text-slate-600 mb-1">Traditional 401(k) / Check ($)</label>
              <input id="pc-t401k" type="number" min="0" value={traditional401k} onChange={(e) => setTraditional401k(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-r401k" className="block text-xs font-bold text-slate-600 mb-1">Roth 401(k) / Check ($)</label>
              <input id="pc-r401k" type="number" min="0" value={roth401k} onChange={(e) => setRoth401k(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-s125" className="block text-xs font-bold text-slate-600 mb-1">Section 125 / Cafeteria HSA ($)</label>
              <input id="pc-s125" type="number" min="0" value={section125Hsa} onChange={(e) => setSection125Hsa(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-hsa" className="block text-xs font-bold text-slate-600 mb-1">Ordinary HSA (Non-Cafeteria $)</label>
              <input id="pc-hsa" type="number" min="0" value={nonCafeteriaHsa} onChange={(e) => setNonCafeteriaHsa(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-post" className="block text-xs font-bold text-slate-600 mb-1">Post-Tax Deductions ($)</label>
              <input id="pc-post" type="number" min="0" value={postTaxDeductions} onChange={(e) => setPostTaxDeductions(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-credits" className="block text-xs font-bold text-slate-600 mb-1">W-4 Step 3 Annual Credits ($)</label>
              <input id="pc-credits" type="number" min="0" value={annualCredits} onChange={(e) => setAnnualCredits(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-other" className="block text-xs font-bold text-slate-600 mb-1">W-4 Step 4(a) Other Income ($)</label>
              <input id="pc-other" type="number" min="0" value={otherIncome} onChange={(e) => setOtherIncome(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-ded" className="block text-xs font-bold text-slate-600 mb-1">W-4 Step 4(b) Deductions ($)</label>
              <input id="pc-ded" type="number" min="0" value={extraDeductions} onChange={(e) => setExtraDeductions(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-extra" className="block text-xs font-bold text-slate-600 mb-1">W-4 Step 4(c) Extra / Check ($)</label>
              <input id="pc-extra" type="number" min="0" value={extraWithholding} onChange={(e) => setExtraWithholding(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-ytdss" className="block text-xs font-bold text-slate-600 mb-1">Prior YTD SS Wages ($)</label>
              <input id="pc-ytdss" type="number" min="0" value={ytdSs} onChange={(e) => setYtdSs(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-ytdmed" className="block text-xs font-bold text-slate-600 mb-1">Prior YTD Medicare Wages ($)</label>
              <input id="pc-ytdmed" type="number" min="0" value={ytdMed} onChange={(e) => setYtdMed(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-state" className="block text-xs font-bold text-slate-600 mb-1">Manual State Tax / Check ($)</label>
              <input id="pc-state" type="number" min="0" placeholder="Not included" value={manualStateTax} onChange={(e) => setManualStateTax(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
            <div>
              <label htmlFor="pc-local" className="block text-xs font-bold text-slate-600 mb-1">Manual Local Tax / Check ($)</label>
              <input id="pc-local" type="number" min="0" placeholder="Not included" value={manualLocalTax} onChange={(e) => setManualLocalTax(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
            </div>
          </div>
        )}
      </div>

      {/* Results Dashboard */}
      {result.error ? (
        <div role="alert" className="flex items-start gap-2.5 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{result.error}</span>
        </div>
      ) : (
        <div className="bg-emerald-700 text-white rounded-2xl p-6 space-y-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-100 flex items-center gap-1.5">
                <DollarSign size={14} />{" "}
                {hasStateTax ? "Estimated Net Paycheck" : "Estimated Remaining Pay (Federal & FICA Only)"}
              </div>
              <div className="text-4xl sm:text-5xl font-black tracking-tight mt-1">
                {fmt(result.netPay)}
              </div>
              <div className="text-xs text-emerald-100 mt-1">
                Effective Tax Withholding: <strong>{effectivePct}%</strong> of {fmt(result.grossPay)} gross
              </div>
            </div>

            <div className="flex flex-wrap gap-2 print:hidden">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 text-xs font-bold"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 text-white hover:bg-emerald-900 text-xs font-bold"
              >
                <Printer size={14} /> Print
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-emerald-600/60 text-sm">
            <div>
              <div className="text-emerald-100 text-xs">Federal Withholding</div>
              <div className="font-bold text-base">{fmt(result.federalWithholding)}</div>
            </div>
            <div>
              <div className="text-emerald-100 text-xs">Social Security (6.2%)</div>
              <div className="font-bold text-base">{fmt(result.socialSecurity)}</div>
            </div>
            <div>
              <div className="text-emerald-100 text-xs">Medicare (1.45%)</div>
              <div className="font-bold text-base">{fmt(result.medicare + result.additionalMedicare)}</div>
            </div>
            {isCalifornia ? (
              <>
                <div>
                  <div className="text-emerald-100 text-xs">California PIT</div>
                  <div className="font-bold text-base text-amber-300">{fmt(result.californiaPit)}</div>
                </div>
                <div>
                  <div className="text-emerald-100 text-xs">California SDI ({taxYear === 2027 ? "1.4%" : "1.3%"})</div>
                  <div className="font-bold text-base text-amber-300">{fmt(result.californiaSdi)}</div>
                </div>
              </>
            ) : (
              <div>
                <div className="text-emerald-100 text-xs">State / Local</div>
                <div className="font-bold text-base text-amber-300">
                  {hasStateTax || hasLocalTax ? fmt(result.stateTax + result.localTax) : "Not included"}
                </div>
              </div>
            )}
          </div>

          {!hasStateTax && (
            <div className="flex items-start gap-2 text-xs text-emerald-100 bg-emerald-800/60 rounded-xl p-3">
              <Info size={14} className="shrink-0 mt-0.5 text-amber-300" />
              <span>
                State and local income taxes are not automatically calculated. Enter manual amounts in Advanced settings if applicable.
              </span>
            </div>
          )}
        </div>
      )}

      {/* Interactive Income Breakdown Donut Chart */}
      {!result.error && result.grossPay > 0 && chartSegments.length > 0 && (
        <div className="border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-6">
          <div className="relative w-36 h-36 shrink-0" role="img" aria-label="Paycheck income and tax breakdown chart">
            <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
              {chartSegments.map((seg) => (
                <circle
                  key={seg.label}
                  cx="18"
                  cy="18"
                  r="15.915"
                  fill="transparent"
                  stroke={seg.color}
                  strokeWidth="4"
                  strokeDasharray={`${seg.pct} ${100 - seg.pct}`}
                  strokeDashoffset={-seg.offset}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-bold uppercase text-slate-400">Gross</span>
              <span className="text-xs font-black text-slate-900">{fmt(result.grossPay)}</span>
            </div>
          </div>

          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
            {chartSegments.map((seg) => (
              <div key={seg.label} className="flex items-center justify-between p-2 rounded-xl bg-slate-50">
                <span className="flex items-center gap-2 font-medium text-slate-700">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
                  {seg.label}
                </span>
                <span className="font-bold text-slate-900">
                  {fmt(seg.value)} <span className="text-xs text-slate-400">({seg.pct.toFixed(1)}%)</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Optional Two-Paycheck Comparison */}
      <div className="border border-slate-200 rounded-2xl p-4 print:hidden">
        <button
          type="button"
          onClick={() => setShowCompare(!showCompare)}
          aria-expanded={showCompare}
          className="w-full flex items-center justify-between text-sm font-bold text-slate-800"
        >
          <span>Compare with a Second Paycheck Scenario</span>
          {showCompare ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {showCompare && (
          <div className="pt-4 mt-4 border-t border-slate-100 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <div>
                <label htmlFor="pc-b-sal" className="block text-xs font-bold text-slate-600 mb-1">Scenario B Annual Salary ($)</label>
                <input id="pc-b-sal" type="number" min="0" value={bSalary} onChange={(e) => setBSalary(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200" />
              </div>
              <div>
                <label htmlFor="pc-b-freq" className="block text-xs font-bold text-slate-600 mb-1">Pay Frequency</label>
                <select id="pc-b-freq" value={bFreq} onChange={(e) => setBFreq(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white">
                  <option value="weekly">Weekly</option>
                  <option value="biweekly">Biweekly</option>
                  <option value="semimonthly">Semimonthly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div>
                <label htmlFor="pc-b-stat" className="block text-xs font-bold text-slate-600 mb-1">Filing Status</label>
                <select id="pc-b-stat" value={bStatus} onChange={(e) => setBStatus(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white">
                  <option value="single">Single</option>
                  <option value="married">Married</option>
                  <option value="hoh">Head of Household</option>
                </select>
              </div>
            </div>

            {resultB && !resultB.error && !result.error && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-slate-500 uppercase">Scenario A</div>
                  <div className="text-lg font-black text-slate-900">{fmt(result.netPay)}</div>
                  <div className="text-xs text-slate-500">Gross: {fmt(result.grossPay)}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-slate-500 uppercase">Scenario B (Federal &amp; FICA)</div>
                  <div className="text-lg font-black text-slate-900">{fmt(resultB.netPay)}</div>
                  <div className="text-xs text-slate-500">Gross: {fmt(resultB.grossPay)}</div>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="text-xs font-bold text-emerald-700 uppercase">Difference (B − A)</div>
                  <div className="text-lg font-black text-emerald-800">
                    {resultB.netPay - result.netPay >= 0 ? "+" : ""}
                    {fmt(resultB.netPay - result.netPay)}
                  </div>
                  <div className="text-xs text-emerald-700">
                    {result.netPay > 0 ? `${(((resultB.netPay - result.netPay) / result.netPay) * 100).toFixed(1)}%` : "—"}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
