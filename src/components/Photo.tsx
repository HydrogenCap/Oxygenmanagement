import { cn } from "@/lib/utils";
import type { SitePhoto } from "@/lib/photos";

const ratios = {
  card: "aspect-[4/3]",
  wide: "aspect-[16/10]",
  hero: "aspect-[3/2] sm:aspect-[2/1] lg:aspect-[21/9]",
  fill: "h-full w-full",
} as const;

type PhotoProps = {
  photo: SitePhoto;
  ratio?: keyof typeof ratios;
  priority?: boolean;
  className?: string;
};

export function Photo({ photo, ratio = "card", priority = false, className }: PhotoProps) {
  const img = (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      {...(priority ? { fetchPriority: "high" as const } : {})}
      className={cn(ratio === "fill" ? "absolute inset-0 h-full w-full object-cover" : "h-full w-full object-cover")}
    />
  );

  if (ratio === "fill") return img;

  return <div className={cn("overflow-hidden", ratios[ratio], className)}>{img}</div>;
}
