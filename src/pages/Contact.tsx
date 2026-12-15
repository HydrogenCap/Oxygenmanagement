import HeroBlock from "@/components/HeroBlock";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const [enquiryType, setEnquiryType] = useState<"partner" | "commercial">("partner");

  return (
    <>
      <HeroBlock
        headline="Structured Enquiry. Direct Response."
        subheadline="All enquiries reviewed within two business days."
      />

      <section className="section-padding bg-background">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-24">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              {/* Type selector */}
              <div className="flex gap-2 mb-8">
                <button
                  onClick={() => setEnquiryType("partner")}
                  className={`px-4 py-2 text-sm font-medium border transition-colors ${
                    enquiryType === "partner"
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-primary"
                  }`}
                >
                  Partner / Developer
                </button>
                <button
                  onClick={() => setEnquiryType("commercial")}
                  className={`px-4 py-2 text-sm font-medium border transition-colors ${
                    enquiryType === "commercial"
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-primary"
                  }`}
                >
                  Commercial Project
                </button>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                {enquiryType === "partner" && (
                  <div>
                    <label className="caption block mb-2">Organisation Name</label>
                    <input
                      type="text"
                      className="w-full h-12 px-4 border border-border bg-card text-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="caption block mb-2">Name</label>
                    <input
                      type="text"
                      className="w-full h-12 px-4 border border-border bg-card text-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="caption block mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full h-12 px-4 border border-border bg-card text-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="caption block mb-2">Project Type</label>
                    <select className="w-full h-12 px-4 border border-border bg-card text-foreground focus:outline-none focus:border-primary transition-colors">
                      <option>Development & Conversion</option>
                      <option>HMO Conversion</option>
                      <option>Re-Roofing & Solar</option>
                      <option>Commercial Solar</option>
                      <option>Window & Envelope</option>
                      <option>National Construction</option>
                    </select>
                  </div>
                  <div>
                    <label className="caption block mb-2">Location</label>
                    <input
                      type="text"
                      className="w-full h-12 px-4 border border-border bg-card text-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="caption block mb-2">Scope Description</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 border border-border bg-card text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>
                <Button size="xl" className="w-full md:w-auto">
                  Submit Enquiry
                </Button>
              </form>
            </motion.div>

            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <p className="caption mb-4">Contact Details</p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail size={16} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Email</p>
                      <p className="text-sm text-muted-foreground">office@oxygen.rocks</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone size={16} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Phone</p>
                      <p className="text-sm text-muted-foreground">+44 (0) 000 000 0000</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium">Registered Address</p>
                      <p className="text-sm text-muted-foreground">
                        Oxygen Management Ltd
                        <br />
                        United Kingdom
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border border-border bg-secondary">
                <p className="caption mb-2">Response Commitment</p>
                <p className="text-sm text-muted-foreground">
                  All enquiries reviewed within two business days. Project-specific responses
                  include scope assessment and next steps.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
