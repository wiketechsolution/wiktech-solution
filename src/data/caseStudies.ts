import { CaseStudy } from "../types";

export const caseStudies: CaseStudy[] = [
  {
    id: "cs-01",
    slug: "ecommerce-revenue-growth",
    industry: "E-commerce",
    title: "Turning ad spend into predictable revenue",
    challenge: "Low conversion rate and expensive advertising were eating into margins.",
    objective:
      "Reduce cost per purchase while scaling monthly revenue from paid acquisition.",
    strategy: "Meta Ads + landing-page optimization + retargeting.",
    execution: [
      "Rebuilt the ad account structure around high-intent audiences",
      "Designed and A/B tested three new landing page variants",
      "Layered a retargeting funnel across warm site visitors and cart abandoners",
      "Set up conversion tracking and weekly performance reviews",
    ],
    results: [
      { label: "Revenue", value: "+218%" },
      { label: "Cost Per Purchase", value: "-34%" },
      { label: "ROAS", value: "4.6x" },
    ],
    analytics:
      "Purchase volume grew steadily month over month, with the retargeting segment contributing over 30% of total revenue by month three.",
    lessons:
      "Landing page speed and message match were bigger levers than ad creative alone.",
    tags: ["Meta Ads", "CRO", "Retargeting"],
  },
  {
    id: "cs-02",
    slug: "real-estate-qualified-leads",
    industry: "Real Estate",
    title: "Replacing volume with qualified pipeline",
    challenge: "High lead volume but poor lead quality was overwhelming the sales team.",
    objective: "Increase the ratio of sales-qualified leads without increasing spend.",
    strategy: "Lead-generation campaigns + audience segmentation + CRM follow-up.",
    execution: [
      "Segmented audiences by intent signal and property budget",
      "Built qualification questions directly into the lead forms",
      "Connected campaigns to CRM for automated follow-up sequencing",
      "Optimized budget allocation toward highest-converting segments weekly",
    ],
    results: [
      { label: "Qualified Leads", value: "+163%" },
      { label: "Cost Per Lead", value: "-41%" },
      { label: "Conversion Rate", value: "2.7x" },
    ],
    analytics:
      "Sales-qualified lead ratio rose from 22% to 58% within the first two months of the new segmentation model.",
    lessons: "Pre-qualifying at the form level saved the sales team hours every week.",
    tags: ["Lead Gen", "CRM", "Segmentation"],
  },
  {
    id: "cs-03",
    slug: "restaurant-local-visibility",
    industry: "Restaurant",
    title: "From invisible to fully booked",
    challenge: "Low online visibility and weak social engagement were limiting foot traffic.",
    objective: "Increase local discovery, online orders, and repeat customers.",
    strategy: "Local SEO + social media + paid advertising + creative content.",
    execution: [
      "Optimized Google Business Profile and local citations",
      "Launched a content calendar built around short-form video",
      "Ran geo-targeted ad campaigns during peak ordering windows",
      "Introduced a loyalty-driven retargeting sequence",
    ],
    results: [
      { label: "Reach", value: "+190%" },
      { label: "Online Orders", value: "+87%" },
      { label: "New Customers", value: "+64%" },
    ],
    analytics:
      "Google Business Profile views tripled within 60 days, directly correlating with a rise in weekday reservations.",
    lessons: "Consistent short-form video output outperformed one-off polished campaigns.",
    tags: ["Local SEO", "Social", "Paid Ads"],
  },
];
