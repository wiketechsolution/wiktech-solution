// Shared domain types — structured so the frontend can later connect
// to a backend/CRM (Supabase, Firebase, Postgres, etc.) with minimal changes.

export interface Lead {
  name: string;
  email: string;
  phone: string;
  company: string;
  website?: string;
  service?: string;
  budget?: string;
  message?: string;
  submissionDate: string;
}

export interface ContactSubmission extends Lead {
  servicesNeeded: string;
}

export interface AuditRequest {
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  websiteUrl: string;
  businessType: string;
  monthlyBudget: string;
  biggestChallenge: string;
  submissionDate: string;
}

export interface Booking {
  service: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
  submissionDate: string;
}

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  industry: string;
  rating: number;
  quote: string;
  initials: string;
}

export interface CaseStudyResult {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  industry: string;
  title: string;
  challenge: string;
  objective: string;
  strategy: string;
  execution: string[];
  results: CaseStudyResult[];
  analytics: string;
  lessons: string;
  tags: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
  cta: string;
  image: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  audience: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  description: string;
  readingTime: string;
  gradient: string;
  image: string;
}

export type SubmitState = "idle" | "submitting" | "success" | "error";

export interface NavLink {
  label: string;
  href: string;
}

/** A top-bar entry: either a direct link, or a group that opens a dropdown. */
export interface NavItem {
  label: string;
  href?: string;
  children?: NavLink[];
}
