import { PageIntro } from "@/components/PageIntro";
import { company } from "@/lib/company";
import { usePageMeta } from "@/lib/usePageMeta";

const About = () => {
  usePageMeta(
    "About | Oxygen Management Ltd",
    "Oxygen Management is the operations and build partner for the property portfolio of Hydrogen Capital. The approach is to restore heritage and overlooked buildings and hold them long-term.",
  );

  return (
    <>
      <PageIntro
        title="About"
        lede="A privately owned regional property development and construction business, incorporated in 2017."
      />

      <section className="section-padding" aria-labelledby="company-heading">
        <div className="container-narrow">
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed">
            <h2 id="company-heading" className="sr-only">
              The company
            </h2>
            <p>
              {company.legalName} carries out residential conversions, houses in multiple occupation and
              shared living, and refurbishment. Company number {company.companyNumber}.
            </p>
            <p>
              Oxygen Management is the operations and build partner for the property portfolio of Hydrogen
              Capital, a property investment company.
            </p>
            <p>The approach is to restore heritage and overlooked buildings and hold them long-term.</p>
            <p>
              Some of the homes are run as social housing under direct council partnerships, held to the
              same standards of conversion, maintenance and management as every other property.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border" aria-labelledby="team-heading">
        <div className="container-narrow section-padding">
          <h2 id="team-heading">Team</h2>
          <div className="mt-8 border border-dashed border-foreground/35 bg-secondary px-6 py-16 md:py-24">
            <p>[to confirm: team]</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
