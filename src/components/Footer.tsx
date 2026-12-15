import { Link } from "react-router-dom";

const footerColumns = [
  {
    title: "Services",
    links: [
      { label: "Development & Conversions", href: "/services" },
      { label: "HMO & Residential", href: "/services" },
      { label: "Re-Roofing & Solar", href: "/services" },
      { label: "Commercial Solar", href: "/services" },
      { label: "Window & Envelope", href: "/services" },
      { label: "National Projects", href: "/services" },
    ],
  },
  {
    title: "Technology & Compliance",
    links: [
      { label: "Tenure IQ", href: "/technology" },
      { label: "Site Safe Pro", href: "/technology" },
      { label: "Compliance Framework", href: "/technology" },
      { label: "Health & Safety", href: "/technology" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Use", href: "#" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-charcoal text-off-white">
      <div className="container-narrow section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="space-y-4">
            <span className="text-xl font-bold tracking-tight">OXYGEN</span>
            <p className="text-sm text-off-white/60 leading-relaxed">
              Oxygen Management Ltd
              <br />
              National construction and development.
              <br />
              Developer-led. Systems-driven.
            </p>
            <div className="pt-4 space-y-1 text-xs text-off-white/40">
              <p>Company Registration: 00000000</p>
              <p>VAT Registration: 000 0000 00</p>
            </div>
          </div>

          {/* Nav columns */}
          {footerColumns.map((col) => (
            <div key={col.title} className="space-y-4">
              <h4 className="text-xs font-medium uppercase tracking-widest text-off-white/50">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-off-white/70 hover:text-off-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-off-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-off-white/40">
            © {new Date().getFullYear()} Oxygen Management Ltd. All rights reserved.
          </p>
          <p className="text-xs text-off-white/40">
            oxygen.rocks
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
