import { generatePageMetadata } from "@/seo/metadata";
import { getSoftwareApplicationSchema, getFAQSchema, getBreadcrumbSchema } from "@/features/student-hub/utils/schemaMappers";
import { JsonLd } from "@/seo/structured-data";
import { DISCOUNT_FAQS } from "@/features/calculators/utility/discount-calculator/content/faqs";
import DiscountCalculatorFeature from "@/features/calculators/utility/discount-calculator";

export function generateMetadata() {
  return generatePageMetadata("discount-calculator");
}

export default function Page() {
  const appSchema = getSoftwareApplicationSchema(
    "Discount Calculator & Pricing Analysis Suite",
    "Calculate sale prices, percentage discounts, stacked discounts, discount + tax, and total savings. Free, fast, and accurate.",
    "https://www.snapfreetools.com/discount-calculator"
  );
  
  appSchema.applicationCategory = "UtilityApplication";
  
  const faqSchema = getFAQSchema(DISCOUNT_FAQS);
  
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "https://www.snapfreetools.com" },
    { name: "Calculators", url: "https://www.snapfreetools.com/calculators" },
    { name: "Discount Calculator", url: "https://www.snapfreetools.com/discount-calculator" }
  ]);
  
  return (
    <>
      <JsonLd schema={appSchema} />
      {faqSchema && <JsonLd schema={faqSchema} />}
      {breadcrumbSchema && <JsonLd schema={breadcrumbSchema} />}
      <DiscountCalculatorFeature faqs={DISCOUNT_FAQS} />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">How to Calculate a Discount &amp; Final Sale Price</h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            To find your savings, multiply the original price by the discount percentage divided by 100:{" "}
            <strong>Savings = Original Price × (Discount % ÷ 100)</strong>, then subtract savings from the original
            price: <strong>Final Price = Original Price − Savings</strong>.
          </p>
          <h3 className="text-lg font-bold text-slate-900 pt-2">Worked US Shopping Examples</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border border-slate-200 rounded-xl">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                <tr>
                  <th className="p-3 font-bold">Original Price</th>
                  <th className="p-3 font-bold">Discount</th>
                  <th className="p-3 font-bold">You Save</th>
                  <th className="p-3 font-bold">Final Price (Pre-Tax)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr><td className="p-3">$50.00</td><td className="p-3">20% off</td><td className="p-3">$10.00</td><td className="p-3 font-semibold text-slate-900">$40.00</td></tr>
                <tr><td className="p-3">$100.00</td><td className="p-3">25% off</td><td className="p-3">$25.00</td><td className="p-3 font-semibold text-slate-900">$75.00</td></tr>
                <tr><td className="p-3">$250.00</td><td className="p-3">30% off</td><td className="p-3">$75.00</td><td className="p-3 font-semibold text-slate-900">$175.00</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-slate-900 pt-2">Why Consecutive (Stacked) Discounts Do Not Add Directly</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            A 20% discount followed by an extra 10% off is <strong>not</strong> 30% off. On a $100 item, 20% off brings
            the price to $80, and an extra 10% off $80 saves $8—giving a final price of <strong>$72.00</strong> (28%
            total savings). In most US states, sales tax is calculated on the discounted price after coupons or markdowns.
          </p>
          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-4 text-sm">
            <a href="/percentage-calculator" className="text-emerald-700 font-semibold hover:underline">Percentage Calculator →</a>
            <a href="/loan-calculator" className="text-emerald-700 font-semibold hover:underline">Loan Calculator →</a>
          </div>
        </div>
      </section>
    </>
  );
}
