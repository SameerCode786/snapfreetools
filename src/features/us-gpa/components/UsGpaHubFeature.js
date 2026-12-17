import Link from "next/link";
import { ArrowRight, Award, GraduationCap, ShieldCheck } from "lucide-react";

const US_GPA_TOOLS = [
  {
    title: "High School GPA Calculator",
    href: "/us-gpa/high-school-gpa-calculator",
    badge: "Weighted & Unweighted",
    description:
      "Calculate your unweighted 4.0 and weighted high school GPA with Honors, AP, and IB course bumps. Choose +0.5/+1.0, +0.5/+0.5, or custom weights.",
    cta: "Open High School GPA",
  },
  {
    title: "UC GPA Calculator",
    href: "/us-gpa/uc-gpa-calculator",
    badge: "10th–11th A–G Rules",
    description:
      "Compute your University of California unweighted, weighted-capped (8-semester / 4-10th-grade cap), and fully weighted GPA using UC rules.",
    cta: "Open UC GPA",
  },
  {
    title: "Cumulative & Target GPA",
    href: "/us-gpa/cumulative-gpa-calculator",
    badge: "US 4.0 Scale",
    description:
      "Combine your prior cumulative GPA and credits with new semester courses, or calculate the required GPA to reach your target GPA.",
    cta: "Open Cumulative GPA",
  },
  {
    title: "General 4.0 GPA Calculator",
    href: "/gpa-calculator",
    badge: "Quick Semester GPA",
    description:
      "Need a fast standard 4.0 or 5.0 semester GPA calculation without course-level Honors/AP tags? Use our general GPA calculator.",
    cta: "Open General GPA",
  },
];

export default function UsGpaHubFeature() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
        <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/calculators" className="hover:text-amber-600 transition-colors">Calculators</Link>
        <span>/</span>
        <span className="text-slate-800">US GPA Calculators</span>
      </nav>

      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/70 text-amber-800 text-xs font-bold">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>US High School &amp; University Admissions</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          US GPA Calculators
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          Free, browser-based GPA calculators built for US high school students and families. Calculate unweighted 4.0 and weighted GPAs with selectable Honors/AP/IB bumps, or compute your University of California (UC) capped and uncapped GPA using official UC rules.
        </p>
      </header>

      <section aria-label="US GPA Tools" className="space-y-5">
        <h2 className="text-xl font-extrabold text-slate-900">Available US GPA Calculators</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {US_GPA_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group p-6 rounded-3xl bg-white border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                    {tool.badge}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-amber-700 transition-colors">
                  {tool.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{tool.description}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 group-hover:gap-2.5 transition-all">
                <span>{tool.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="credit-conversion-tool" className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <h2 id="credit-conversion-tool" className="text-lg font-extrabold text-slate-900">Changing between U.S. credit systems?</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          Estimate quarter-to-semester or semester-to-quarter credits with the{" "}
          <Link href="/quarter-to-semester-credit-calculator" className="font-semibold text-amber-700 underline decoration-amber-300 underline-offset-2 hover:text-amber-900">
            Quarter Credits to Semester Credits Calculator
          </Link>
          . Transfer credit awards and rounding are set by the receiving college.
        </p>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
        <div className="space-y-4 text-sm text-slate-600">
          <div>
            <h3 className="font-bold text-slate-900">What is the difference between unweighted and weighted GPA?</h3>
            <p className="mt-1">
              An unweighted GPA uses a 4.0 scale where an A is 4.0 regardless of course difficulty. A weighted GPA adds extra points (commonly +0.5 for Honors and +1.0 for AP or IB) to reflect course rigor, though exact weights vary by school district.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900">How does UC GPA differ from standard high school GPA?</h3>
            <p className="mt-1">
              UC GPA counts only A–G courses from the summer after 9th grade through the summer after 11th grade, ignores plus/minus modifiers (A+ and A- both equal 4), and caps extra honors points at 8 semesters total (max 4 from 10th grade).
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">Related Academic Tools &amp; Guides</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Need to check your current course standing before computing semester GPA? Use our{" "}
          <Link href="/grade-calculator" className="text-amber-700 font-semibold hover:underline">
            Grade Calculator
          </Link>{" "}
          or explore funding estimates with the{" "}
          <Link href="/scholarship-calculator" className="text-amber-700 font-semibold hover:underline">
            Scholarship Calculator
          </Link>
          . You can also browse our{" "}
          <Link href="/blog/top-student-calculators-for-college" className="text-amber-700 font-semibold hover:underline">
            top student calculators for college
          </Link>{" "}
          guide.
        </p>
      </section>

      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-3 text-xs sm:text-sm text-slate-600">
        <div className="flex items-center gap-2 font-bold text-slate-800">
          <ShieldCheck className="w-4 h-4 text-amber-600" />
          <span>Official Sources &amp; Disclaimer (Last verified: December 2026)</span>
        </div>
        <p>
          Standard 4.0 scale guidance is referenced from{" "}
          <a href="https://bigfuture.collegeboard.org/plan-for-college/get-started/how-to-calculate-gpa-4.0-scale" target="_blank" rel="noopener noreferrer" className="text-amber-700 font-semibold hover:underline">
            College Board BigFuture
          </a>
          . UC GPA rules are referenced from{" "}
          <a href="https://admission.universityofcalifornia.edu/admission-requirements/first-year-requirements/gpa-requirement.html" target="_blank" rel="noopener noreferrer" className="text-amber-700 font-semibold hover:underline">
            University of California Admissions
          </a>
          . Always confirm your school district&apos;s exact weighting policy on your official transcript.
        </p>
      </section>
    </div>
  );
}
