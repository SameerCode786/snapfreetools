import Link from "next/link";
import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import CGPACalculatorFeature from "@/features/student-hub/calculators/cgpa";

export function generateMetadata() {
  return generatePageMetadata("cgpa-calculator");
}

const LAST_REVIEWED = "2026-12-02";

export default function Page() {
  const faqs = [
    {
      question: "How is CGPA calculated from GPA?",
      answer: "To calculate CGPA, multiply each semester's GPA by its credit hours to get semester grade points. Sum these grade points, and divide by the total cumulative credit hours attempted."
    },
    {
      question: "Can I convert CGPA to a 4.0 scale?",
      answer: "Yes, if your CGPA is on a different scale (like 5.0 or 10.0), you can convert it proportionally or using academic charts to match standard 4.0 equivalents."
    },
    {
      question: "How do I raise my CGPA?",
      answer: "To raise your CGPA, focus on earning high GPAs in future semesters with higher credit weights, as courses with more credits impact your cumulative average more heavily."
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/cgpa-calculator/#webpage",
        "url": "https://www.snapfreetools.com/cgpa-calculator",
        "name": "CGPA Calculator - Calculate Cumulative GPA Online",
        "description": "Calculate your Cumulative Grade Point Average (CGPA) quickly. Input past semester grades and credit hours to find your total CGPA.",
        "dateModified": LAST_REVIEWED,
        "breadcrumb": {
          "@id": "https://www.snapfreetools.com/cgpa-calculator/#breadcrumb"
        }
      },
      {
        "@type": "SoftwareApplication",
        "name": "SnapFree CGPA Calculator",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": "Calculate your Cumulative Grade Point Average (CGPA) online. Aggregates multiple semester GPAs and credit hours.",
        "url": "https://www.snapfreetools.com/cgpa-calculator"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.snapfreetools.com/cgpa-calculator/#breadcrumb",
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
            "name": "CGPA Calculator",
            "item": "https://www.snapfreetools.com/cgpa-calculator"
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
      <CGPACalculatorFeature faqs={faqs} />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-sm text-slate-600">
        <p className="leading-relaxed">
          Looking for a US 4.0-scale cumulative average? Try our{" "}
          <Link href="/us-gpa/cumulative-gpa-calculator" className="text-amber-700 font-semibold hover:underline">
            Cumulative GPA calculator
          </Link>{" "}
          designed for US college and university grading policies.
        </p>
      </section>
    </>
  );
}
