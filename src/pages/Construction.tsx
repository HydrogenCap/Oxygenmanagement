import { Link } from "react-router-dom";
import { PageIntro } from "@/components/PageIntro";
import { company } from "@/lib/company";
import { usePageMeta } from "@/lib/usePageMeta";

const Construction = () => {
  usePageMeta(
    "Construction | Oxygen Management Ltd",
    "Construction is delivered in house, covering structural works, fit-outs and full refurbishments.",
  );

  return (
    <>
      <PageIntro
        title="Construction"
        lede="Construction is delivered in house. It covers structural works, fit-outs and full refurbishments."
      />

      <section className="section-padding">
        <div className="container-narrow">
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed">
          <p>
            On{" "}
            <Link className="link" to="/developments/ivy-house">
              Ivy House
            </Link>
            , the scope is design, construction and fit-out.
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

export default Construction;
