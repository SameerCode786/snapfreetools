import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Copy, Check, Printer, Download } from 'lucide-react';
import { formatLoanCurrency as formatCurrency } from '../utils/currency';

function escapeCsvCell(val) {
  const s = val === null || val === undefined ? '' : String(val);
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function buildAmortizationCsv(schedule = []) {
  const hasDate = schedule.some((row) => Boolean(row.date));
  const headers = hasDate
    ? ['Period', 'Date', 'Payment', 'Principal', 'Interest', 'ExtraPayment', 'RemainingBalance']
    : ['Period', 'Payment', 'Principal', 'Interest', 'ExtraPayment', 'RemainingBalance'];

  const lines = [headers.join(',')];
  for (const row of schedule) {
    const cells = hasDate
      ? [
          row.period,
          row.date || '',
          row.payment.toFixed(2),
          row.principal.toFixed(2),
          row.interest.toFixed(2),
          (row.extra || 0).toFixed(2),
          row.balance.toFixed(2)
        ]
      : [
          row.period,
          row.payment.toFixed(2),
          row.principal.toFixed(2),
          row.interest.toFixed(2),
          (row.extra || 0).toFixed(2),
          row.balance.toFixed(2)
        ];
    lines.push(cells.map(escapeCsvCell).join(','));
  }
  return lines.join('\n');
}

export default function AmortizationSchedule({
  yearlySchedule,
  fullSchedule = [],
  result = null,
  currencyCode = 'USD',
  isExample = false
}) {
  const [expandedYears, setExpandedYears] = useState({});
  const [viewMode, setViewMode] = useState('yearly');
  const [copied, setCopied] = useState(false);

  if (!yearlySchedule || yearlySchedule.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-8 p-8 text-center">
        <p className="text-sm font-medium text-slate-500">Enter valid loan details to view your amortization schedule.</p>
      </div>
    );
  }

  const toggleYear = (year) => {
    setExpandedYears((prev) => ({
      ...prev,
      [year]: !prev[year]
    }));
  };

  const handleCopySummary = async () => {
    if (!result || result.isEmpty) return;
    const lines = [
      `Loan Summary${isExample ? ' (Example)' : ''}`,
      `Principal: ${formatCurrency(result.principal, currencyCode)}`,
      `Base Regular Payment: ${formatCurrency(result.regularPayment, currencyCode)}`,
      `Total Interest: ${formatCurrency(result.totalInterest, currencyCode)}`,
      `Total Paid: ${formatCurrency(result.totalAmountPaid, currencyCode)}`,
      `Total Payments: ${result.totalPeriodsActual}`
    ];
    if (result.interestSaved > 0) {
      lines.push(`Interest Saved: ${formatCurrency(result.interestSaved, currencyCode)}`);
    }
    if (result.paymentsSaved > 0) {
      lines.push(`Payments Saved: ${result.paymentsSaved}`);
    }
    if (result.payoffDate) {
      lines.push(`Estimated Payoff Date: ${result.payoffDate}`);
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be restricted
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  };

  const handleDownloadCsv = () => {
    const csv = buildAmortizationCsv(fullSchedule);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'amortization-schedule.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const hasDate = fullSchedule.some((r) => Boolean(r.date));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-8 overflow-hidden print-schedule">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            Amortization Schedule {isExample ? '(Example: $200k at 6% for 30 yrs)' : ''}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2 no-print">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setViewMode('yearly')}
              className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                viewMode === 'yearly' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Yearly Summary
            </button>
            <button
              type="button"
              onClick={() => setViewMode('full')}
              className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                viewMode === 'full' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Full Schedule ({fullSchedule.length})
            </button>
          </div>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Summary'}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download CSV
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500">
            <tr>
              <th className="px-6 py-3 whitespace-nowrap">{viewMode === 'yearly' ? 'Year / Period' : 'Period'}</th>
              {viewMode === 'full' && hasDate && <th className="px-6 py-3 whitespace-nowrap">Date</th>}
              <th className="px-6 py-3 whitespace-nowrap">Payment</th>
              <th className="px-6 py-3 whitespace-nowrap">Principal</th>
              <th className="px-6 py-3 whitespace-nowrap">Interest</th>
              <th className="px-6 py-3 whitespace-nowrap">Remaining Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {viewMode === 'yearly'
              ? yearlySchedule.map((yearData) => {
                  const isExpanded = !!expandedYears[yearData.year];
                  return (
                    <React.Fragment key={`year-${yearData.year}`}>
                      <tr
                        className="hover:bg-slate-50 cursor-pointer transition-colors"
                        onClick={() => toggleYear(yearData.year)}
                      >
                        <td className="px-6 py-4 font-semibold text-slate-800 flex items-center gap-2 whitespace-nowrap">
                          {isExpanded ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                          Year {yearData.year}
                        </td>
                        <td className="px-6 py-4 font-medium whitespace-nowrap">{formatCurrency(yearData.payment, currencyCode)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{formatCurrency(yearData.principal, currencyCode)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{formatCurrency(yearData.interest, currencyCode)}</td>
                        <td className="px-6 py-4 font-medium text-slate-700 whitespace-nowrap">{formatCurrency(yearData.balance, currencyCode)}</td>
                      </tr>

                      {isExpanded && yearData.months.map((month) => (
                        <tr key={`month-${month.period}`} className="bg-slate-50/50 hover:bg-slate-100/50 transition-colors text-xs">
                          <td className="px-6 py-3 pl-12 whitespace-nowrap text-slate-500">
                            Payment {month.period}{month.date ? ` (${month.date})` : ''}
                          </td>
                          <td className="px-6 py-3 whitespace-nowrap">{formatCurrency(month.payment, currencyCode)}</td>
                          <td className="px-6 py-3 whitespace-nowrap">{formatCurrency(month.principal, currencyCode)}</td>
                          <td className="px-6 py-3 whitespace-nowrap">{formatCurrency(month.interest, currencyCode)}</td>
                          <td className="px-6 py-3 font-medium whitespace-nowrap">{formatCurrency(month.balance, currencyCode)}</td>
                        </tr>
                      ))}
                    </React.Fragment>
                  );
                })
              : fullSchedule.map((row) => (
                  <tr key={`full-${row.period}`} className="hover:bg-slate-50 transition-colors text-xs">
                    <td className="px-6 py-3 font-semibold text-slate-700 whitespace-nowrap">Payment {row.period}</td>
                    {hasDate && <td className="px-6 py-3 whitespace-nowrap text-slate-500">{row.date || '—'}</td>}
                    <td className="px-6 py-3 whitespace-nowrap">{formatCurrency(row.payment, currencyCode)}</td>
                    <td className="px-6 py-3 whitespace-nowrap">{formatCurrency(row.principal, currencyCode)}</td>
                    <td className="px-6 py-3 whitespace-nowrap">{formatCurrency(row.interest, currencyCode)}</td>
                    <td className="px-6 py-3 font-medium text-slate-700 whitespace-nowrap">{formatCurrency(row.balance, currencyCode)}</td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
