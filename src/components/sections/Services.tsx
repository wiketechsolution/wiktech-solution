import {
  Rocket,
  Share2,
  Search,
  MonitorSmartphone,
  Sparkles,
  Clapperboard,
  Compass,
  PenTool,
  Code2,
  Bug,
  Wrench,
  LineChart,
  ShieldCheck,
  Users,
  ArrowRight,
  Check,
  LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import { services } from "../../data/services";

const icons: Record<string, LucideIcon> = {
  Rocket,
  Share2,
  Search,
  MonitorSmartphone,
  Sparkles,
  Clapperboard,
  Compass,
  PenTool,
  Code2,
  Bug,
  Wrench,
  LineChart,
  ShieldCheck,
  Users,
};

const chipStyles = [
  "bg-navy-2 text-primary",
  "bg-navy-2 text-white",
  "bg-navy-2 text-primary",
  "bg-primary/15 text-primary",
  "bg-navy text-primary",
];

interface ServicesProps {
  /** Hide the built-in header when a PageHero supplies the title. */
  hideHeader?: boolean;
  /** Show only the first N services. Omit to show all. */
  limit?: number;
  /** Renders a "View all" link below the grid. */
  viewAllHref?: string;
}

export default function Services({ hideHeader, limit, viewAllHref }: ServicesProps = {}) {
  const shown = limit ? services.slice(0, limit) : services;

  return (
    <section id="services" className="section bg-navy-2">
      <div className="container-px mx-auto max-w-8xl">
                  {/* Keeps the page outline intact when the visible header is
              suppressed — without it the cards below jump from h1 to h3. */}
          {hideHeader && <h2 className="sr-only">Services</h2>}

{!hideHeader && (
          <SectionHeader
            eyebrow="Services"
            title="Everything you need to grow online."
            description="A complete growth stack — strategy, creative, media, and technology — working together instead of in silos."
          />
        )}

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.id} delay={(i % 3) * 100}>
                <article className="card group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                  <div className="relative h-44 w-full overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy to-transparent" />
                  </div>

                  <div className="relative flex flex-1 flex-col p-7 pt-0">
                    <div
                      className={`-mt-7 flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 shadow-card backdrop-blur-sm ${chipStyles[i % chipStyles.length]}`}
                    >
                      <Icon size={24} />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-white">{service.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ondark">{service.description}</p>

                    <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-start gap-1.5 text-xs text-ondark">
                          <Check size={13} className="mt-0.5 shrink-0 text-primary" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/services/${service.id}`}
                      className="mt-6 inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-2.5"
                    >
                      {service.cta}
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {viewAllHref && (
          <Reveal delay={150}>
            <div className="mt-12 text-center">
              <Link to={viewAllHref} className="btn-secondary">
                View all {services.length} services
                <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
