export interface Industry {
  id: string;
  name: string;
  icon: string;
  strategies: string[];
}

export const industries: Industry[] = [
  {
    id: "ecommerce",
    name: "E-commerce",
    icon: "ShoppingBag",
    strategies: ["Performance ads", "Retargeting funnels", "CRO", "Email flows"],
  },
  {
    id: "restaurants",
    name: "Restaurants",
    icon: "UtensilsCrossed",
    strategies: ["Local SEO", "Geo-targeted ads", "Short-form video", "Loyalty campaigns"],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    icon: "Building2",
    strategies: ["Lead generation", "CRM integration", "Segmented targeting", "Virtual tours"],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    icon: "HeartPulse",
    strategies: ["Local SEO", "Reputation management", "Appointment funnels", "Compliant ad creative"],
  },
  {
    id: "beauty",
    name: "Beauty & Salons",
    icon: "Sparkles",
    strategies: ["Instagram growth", "Booking funnels", "Influencer content", "Retargeting"],
  },
  {
    id: "education",
    name: "Education",
    icon: "GraduationCap",
    strategies: ["Enrollment funnels", "Lead nurturing", "Content marketing", "SEO"],
  },
  {
    id: "saas",
    name: "SaaS",
    icon: "Cloud",
    strategies: ["Demo funnels", "Content & SEO", "Paid trials", "Lifecycle email"],
  },
  {
    id: "professional-services",
    name: "Professional Services",
    icon: "Briefcase",
    strategies: ["Authority content", "LinkedIn strategy", "Local SEO", "Referral funnels"],
  },
  {
    id: "startups",
    name: "Startups",
    icon: "Rocket",
    strategies: ["Growth experiments", "Brand foundations", "Paid acquisition", "Analytics setup"],
  },
  {
    id: "local-businesses",
    name: "Local Businesses",
    icon: "MapPin",
    strategies: ["Google Business Profile", "Local SEO", "Community ads", "Review generation"],
  },
];
