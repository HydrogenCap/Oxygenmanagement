import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { projectSections } from "@/lib/projectSections";

export function ProjectSections({ name }: { name: string }) {
  return (
    <div className="space-y-16 md:space-y-20">
      {projectSections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="scroll-mt-24"
        >
          <h2 id={`${section.id}-heading`}>{section.title}</h2>
          <div className="mt-6">
            <ImagePlaceholder label={`${name}, ${section.suffix}`} ratio="wide" />
          </div>
        </section>
      ))}
    </div>
  );
}
