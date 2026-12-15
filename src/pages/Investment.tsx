import { Link } from "react-router-dom";
import { company } from "@/lib/company";
import { usePageMeta } from "@/lib/usePageMeta";

const Investment = () => {
  usePageMeta(
    "Investment | Oxygen Management Ltd",
    "Oxygen Management works with investors, lenders and development partners.",
  );

  return (
    <article className="container-narrow py-12 md:py-16">
      <div className="max-w-xl">
        <h1>Investment</h1>
        <div className="mt-6 space-y-5 text-lg leading-relaxed">
          <p>Oxygen Management works with investors, lenders and development partners.</p>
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
    </article>
  );
};

export default Investment;
