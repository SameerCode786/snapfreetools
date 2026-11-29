"use client";

import React, { useState, useEffect, useMemo } from "react";
import CalculatorLayout from "@/features/student-hub/shared/components/CalculatorLayout";
import ModeSwitcher from "./components/ModeSwitcher";
import LoanInputForm from "./components/LoanInputForm";
import LoanResultDashboard from "./components/LoanResultDashboard";
import AmortizationSchedule from "./components/AmortizationSchedule";
import WhatIfSimulator from "./components/WhatIfSimulator";
import LoanComparison from "./components/LoanComparison";
import LoanInsights from "./components/LoanInsights";
import { EDUCATIONAL_CONTENT } from "./content/educationalContent";
import {
  calculateStandardAmortization,
  calculateAffordability,
  calculateReverseLoan,
  generateYearlySchedule,
  getFrequencyDetails,
  computeTotalPeriods
} from "./utils/calculations";
import {
  validateLoanInput,
  validateAffordabilityInput,
  validateExtraPaymentInput
} from "./utils/validation";
import {
  generateStandardRecommendations,
  generateAffordabilityRecommendations
} from "./utils/recommendations";

export default function LoanCalculatorFeature({ faqs, disableSchema = false }) {
  const [mode, setMode] = useState("standard");
  const [data, setData] = useState({
    amount: "",
    interest: "",
    term: "",
    termUnit: "years",
    frequency: "monthly",
    currencyCode: "USD",
    startDate: "",
    extraMonthly: "",
    extraYearly: "",
    oneTimeAmount: "",
    oneTimePeriod: "",
    income: "",
    expenses: "",
    desiredDti: "",
    payment: "",
    extraPayment: ""
  });

  const [dataB, setDataB] = useState({
    amount: "",
    interest: "",
    term: "",
    termUnit: "years",
    frequency: "monthly"
  });

  const [validation, setValidation] = useState({ isValid: true, errors: {} });
  const [validationB, setValidationB] = useState({ isValid: true, errors: {} });

  const [result, setResult] = useState(null);
  const [resultB, setResultB] = useState(null);
  const [yearlySchedule, setYearlySchedule] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  const isExample =
    mode === "standard" &&
    data.amount === "" &&
    data.interest === "" &&
    data.term === "";

  const exampleBundle = useMemo(() => {
    const res = calculateStandardAmortization(200000, 6, 360, 12, 0);
    const yearly = generateYearlySchedule(res.schedule, 12);
    return { res, yearly };
  }, []);

  const updateData = (field, value) => setData((prev) => ({ ...prev, [field]: value }));
  const updateDataB = (field, value) => setDataB((prev) => ({ ...prev, [field]: value }));

  useEffect(() => {
    let currentValidation = { isValid: true, errors: {} };
    if (isExample) {
      setValidation({ isValid: true, errors: {} });
      return;
    }
    if (mode === "standard" || mode === "comparison") {
      currentValidation = validateLoanInput(data);
    } else if (mode === "affordability") {
      currentValidation = validateAffordabilityInput(data);
    } else if (mode === "extra") {
      currentValidation = validateLoanInput(data);
      const extraVal = validateExtraPaymentInput(data);
      if (!extraVal.isValid) currentValidation.isValid = false;
      currentValidation.errors = { ...currentValidation.errors, ...extraVal.errors };
    }

    setValidation(currentValidation);

    if (mode === "comparison") {
      setValidationB(validateLoanInput(dataB));
    }
  }, [data, dataB, mode, isExample]);

  useEffect(() => {
    if (isExample) {
      setResult(null);
      setYearlySchedule([]);
      setRecommendations([]);
      return;
    }

    if (!validation.isValid) {
      setResult(null);
      setYearlySchedule([]);
      setRecommendations([]);
      return;
    }

    let p, rAnnual, n, freq;

    if (mode === "standard" || mode === "comparison") {
      p = Number(data.amount);
      rAnnual = Number(data.interest);
      freq = getFrequencyDetails(data.frequency);
      n = computeTotalPeriods(data.term, data.termUnit, freq.periodsPerYear);
    } else if (mode === "extra") {
      p = Number(data.amount);
      rAnnual = Number(data.interest);
      freq = getFrequencyDetails("monthly");
      n = Math.max(1, Math.round(Number(data.term)));
    }

    if (mode === "standard") {
      const extraCfg = {
        extraMonthly: Number(data.extraMonthly) || 0,
        extraYearly: Number(data.extraYearly) || 0,
        oneTimeAmount: Number(data.oneTimeAmount) || 0,
        oneTimePeriod: Number(data.oneTimePeriod) || 0,
        startDate: data.startDate || ""
      };
      const hasAnyExtra =
        extraCfg.extraMonthly > 0 ||
        extraCfg.extraYearly > 0 ||
        (extraCfg.oneTimeAmount > 0 && extraCfg.oneTimePeriod > 0);

      const baseline = hasAnyExtra
        ? calculateStandardAmortization(p, rAnnual, n, freq.periodsPerYear, { startDate: extraCfg.startDate })
        : null;
      const res = calculateStandardAmortization(p, rAnnual, n, freq.periodsPerYear, extraCfg);
      if (hasAnyExtra && !res.isEmpty && baseline && !baseline.isEmpty) {
        res.baselineInterest = baseline.totalInterest;
        res.interestSaved = Math.max(0, baseline.totalInterest - res.totalInterest);
        res.paymentsSaved = Math.max(0, baseline.totalPeriodsActual - res.totalPeriodsActual);
      }
      setResult(res);
      if (!res.isEmpty) {
        setYearlySchedule(generateYearlySchedule(res.schedule, freq.periodsPerYear));
        setRecommendations(generateStandardRecommendations(res, data.currencyCode));
      } else {
        setYearlySchedule([]);
        setRecommendations([]);
      }
    }

    if (mode === "comparison") {
      const res = calculateStandardAmortization(p, rAnnual, n, freq.periodsPerYear, 0);
      setResult(res);
      if (!res.isEmpty) {
        setYearlySchedule(generateYearlySchedule(res.schedule, freq.periodsPerYear));
        setRecommendations(generateStandardRecommendations(res, data.currencyCode));
      } else {
        setYearlySchedule([]);
        setRecommendations([]);
      }
    }

    if (mode === "extra") {
      const extraPmt = Number(data.extraPayment) || 0;
      const baseline = calculateStandardAmortization(p, rAnnual, n, 12, 0);
      const res = calculateStandardAmortization(p, rAnnual, n, 12, extraPmt);
      if (!res.isEmpty && !baseline.isEmpty) {
        res.baselineInterest = baseline.totalInterest;
        res.interestSaved = Math.max(0, baseline.totalInterest - res.totalInterest);
        res.paymentsSaved = Math.max(0, baseline.totalPeriodsActual - res.totalPeriodsActual);
      }
      setResult(res);
      if (!res.isEmpty) {
        setYearlySchedule(generateYearlySchedule(res.schedule, 12));
        setRecommendations(generateStandardRecommendations(res, data.currencyCode));
      }
    }

    if (mode === "affordability") {
      const res = calculateAffordability(
        Number(data.income),
        Number(data.expenses),
        Number(data.expenses),
        Number(data.desiredDti),
        Number(data.interest),
        Number(data.term)
      );
      setResult(res);
      setRecommendations(generateAffordabilityRecommendations(res, data.currencyCode));
    }

    if (mode === "reverse") {
      const res = calculateReverseLoan(Number(data.payment), Number(data.interest), Number(data.term));
      setResult(res);
      setRecommendations([]);
    }

    if (mode === "comparison" && validationB.isValid) {
      const pB = Number(dataB.amount);
      const rAnnualB = Number(dataB.interest);
      const freqB = getFrequencyDetails(dataB.frequency);
      const nB = computeTotalPeriods(dataB.term, dataB.termUnit, freqB.periodsPerYear);

      const resB = calculateStandardAmortization(pB, rAnnualB, nB, freqB.periodsPerYear, 0);
      setResultB(resB);
    }
  }, [data, dataB, mode, validation.isValid, validationB?.isValid, isExample]);

  const activeDisplayResult = isExample ? exampleBundle.res : result;
  const activeDisplayYearly = isExample ? exampleBundle.yearly : yearlySchedule;
  const activeDisplayFull = activeDisplayResult && !activeDisplayResult.isEmpty ? activeDisplayResult.schedule : [];

  return (
    <CalculatorLayout
      title="Loan Calculator & Amortization Schedule with Extra Payments"
      description="Calculate loan payments, view a yearly or monthly amortization schedule, and model extra monthly, yearly, or one-time payments."
      currentSlug="loan-calculator"
      activeResult={isExample ? null : result}
      faqs={faqs}
      educationalContent={<EDUCATIONAL_CONTENT />}
      disableSchema={disableSchema}
    >
      <div className="w-full space-y-6">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-2 no-print">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900">
            Loan Calculator &amp; Amortization Schedule with Extra Payments
          </h1>
          <p className="text-slate-600 text-sm font-medium leading-relaxed">
            Estimate fixed-rate loan payments, generate a yearly or payment-by-payment amortization schedule, and calculate interest and time saved from extra monthly, yearly, or one-time payments.
          </p>
        </div>

        <div className="no-print">
          <ModeSwitcher currentMode={mode} onModeChange={setMode} />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-3/5">
            <div className="no-print">
              <LoanInputForm
                currentMode={mode}
                data={data}
                updateData={updateData}
                validation={validation}
              />
            </div>

            {mode === "comparison" && (
              <div className="mt-8 no-print">
                <h3 className="text-sm font-bold text-slate-700 mb-3">Loan B Details</h3>
                <LoanInputForm
                  currentMode="standard"
                  data={dataB}
                  updateData={updateDataB}
                  validation={validationB}
                />
              </div>
            )}

            {mode === "comparison" ? (
              <LoanComparison resultA={result} resultB={resultB} currencyCode={data.currencyCode} />
            ) : (
              <>
                <LoanResultDashboard
                  result={activeDisplayResult}
                  mode={mode}
                  currencyCode={data.currencyCode}
                  isExample={isExample}
                />
                {(mode === "standard" || mode === "extra") && (
                  <div className="no-print">
                    <WhatIfSimulator
                      originalData={data}
                      originalResult={result}
                      currencyCode={data.currencyCode}
                      mode={mode}
                    />
                  </div>
                )}
                {(mode === "standard" || mode === "extra") && (
                  <AmortizationSchedule
                    yearlySchedule={activeDisplayYearly}
                    fullSchedule={activeDisplayFull}
                    result={activeDisplayResult}
                    currencyCode={data.currencyCode}
                    isExample={isExample}
                  />
                )}
              </>
            )}
          </div>

          <div className="w-full lg:w-2/5 no-print">
            <div className="sticky top-6">
              <LoanInsights recommendations={recommendations} />

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <p className="text-xs text-slate-500">
                  <strong>Not financial advice:</strong> This calculator provides mathematical estimates for informational purposes only. Actual loan payments, rates, fees, eligibility, and approval requirements vary by lender and loan agreement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}
