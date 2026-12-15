import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import CTABand from "@/components/CTABand";
import { usePageMeta } from "@/lib/usePageMeta";

const services = [
  {
    title: "Development & Conversions",
    href: "/services#development",
    text: "From the condition a building was bought in to a standard where it can be used. Single-site conversions of more than 600m² have been delivered.",
  },
  {
    title: "HMO & Residential",
    href: "/services#hmo",
    text: "HMO and residential conversions. Current HMOs across Oxfordshire, Gloucestershire, Shropshire, Somerset, Herefordshire, Northamptonshire and Croydon.",
  },
];

const Index = () => {
  usePageMeta(
    "Oxygen Management Ltd",
    "Oxygen Management Ltd develops and converts buildings. Services are Development & Conversions, and HMO & Residential, mainly on group-owned property.",
  );

  return (
    <>
      <PageHeader
        title="Development and HMO conversions."
        lede="Oxygen Management Ltd works mainly on buildings the group owns. Outside projects are taken on only when they fit."
      />

      <section className="section-padding" aria-labelledby="services-heading">
        <div className="container-narrow">
          <h2 id="services-heading">Services</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.href}
                to={service.href}
                className="block border border-border bg-card p-6 transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:p-8"
              >
                <h3>{service.title}</h3>
                <p className="mt-3 leading-relaxed">{service.text}</p>
                <p className="link mt-6">Read more</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card" aria-labelledby="work-heading">
        <div className="container-narrow section-padding">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 id="work-heading">A conversion we have delivered</h2>
              <p className="mt-4 max-w-xl leading-relaxed">
                A care home in Somerset, converted to residential use. 17 bedrooms, 18 bathrooms and 5
                kitchens, across more than 600m².
              </p>
              <Link className="link mt-6" to="/case-studies">
                Read the case study
              </Link>
            </div>
            <img
              src="/images/conversion-interior.jpg"
              alt="Bathroom part-way through a conversion, with a bath, toilet and basin fitted and the timber stud walls still open."
              width={1024}
              height={1024}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <CTABand
        title="Talk to us about a building"
        text="We review enquiries within two business days."
        href="/contact"
        label="Contact"
      />
    </>
  );
};

export default Index;
