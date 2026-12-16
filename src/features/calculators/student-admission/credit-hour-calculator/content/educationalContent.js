import Link from "next/link";

export default function EducationalContent() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 prose prose-slate">
      <h2 className="text-3xl font-bold text-slate-800 mb-6">Understanding Credit Hours</h2>
      
      <p className="text-slate-600 mb-8 text-lg">
        Whether you are planning your upcoming semester or mapping out your entire path to graduation, understanding how credit hours work helps you track academic progress. 
      </p>

      <h3 className="text-2xl font-bold text-slate-800 mt-10 mb-4">What Is a Credit Hour?</h3>
      <p className="text-slate-600 mb-6">
        A <strong>credit hour</strong> is the standard unit of measurement used by educational institutions to represent the amount of academic work a student completes. Many institutions define one credit hour as one hour of classroom instruction plus approximately two hours of outside study per week over a standard semester, though institutions may define this differently. Always check your institution's catalog for the definition that applies to you.
      </p>

      <h3 className="text-2xl font-bold text-slate-800 mt-10 mb-4">How to Calculate Credit Hours</h3>
      <p className="text-slate-600 mb-4">
        Calculating your total credit hours is straightforward: add up the individual credit values of all the courses you have successfully completed.
      </p>
      <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-6 font-mono text-sm">
        <strong>Formula:</strong> Total Credit Hours = Course 1 Credits + Course 2 Credits + Course 3 Credits...
      </div>
      <p className="text-slate-600 mb-6">
        For example, if you complete three courses worth 3 credits each and one course worth 4 credits, your total for that semester would be 13 credit hours.
      </p>

      <h3 className="text-2xl font-bold text-slate-800 mt-10 mb-4">How Many Credit Hours Is Full-Time?</h3>
      <p className="text-slate-600 mb-6">
        Full-time enrollment thresholds vary by institution, country, and aid program. Many U.S. universities set a minimum of <strong>12 credit hours per semester</strong> for full-time undergraduate status, but you should confirm with your registrar what your institution considers full-time — particularly if financial aid or visa status is involved.
      </p>

      <h3 className="text-2xl font-bold text-slate-800 mt-10 mb-4">How Many Credit Hours Are Needed for a Bachelor's Degree?</h3>
      <p className="text-slate-600 mb-6">
        Degree requirements differ by institution and program. Many U.S. bachelor's degree programs require around <strong>120 credit hours</strong>, but some programs require more. Associate degrees and graduate degrees have their own requirements. Always check your institution's academic catalog for the actual number your program requires.
      </p>
      
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-8 mt-4">
        <h4 className="text-lg font-bold text-blue-900 mb-2">Institution Variations</h4>
        <p className="text-blue-800 text-sm m-0">
          Credit-hour policies and graduation requirements vary by institution, academic program, and country. Always consult your university's official academic catalog or your academic advisor for the requirements specific to your program.
        </p>
      </div>

      <h3 className="text-2xl font-bold text-slate-800 mt-10 mb-4">Credit Hours vs Contact Hours</h3>
      <p className="text-slate-600 mb-6">
        <strong>Contact hours</strong> refer to the actual time you spend in a classroom or lab directly interacting with an instructor. <strong>Credit hours</strong> represent the overall value of the course towards your degree. A course might have 4 contact hours (e.g., 3 hours of lecture and 1 hour of lab) but only be worth 3 credit hours, depending on the institution's curriculum structure.
      </p>

      <h3 className="text-2xl font-bold text-slate-800 mt-10 mb-4">How Credit Hours Affect GPA</h3>
      <p className="text-slate-600 mb-6">
        Credit hours act as the "weight" in your Grade Point Average (GPA) calculation. A 4-credit course has a larger impact on your overall GPA than a 3-credit course. To calculate your GPA, multiply the numeric value of your grade (e.g., A = 4.0) by the number of credit hours for that course, sum those products for all courses, then divide by the total credit hours attempted.
      </p>

      {/* Internal contextual links back to related calculators */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mt-8">
        <h4 className="text-base font-bold text-slate-800 mb-3">Related Academic Calculators</h4>
        <div className="flex flex-wrap gap-3">
          <Link href="/gpa-calculator" className="px-3 py-1.5 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">GPA Calculator</Link>
          <Link href="/cgpa-calculator" className="px-3 py-1.5 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">CGPA Calculator</Link>
          <Link href="/sgpa-calculator" className="px-3 py-1.5 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">SGPA Calculator</Link>
          <Link href="/quarter-to-semester-credit-calculator" className="px-3 py-1.5 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">Quarter Credits to Semester Credits Calculator</Link>
          <Link href="/how-to-calculate-gpa" className="px-3 py-1.5 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">How to Calculate GPA</Link>
          <Link href="/final-grade-calculator" className="px-3 py-1.5 bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 text-xs font-bold rounded-lg transition-all">Final Grade Calculator</Link>
        </div>
      </div>
    </div>
  );
}
