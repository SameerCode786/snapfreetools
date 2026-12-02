import { generatePageMetadata } from "@/seo/metadata";
import { JsonLd } from "@/seo/structured-data";
import SGPACalculatorFeature from "@/features/student-hub/calculators/sgpa";

export function generateMetadata() {
  return generatePageMetadata("sgpa-calculator");
}

const LAST_REVIEWED = "2026-12-02";

export default function Page() {
  const faqs = [
    {
      question: "How is SGPA calculated?",
      answer: "SGPA is calculated by dividing total semester grade points earned by the total credit hours registered. Each grade letter is mapped to grade points, multiplied by course credits, summed, and divided."
    },
    {
      question: "How do I convert SGPA to CGPA?",
      answer: "To convert multiple SGPAs into a Cumulative GPA (CGPA), you must take the weighted average. Multiply each semester's SGPA by its total credit hours, add them together, and divide by the cumulative sum of all credit hours."
    },
    {
      question: "Does SGPA count failed courses?",
      answer: "Yes, failed classes (grade F, points 0) are factored into your SGPA. The credit hours of the failed class are added to your attempted credits, which lowers your term average."
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.snapfreetools.com/sgpa-calculator/#webpage",
        "url": "https://www.snapfreetools.com/sgpa-calculator",
        "name": "SGPA Calculator - Calculate Semester GPA Online",
        "description": "Easily calculate your Semester Grade Point Average (SGPA) for free. Input course names, credits, and grades to get your SGPA instantly.",
        "dateModified": LAST_REVIEWED,
        "breadcrumb": {
          "@id": "https://www.snapfreetools.com/sgpa-calculator/#breadcrumb"
        }
      },
      {
        "@type": "SoftwareApplication",
        "name": "SnapFree SGPA Calculator",
        "applicationCategory": "EducationalApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "description": "Calculate your Semester Grade Point Average (SGPA) for individual terms online for free.",
        "url": "https://www.snapfreetools.com/sgpa-calculator"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.snapfreetools.com/sgpa-calculator/#breadcrumb",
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
            "name": "SGPA Calculator",
            "item": "https://www.snapfreetools.com/sgpa-calculator"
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
      <SGPACalculatorFeature faqs={faqs} />
    </>
  );
}
