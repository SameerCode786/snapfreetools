import Link from "next/link";
import CalculatorLayout from "@/features/student-hub/shared/components/CalculatorLayout";
import FAQSection from "@/features/student-hub/shared/components/FAQSection";
import QuarterSemesterCalculator from "./components/QuarterSemesterCalculator";
import EducationalContent from "./content/EducationalContent";

export default function QuarterSemesterCreditCalculatorFeature({ faqs, lastReviewed }) {
  return (
    <CalculatorLayout
      title="Quarter Credits to Semester Credits Calculator"
      description="Convert quarter credits to semester credits, or semester credits to quarter credits, using a common U.S. estimate."
      currentSlug="quarter-to-semester-credit-calculator"
      compact
      hideRelatedCalculators
      hideShare
      disableSchema
    >
      <section className="space-y-4">
        <header className="space-y-2">
          <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Quarter Credits to Semester Credits Calculator
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Convert quarter credits to semester credits—or reverse the calculation. Add one value or several
            courses for an instant estimate; your receiving college sets its own transfer policy.
          </p>
        </header>
        <QuarterSemesterCalculator />
      </section>

      <EducationalContent lastReviewed={lastReviewed} />

      <section aria-labelledby="related-academic-tools" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 id="related-academic-tools" className="text-xl font-extrabold text-slate-900">Related academic tools</h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          Continue planning with calculators for credits, grades, and U.S. GPA.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/credit-hour-calculator", label: "Credit Hour Calculator", description: "Total credits and track degree progress." },
            { href: "/gpa-calculator", label: "GPA Calculator", description: "Calculate semester or course GPA." },
            { href: "/cgpa-calculator", label: "CGPA Calculator", description: "Calculate cumulative GPA across terms." },
            { href: "/final-grade-calculator", label: "Final Grade Calculator", description: "Find the score needed on your final." },
            { href: "/us-gpa", label: "US GPA Calculators", description: "Explore U.S. high school and college GPA tools." },
          ].map((tool) => (
            <li key={tool.href}>
              <Link
                href={tool.href}
                className="block h-full rounded-xl border border-slate-200 p-3 transition hover:border-amber-300 hover:bg-amber-50/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-100"
              >
                <span className="font-bold text-slate-900">{tool.label}</span>
                <span className="mt-1 block text-xs leading-relaxed text-slate-600">{tool.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <FAQSection faqs={faqs} />
    </CalculatorLayout>
  );
}
