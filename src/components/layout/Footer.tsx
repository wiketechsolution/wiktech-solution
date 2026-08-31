import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { CONTACT } from "../../data/constants";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Our Team", href: "/#about" },
      { label: "Careers", href: "/#contact" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Performance Marketing", href: "/#services" },
      { label: "SEO", href: "/#services" },
      { label: "Social Media", href: "/#services" },
      { label: "Web Development", href: "/#services" },
      { label: "Branding", href: "/#services" },
      { label: "Content", href: "/#services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/#blog" },
      { label: "Case Studies", href: "/#case-studies" },
      { label: "Marketing Audit", href: "/#audit" },
      { label: "ROI Calculator", href: "/#roi-calculator" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: TikTokIcon, label: "TikTok", href: "https://tiktok.com" },
];

function TikTokIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16.5 3c.4 2.2 1.9 3.8 4.1 4v3.2c-1.5.1-2.9-.3-4.1-1.1v6.4c0 3.6-3 6.5-6.7 6.5S3.1 18.9 3.1 15.3c0-3.4 2.6-6.2 6-6.5v3.4c-1.5.3-2.6 1.5-2.6 3.1 0 1.8 1.5 3.2 3.3 3.2s3.3-1.4 3.3-3.2V3h3.4z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="container-px mx-auto max-w-8xl py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/#home" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500 text-sm text-white">
                W
              </span>
              WIKTECH SOLUTION
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/50">"Turn Attention Into Customers."</p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-accent-400/50 hover:text-accent-300"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-sm text-white/50 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/50">
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-accent-300" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-accent-300" />
                {CONTACT.phoneDisplay}
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={15} className="text-accent-300" />
                {CONTACT.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© 2026 WikTech Solution. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
