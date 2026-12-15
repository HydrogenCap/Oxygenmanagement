import HeroBlock from "@/components/HeroBlock";
import CTABand from "@/components/CTABand";
import { motion } from "framer-motion";
import { Shield, Database, FileCheck, BarChart3 } from "lucide-react";

const Technology = () => {
  return (
    <>
      <HeroBlock
        headline="Infrastructure That Governs Delivery."
        subheadline="Internal systems built because operating at national scale without systematic compliance tracking creates material risk."
        backgroundImage="/images/hero-construction.jpg"
      />

      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
            {/* Tenure IQ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-charcoal p-10 lg:p-14 space-y-6"
            >
              <p className="caption text-off-white/50">Compliance Infrastructure</p>
              <h2 className="text-off-white text-3xl">Tenure IQ</h2>
              <p className="text-off-white/60 leading-relaxed">
                Internal portfolio and compliance management infrastructure. It exists because
                operating assets at national scale without systematic compliance tracking creates
                material risk.
              </p>
              <ul className="space-y-3">
                {["Compliance certificates", "Tenancy data", "Asset status tracking", "Document management", "Regulatory obligation mapping"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-off-white/70">
                    <FileCheck size={14} className="text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Site Safe Pro */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card p-10 lg:p-14 space-y-6"
            >
              <p className="caption">Site Governance</p>
              <h2 className="text-3xl">Site Safe Pro</h2>
              <p className="text-muted-foreground leading-relaxed">
                Construction site compliance and delivery tracking infrastructure. It governs how
                every Oxygen site is managed from mobilisation, enforcing standards across all
                active sites simultaneously.
              </p>
              <ul className="space-y-3">
                {["Method statements", "Risk assessments", "Inspection records", "Permit to work", "Toolbox talks", "Contractor management"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Shield size={14} className="text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <CTABand
        headline="Enquire About Operational Partnerships"
        primaryCta={{ label: "Get in Touch", href: "/contact" }}
      />
    </>
  );
};

export default Technology;
