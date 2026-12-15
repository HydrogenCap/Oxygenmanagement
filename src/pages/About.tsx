import HeroBlock from "@/components/HeroBlock";
import MetricStrip from "@/components/MetricStrip";
import CTABand from "@/components/CTABand";
import { motion } from "framer-motion";

const About = () => {
  return (
    <>
      <HeroBlock
        headline="Developer-led. Compliance-first. Nationally structured."
        backgroundImage="/images/hero-construction.jpg"
      />

      <MetricStrip
        metrics={[
          { value: "300+", label: "Re-Roofs Completed" },
          { value: "4000+", label: "Solar Panels Installed" },
          { value: "600+", label: "m² Converted" },
          { value: "6", label: "Service Verticals" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-narrow max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <p className="caption mb-2">Group Asset Focus</p>
              <p className="text-muted-foreground leading-relaxed">
                Oxygen Management operates primarily across group-owned assets. This means every project
                benefits from developer-led thinking — where protecting long-term asset value is the
                governing priority, not short-term contract completion.
              </p>
            </div>
            <div>
              <p className="caption mb-2">Selective External Projects</p>
              <p className="text-muted-foreground leading-relaxed">
                External project intake is qualified, not open. Oxygen selects projects where its
                compliance infrastructure and delivery model create measurable value for the client —
                not where it simply fills capacity.
              </p>
            </div>
            <div>
              <p className="caption mb-2">Systems-Led Delivery</p>
              <p className="text-muted-foreground leading-relaxed">
                Every project is governed by internal operational systems — Tenure IQ for compliance
                and asset management, Site Safe Pro for construction delivery and safety governance.
                The result is measurable, repeatable, and auditable.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <CTABand
        headline="View Our Work"
        primaryCta={{ label: "Contact the Team", href: "/contact" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </>
  );
};

export default About;
