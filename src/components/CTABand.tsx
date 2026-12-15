import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface CTABandProps {
  headline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  description?: string;
}

const CTABand = ({ headline, primaryCta, secondaryCta, description }: CTABandProps) => {
  return (
    <section className="bg-charcoal">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="container-narrow section-padding text-center"
      >
        <h2 className="text-off-white">{headline}</h2>
        {description && (
          <p className="mt-4 text-off-white/60 max-w-xl mx-auto">{description}</p>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button variant="hero" size="xl" asChild>
            <Link to={primaryCta.href}>{primaryCta.label}</Link>
          </Button>
          {secondaryCta && (
            <Button variant="hero-outline" size="xl" asChild>
              <Link to={secondaryCta.href}>{secondaryCta.label}</Link>
            </Button>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default CTABand;
