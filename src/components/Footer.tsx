import { Link } from "react-router-dom";
import { CompanyAddress } from "@/components/CompanyAddress";
import { company } from "@/lib/company";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Developments", href: "/developments" },
  { label: "Our expertise", href: "/expertise" },
  { label: "Investment", href: "/investment" },
  { label: "Construction", href: "/construction" },
  { label: "Contact", href: "/contact" },
];

const Footer = () => {
  return (
    <footer className="bg-charcoal text-off-white">
      <div className="container-narrow py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-4 text-sm leading-relaxed">
            <p className="text-sm font-medium uppercase tracking-[0.16em]">Oxygen Management</p>
            <p className="max-w-sm text-off-white/80">
              Property development and construction. Residential conversions, HMOs and shared living,
              and refurbishment.
            </p>
            <div>
              <p className="mb-1 font-medium text-off-white">Registered office</p>
              <CompanyAddress tone="inverse" />
            </div>
            <p className="text-off-white/80">
              Incorporated {company.incorporated}. {company.registered}. Company number{" "}
              {company.companyNumber}.
            </p>
            <p className="text-off-white/80">VAT number {company.vatNumber}</p>
            <p>
              <a className="footer-link" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </p>
          </div>

          <nav aria-label="Footer" className="md:justify-self-end">
            <ul className="space-y-2 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link className="footer-link" to={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-12 border-t border-off-white/20 pt-6 text-sm text-off-white/80">
          © {new Date().getFullYear()} {company.legalName}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
