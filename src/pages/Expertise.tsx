import { Link } from "react-router-dom";
import { PageIntro } from "@/components/PageIntro";
import { hmoCoverage } from "@/lib/developments";
import { usePageMeta } from "@/lib/usePageMeta";

const expertiseLede = "Oxygen Management converts, refurbishes and builds residential property.";

const Expertise = () => {
  usePageMeta("Our expertise | Oxygen Management Ltd", expertiseLede);

  return (
    <>
      <PageIntro title="Our expertise" lede={expertiseLede} />

      <div className="container-narrow divide-y divide-border">
        <article id="hmos" className="scroll-mt-24 py-14 md:py-20">
          <h2>HMOs</h2>
          <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed">
            <p>
              Oxygen Management converts houses and listed buildings into houses in multiple occupation.{" "}
              {hmoCoverage} Projects include a{" "}
              <Link className="link" to="/developments/abingdon-listed-hmo">
                34-bed Grade II* listed HMO in Abingdon
              </Link>
              , an{" "}
              <Link className="link" to="/developments/oxford-hmo">
                8-bed HMO in Oxford
              </Link>
              , and HMOs in{" "}
              <Link className="link" to="/developments/banbury-hmo">
                Banbury
              </Link>
              ,{" "}
              <Link className="link" to="/developments/cheltenham-hmo">
                Cheltenham
              </Link>{" "}
              and{" "}
              <Link className="link" to="/developments/croydon-hmo">
                Croydon
              </Link>
              .
            </p>
          </div>
        </article>

        <article id="social-housing" className="scroll-mt-24 py-14 md:py-20">
          <h2>Social housing</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Some of the homes are run as social housing under direct council partnerships. They are held
            to the same standards of conversion, maintenance and management as every other property.
          </p>
        </article>

        <article id="conversions" className="scroll-mt-24 py-14 md:py-20">
          <h2>Residential conversions</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Oxygen Management converts commercial buildings and other existing buildings to residential
            use. A former{" "}
            <Link className="link" to="/developments/bridgwater-co-living">
              care home in Bridgwater
            </Link>{" "}
            has been converted to large-scale co-living, with 17 en-suite bedrooms and 7 kitchenettes.
          </p>
        </article>

        <article id="new-builds" className="scroll-mt-24 py-14 md:py-20">
          <h2>New builds</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Oxygen Management has planning permission for{" "}
            <Link className="link" to="/developments/bridgwater-new-builds">
              three new-build HMOs in Bridgwater
            </Link>
            , with 8, 10 and 12 bedrooms. All bedrooms are en-suite.
          </p>
        </article>

        <article id="refurbishment" className="scroll-mt-24 py-14 md:py-20">
          <h2>Refurbishment</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Oxygen Management refurbishes existing buildings, including heritage and overlooked buildings,
            which it holds long-term. Recent work includes a light refurbishment of a{" "}
            <Link className="link" to="/developments/banbury-hmo">
              6-bed HMO in Banbury
            </Link>
            .
          </p>
        </article>
      </div>
    </>
  );
};

export default Expertise;
