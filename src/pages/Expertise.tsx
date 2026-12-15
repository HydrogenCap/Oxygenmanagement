import { Link } from "react-router-dom";
import { PageIntro } from "@/components/PageIntro";
import { hmoCoverage } from "@/lib/developments";
import { usePageMeta } from "@/lib/usePageMeta";

const Expertise = () => {
  usePageMeta(
    "Our expertise | Oxygen Management Ltd",
    "HMOs, residential conversions including commercial-to-residential, new builds for future schemes, and refurbishment.",
  );

  return (
    <>
      <PageIntro
        title="Our expertise"
        lede="HMOs, residential conversions, new builds and refurbishment."
      />

      <div className="container-narrow divide-y divide-border">
        <article id="hmos" className="scroll-mt-24 py-14 md:py-20">
          <h2>HMOs</h2>
          <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed">
            <p>{hmoCoverage}</p>
            <p>
              <Link className="link" to="/developments/knowl-house">
                Knowl House
              </Link>
              ,{" "}
              <Link className="link" to="/developments/aldrich-road">
                Aldrich Road
              </Link>
              ,{" "}
              <Link className="link" to="/developments/banbury">
                Banbury
              </Link>
              ,{" "}
              <Link className="link" to="/developments/cheltenham">
                Cheltenham
              </Link>{" "}
              and{" "}
              <Link className="link" to="/developments/croydon">
                Croydon
              </Link>{" "}
              are HMO conversions.
            </p>
          </div>
        </article>

        <article id="social-housing" className="scroll-mt-24 py-14 md:py-20">
          <h2>Social housing</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Some of the homes are run as social housing under direct council partnerships, held to the
            same standards of conversion, maintenance and management as every other property.
          </p>
        </article>

        <article id="conversions" className="scroll-mt-24 py-14 md:py-20">
          <h2>Residential conversions</h2>
          <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed">
            <p>
              Residential conversions, including commercial buildings converted to residential use.
            </p>
            <p>
              <Link className="link" to="/developments/ivy-house">
                Ivy House, Bridgwater
              </Link>{" "}
              is a commercial-to-residential conversion for large-scale co-living. A care home in
              Somerset, converted to residential use, is listed on{" "}
              <Link className="link" to="/developments">
                Developments
              </Link>
              .
            </p>
          </div>
        </article>

        <article id="new-builds" className="scroll-mt-24 py-14 md:py-20">
          <h2>New builds</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">New build is for future schemes.</p>
        </article>

        <article id="refurbishment" className="scroll-mt-24 py-14 md:py-20">
          <h2>Refurbishment</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">Refurbishment of existing buildings.</p>
        </article>
      </div>
    </>
  );
};

export default Expertise;
