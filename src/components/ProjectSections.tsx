import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { projectSections } from "@/lib/projectSections";

export function ProjectSections({ name }: { name: string }) {
  return (
    <section aria-labelledby="gallery-heading">
      <h2 id="gallery-heading">Photographs</h2>
      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projectSections.map((section) => (
          <li key={section.id} id={section.id} className="scroll-mt-24">
            <figure>
              <ImagePlaceholder label={`${name}, ${section.suffix}`} ratio="card" />
              <figcaption className="mt-2 text-sm font-medium">{section.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
