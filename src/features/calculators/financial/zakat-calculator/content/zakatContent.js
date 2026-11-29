import React from "react";
import Link from "next/link";
import { ZAKAT_CONFIG } from "../constants/zakatConfig";

export const ZAKAT_FAQS = [
  {
    question: "How much zakat is due on 1 tola of gold?",
    answer:
      "At Rs 387,836 per tola, it is about Rs 9,696, if your total wealth meets the nisab. One tola of gold alone, with no other zakatable assets, is below the gold nisab."
  },
  {
    question: "How much zakat is due on 1 lakh rupees?",
    answer:
      "It is Rs 2,500 if your total zakatable wealth meets the nisab. Rs 100,000 alone is below the silver nisab shown above."
  },
  {
    question: "How much zakat is due on Rs 10,000?",
    answer: "It is Rs 250 when this money is part of wealth that meets the nisab."
  },
  {
    question: "Is zakat due on jewellery I wear?",
    answer: "In the Hanafi school, yes. Other schools differ, so ask a qualified scholar."
  },
  {
    question: "What debts can I deduct?",
    answer:
      "Deduct loans and bills that are currently due. For long-term instalments, scholars' views differ; many count only the next 12 months."
  },
  {
    question: "When does Ramadan 2027 start in Pakistan?",
    answer:
      "It is expected on 8 or 9 February 2027, subject to moon sighting. Your zakat date depends on your own lunar year, not only on Ramadan."
  },
  {
    question: "What is the bank zakat deduction nisab?",
    answer:
      "For Ramadan 2026 it was Rs 503,529 for savings and similar accounts. This is a past figure; check the official 2027 announcement."
  }
];

export default function ZakatContent() {
  return (
    <div className="space-y-8 no-print">
      {/* How to calculate zakat */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-5 text-slate-700 text-sm md:text-base leading-relaxed">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-2xl font-black text-slate-900">How to calculate zakat</h2>
          <span className="text-xs text-slate-500 font-medium">
            Rates as of {ZAKAT_CONFIG.rateDate} ·{" "}
            <a
              href={ZAKAT_CONFIG.rateSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline font-semibold"
            >
              Check today&apos;s rate (UrduPoint)
            </a>
          </span>
        </div>

        <ol className="list-decimal list-inside space-y-2">
          <li>Add your zakatable assets: gold, silver, cash, savings, investments and trade stock.</li>
          <li>Subtract debts and bills that are due now.</li>
          <li>If the result meets the nisab, multiply it by 2.5%.</li>
        </ol>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs md:text-sm">
          <p className="font-bold text-slate-900 mb-1">Worked Example</p>
          <p>
            5 tola of 24K gold (Rs 1,939,180) plus 20 tola of silver (Rs 97,020) equals Rs 2,036,200. Zakat is{" "}
            <strong>Rs 50,905</strong>. Rates are for {ZAKAT_CONFIG.rateDate}.
          </p>
        </div>

        <div className="pt-2">
          <img
            src="/images/zakat/how-to-calculate-zakat.webp"
            alt="How to calculate zakat in three steps"
            width={800}
            height={300}
            loading="lazy"
            className="w-full h-auto rounded-2xl border border-slate-200"
          />
        </div>
      </section>

      {/* Zakat nisab on gold and silver */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-5 text-slate-700 text-sm md:text-base leading-relaxed">
        <h2 className="text-2xl font-black text-slate-900">Zakat nisab on gold and silver</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-900">
                <th className="py-3 pr-4 font-extrabold">Basis</th>
                <th className="py-3 pr-4 font-extrabold">Weight</th>
                <th className="py-3 font-extrabold">Value on {ZAKAT_CONFIG.rateDate} (PKR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 pr-4 font-bold text-slate-900">Gold</td>
                <td className="py-3 pr-4">7.5 tola (87.48 g)</td>
                <td className="py-3 font-semibold">2,908,770</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-bold text-slate-900">Silver</td>
                <td className="py-3 pr-4">52.5 tola (612.36 g)</td>
                <td className="py-3 font-semibold">254,678</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div>
          <img
            src="/images/zakat/zakat-nisab-gold-silver-tola.webp"
            alt="Zakat nisab: 7.5 tola gold or 52.5 tola silver"
            width={800}
            height={360}
            loading="lazy"
            className="w-full h-auto rounded-2xl border border-slate-200"
          />
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-5">
        <h2 className="text-2xl font-black text-slate-900">Frequently Asked Questions</h2>
        <div className="divide-y divide-slate-100">
          {ZAKAT_FAQS.map((faq) => (
            <div key={faq.question} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">{faq.question}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        <p className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs md:text-sm font-medium">
          <strong>Disclaimer:</strong> This calculator gives an estimate. For complex assets or fiqh questions, consult a qualified scholar.
        </p>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-semibold">
          <Link href="/percentage-calculator" className="text-indigo-600 hover:underline">
            Percentage Calculator &rarr;
          </Link>
          <Link href="/savings-calculator" className="text-indigo-600 hover:underline">
            Savings Calculator &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
