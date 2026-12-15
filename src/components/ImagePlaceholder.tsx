import { cn } from "@/lib/utils";

const ratios = {
  card: "aspect-[4/3]",
  wide: "aspect-[16/10]",
  hero: "aspect-[3/2] sm:aspect-[2/1] lg:aspect-[21/9]",
  fill: "h-full w-full",
} as const;

type ImagePlaceholderProps = {
  label: string;
  ratio?: keyof typeof ratios;
  align?: "start" | "end";
  className?: string;
};

export function ImagePlaceholder({
  label,
  ratio = "card",
  align = "start",
  className,
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "flex items-end overflow-hidden bg-neutral-300 p-4 text-sm leading-snug text-neutral-800",
        align === "end" ? "justify-end text-right" : "justify-start",
        ratios[ratio],
        className,
      )}
    >
      <span className="max-w-[46%]">{label}</span>
    </div>
  );
}
