import { Building2, Sun, Home, Wrench } from "lucide-react";
import HeroBlock from "@/components/HeroBlock";
import MetricStrip from "@/components/MetricStrip";
import ServiceCard from "@/components/ServiceCard";
import CTABand from "@/components/CTABand";
import { motion } from "framer-motion";

const metrics = [
  { value: "300+", label: "Residential Re-Roofs Completed" },
  { value: "4000+", label: "Solar Panels Installed" },
  { value: "500", label: "Panel Commercial Installation" },
  { value: "600+", label: "m² Care Home Conversion" },
  { value: "6", label: "Active Service Verticals" },
];

const services = [
  {
    title: "Development & Conversions",
    description: "Asset transformation at scale, from acquisition condition to operational standard.",
    href: "/services",
    icon: <Building2 size={24} />,
  },
  {
    title: "HMO & Residential Conversion",
    description: "HMO conversion delivered with compliance architecture, not just construction.",
    href: "/services",
    icon: <Home size={24} />,
  },
  {
    title: "Re-Roofing & Solar",
    description: "Programme-scale roofing delivery with renewable integration capability.",
    href: "/services",
    icon: <Sun size={24} />,
  },
  {
    title: "Commercial Solar Installations",
    description: "Commercial-scale solar delivered under structured project governance.",
    href: "/services",
    icon: <Sun size={24} />,
  },
  {
    title: "Window & Building Envelope",
    description: "Envelope performance delivered at programme scale.",
    href: "/services",
    icon: <Wrench size={24} />,
  },
  {
    title: "National Construction Projects",
    description: "Selective external project intake governed to the same standard as group delivery.",
    href: "/services",
    icon: <Building2 size={24} />,
  },
];

const Index = () => {
  return (
    <>
      <HeroBlock
        headline="Built to Operate. Structured to Scale."
        subheadline="National construction and development. Developer-led. Systems-driven."
        primaryCta={{ label: "Explore Our Services", href: "/services" }}
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
        backgroundImage="/images/hero-construction.jpg"
      />

      <MetricStrip metrics={metrics} />

      {/* Capability Breakdown */}
      <section className="section-padding bg-background">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="caption">Capabilities</p>
            <h2 className="mt-2">Six Verticals. One Operating Standard.</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* Systems & Compliance */}
      <section className="section-padding bg-secondary">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <p className="caption">Internal Systems</p>
              <h3>Tenure IQ</h3>
              <p className="text-muted-foreground leading-relaxed">
                Portfolio and compliance management infrastructure that tracks obligations,
                documents, and asset lifecycle data across the national portfolio — removing
                the risk of certificate expiry, regulatory breaches, and liability exposure.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <p className="caption">Site Governance</p>
              <h3>Site Safe Pro</h3>
              <p className="text-muted-foreground leading-relaxed">
                Construction site compliance and delivery tracking infrastructure that
                enforces method statements, risk assessments, and inspection schedules
                across all active sites simultaneously.
              </p>
            </motion.div>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground"
          >
            All services delivered under Site Safe Pro compliance protocols and tracked through Tenure IQ.
          </motion.p>
        </div>
      </section>

      <CTABand
        headline="Start a Conversation"
        description="Whether you're a developer, asset owner, or institutional partner — we deliver to one standard."
        primaryCta={{ label: "Partner Enquiry", href: "/contact" }}
        secondaryCta={{ label: "Project Enquiry", href: "/contact" }}
      />
    </>
  );
};

export default Index;
