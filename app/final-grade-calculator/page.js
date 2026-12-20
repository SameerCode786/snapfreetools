import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import FinalGradeCalculatorFeature from "@/features/student-hub/calculators/final-grade";

export function generateMetadata() {
  return generatePageMetadata("final-grade-calculator");
}

const LAST_REVIEWED = "2026-11-30";

export default function Page() {
  const faqs = [
    {
      question: "How do you figure out what grade you need on a final?",
      answer: "Use the final grade formula: Exam Score = [Target Grade - Current Grade * (1 - Final Weight)] / Final Weight. This reveals the percentage grade required on the test."
    },
    {
      question: "What does it mean if my required final exam score is negative?",
      answer: "If the calculator gives a negative result or 0%, it means your current grade is high enough that you have already secured your target grade, even if you fail the final exam."
    },
    {
      question: "How do weighted classes impact final grades?",
      answer: "In a weighted class, grades are split into categories (like tests, homework, and finals). The final exam category weight represents the percentage it counts towards your total final class grade."
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/final-grade-calculator/#webpage",
        "url": "https://www.snapfreetools.com/final-grade-calculator",
        "name": "Final Grade Calculator - Find Required Exam Score",
        "description": "Calculate the exact grade you need on your final exam to pass your class or earn an A. Quick, customizable grading weights.",
        "dateModified": LAST_REVIEWED,
        "breadcrumb": {
          "@id": "https://www.snapfreetools.com/final-grade-calculator/#breadcrumb"
        }
      },
      {
        "@type": "SoftwareApplication",
        "name": "Final Grade Calculator",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": "Calculate the exact grade you need on your final exam to pass your class or reach an A average.",
        "url": "https://www.snapfreetools.com/final-grade-calculator"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.snapfreetools.com/final-grade-calculator/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.snapfreetools.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Calculators",
            "item": "https://www.snapfreetools.com/calculators"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Final Grade Calculator",
            "item": "https://www.snapfreetools.com/final-grade-calculator"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  return (
    <>
      <JsonLd schema={schema} />
      <FinalGradeCalculatorFeature faqs={faqs} />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-6 text-slate-600">
        <h2 className="text-2xl font-bold text-slate-900">How to Calculate What Grade You Need on Your Final</h2>
        <p className="leading-relaxed">
          To find the exact score required on your final exam, use the standard weighted final grade formula:{" "}
          <strong>Required Final Score = [Target Grade − Current Grade × (1 − Final Weight)] ÷ Final Weight</strong>{" "}
          (with the final exam weight expressed as a decimal, such as 0.40 for 40%).
        </p>
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2 text-sm">
          <h3 className="font-bold text-slate-900">Worked Examples</h3>
          <p>
            <strong>Example 1:</strong> Current grade <strong>80%</strong>, desired course grade <strong>85%</strong>, final exam weight <strong>40%</strong> →{" "}
            <code>[85 − 80 × (1 − 0.40)] ÷ 0.40 = 92.5%</code> needed on the final.
          </p>
          <p>
            <strong>Example 2:</strong> Current grade <strong>90%</strong>, desired course grade <strong>90%</strong>, final exam weight <strong>30%</strong> →{" "}
            <code>[90 − 90 × (1 − 0.30)] ÷ 0.30 = 90%</code> needed on the final.
          </p>
        </div>
        <h3 className="text-xl font-bold text-slate-900">Scores Above 100% or Below 0%</h3>
        <p className="leading-relaxed">
          If the required score exceeds <strong>100%</strong>, your target course grade cannot be reached without extra credit or a curve. If the result is <strong>0% or negative</strong>, you have already secured your target grade regardless of your final exam score.
        </p>
        <p className="text-sm leading-relaxed">
          Need to compute your current weighted coursework first? Use our{" "}
          <Link href="/grade-calculator" className="text-amber-700 font-semibold hover:underline">Grade Calculator</Link>, or plan your overall semester average with the{" "}
          <Link href="/gpa-calculator" className="text-amber-700 font-semibold hover:underline">GPA Calculator</Link>.
        </p>
      </section>
    </>
  );
}
