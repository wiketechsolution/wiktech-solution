export interface Industry {
  id: string;
  name: string;
  icon: string;
  image: string;
  strategies: string[];
}

export const industries: Industry[] = [
  {
    id: "ecommerce",
    image: "/industries/ecommerce.jpg",
    name: "E-commerce",
    icon: "ShoppingBag",
    strategies: ["Performance ads", "Retargeting funnels", "CRO", "Email flows"],
  },
  {
    id: "restaurants",
    image: "/industries/restaurants.jpg",
    name: "Restaurants",
    icon: "UtensilsCrossed",
    strategies: ["Local SEO", "Geo-targeted ads", "Short-form video", "Loyalty campaigns"],
  },
  {
    id: "real-estate",
    image: "/industries/real-estate.jpg",
    name: "Real Estate",
    icon: "Building2",
    strategies: ["Lead generation", "CRM integration", "Segmented targeting", "Virtual tours"],
  },
  {
    id: "healthcare",
    image: "/industries/healthcare.jpg",
    name: "Healthcare",
    icon: "HeartPulse",
    strategies: ["Local SEO", "Reputation management", "Appointment funnels", "Compliant ad creative"],
  },
  {
    id: "beauty",
    image: "/industries/beauty.jpg",
    name: "Beauty & Salons",
    icon: "Sparkles",
    strategies: ["Instagram growth", "Booking funnels", "Influencer content", "Retargeting"],
  },
  {
    id: "education",
    image: "/industries/education.jpg",
    name: "Education",
    icon: "GraduationCap",
    strategies: ["Enrollment funnels", "Lead nurturing", "Content marketing", "SEO"],
  },
  {
    id: "saas",
    image: "/industries/saas.jpg",
    name: "SaaS",
    icon: "Cloud",
    strategies: ["Demo funnels", "Content & SEO", "Paid trials", "Lifecycle email"],
  },
  {
    id: "professional-services",
    image: "/industries/professional-services.jpg",
    name: "Professional Services",
    icon: "Briefcase",
    strategies: ["Authority content", "LinkedIn strategy", "Local SEO", "Referral funnels"],
  },
  {
    id: "startups",
    image: "/industries/startups.jpg",
    name: "Startups",
    icon: "Rocket",
    strategies: ["Growth experiments", "Brand foundations", "Paid acquisition", "Analytics setup"],
  },
  {
    id: "local-businesses",
    image: "/industries/local-businesses.jpg",
    name: "Local Businesses",
    icon: "MapPin",
    strategies: ["Google Business Profile", "Local SEO", "Community ads", "Review generation"],
  },
];
