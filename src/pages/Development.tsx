import { Link, useParams } from "react-router-dom";
import { BeforeAfter } from "@/components/BeforeAfter";
import { GapNote } from "@/components/GapNote";
import { ProjectSections } from "@/components/ProjectSections";
import { getDevelopment } from "@/lib/developments";
import { ivyCompare } from "@/lib/photos";
import { usePageMeta } from "@/lib/usePageMeta";
import NotFound from "./NotFound";

const Development = () => {
  const { slug } = useParams();
  const project = slug ? getDevelopment(slug) : undefined;

  usePageMeta(
    project ? `${project.name} | Oxygen Management Ltd` : "Page not found | Oxygen Management Ltd",
    project ? project.summary : "That page does not exist.",
  );

  if (!project) return <NotFound />;

  return (
    <article>
      <header className="border-b border-border">
        <div className="container-narrow py-14 md:py-20">
          <p className="eyebrow">{project.kind}</p>
          <h1 className="mt-4 max-w-3xl">{project.name}</h1>
          {project.location !== project.name ? (
            <p className="mt-4 text-lg">{project.location}</p>
          ) : null}
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{project.summary}</p>
          {project.confirmFields ? (
            <div className="mt-8 max-w-2xl space-y-3">
              {project.confirmFields.map((field) => (
                <GapNote key={field}>{`${field} [to confirm]`}</GapNote>
              ))}
            </div>
          ) : null}
          {project.gaps.length > 0 ? (
            <div className="mt-8 max-w-2xl space-y-3">
              {project.gaps.map((gap) => (
                <GapNote key={gap}>{gap}</GapNote>
              ))}
            </div>
          ) : null}
          <p className="mt-8">
            <Link className="link" to="/developments">
              All developments
            </Link>
          </p>
        </div>
      </header>

      <div className="container-narrow py-12 md:py-16">
        {project.compare ? (
          <section id="comparison" aria-labelledby="comparison-heading" className="scroll-mt-24">
            <h2 id="comparison-heading">Before and after</h2>
            <div className="mt-6 max-w-4xl">
              <BeforeAfter before={ivyCompare.before} after={ivyCompare.after} />
            </div>
          </section>
        ) : null}

        <div className={project.compare ? "mt-12 md:mt-16" : undefined}>
          <ProjectSections gallery={project.gallery} />
        </div>
      </div>
    </article>
  );
};

export default Development;
