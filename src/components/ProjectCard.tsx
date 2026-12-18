import { Link } from "react-router-dom";
import { Photo } from "@/components/Photo";
import type { SitePhoto } from "@/lib/photos";

type ProjectCardProps = {
  href: string;
  name: string;
  location: string;
  kind: string;
  image: SitePhoto;
};

export function ProjectCard({ href, name, location, kind, image }: ProjectCardProps) {
  return (
    <Link
      to={href}
      className="group flex h-full flex-col border border-border bg-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:transition-colors motion-safe:duration-300 hover:border-primary"
    >
      <div className="motion-safe:transition-opacity motion-safe:duration-500 motion-safe:group-hover:opacity-90">
        <Photo photo={image} ratio="card" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{kind}</p>
        <h3 className="mt-3">{name}</h3>
        {location !== name ? <p className="mt-2 text-muted-foreground">{location}</p> : null}
        <p className="link mt-6">View project</p>
      </div>
    </Link>
  );
}
