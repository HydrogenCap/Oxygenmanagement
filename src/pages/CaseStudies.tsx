import PageHeader from "@/components/PageHeader";
import CTABand from "@/components/CTABand";
import { usePageMeta } from "@/lib/usePageMeta";

const facts = ["17 bedrooms", "18 bathrooms", "5 kitchens", "More than 600m²"];

const CaseStudies = () => {
  usePageMeta(
    "Case studies | Oxygen Management Ltd",
    "A care home in Somerset converted to residential use: 17 bedrooms, 18 bathrooms, 5 kitchens, and more than 600m².",
  );

  return (
    <>
      <PageHeader title="Case studies" lede="Work we have delivered." />

      <section className="section-padding">
        <div className="container-narrow">
          <article className="grid overflow-hidden border border-border bg-card lg:grid-cols-2">
            <img
              src="/images/conversion-interior.jpg"
              alt="Bathroom part-way through a conversion, with a bath, toilet and basin fitted and the timber stud walls still open."
              width={1024}
              height={1024}
              decoding="async"
              fetchPriority="high"
              className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
            />
            <div className="flex flex-col justify-center p-6 md:p-10">
              <h2>Somerset care home conversion</h2>
              <p className="mt-4 leading-relaxed">
                A care home converted to residential use. 17 bedrooms, 18 bathrooms and 5 kitchens,
                across more than 600m².
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {facts.map((fact) => (
                  <li key={fact} className="bg-secondary px-3 py-1.5 text-sm">
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <CTABand
        title="Discuss a similar project"
        text="We review enquiries within two business days."
        href="/contact"
        label="Contact"
      />
    </>
  );
};

export default CaseStudies;
