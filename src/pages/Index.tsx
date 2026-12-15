import { Link } from "react-router-dom";
import { Photo } from "@/components/Photo";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { developments } from "@/lib/developments";
import { photos } from "@/lib/photos";
import { usePageMeta } from "@/lib/usePageMeta";

const Index = () => {
  usePageMeta(
    "Oxygen Management Ltd",
    "Oxygen Management Ltd is a privately owned regional property development and construction business, and the operations and build partner for the property portfolio of Hydrogen Capital.",
  );

  return (
    <>
      <section aria-labelledby="home-title">
        <Photo photo={photos.heroLiving} ratio="hero" priority />
        <div className="container-narrow py-12 md:py-20">
          <h1 id="home-title" className="wordmark">
            Oxygen Management
          </h1>
          <p className="mt-6 text-xl leading-snug md:text-2xl">Property Development & Construction</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">
            Oxygen Management Ltd is a privately owned regional property development and construction
            business. Oxygen Management is the operations and build partner for the property portfolio of
            Hydrogen Capital, a property investment company. The work covers residential conversions, HMOs
            and shared living, and refurbishment. The approach is to restore heritage and overlooked
            buildings and hold them long-term.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to="/developments">Explore our developments</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <Link to="/contact">Work with us</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-border" aria-labelledby="featured-heading">
        <div className="container-narrow section-padding">
          <h2 id="featured-heading">Featured developments</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {developments.map((project) => (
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
    </>
  );
};

export default Index;
