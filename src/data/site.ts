import { NAV_LINKS, CONTACT } from "./constants";
import { services } from "./services";

/** Company identity used by the logo lockup and the footer brand column. */
export const BRAND = {
  /** Two-line wordmark: heavy line above, spaced line below (spec 3.0). */
  wordmarkTop: "WIKTECH",
  wordmarkBottom: "SOLUTIONS",
  /* [[ADD: /public/brand/wiktech-mark-{white,navy,teal}.svg]] — until those land,
     the lockup uses the PNG mark already in /public. */
  mark: "/logo-mark.png",
  description:
    "WikTech Solution is a digital marketing, design and software agency. We help businesses grow with performance marketing, brand and web work that is measured against revenue, not vanity metrics.",
};

export interface Office {
  /** Emoji flag — stands in until real flag icons are supplied. */
  flag: string;
  title: string;
  address: string;
  email: string;
  phone: string;
}

/* Only the Karachi office is real (from the WikTech Solution Facebook page).
   [[ADD: further office locations]] if the agency has any. */
export const OFFICES: Office[] = [
  {
    flag: "🇵🇰",
    title: "Headquarter",
    address: CONTACT.location,
    email: CONTACT.email,
    phone: CONTACT.phoneDisplay,
  },
];

export interface SocialLink {
  label: string;
  href: string;
}

/* [[ADD: real social profile URLs]] — these point at the platform roots for now. */
export const SOCIALS: SocialLink[] = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
  { label: "X", href: "https://x.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export interface MegaMenuColumn {
  title: string;
  href: string;
  links: { label: string; href: string }[];
}

/** Which services head each mega-menu column, in the order they should appear. */
const MEGA_COLUMN_IDS = [
  "performance-marketing",
  "social-media-marketing",
  "seo",
  "web-design-development",
  "branding",
];

/**
 * Mega-menu columns built from the real services data: each column is a service
 * category, and its links are that service's own first three capabilities, so
 * the menu can never drift out of step with the service pages.
 */
export const MEGA_MENU_COLUMNS: MegaMenuColumn[] = MEGA_COLUMN_IDS.map((id) => {
  const service = services.find((s) => s.id === id);
  return {
    title: service?.title ?? id,
    href: `/services/${id}`,
    links: (service?.features ?? []).slice(0, 3).map((feature) => ({
      label: feature,
      href: `/services/${id}`,
    })),
  };
}).filter((column) => column.links.length > 0);

/** The promo panel on the left of the mega menu (spec 4.2). */
export const MEGA_MENU_PROMO = {
  title: "Marketing that answers to revenue",
  description:
    "Every engagement is scoped around your goals and reported against the numbers that move your business.",
  image: "/services/performance-marketing.jpg",
  ctaLabel: "See all services",
  ctaHref: "/services",
};

/** Footer link columns (spec 4.5). Kept pointing at pages that already exist. */
export const FOOTER_ABOUT_LINKS = [
  { label: "Who we are", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Contact us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Insight", href: "/blog" },
];

export const FOOTER_SERVICE_LINKS = MEGA_COLUMN_IDS.map((id) => {
  const service = services.find((s) => s.id === id);
  return { label: service?.title ?? id, href: `/services/${id}` };
}).concat({ label: "All Services", href: "/services" });

export { NAV_LINKS, CONTACT };
