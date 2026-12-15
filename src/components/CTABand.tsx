import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

type CTABandProps = {
  title: string;
  text?: string;
  href: string;
  label: string;
};

const CTABand = ({ title, text, href, label }: CTABandProps) => {
  return (
    <section className="bg-secondary">
      <div className="container-narrow section-padding">
        <h2 className="max-w-2xl text-balance">{title}</h2>
        {text ? <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{text}</p> : null}
        <div className="mt-8">
          <Button asChild size="lg">
            <Link to={href}>{label}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTABand;
