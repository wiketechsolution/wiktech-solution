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
  { card: "border-accent-400/50 bg-accent-500/10 shadow-glow", icon: "text-accent-300", label: "text-accent-300" },
  { card: "border-mint-500/50 bg-mint-500/10 shadow-[0_0_0_1px_rgba(56,242,176,0.15),0_8px_40px_-8px_rgba(56,242,176,0.35)]", icon: "text-mint-500", label: "text-mint-500" },
  { card: "border-rose-400/50 bg-rose-500/10 shadow-[0_0_0_1px_rgba(251,111,146,0.15),0_8px_40px_-8px_rgba(251,111,146,0.35)]", icon: "text-rose-300", label: "text-rose-300" },
  { card: "border-sky-400/50 bg-sky-500/10 shadow-[0_0_0_1px_rgba(56,189,248,0.15),0_8px_40px_-8px_rgba(56,189,248,0.35)]", icon: "text-sky-300", label: "text-sky-300" },
  { card: "border-amber-400/50 bg-amber-500/10 shadow-[0_0_0_1px_rgba(251,191,36,0.15),0_8px_40px_-8px_rgba(251,191,36,0.35)]", icon: "text-amber-300", label: "text-amber-300" },
];

export default function Industries() {
  const [activeId, setActiveId] = useState(industries[0].id);
  const activeIndex = industries.findIndex((i) => i.id === activeId);
  const active = industries[activeIndex] ?? industries[0];
  const style = activeStyles[activeIndex % activeStyles.length];

  return (
    <section className="section bg-ink-950/40">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader eyebrow="Industries" title="Marketing built for your business." />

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
                    isActive ? activeStyles[i % activeStyles.length].card : "border-white/10 bg-white/[0.03] hover:border-white/20"
                  }`}
                >
                  <Icon size={22} className={isActive ? activeStyles[i % activeStyles.length].icon : "text-white/50"} />
                  <span className="text-sm font-semibold text-white">{ind.name}</span>
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={150}>
          <div className="card mx-auto mt-8 max-w-2xl p-6 text-center">
            <p className={`text-xs font-semibold uppercase tracking-widest ${style.label}`}>
              Strategies for {active.name}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {active.strategies.map((s) => (
                <span key={s} className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/70">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
