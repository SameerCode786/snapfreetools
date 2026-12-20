import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import GPACalculatorFeature from "@/features/student-hub/calculators/gpa";

export function generateMetadata() {
  return generatePageMetadata("gpa-calculator");
}

const LAST_REVIEWED = "2026-12-02";

export default function Page() {
  const faqs = [
    {
      question: "How do I calculate GPA on a 4.0 scale?",
      answer: "A standard 4.0 scale GPA matches letter grades to points: A=4.0, A-=3.7, B+=3.3, B=3.0, B-=2.7, C+=2.3, C=2.0, D=1.0, F=0.0. To calculate, multiply course grade points by course credits, sum them, and divide by the total credits."
    },
    {
      question: "What is the difference between weighted and unweighted GPA?",
      answer: "Unweighted GPA calculates grades on a 4.0 scale regardless of class difficulty. Weighted GPA assigns extra points (typically +0.5 for honors and +1.0 for AP/IB courses) to reflect academic challenge."
    },
    {
      question: "Does GPA include pass/fail classes?",
      answer: "No. Classes taken as pass/fail (P/F) or satisfactory/unsatisfactory typically award credits but are excluded from grade point average calculations."
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/gpa-calculator/#webpage",
        "url": "https://www.snapfreetools.com/gpa-calculator",
        "name": "GPA Calculator - Calculate GPA Online Free",
        "description": "Calculate GPA instantly using our free GPA Calculator. Supports semester GPA, cumulative GPA, grade points and credit hours.",
        "dateModified": LAST_REVIEWED,
        "breadcrumb": {
          "@id": "https://www.snapfreetools.com/gpa-calculator/#breadcrumb"
        }
      },
      {
        "@type": "SoftwareApplication",
        "name": "SnapFree GPA Calculator",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": "Calculate semester GPA online free using standard 4.0 scale, standard 5.0 scale, or custom university systems.",
        "url": "https://www.snapfreetools.com/gpa-calculator"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.snapfreetools.com/gpa-calculator/#breadcrumb",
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
            "name": "GPA Calculator",
            "item": "https://www.snapfreetools.com/gpa-calculator"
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
      <GPACalculatorFeature faqs={faqs} disableSchema={true} />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-sm text-slate-600">
        <p className="leading-relaxed">
          Have percentage grades instead of letter grades? Use our{" "}
          <Link href="/percentage-to-gpa" className="text-amber-700 font-semibold hover:underline">
            Convert percentage to GPA
          </Link>{" "}
          tool, or explore{" "}
          <Link href="/us-gpa" className="text-amber-700 font-semibold hover:underline">
            US GPA calculators
          </Link>{" "}
          for high school, cumulative, and UC-specific grading scales.
        </p>
      </section>
    </>
  );
}
