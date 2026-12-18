import { Link } from "react-router-dom";
import { company } from "@/lib/company";
import { usePageMeta } from "@/lib/usePageMeta";

const constructionIntro = "Construction is delivered in house, from structural works to fit-out.";

const Construction = () => {
  usePageMeta("Construction | Oxygen Management Ltd", constructionIntro);

  return (
    <article className="container-narrow py-12 md:py-16">
      <div className="max-w-xl">
        <h1>Construction</h1>
        <div className="mt-6 space-y-5 text-lg leading-relaxed">
          <p>{constructionIntro}</p>
          <p>
            Oxygen Management is the operations and build partner for the property portfolio of Hydrogen
            Capital, a property investment company. It builds the conversions and refurbishments in that
            portfolio.
          </p>
          <p>
            The in-house construction work covers structural works, fit-outs and full refurbishments. On
            the{" "}
            <Link className="link" to="/developments/bridgwater-co-living">
              Bridgwater co-living conversion
            </Link>
            , the scope was design, construction and fit-out.{" "}
            <Link className="link" to="/developments/bridgwater-new-builds">
              Three new-build HMOs
            </Link>{" "}
            are approved in Bridgwater.
          </p>
          <p>
            To enquire, email{" "}
            <a className="link" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
};

export default Construction;
