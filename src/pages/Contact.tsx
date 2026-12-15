import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/company";
import { usePageMeta } from "@/lib/usePageMeta";

const fieldClass =
  "mt-2 w-full border border-border bg-card px-3 text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const Contact = () => {
  const [enquiryType, setEnquiryType] = useState<"partner" | "commercial">("partner");

  usePageMeta(
    "Contact | Oxygen Management Ltd",
    "Contact Oxygen Management Ltd. Registered office in Witney, Oxfordshire. Enquiries are reviewed within two business days.",
  );

  return (
    <>
      <PageHeader
        title="Contact"
        lede="We review enquiries within two business days."
      />

      <section className="section-padding">
        <div className="container-narrow grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-3">
            <h2>Enquiry</h2>
            <form
              className="mt-6 space-y-6"
              onSubmit={(event) => {
                // Does not send the enquiry anywhere. Left as it was.
                event.preventDefault();
              }}
            >
              <fieldset>
                <legend className="text-sm font-medium">Enquiry type</legend>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    aria-pressed={enquiryType === "partner"}
                    onClick={() => setEnquiryType("partner")}
                    className={`min-h-11 w-full px-4 text-sm font-medium border sm:w-auto ${
                      enquiryType === "partner"
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground"
                    }`}
                  >
                    Partner / Developer
                  </button>
                  <button
                    type="button"
                    aria-pressed={enquiryType === "commercial"}
                    onClick={() => setEnquiryType("commercial")}
                    className={`min-h-11 w-full px-4 text-sm font-medium border sm:w-auto ${
                      enquiryType === "commercial"
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground"
                    }`}
                  >
                    Commercial Project
                  </button>
                </div>
              </fieldset>

              {enquiryType === "partner" ? (
                <div>
                  <label htmlFor="organisation" className="block text-sm font-medium">
                    Organisation name
                  </label>
                  <input id="organisation" name="organisation" type="text" autoComplete="organization" className={`${fieldClass} h-12`} />
                </div>
              ) : null}

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium">
                    Name
                  </label>
                  <input id="name" name="name" type="text" autoComplete="name" className={`${fieldClass} h-12`} />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium">
                    Email
                  </label>
                  <input id="email" name="email" type="email" autoComplete="email" className={`${fieldClass} h-12`} />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="project-type" className="block text-sm font-medium">
                    Project type
                  </label>
                  <select id="project-type" name="project-type" className={`${fieldClass} h-12`}>
                    <option>Development & Conversions</option>
                    <option>HMO & Residential</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="location" className="block text-sm font-medium">
                    Location
                  </label>
                  <input id="location" name="location" type="text" autoComplete="off" className={`${fieldClass} h-12`} />
                </div>
              </div>

              <div>
                <label htmlFor="scope" className="block text-sm font-medium">
                  Scope
                </label>
                <textarea id="scope" name="scope" rows={5} className={`${fieldClass} py-3`} />
              </div>

              <Button type="submit" size="lg">
                Submit enquiry
              </Button>
            </form>
          </div>

          <aside className="order-1 lg:order-2 lg:col-span-2">
            <h2>Contact details</h2>
            <p className="mt-6 text-sm font-medium">Registered office</p>
            <address className="mt-2 not-italic text-sm leading-relaxed text-muted-foreground">
              <span className="block text-foreground">{company.legalName}</span>
              {company.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-6 text-sm font-medium">Email</p>
            <p className="mt-2">
              <a className="link" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              We review every enquiry within two business days. Where the project is specific, the reply
              covers the scope and the next step.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
};

export default Contact;
