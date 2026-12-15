import { company } from "@/lib/company";
import { usePageMeta } from "@/lib/usePageMeta";

const investmentIntro = "Oxygen Management works with investors, lenders and development partners.";

const Investment = () => {
  usePageMeta("Investment | Oxygen Management Ltd", investmentIntro);

  return (
    <article className="container-narrow py-12 md:py-16">
      <div className="max-w-xl">
        <h1>Investment</h1>
        <div className="mt-6 space-y-5 text-lg leading-relaxed">
          <p>{investmentIntro}</p>
          <p>
            Oxygen Management is the operations and build partner for the property portfolio of Hydrogen
            Capital, a property investment company. It develops and builds the properties, and restores
            heritage and overlooked buildings to hold long-term.
          </p>
          <p>
            The work is residential conversions, HMOs and shared living, new builds and refurbishment.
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

export default Investment;
