import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface MetricProps {
  value: string;
  label: string;
  dark?: boolean;
}

const AnimatedNumber = ({ target }: { target: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");

  const numericPart = target.replace(/[^0-9]/g, "");
  const prefix = target.match(/^[^0-9]*/)?.[0] || "";
  const suffix = target.match(/[^0-9]*$/)?.[0] || "";

  useEffect(() => {
    if (!isInView) return;
    const end = parseInt(numericPart);
    if (isNaN(end)) {
      setDisplay(target);
      return;
    }
    const duration = 1500;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(`${prefix}${Math.round(end * eased).toLocaleString()}${suffix}`);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, numericPart, prefix, suffix, target]);

  return <span ref={ref}>{display}</span>;
};

const MetricBlock = ({ value, label, dark = false }: MetricProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col items-center text-center p-8 ${
        dark ? "bg-charcoal text-off-white" : "bg-secondary"
      }`}
    >
      <span className={`text-4xl md:text-5xl font-bold tracking-tight ${dark ? "text-primary" : "text-primary"}`}>
        <AnimatedNumber target={value} />
      </span>
      <span className="mt-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
    </motion.div>
  );
};

interface MetricStripProps {
  metrics: MetricProps[];
  dark?: boolean;
}

const MetricStrip = ({ metrics, dark = false }: MetricStripProps) => {
  return (
    <section className={dark ? "bg-charcoal" : "bg-secondary"}>
      <div className="container-narrow py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-px bg-border">
          {metrics.map((m, i) => (
            <MetricBlock key={i} {...m} dark={dark} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricStrip;
