import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import { pricingPlans } from "../../data/pricing";

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="Pricing"
          title="Investment built around your growth stage."
          description="No inflated packages — every engagement is scoped around your goals and budget after a strategy call."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 100}>
              <div
                className={`card relative flex h-full flex-col p-8 ${
                  plan.highlighted ? "border-accent-400/50 bg-accent-500/[0.06] shadow-glow lg:-translate-y-3" : ""
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-500 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                )}

                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-white/50">{plan.audience}</p>

                <p className="mt-6 text-2xl font-extrabold text-white">Custom Pricing</p>
                <p className="mt-1 text-xs text-white/40">Scoped to your goals and budget</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/65">
                      <Check size={15} className="mt-0.5 shrink-0 text-mint-500" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/booking"
                  className={`mt-8 w-full ${plan.highlighted ? "btn-primary" : "btn-secondary"}`}
                >
                  {plan.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
