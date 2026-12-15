import { CompanyAddress } from "@/components/CompanyAddress";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/ui/button";
import { company } from "@/lib/company";
import { usePageMeta } from "@/lib/usePageMeta";

const Contact = () => {
  usePageMeta(
    "Contact | Oxygen Management Ltd",
    "Enquiries from landowners, agents, investors and partners. Email office@oxygen.rocks. Registered office in Witney, Oxfordshire.",
  );

  return (
    <>
      <PageIntro
        title="Contact"
        lede="Enquiries from landowners, agents, investors and partners. Enquiries are reviewed within two business days."
      />

      <section className="section-padding">
        <div className="container-narrow grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2>Email</h2>
            <p className="mt-4 text-lg leading-relaxed">
              <a className="link" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <a href={`mailto:${company.email}`}>Email {company.email}</a>
              </Button>
            </div>
          </div>

          <div>
            <h2>Registered office</h2>
            <div className="mt-4">
              <CompanyAddress />
            </div>
            <dl className="mt-8 space-y-6 text-lg">
              <div>
                <dt className="text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Company number
                </dt>
                <dd className="mt-2">{company.companyNumber}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  VAT number
                </dt>
                <dd className="mt-2">{company.vatNumber}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
