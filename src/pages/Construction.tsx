import { Link } from "react-router-dom";
import { company } from "@/lib/company";
import { usePageMeta } from "@/lib/usePageMeta";

const Construction = () => {
  usePageMeta(
    "Construction | Oxygen Management Ltd",
    "Oxygen Management is the operations and build partner for the property portfolio of Hydrogen Capital. Construction is delivered in house.",
  );

  return (
    <article className="container-narrow py-12 md:py-16">
      <div className="max-w-xl">
        <h1>Construction</h1>
        <div className="mt-6 space-y-5 text-lg leading-relaxed">
          <p>
            Oxygen Management is the operations and build partner for the property portfolio of Hydrogen
            Capital, a property investment company.
          </p>
          <p>
            Construction is delivered in house. It covers structural works, fit-outs and full
            refurbishments.
          </p>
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
    </article>
  );
};

export default Construction;
