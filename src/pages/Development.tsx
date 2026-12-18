import { Link, useParams } from "react-router-dom";
import { BeforeAfter } from "@/components/BeforeAfter";
import { ProjectSections } from "@/components/ProjectSections";
import { formatFacts, getDevelopment } from "@/lib/developments";
import { projectSections } from "@/lib/projectSections";
import { usePageMeta } from "@/lib/usePageMeta";
import NotFound from "./NotFound";

const Development = () => {
  const { slug } = useParams();
  const project = slug ? getDevelopment(slug) : undefined;
  const facts = project ? formatFacts(project.facts) : "";

  usePageMeta(
    project ? `${project.name} | Oxygen Management Ltd` : "Page not found | Oxygen Management Ltd",
    project ? project.summary : "That page does not exist.",
  );

  if (!project) return <NotFound />;

  return (
    <article>
      <header className="border-b border-border">
        <div className="container-narrow py-14 md:py-20">
          <h1 className="max-w-3xl">{project.name}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{project.summary}</p>
          <p className="mt-8">
            <Link className="link" to="/developments">
              All developments
            </Link>
          </p>
        </div>
      </header>

      <div className="container-narrow py-12 md:py-16">
        <div className="max-w-2xl space-y-10">
          {project.sections.map((section) => {
            const id = `${project.slug}-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
            return (
              <section key={section.title} aria-labelledby={id}>
                <h2 id={id}>{section.title}</h2>
                <p className="mt-4 text-lg leading-relaxed">{section.body}</p>
              </section>
            );
          })}
        </div>

        {facts ? <p className="mt-10 max-w-3xl text-lg leading-relaxed">{facts}</p> : null}

        {project.comparison ? (
          <section id="comparison" aria-labelledby="comparison-heading" className="mt-12 scroll-mt-24 md:mt-16">
            <h2 id="comparison-heading">Before and after</h2>
            <div className="mt-6 max-w-4xl">
              <BeforeAfter before={project.comparison.before} after={project.comparison.after} />
            </div>
          </section>
        ) : null}

        <div className="mt-12 md:mt-16">
          <ProjectSections
            gallery={project.gallery}
            sections={
              project.gallerySections
                ? projectSections.filter((section) => project.gallerySections?.includes(section.id))
                : undefined
            }
          />
        </div>
      </div>
    </article>
  );
};

export default Development;
