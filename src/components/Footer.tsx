import { Link } from "react-router-dom";
import { company } from "@/lib/company";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-off-white">
      <div className="container-narrow py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 text-sm leading-relaxed lg:col-span-2">
            <p className="text-base font-bold tracking-tight">{company.legalName}</p>
            <p className="max-w-sm text-off-white/80">
              Development and HMO conversions, mainly on group-owned buildings.
            </p>
            <address className="not-italic text-off-white/80">
              <span className="mb-1 block font-medium text-off-white">Registered office</span>
              {company.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="text-off-white/80">
              {company.registered}, company number {company.companyNumber}.
            </p>
            <p className="text-off-white/80">VAT no. {company.vatNumber}</p>
            <p>
              <a
                className="text-off-white underline decoration-off-white/40 underline-offset-4 hover:decoration-off-white"
                href={`mailto:${company.email}`}
              >
                {company.email}
              </a>
            </p>
          </div>

          <nav aria-label="Services" className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-widest text-off-white/70">Services</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link className="underline-offset-4 hover:underline" to="/services#development">
                  Development & Conversions
                </Link>
              </li>
              <li>
                <Link className="underline-offset-4 hover:underline" to="/services#hmo">
                  HMO & Residential
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company" className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-widest text-off-white/70">Company</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link className="underline-offset-4 hover:underline" to="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="underline-offset-4 hover:underline" to="/case-studies">
                  Case studies
                </Link>
              </li>
              <li>
                <Link className="underline-offset-4 hover:underline" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-12 border-t border-off-white/20 pt-6 text-sm text-off-white/70">
          © {new Date().getFullYear()} {company.legalName}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
