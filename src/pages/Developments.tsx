import { ProjectCard } from "@/components/ProjectCard";
import { PageIntro } from "@/components/PageIntro";
import { developments, projectGroups, somersetCareHome } from "@/lib/developments";
import { usePageMeta } from "@/lib/usePageMeta";

const Developments = () => {
  usePageMeta(
    "Developments | Oxygen Management Ltd",
    "Commercial-to-residential and HMO conversions, and a Somerset care home converted to residential use.",
  );

  return (
    <>
      <PageIntro
        title="Developments"
        lede="Commercial-to-residential and HMO conversions, and a residential conversion in Somerset."
      />

      {projectGroups.map((group) => {
        const projects = developments.filter((project) => project.group === group.id);
        return (
          <section key={group.id} className="section-padding border-b border-border" aria-labelledby={`${group.id}-heading`}>
            <div className="container-narrow">
              <h2 id={`${group.id}-heading`}>{group.title}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed">{group.text}</p>
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    href={`/developments/${project.slug}`}
                    name={project.name}
                    location={project.location}
                    kind={project.kind}
                    image={project.image}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="section-padding" aria-labelledby="residential-heading">
        <div className="container-narrow">
          <h2 id="residential-heading">Residential conversion</h2>
          <article className="mt-10 overflow-hidden border border-border bg-card lg:grid lg:grid-cols-2">
            <img
              src={somersetCareHome.image}
              alt={somersetCareHome.imageAlt}
              width={1024}
              height={768}
              decoding="async"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="flex flex-col justify-center p-6 md:p-10">
              <h3>{somersetCareHome.title}</h3>
              <p className="mt-4 leading-relaxed">{somersetCareHome.summary}</p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
};

export default Developments;
