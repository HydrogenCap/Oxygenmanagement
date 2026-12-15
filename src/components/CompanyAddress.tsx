import { company } from "@/lib/company";
import { cn } from "@/lib/utils";

type CompanyAddressProps = {
  tone?: "default" | "inverse";
};

export function CompanyAddress({ tone = "default" }: CompanyAddressProps) {
  const muted = tone === "inverse" ? "text-off-white/80" : "text-muted-foreground";
  const strong = tone === "inverse" ? "text-off-white" : "text-foreground";

  return (
    <address className={cn("not-italic leading-relaxed", muted)}>
      <span className={cn("block", strong)}>{company.legalName}</span>
      {company.addressLines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </address>
  );
}
