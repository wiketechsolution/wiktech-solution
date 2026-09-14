import { NavItem } from "../types";

// Five top-bar entries. Related pages are grouped under one entry so all 13
// pages stay reachable without crowding the bar.
export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Our Process", href: "/process" },
      { label: "Industries", href: "/industries" },
    ],
  },
  {
    label: "Our Work",
    children: [
      { label: "Results", href: "/results" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "ROI Calculator", href: "/roi-calculator" },
    ],
  },
  {
    label: "Company",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    label: "Contact",
    children: [
      { label: "Contact Us", href: "/contact" },
      { label: "Free Marketing Audit", href: "/marketing-audit" },
    ],
  },
];

// Phone, email, and location are real (from the WikTech Solutions Facebook page).
export const CONTACT = {
  email: "waqaramjad1997@gmail.com",
  phoneDisplay: "+92 334 0726319",
  whatsappNumber: "923340726319", // digits only, no leading + or 00
  location: "Block 11, House A-22, Gulistan-e-Johar, Near Kamran Chowrangi, Karachi, Pakistan",
};

export const WHATSAPP_MESSAGE = "Hi WikTech Solution, I'd like to talk about growing my business.";
