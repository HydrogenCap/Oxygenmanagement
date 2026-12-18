import { Photo } from "@/components/Photo";
import type { ProjectGallery } from "@/lib/photos";
import { projectSections, type GallerySectionId } from "@/lib/projectSections";

export function ProjectSections({
  gallery,
  sections = projectSections,
}: {
  gallery: ProjectGallery;
  sections?: readonly { id: GallerySectionId; title: string }[];
}) {
  return (
    <section aria-labelledby="gallery-heading">
      <h2 id="gallery-heading">Photographs</h2>
      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <li key={section.id} id={section.id} className="scroll-mt-24">
            <figure>
              <Photo photo={gallery[section.id]} ratio="card" />
              <figcaption className="mt-2 text-sm font-medium">{section.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
