import { Link } from "react-router-dom";
import { Photo } from "@/components/Photo";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { developments, portfolioIntro } from "@/lib/developments";
import { photos } from "@/lib/photos";
import { usePageMeta } from "@/lib/usePageMeta";

const homeIntro =
  "Oxygen Management Ltd is a privately owned regional developer based in Witney, Oxfordshire. It converts commercial buildings and houses into homes, and it runs HMOs. Oxygen Management is the operations and build partner for the property portfolio of Hydrogen Capital. It restores heritage and overlooked buildings and holds them long-term.";

const Index = () => {
  usePageMeta("Property development and construction | Oxygen Management Ltd", homeIntro);

  return (
    <>
      <section aria-labelledby="home-title">
        <Photo photo={photos.heroLiving} ratio="hero" priority />
        <div className="container-narrow py-12 md:py-20">
          <h1 id="home-title" className="max-w-3xl">
            Property development and construction
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{homeIntro}</p>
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
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">{portfolioIntro}</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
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

export default Index;
