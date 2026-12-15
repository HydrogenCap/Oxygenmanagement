import { Link } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import CTABand from "@/components/CTABand";
import { usePageMeta } from "@/lib/usePageMeta";

const About = () => {
  usePageMeta(
    "About | Oxygen Management Ltd",
    "Oxygen Management Ltd works mainly on group-owned buildings. Outside projects are taken on only when they fit how we work.",
  );

  return (
    <>
      <PageHeader
        title="About"
        lede="Developer-led work on buildings the group owns."
      />

      <section className="section-padding">
        <div className="container-narrow">
          <div className="max-w-3xl space-y-10">
            <div>
              <h2>Group-owned buildings</h2>
              <p className="mt-4 leading-relaxed">
                Oxygen Management works mainly on property the group already owns. The aim is to protect
                the value of those buildings over the long term, not to finish a contract and move on.
              </p>
            </div>
            <div>
              <h2>Outside projects</h2>
              <p className="mt-4 leading-relaxed">
                Outside work is not taken on as a matter of course. We take a project when it fits how we
                work. We do not take work simply to fill capacity.
              </p>
              <p className="mt-4">
                <Link className="link" to="/services">
                  See the two services
                </Link>
              </p>
            </div>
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

export default About;
