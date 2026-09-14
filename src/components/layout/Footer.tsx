import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Send, Youtube } from "lucide-react";
import Logo from "../ui/Logo";
import {
  BRAND,
  FOOTER_ABOUT_LINKS,
  FOOTER_SERVICE_LINKS,
  OFFICES,
  SOCIALS,
} from "../../data/site";

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-6.4L6.2 22H3l7.3-8.3L2.3 2h6.4l4.4 5.9L18.9 2zm-1.1 18h1.7L7.3 3.8H5.5L17.8 20z" />
    </svg>
  );
}

const socialIcons: Record<string, (p: { size?: number }) => JSX.Element> = {
  Facebook: ({ size = 18 }) => <Facebook size={size} />,
  Instagram: ({ size = 18 }) => <Instagram size={size} />,
  YouTube: ({ size = 18 }) => <Youtube size={size} />,
  X: XIcon,
  LinkedIn: ({ size = 18 }) => <Linkedin size={size} />,
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  /* [[ADD: newsletter endpoint]] — captures the address and confirms locally
     until a list provider is wired up. */
  const onSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  // Padded so the tap target clears the WCAG 2.5.8 minimum (24px); the bare
  // text line was 17px tall, which is fiddly to hit on a phone.
  const linkClass =
    "block py-2 text-sm text-ondark transition-colors hover:text-primary";

  return (
    <footer className="bg-navy">
      <div className="container-px mx-auto max-w-8xl py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {BRAND.description}
            </p>

            <p className="mt-6 text-sm font-bold text-white">Stay Connected:</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SOCIALS.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-2 text-white/70 transition-colors hover:bg-primary hover:text-navy"
                  >
                    {Icon ? <Icon size={18} /> : social.label.charAt(0)}
                  </a>
                );
              })}
            </div>

            <p className="mt-7 text-sm font-bold text-white">Subscribe to Our Updates</p>
            <form onSubmit={onSubscribe} className="mt-3 flex max-w-sm gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-primary"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-navy transition-colors hover:bg-primary-hover"
              >
                <Send size={17} />
              </button>
            </form>
            {subscribed && (
              <p role="status" className="mt-2 text-xs text-primary">
                Thanks — you&apos;re on the list.
              </p>
            )}
          </div>

          {/* About us */}
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">About us</h2>
            <ul className="mt-3 space-y-0">
              {FOOTER_ABOUT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">Services</h2>
            <ul className="mt-3 space-y-0">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">Offices</h2>
            <div className="mt-5 space-y-6">
              {OFFICES.map((office) => (
                <div key={office.title}>
                  <p className="flex items-center gap-2 text-sm font-bold text-white">
                    <span aria-hidden="true">{office.flag}</span>
                    {office.title}
                  </p>
                  <p className="mt-2 flex items-start gap-2 text-sm text-white/60">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                    {office.address}
                  </p>
                  <a
                    href={`mailto:${office.email}`}
                    className="flex items-center gap-2 py-1.5 text-sm text-ondark transition-colors hover:text-primary"
                  >
                    <Mail size={15} className="shrink-0 text-primary" aria-hidden="true" />
                    {office.email}
                  </a>
                  <a
                    href={`tel:${office.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 py-1.5 text-sm text-ondark transition-colors hover:text-primary"
                  >
                    <Phone size={15} className="shrink-0 text-primary" aria-hidden="true" />
                    {office.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="text-sm text-ondark">
            © {new Date().getFullYear()}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
