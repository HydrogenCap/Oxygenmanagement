import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import CTABand from "@/components/CTABand";
import { usePageMeta } from "@/lib/usePageMeta";

const Services = () => {
  usePageMeta(
    "Services | Oxygen Management Ltd",
    "Development & Conversions takes a building from purchase condition to use. HMO & Residential covers HMO and residential conversions.",
  );

  return (
    <>
      <PageHeader
        title="Services"
        lede="Two services: Development & Conversions, and HMO & Residential."
      />

      <section className="section-padding">
        <div className="container-narrow divide-y divide-border">
          <article id="development" className="max-w-3xl py-10 first:pt-0">
            <h2>Development & Conversions</h2>
            <div className="mt-4 space-y-4 leading-relaxed">
              <p>
                We take a building from the condition it was bought in and bring it to a standard where
                it can be used.
              </p>
              <p>
                We have carried out single-site conversions of more than 600m². One was a care home in
                Somerset, converted to residential use: 17 bedrooms, 18 bathrooms and 5 kitchens.
              </p>
              <p>
                <Link className="link" to="/case-studies">
                  Read the Somerset case study
                </Link>
              </p>
            </div>
          </article>

          <article id="hmo" className="max-w-3xl py-10">
            <h2>HMO & Residential</h2>
            <div className="mt-4 space-y-4 leading-relaxed">
              <p>
                We convert property to houses in multiple occupation, and to residential use.
              </p>
              <p>
                Current HMOs across Oxfordshire, Gloucestershire, Shropshire, Somerset,
                Herefordshire, Northamptonshire and Croydon.
              </p>
            </div>
          </article>
        </div>
      </section>

      <CTABand
        title="Have a project in mind?"
        text="Tell us the building and what you need. We review enquiries within two business days."
        href="/contact"
        label="Contact"
      />
    </>
  );
};

export default Services;
