import { useId, useState } from "react";
import { Photo } from "@/components/Photo";
import type { SitePhoto } from "@/lib/photos";

type BeforeAfterProps = {
  before: SitePhoto;
  after: SitePhoto;
};

export function BeforeAfter({ before, after }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const inputId = useId();

  return (
    <figure>
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-300">
        <div className="absolute inset-0">
          <Photo photo={before} ratio="fill" />
        </div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
          <Photo photo={after} ratio="fill" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-background"
          style={{ left: `${position}%` }}
        />
      </div>
      <label htmlFor={inputId} className="mt-4 block text-sm font-medium">
        Compare before and after
      </label>
      <input
        id={inputId}
        className="compare-range"
        type="range"
        min={0}
        max={100}
        value={position}
        aria-valuetext={`${position} percent. Left is before, right is after.`}
        onChange={(event) => setPosition(Number(event.target.value))}
      />
      <div className="flex justify-between text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
        <span>Before</span>
        <span>After</span>
      </div>
    </figure>
  );
}
