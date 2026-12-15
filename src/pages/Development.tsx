import { Link, useParams } from "react-router-dom";
import { BeforeAfter } from "@/components/BeforeAfter";
import { GapNote } from "@/components/GapNote";
import { ProjectSections } from "@/components/ProjectSections";
import { getDevelopment } from "@/lib/developments";
import { projectSectionLinks } from "@/lib/projectSections";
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

  const pageLinks = project.compare
    ? [{ href: "#comparison", label: "Before and after" }, ...projectSectionLinks]
    : projectSectionLinks;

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
          <div className="mt-8 max-w-2xl space-y-3">
            {project.gaps.map((gap) => (
              <GapNote key={gap}>{gap}</GapNote>
            ))}
          </div>
          <p className="mt-8">
            <Link className="link" to="/developments">
              All developments
            </Link>
          </p>
        </div>
      </header>

      <div className="container-narrow section-padding">
        <nav aria-label="On this page">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {pageLinks.map((link) => (
              <li key={link.href}>
                <a className="link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {project.compare ? (
          <section id="comparison" aria-labelledby="comparison-heading" className="scroll-mt-24 pt-16 md:pt-20">
            <h2 id="comparison-heading">Before and after</h2>
            <div className="mt-6">
              <BeforeAfter beforeLabel={`${project.name}, before`} afterLabel={`${project.name}, after`} />
            </div>
          </section>
        ) : null}

        <div className="pt-16 md:pt-20">
          <ProjectSections name={project.name} />
        </div>
      </div>
    </article>
  );
};

export default Development;
