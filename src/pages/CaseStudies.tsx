import HeroBlock from "@/components/HeroBlock";
import MetricStrip from "@/components/MetricStrip";
import CTABand from "@/components/CTABand";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  {
    title: "Somerset Care Home Conversion",
    description: "Full conversion of a care home asset to residential use. 17 bedrooms, 18 bathrooms, 5 kitchens across 600m²+.",
    metrics: ["17 Bedrooms", "18 Bathrooms", "600m²+"],
    image: "/images/conversion-interior.jpg",
    slug: "somerset-care-home",
  },
  {
    title: "Commercial Solar (500-Panel Installation)",
    description: "Single-site commercial installation delivered under one managed framework from survey to commissioning.",
    metrics: ["500 Panels", "Single Site", "Full DNO Compliance"],
    image: "/images/solar-aerial.jpg",
    slug: "commercial-solar-500",
  },
  {
    title: "National Re-Roofing Programme (ECO-4 Contract)",
    description: "Programme-scale roofing delivery as part of the ECO-4 contract, across national portfolio with solar integration on eligible profiles.",
    metrics: ["300+ Roofs", "4,000+ Panels", "National Scope"],
    image: "/images/hero-construction.jpg",
    slug: "national-reroofing",
  },
];

const CaseStudies = () => {
  return (
    <>
      <HeroBlock
        headline="Delivery. Documented."
        subheadline="Every project governed by internal systems. Every outcome measurable."
        backgroundImage="/images/conversion-interior.jpg"
      />

      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="space-y-px">
            {caseStudies.map((cs, i) => (
              <motion.div
                key={cs.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group grid grid-cols-1 lg:grid-cols-2 border border-border bg-card overflow-hidden"
              >
                <div
                  className="aspect-video lg:aspect-auto bg-cover bg-center min-h-[250px]"
                  style={{ backgroundImage: `url(${cs.image})` }}
                />
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <h3 className="text-xl font-semibold">{cs.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{cs.description}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {cs.metrics.map((m) => (
                      <span key={m} className="caption bg-secondary px-3 py-1.5">{m}</span>
                    ))}
                  </div>
                  <div className="mt-6">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                      View Case Study <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        headline="Discuss a Similar Project"
        primaryCta={{ label: "Submit a Project Enquiry", href: "/contact" }}
      />
    </>
  );
};

export default CaseStudies;
