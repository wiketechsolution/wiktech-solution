import { PricingPlan } from "../types";

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    audience: "For small businesses building their foundation.",
    features: [
      "Social media strategy",
      "Basic content production",
      "Monthly performance reporting",
      "Basic SEO setup",
      "Marketing consultation",
    ],
    cta: "Get Started",
  },
  {
    id: "growth",
    name: "Growth",
    audience: "For businesses ready to scale acquisition.",
    features: [
      "Social media management",
      "Paid advertising (Meta, Google, TikTok)",
      "SEO",
      "Content creation",
      "Conversion optimization",
      "Monthly strategy calls",
      "Detailed reporting",
    ],
    cta: "Choose Growth",
    highlighted: true,
  },
  {
    id: "scale",
    name: "Scale",
    audience: "For established businesses maximizing growth.",
    features: [
      "Full-funnel marketing",
      "Advanced paid advertising",
      "SEO",
      "Creative production",
      "Conversion optimization",
      "Dedicated strategist",
      "Advanced analytics",
      "Weekly optimization",
    ],
    cta: "Talk to an Expert",
  },
];
