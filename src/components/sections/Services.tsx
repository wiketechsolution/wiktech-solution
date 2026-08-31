import {
  Rocket,
  Share2,
  Search,
  MonitorSmartphone,
  Sparkles,
  Clapperboard,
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
};

const chipStyles = [
  "bg-accent-500/15 text-accent-300",
  "bg-mint-500/15 text-mint-500",
  "bg-rose-500/15 text-rose-300",
  "bg-sky-500/15 text-sky-300",
  "bg-amber-500/15 text-amber-300",
  "bg-accent-500/15 text-accent-300",
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="Services"
          title="Everything you need to grow online."
          description="A complete growth stack — strategy, creative, media, and technology — working together instead of in silos."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.id} delay={(i % 3) * 100}>
                <article className="card group relative flex h-full flex-col overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/30 hover:bg-white/[0.05]">
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0" />

                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${chipStyles[i % chipStyles.length]}`}>
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/55">{service.description}</p>

                  <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-1.5 text-xs text-white/50">
                        <Check size={13} className="mt-0.5 shrink-0 text-mint-500" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/booking"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-300 transition-all group-hover:gap-2.5"
                  >
                    {service.cta}
                    <ArrowRight size={15} />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
