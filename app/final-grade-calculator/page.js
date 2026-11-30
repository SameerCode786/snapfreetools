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
    </>
  );
}
