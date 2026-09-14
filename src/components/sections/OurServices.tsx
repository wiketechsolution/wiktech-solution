import { Link } from "react-router-dom";
import {
  TrendingUp,
  Search,
  Share2,
  Award,
  Edit3,
  Code,
  Layout,
  Target,
  Mail,
  RefreshCw,
  PenTool,
  Video,
  Compass,
  Users,
  ArrowUpRight,
  ArrowRight,
  LucideIcon,
} from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionDivider from "../ui/SectionDivider";
import { useParallax } from "../../hooks/useParallax";

interface ServiceCard {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Card photo from /public/services — one distinct image per card. */
  image: string;
}

const serviceCards: ServiceCard[] = [
  {
    icon: TrendingUp,
    title: "Performance Marketing",
    description:
      "Data-driven ad campaigns across Google and social platforms that turn ad spend into measurable leads and sales.",
    image: "/services/performance-marketing.jpg",
  },
  {
    icon: Search,
    title: "SEO",
    description:
      "Rank higher, get found faster. We optimize your site and content for consistent, high-intent organic traffic.",
    image: "/services/seo.jpg",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description:
      "Build brand presence and engage your audience across Instagram, Facebook, and LinkedIn with strategic content.",
    image: "/services/social-media-marketing.jpg",
  },
  {
    icon: Award,
    title: "Branding",
    description:
      "Create a memorable identity with logo, color palette, and messaging that sets you apart from competitors.",
    image: "/services/branding.jpg",
  },
  {
    icon: Edit3,
    title: "Content Marketing/Writing",
    description:
      "Compelling blog posts, copy, and content that builds authority and drives organic reach.",
    image: "/services/content-creative.jpg",
  },
  {
    icon: Code,
    title: "Web Design & Development",
    description:
      "Fast, responsive, conversion-focused websites built to turn visitors into customers.",
    image: "/services/web-design-development.jpg",
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    description:
      "Intuitive, user-friendly interfaces designed to keep visitors engaged and guide them to convert.",
    image: "/services/ui-ux-design.jpg",
  },
  {
    icon: Target,
    title: "PPC / Google Ads",
    description:
      "Targeted ad campaigns that deliver immediate visibility and qualified traffic to your site.",
    image: "/services/analytics-performance.jpg",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description:
      "Automated email sequences and campaigns that nurture leads and drive repeat business.",
    image: "/services/security-compliance.jpg",
  },
  {
    icon: RefreshCw,
    title: "Conversion Rate Optimization (CRO)",
    description:
      "Turn more visitors into customers with data-backed testing and UX improvements.",
    image: "/services/testing-debugging.jpg",
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    description:
      "Eye-catching visuals for social media, print, and digital ads that reflect your brand identity.",
    image: "/services/development.jpg",
  },
  {
    icon: Video,
    title: "Video Production/Editing",
    description:
      "Professional video content that captures attention and communicates your message effectively.",
    image: "/services/launch-maintenance.jpg",
  },
  {
    icon: Compass,
    title: "Marketing Strategy & Consulting",
    description:
      "Custom growth roadmaps backed by data to align your marketing with business goals.",
    image: "/services/strategy-planning.jpg",
  },
  {
    icon: Users,
    title: "CRM Solutions",
    description:
      "Custom CRM systems that keep every lead, deal, and customer conversation in one place your team actually uses.",
    image: "/services/crm.jpg",
  },
];

export default function OurServices() {
  // Matches the drift applied to every other section heading.
  const titleRef = useParallax<HTMLDivElement>();

  return (
    <section id="our-services" className="section bg-navy">
      <div className="container-px mx-auto max-w-8xl">
        <SectionDivider className="mb-12" />

        <div ref={titleRef} className="will-change-transform">
          <Reveal>
            <h2 className="text-center font-sans text-[2rem] font-bold tracking-[-0.02em] text-white sm:text-5xl">
              Our Services
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-ondark">
              Everything you need to grow your business online
            </p>
          </Reveal>
        </div>

        {/* 14 cards leaves an orphan in both grids on its own. The "View All" card
            takes up the slack: one column at lg (14 + 1 = 15) and two at md
            (14 + 2 = 16), so every row stays flush at both breakpoints. */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {serviceCards.map(({ icon: Icon, title, description, image }, i) => (
            <Reveal key={title} delay={Math.min(i, 5) * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-navy transition duration-300 hover:-translate-y-1 hover:border-primary">
                <div className="relative h-40 w-full overflow-hidden">
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                  {/* Fades the photo into the card so the icon and heading stay legible. */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-6 pt-0">
                  <span
                    className="-mt-6 flex h-12 w-12 items-center justify-center rounded-xl border border-navy/20 bg-primary shadow-card"
                    aria-hidden="true"
                  >
                    <Icon size={22} strokeWidth={2} className="text-navy" />
                  </span>
                  <h3 className="mt-5 font-sans text-lg font-bold tracking-[-0.01em] text-white">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ondark">{description}</p>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={360} className="md:col-span-2 lg:col-span-1">
            <Link
              to="/services"
              className="group flex h-full flex-col justify-center rounded-xl border border-primary/40 bg-navy p-6 transition duration-300 hover:-translate-y-1 hover:border-primary"
            >
              <span className="flex items-center gap-2 font-sans text-lg font-bold tracking-[-0.01em] text-white">
                View All Services
                <ArrowRight
                  size={18}
                  className="text-primary transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
              <span className="mt-2.5 text-sm leading-relaxed text-ondark">
                Browse the full breakdown of what each service includes, who it suits, and how we
                measure it.
              </span>
            </Link>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="mt-[60px] flex justify-center">
            <Link to="/booking" className="btn-hero">
              Book a Free Consultation
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
