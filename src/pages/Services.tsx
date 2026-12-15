import HeroBlock from "@/components/HeroBlock";
import MetricStrip from "@/components/MetricStrip";
import ServiceCard from "@/components/ServiceCard";
import CTABand from "@/components/CTABand";
import { Building2, Home, Sun, Wrench, Globe } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Development & Conversions",
    description: "Asset transformation at scale, from acquisition condition to operational standard.",
    href: "/services",
    icon: <Building2 size={24} />,
    scale: "600m²+ single-site conversions delivered",
  },
  {
    title: "HMO & Residential Conversion",
    description: "HMO conversion delivered with compliance architecture, not just construction.",
    href: "/services",
    icon: <Home size={24} />,
    scale: "National HMO programme active",
  },
  {
    title: "Re-Roofing & Solar",
    description: "Programme-scale roofing delivery with renewable integration capability.",
    href: "/services",
    icon: <Sun size={24} />,
    scale: "300+ residential re-roofs completed",
  },
  {
    title: "Commercial Solar Installations",
    description: "Commercial-scale solar delivered under structured project governance.",
    href: "/services",
    icon: <Sun size={24} />,
    scale: "500-panel single-site installation",
  },
  {
    title: "Window & Building Envelope",
    description: "Envelope performance delivered at programme scale.",
    href: "/services",
    icon: <Wrench size={24} />,
    scale: "Hundreds of windows across portfolio",
  },
  {
    title: "National Construction Projects",
    description: "Selective external project intake governed to the same standard as group delivery.",
    href: "/services",
    icon: <Globe size={24} />,
    scale: "Multi-site programme capability",
  },
];

const Services = () => {
  return (
    <>
      <HeroBlock
        headline="Six Verticals. One Operating Standard."
        subheadline="Select a service below."
        backgroundImage="/images/solar-aerial.jpg"
      />

      <MetricStrip
        metrics={[
          { value: "300+", label: "Re-Roofs Completed" },
          { value: "4000+", label: "Solar Panels" },
          { value: "500", label: "Panel Commercial Install" },
          { value: "600+", label: "m² Converted" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {services.map((s) => (
              <ServiceCard key={s.title} title={s.title} description={s.description} href={s.href} icon={s.icon} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-secondary">
        <div className="container-narrow text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-muted-foreground"
          >
            All services delivered under Site Safe Pro compliance protocols.
          </motion.p>
        </div>
      </section>

      <CTABand
        headline="Have a project in mind?"
        primaryCta={{ label: "Submit a Project Enquiry", href: "/contact" }}
      />
    </>
  );
};

export default Services;
