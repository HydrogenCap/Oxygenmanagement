import { Link } from "react-router-dom";
import { PageIntro } from "@/components/PageIntro";
import { hmoCoverage } from "@/lib/developments";
import { usePageMeta } from "@/lib/usePageMeta";

const aboutLede =
  "A privately owned regional property development and construction business, based in Witney, Oxfordshire.";

const About = () => {
  usePageMeta("About | Oxygen Management Ltd", aboutLede);

  return (
    <>
      <PageIntro title="About" lede={aboutLede} />

      <div className="container-narrow divide-y divide-border">
        <section className="scroll-mt-24 py-14 md:py-20" aria-labelledby="company-heading">
          <h2 id="company-heading">The company</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Oxygen Management Ltd was incorporated in April 2017. It carries out residential conversions,
            HMOs and shared living, new builds and refurbishment. Its two services are Development &
            Conversions and HMO & Residential.
          </p>
        </section>

        <section className="scroll-mt-24 py-14 md:py-20" aria-labelledby="hydrogen-heading">
          <h2 id="hydrogen-heading">How it works with Hydrogen Capital</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Oxygen Management is the operations and build partner for the property portfolio of Hydrogen
            Capital, a property investment company.
          </p>
        </section>

        <section className="scroll-mt-24 py-14 md:py-20" aria-labelledby="approach-heading">
          <h2 id="approach-heading">The approach</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Oxygen Management restores heritage and overlooked buildings and holds them long-term.{" "}
            <Link className="link" to="/developments/abingdon-listed-hmo">
              A 34-bed Grade II* listed HMO in Abingdon
            </Link>
            , held long-term, is one of these projects.
          </p>
        </section>

        <section className="scroll-mt-24 py-14 md:py-20" aria-labelledby="social-housing-heading">
          <h2 id="social-housing-heading">Social housing</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Some of the homes are run as social housing under direct council partnerships. They are held
            to the same standards of conversion, maintenance and management as every other property.
          </p>
        </section>

        <section className="scroll-mt-24 py-14 md:py-20" aria-labelledby="where-heading">
          <h2 id="where-heading">Where it works</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">{hmoCoverage}</p>
        </section>
      </div>
    </>
  );
};

export default About;
