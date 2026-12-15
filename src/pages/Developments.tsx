import { ProjectCard } from "@/components/ProjectCard";
import { PageIntro } from "@/components/PageIntro";
import { developments, portfolioIntro } from "@/lib/developments";
import { usePageMeta } from "@/lib/usePageMeta";

const Developments = () => {
  usePageMeta("Developments | Oxygen Management Ltd", portfolioIntro);

  return (
    <>
      <PageIntro title="Developments" lede={portfolioIntro} />

      <section className="section-padding" aria-label="Developments">
        <div className="container-narrow">
          <div className="grid gap-8 sm:grid-cols-2">
            {developments.map((project) => (
              <ProjectCard
                key={project.slug}
                href={`/developments/${project.slug}`}
                name={project.name}
                image={project.image}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Developments;
