import { useState } from "react";
import {
  ShoppingBag,
  UtensilsCrossed,
  Building2,
  HeartPulse,
  Sparkles,
  GraduationCap,
  Cloud,
  Briefcase,
  Rocket,
  MapPin,
  LucideIcon,
} from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import { industries } from "../../data/industries";

const icons: Record<string, LucideIcon> = {
  ShoppingBag,
  UtensilsCrossed,
  Building2,
  HeartPulse,
  Sparkles,
  GraduationCap,
  Cloud,
  Briefcase,
  Rocket,
  MapPin,
};

const activeStyles = [
  { card: "border-primary/50 bg-navy-2 shadow-glow", icon: "text-primary", label: "text-primary" },
  { card: "border-white/10 bg-navy-2 shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_40px_-8px_rgba(255,255,255,0.2)]", icon: "text-white", label: "text-white" },
  { card: "border-primary/50 bg-primary/10 shadow-[0_0_0_1px_rgba(84,128,255,0.15),0_8px_40px_-8px_rgba(84,128,255,0.35)]", icon: "text-primary", label: "text-primary" },
  { card: "border-primary/50 bg-navy-2 shadow-[0_0_0_1px_rgba(15,46,130,0.2),0_8px_40px_-8px_rgba(15,46,130,0.4)]", icon: "text-primary", label: "text-primary" },
  { card: "border-white/10 bg-navy-2 shadow-glow", icon: "text-primary", label: "text-primary" },
];

export default function Industries({ hideHeader = false }: { hideHeader?: boolean } = {}) {
  const [activeId, setActiveId] = useState(industries[0].id);
  const activeIndex = industries.findIndex((i) => i.id === activeId);
  const active = industries[activeIndex] ?? industries[0];
  const style = activeStyles[activeIndex % activeStyles.length];

  return (
    <section className="section bg-navy-2">
      <div className="container-px mx-auto max-w-8xl">
                  {/* Keeps the page outline intact when the visible header is
              suppressed — without it the cards below jump from h1 to h3. */}
          {hideHeader && <h2 className="sr-only">Industries</h2>}

{!hideHeader && (
          <SectionHeader eyebrow="Industries" title="Marketing built for your business." />
        )}

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {industries.map((ind, i) => {
            const Icon = icons[ind.icon];
            const isActive = ind.id === activeId;
            return (
              <Reveal key={ind.id} delay={i * 50}>
                <button
                  onMouseEnter={() => setActiveId(ind.id)}
                  onFocus={() => setActiveId(ind.id)}
                  onClick={() => setActiveId(ind.id)}
                  className={`flex w-full flex-col items-center gap-3 rounded-2xl border px-4 py-6 text-center transition-all duration-300 ${
                    isActive ? activeStyles[i % activeStyles.length].card : "border-white/10 bg-navy hover:border-white/10"
                  }`}
                >
                  <Icon size={22} className={isActive ? activeStyles[i % activeStyles.length].icon : "text-ondark"} />
                  <span className="text-sm font-semibold text-white">{ind.name}</span>
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={150}>
          <div className="card mx-auto mt-10 grid max-w-4xl grid-cols-1 overflow-hidden md:grid-cols-[0.9fr_1.1fr]">
            {/* Swaps with the selected industry above. */}
            <div className="relative h-48 w-full overflow-hidden md:h-full md:min-h-[260px]">
              <img
                key={active.id}
                src={active.image}
                alt={`${active.name} businesses`}
                loading="lazy"
                className="h-full w-full animate-fade-up object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy to-transparent md:bg-gradient-to-r" />
            </div>

            <div className="p-7 sm:p-8">
              <p className={`text-xs font-semibold uppercase tracking-widest ${style.label}`}>
                Strategies for {active.name}
              </p>
              <h3 className="mt-3 text-2xl font-bold text-white">{active.name}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {active.strategies.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-navy-2 px-4 py-1.5 text-sm text-ondark"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
