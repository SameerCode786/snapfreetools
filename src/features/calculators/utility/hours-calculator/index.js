"use client";

import React, { useState, useMemo } from "react";
import { Clock, Coffee, Plus, Trash2, RotateCcw, Copy, Check, AlertCircle } from "lucide-react";
import { calculateDuration, calculateAddSubtract } from "./utils/hoursMath";

export default function HoursCalculatorFeature() {
  const [mode, setMode] = useState("duration"); // "duration" | "addsub"

  // Mode A: Time Duration
  const [startTime, setStartTime] = useState("9:00 AM");
  const [endTime, setEndTime] = useState("5:00 PM");
  const [isNextDay, setIsNextDay] = useState(false);
  const [breakMinutes, setBreakMinutes] = useState("0");

  // Mode B: Add & Subtract
  const [rows, setRows] = useState([
    { id: 1, op: "+", hours: "2", minutes: "45" },
    { id: 2, op: "+", hours: "3", minutes: "30" },
  ]);

  const [copied, setCopied] = useState(false);

  const durationResult = useMemo(() => {
    return calculateDuration({
      startTime,
      endTime,
      isNextDay,
      breakMinutes: breakMinutes === "" ? 0 : Number(breakMinutes),
    });
  }, [startTime, endTime, isNextDay, breakMinutes]);

  const addSubResult = useMemo(() => {
    return calculateAddSubtract(rows);
  }, [rows]);

  const handleCopy = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleReset = () => {
    if (mode === "duration") {
      setStartTime("9:00 AM");
      setEndTime("5:00 PM");
      setIsNextDay(false);
      setBreakMinutes("0");
    } else {
      setRows([
        { id: 1, op: "+", hours: "0", minutes: "0" },
        { id: 2, op: "+", hours: "0", minutes: "0" },
      ]);
    }
  };

  const addRow = () => {
    setRows((prev) => [...prev, { id: Date.now(), op: "+", hours: "0", minutes: "0" }]);
  };

  const removeRow = (id) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const updateRow = (id, field, value) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="inline-flex rounded-xl bg-slate-100 p-1" role="tablist" aria-label="Hours Calculator Modes">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "duration"}
            onClick={() => setMode("duration")}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${
              mode === "duration" ? "bg-white text-emerald-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Time Duration
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "addsub"}
            onClick={() => setMode("addsub")}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${
              mode === "addsub" ? "bg-white text-emerald-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Add / Subtract Time
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      {mode === "duration" ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="hc-start-time" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Start Time (12h or 24h)
              </label>
              <div className="relative">
                <Clock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-600 pointer-events-none" />
                <input
                  id="hc-start-time"
                  type="text"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  placeholder="e.g. 9:00 AM or 09:00"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="hc-end-time" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                End Time (12h or 24h)
              </label>
              <div className="relative">
                <Clock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-600 pointer-events-none" />
                <input
                  id="hc-end-time"
                  type="text"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  placeholder="e.g. 5:00 PM or 17:00"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="hc-break-min" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Unpaid Break (Minutes)
              </label>
              <div className="relative">
                <Coffee size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-600 pointer-events-none" />
                <input
                  id="hc-break-min"
                  type="number"
                  min="0"
                  step="1"
                  value={breakMinutes}
                  onChange={(e) => setBreakMinutes(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              id="hc-next-day"
              type="checkbox"
              checked={isNextDay}
              onChange={(e) => setIsNextDay(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            />
            <label htmlFor="hc-next-day" className="text-sm font-medium text-slate-700">
              End time is on the <strong>next day</strong> (overnight shift)
            </label>
          </div>

          {durationResult.error ? (
            <div role="alert" className="flex items-start gap-2.5 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <span>{durationResult.error}</span>
            </div>
          ) : (
            <div className="bg-emerald-700 text-white rounded-2xl p-6 space-y-5 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-100 flex items-center gap-1.5">
                    <Clock size={14} /> Net Working Time
                  </div>
                  <div className="text-4xl sm:text-5xl font-black tracking-tight mt-1">
                    {durationResult.hours}h {String(durationResult.minutes).padStart(2, "0")}m
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `Net working time: ${durationResult.hours}h ${String(durationResult.minutes).padStart(2, "0")}m | Decimal hours: ${durationResult.decimalHours.toFixed(2)} | Total minutes: ${durationResult.netMinutes}`
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 text-sm font-bold transition-colors shrink-0"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copied" : "Copy Result"}
                </button>
              </div>

              {durationResult.elapsedMinutes > 0 && (
                <div className="w-full h-2.5 bg-emerald-900/50 rounded-full overflow-hidden flex" aria-hidden="true">
                  <div
                    className="bg-white h-full transition-all"
                    style={{ width: `${(durationResult.netMinutes / durationResult.elapsedMinutes) * 100}%` }}
                  />
                  {durationResult.breakMinutes > 0 && (
                    <div
                      className="bg-amber-400 h-full transition-all"
                      style={{ width: `${(durationResult.breakMinutes / durationResult.elapsedMinutes) * 100}%` }}
                    />
                  )}
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-emerald-600/60 text-sm">
                <div>
                  <div className="text-emerald-100 text-xs font-medium">Elapsed time</div>
                  <div className="font-bold text-base">
                    {Math.floor(durationResult.elapsedMinutes / 60)}h {String(durationResult.elapsedMinutes % 60).padStart(2, "0")}m
                  </div>
                </div>
                <div>
                  <div className="text-emerald-100 text-xs font-medium">Break deducted</div>
                  <div className="font-bold text-base text-amber-300">{durationResult.breakMinutes}m</div>
                </div>
                <div>
                  <div className="text-emerald-100 text-xs font-medium">Decimal hours</div>
                  <div className="font-bold text-base">{durationResult.decimalHours.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-emerald-100 text-xs font-medium">Total minutes</div>
                  <div className="font-bold text-base">{durationResult.netMinutes}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {rows.map((row, idx) => (
            <div key={row.id} className="flex flex-wrap items-center gap-3">
              <select
                aria-label={`Operation for row ${idx + 1}`}
                value={row.op}
                onChange={(e) => updateRow(row.id, "op", e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-800 bg-slate-50"
              >
                <option value="+">+ Add</option>
                <option value="-">- Subtract</option>
              </select>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="0"
                  aria-label={`Hours for row ${idx + 1}`}
                  value={row.hours}
                  onChange={(e) => updateRow(row.id, "hours", e.target.value)}
                  className="w-24 px-3 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900"
                />
                <span className="text-sm font-semibold text-slate-600">hrs</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="0"
                  aria-label={`Minutes for row ${idx + 1}`}
                  value={row.minutes}
                  onChange={(e) => updateRow(row.id, "minutes", e.target.value)}
                  className="w-24 px-3 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900"
                />
                <span className="text-sm font-semibold text-slate-600">min</span>
              </div>
              {rows.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  aria-label={`Remove row ${idx + 1}`}
                  className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={addRow}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 hover:text-amber-800"
          >
            <Plus size={16} /> Add Duration Row
          </button>

          {addSubResult.error ? (
            <div role="alert" className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium">
              {addSubResult.error}
            </div>
          ) : (
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Total Duration</div>
                <div className="text-3xl sm:text-4xl font-black text-slate-900">
                  {addSubResult.isNegative ? "-" : ""}
                  {addSubResult.hours}h {addSubResult.minutes}m
                </div>
                <div className="text-sm text-slate-600 font-medium">
                  Decimal Hours: <strong>{addSubResult.decimalHours}</strong> &bull; Total Minutes:{" "}
                  <strong>{addSubResult.totalMinutes}</strong>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    `${addSubResult.isNegative ? "-" : ""}${addSubResult.hours}h ${addSubResult.minutes}m (${addSubResult.decimalHours} hrs)`
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied" : "Copy Result"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
