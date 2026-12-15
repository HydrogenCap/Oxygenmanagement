import { Link } from "react-router-dom";
import { PageIntro } from "@/components/PageIntro";
import { company } from "@/lib/company";
import { usePageMeta } from "@/lib/usePageMeta";

const Investment = () => {
  usePageMeta(
    "Investment | Oxygen Management Ltd",
    "Oxygen Management works with investors, lenders and development partners.",
  );

  return (
    <>
      <PageIntro title="Investment" lede="Oxygen Management works with investors, lenders and development partners." />

      <section className="section-padding">
        <div className="container-narrow">
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed">
          <p>
            The work is property development and construction: residential conversions, HMOs and shared
            living, and refurbishment.
          </p>
          <p>
            To enquire, email{" "}
            <a className="link" href={`mailto:${company.email}`}>
              {company.email}
            </a>{" "}
            or use the{" "}
            <Link className="link" to="/contact">
              contact page
            </Link>
            .
          </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Investment;
