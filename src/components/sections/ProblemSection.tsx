import { X, Check } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";

const problems = [
  "Posting without results",
  "Spending on ads without knowing what works",
  "Low-quality leads",
  "Poor conversion rates",
  "Inconsistent branding",
  "No clear marketing strategy",
];

const before = ["Random campaigns", "Unqualified traffic", "Low conversions", "No tracking"];
const after = ["Data-driven strategy", "Targeted traffic", "Qualified leads", "Measurable growth"];

export default function ProblemSection() {
  return (
    <section className="section">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="The Problem"
          title="Marketing shouldn't feel like guessing."
          description="Most businesses aren't failing at marketing because they aren't trying — they're failing because there's no system behind the effort."
        />

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2">
          {problems.map((p, i) => (
            <Reveal key={p} delay={i * 60}>
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white/65">
                <X size={16} className="shrink-0 text-rose-400/80" />
                {p}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mx-auto mt-14 max-w-xl text-center text-2xl font-bold text-white sm:text-3xl">
            We replace guesswork with a <span className="text-gradient">growth system.</span>
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          <Reveal delay={80}>
            <div className="card h-full border-rose-500/15 bg-rose-500/[0.04] p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-400/80">Before</p>
              <ul className="mt-5 space-y-4">
                {before.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-sm text-white/60">
                    <X size={16} className="shrink-0 text-rose-400/70" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="card h-full border-mint-500/20 bg-mint-500/[0.04] p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mint-500">After</p>
              <ul className="mt-5 space-y-4">
                {after.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-sm text-white/80">
                    <Check size={16} className="shrink-0 text-mint-500" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
