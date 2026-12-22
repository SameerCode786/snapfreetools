"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Calendar, Clock, Copy, Check, Download, Printer, RotateCcw, Trash2, AlertCircle } from "lucide-react";
import {
  calculateWeekSummary,
  calculateBiweeklySummary,
  escapeCsvCell,
} from "./utils/timeCardMath";

const DAYS_MON = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DAYS_SUN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const STORAGE_KEY = "snapfreetools_timecard_v1";

function createDefaultWeek(weekStart = "Monday") {
  const days = weekStart === "Sunday" ? DAYS_SUN : DAYS_MON;
  return days.map((day) => {
    const isWeekday = day !== "Saturday" && day !== "Sunday";
    return {
      day,
      startTime: isWeekday ? "9:00 AM" : "",
      endTime: isWeekday ? "5:00 PM" : "",
      breakMinutes: isWeekday ? "30" : "0",
      isNextDay: false,
    };
  });
}

function formatHm(totalMinutes) {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

export default function TimeCardCalculatorFeature() {
  const [periodMode, setPeriodMode] = useState("weekly"); // "weekly" | "biweekly"
  const [weekStart, setWeekStart] = useState("Monday");
  const [otThreshold, setOtThreshold] = useState("40");
  const [week1, setWeek1] = useState(() => createDefaultWeek("Monday"));
  const [week2, setWeek2] = useState(() => createDefaultWeek("Monday"));
  const [copied, setCopied] = useState(false);

  // Restore from localStorage if available
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.periodMode) setPeriodMode(parsed.periodMode);
        if (parsed.weekStart) setWeekStart(parsed.weekStart);
        if (parsed.otThreshold !== undefined) setOtThreshold(parsed.otThreshold);
        if (Array.isArray(parsed.week1) && parsed.week1.length === 7) setWeek1(parsed.week1);
        if (Array.isArray(parsed.week2) && parsed.week2.length === 7) setWeek2(parsed.week2);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Autosave to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ periodMode, weekStart, otThreshold, week1, week2 })
      );
    } catch {
      // Ignore storage errors
    }
  }, [periodMode, weekStart, otThreshold, week1, week2]);

  const thresholdNum = otThreshold === "" ? 0 : Number(otThreshold);

  const weeklySummary = useMemo(
    () => calculateWeekSummary(week1, thresholdNum),
    [week1, thresholdNum]
  );

  const biweeklySummary = useMemo(
    () => calculateBiweeklySummary(week1, week2, thresholdNum),
    [week1, week2, thresholdNum]
  );

  const activeSummary = periodMode === "weekly" ? weeklySummary : biweeklySummary;

  const updateRow = (weekNum, idx, field, value) => {
    const setter = weekNum === 1 ? setWeek1 : setWeek2;
    setter((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: value } : r)));
  };

  const clearRow = (weekNum, idx) => {
    const setter = weekNum === 1 ? setWeek1 : setWeek2;
    setter((prev) =>
      prev.map((r, i) =>
        i === idx ? { ...r, startTime: "", endTime: "", breakMinutes: "0", isNextDay: false } : r
      )
    );
  };

  const handleReset = () => {
    setWeek1(createDefaultWeek(weekStart));
    setWeek2(createDefaultWeek(weekStart));
    setOtThreshold("40");
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleCopy = () => {
    const text = `Total Net Hours: ${formatHm(activeSummary.totalNetMinutes)} (${activeSummary.decimalHours.toFixed(2)} hrs) | Regular: ${formatHm(activeSummary.regularMinutes)} | Above ${thresholdNum}h/wk Threshold: ${formatHm(activeSummary.overtimeMinutes)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleExportCsv = () => {
    const lines = [["Week", "Day", "Clock In", "Clock Out", "Break (min)", "Next Day", "Net Hours", "Decimal Hours"].map(escapeCsvCell).join(",")];
    const appendWeek = (rows, results, label) => {
      rows.forEach((r, i) => {
        const res = results[i];
        lines.push(
          [
            label,
            r.day,
            r.startTime,
            r.endTime,
            r.breakMinutes || "0",
            r.isNextDay ? "Yes" : "No",
            formatHm(res.netMinutes),
            res.decimalHours.toFixed(2),
          ]
            .map(escapeCsvCell)
            .join(",")
        );
      });
    };
    appendWeek(week1, weeklySummary.dayResults, "Week 1");
    if (periodMode === "biweekly") {
      appendWeek(week2, biweeklySummary.week2.dayResults, "Week 2");
    }
    lines.push(["Total", "", "", "", activeSummary.totalBreakMinutes, "", formatHm(activeSummary.totalNetMinutes), activeSummary.decimalHours.toFixed(2)].map(escapeCsvCell).join(","));

    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `time-card-${periodMode}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderWeekTable = (rows, results, weekNum, label) => (
    <div className="space-y-3">
      {periodMode === "biweekly" && (
        <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
          <Calendar size={18} className="text-emerald-600" /> {label}
        </h2>
      )}

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto border border-slate-200 rounded-2xl">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-700 text-xs uppercase font-bold">
            <tr>
              <th className="px-4 py-3 text-left">Day</th>
              <th className="px-4 py-3 text-left">Clock In</th>
              <th className="px-4 py-3 text-left">Clock Out</th>
              <th className="px-4 py-3 text-left">Break (min)</th>
              <th className="px-4 py-3 text-center">Next Day</th>
              <th className="px-4 py-3 text-right">Net Hours</th>
              <th className="px-4 py-3 text-right print:hidden">Clear</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, idx) => {
              const res = results[idx];
              return (
                <tr key={row.day} className="hover:bg-slate-50/50">
                  <td className="px-4 py-2.5 font-bold text-slate-800">{row.day}</td>
                  <td className="px-4 py-2.5">
                    <input
                      type="text"
                      aria-label={`${label} ${row.day} clock in`}
                      value={row.startTime}
                      onChange={(e) => updateRow(weekNum, idx, "startTime", e.target.value)}
                      placeholder="9:00 AM"
                      className="w-28 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                    />
                  </td>
                  <td className="px-4 py-2.5">
                    <input
                      type="text"
                      aria-label={`${label} ${row.day} clock out`}
                      value={row.endTime}
                      onChange={(e) => updateRow(weekNum, idx, "endTime", e.target.value)}
                      placeholder="5:00 PM"
                      className="w-28 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                    />
                  </td>
                  <td className="px-4 py-2.5">
                    <input
                      type="number"
                      min="0"
                      aria-label={`${label} ${row.day} break minutes`}
                      value={row.breakMinutes}
                      onChange={(e) => updateRow(weekNum, idx, "breakMinutes", e.target.value)}
                      className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                    />
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <input
                      type="checkbox"
                      aria-label={`${label} ${row.day} next day`}
                      checked={row.isNextDay}
                      onChange={(e) => updateRow(weekNum, idx, "isNextDay", e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                  </td>
                  <td className="px-4 py-2.5 text-right font-bold text-slate-900">
                    {res.error ? (
                      <span className="text-rose-600 text-xs inline-flex items-center gap-1" title={res.error}>
                        <AlertCircle size={14} /> Error
                      </span>
                    ) : (
                      <span>
                        {formatHm(res.netMinutes)} <span className="text-xs text-slate-400">({res.decimalHours.toFixed(2)})</span>
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-right print:hidden">
                    <button
                      type="button"
                      onClick={() => clearRow(weekNum, idx)}
                      aria-label={`Clear ${label} ${row.day}`}
                      className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {rows.map((row, idx) => {
          const res = results[idx];
          return (
            <div key={row.day} className="border border-slate-200 rounded-2xl p-4 space-y-3 bg-slate-50/40">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{row.day}</span>
                <span className="text-sm font-bold text-emerald-700">
                  {res.error ? <span className="text-rose-600 text-xs">{res.error}</span> : `${formatHm(res.netMinutes)} (${res.decimalHours.toFixed(2)})`}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Clock In</label>
                  <input
                    type="text"
                    value={row.startTime}
                    onChange={(e) => updateRow(weekNum, idx, "startTime", e.target.value)}
                    placeholder="9:00 AM"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-medium bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Clock Out</label>
                  <input
                    type="text"
                    value={row.endTime}
                    onChange={(e) => updateRow(weekNum, idx, "endTime", e.target.value)}
                    placeholder="5:00 PM"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-medium bg-white"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-slate-600">Break (m):</label>
                  <input
                    type="number"
                    min="0"
                    value={row.breakMinutes}
                    onChange={(e) => updateRow(weekNum, idx, "breakMinutes", e.target.value)}
                    className="w-16 px-2 py-1 rounded-lg border border-slate-200 text-sm bg-white"
                  />
                </div>
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={row.isNextDay}
                    onChange={(e) => updateRow(weekNum, idx, "isNextDay", e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-emerald-600"
                  />
                  Next day
                </label>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 print:hidden">
        <div className="inline-flex rounded-xl bg-slate-100 p-1" role="tablist" aria-label="Timesheet Period">
          <button
            type="button"
            role="tab"
            aria-selected={periodMode === "weekly"}
            onClick={() => setPeriodMode("weekly")}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${
              periodMode === "weekly" ? "bg-white text-emerald-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Weekly
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={periodMode === "biweekly"}
            onClick={() => setPeriodMode("biweekly")}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${
              periodMode === "biweekly" ? "bg-white text-emerald-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Biweekly
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="tc-ot-threshold" className="text-xs font-bold text-slate-600">
              Weekly OT Threshold (hrs):
            </label>
            <input
              id="tc-ot-threshold"
              type="number"
              min="0"
              value={otThreshold}
              onChange={(e) => setOtThreshold(e.target.value)}
              className="w-16 px-2.5 py-1.5 rounded-lg border border-slate-200 text-sm font-bold text-slate-900"
            />
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50"
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Tables */}
      {renderWeekTable(week1, weeklySummary.dayResults, 1, "Week 1")}
      {periodMode === "biweekly" && renderWeekTable(week2, biweeklySummary.week2.dayResults, 2, "Week 2")}

      {/* Emerald Result Dashboard */}
      <div className="bg-emerald-700 text-white rounded-2xl p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-100 flex items-center gap-1.5">
              <Clock size={14} /> Total Net Working Hours ({periodMode})
            </div>
            <div className="text-4xl sm:text-5xl font-black tracking-tight mt-1">
              {formatHm(activeSummary.totalNetMinutes)}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 print:hidden">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 text-xs font-bold transition-colors"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 text-slate-900 hover:bg-amber-300 text-xs font-bold transition-colors"
            >
              <Download size={14} /> CSV
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-800 text-white hover:bg-emerald-900 text-xs font-bold transition-colors"
            >
              <Printer size={14} /> Print
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-3 border-t border-emerald-600/60 text-sm">
          <div>
            <div className="text-emerald-100 text-xs font-medium">Decimal hours</div>
            <div className="font-bold text-base">{activeSummary.decimalHours.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-emerald-100 text-xs font-medium">Gross hours</div>
            <div className="font-bold text-base">{formatHm(activeSummary.totalGrossMinutes)}</div>
          </div>
          <div>
            <div className="text-emerald-100 text-xs font-medium">Breaks deducted</div>
            <div className="font-bold text-base text-amber-300">{activeSummary.totalBreakMinutes}m</div>
          </div>
          <div>
            <div className="text-emerald-100 text-xs font-medium">Days worked</div>
            <div className="font-bold text-base">{activeSummary.daysWorked}</div>
          </div>
          <div>
            <div className="text-emerald-100 text-xs font-medium">Above {thresholdNum}h/wk</div>
            <div className="font-bold text-base text-amber-300">{formatHm(activeSummary.overtimeMinutes)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
