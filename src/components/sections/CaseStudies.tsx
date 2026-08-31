import { useState } from "react";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import Modal from "../ui/Modal";
import { caseStudies } from "../../data/caseStudies";
import { CaseStudy } from "../../types";

export default function CaseStudies() {
  const [active, setActive] = useState<CaseStudy | null>(null);

  return (
    <section id="case-studies" className="section bg-ink-950/40">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="Case Studies"
          title="Real strategies. Real growth."
          description="A closer look at how we approach challenges across different industries."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {caseStudies.map((cs, i) => (
            <Reveal key={cs.id} delay={i * 100}>
              <button
                onClick={() => setActive(cs)}
                className="card group flex h-full w-full flex-col p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/30"
              >
                <span className="eyebrow w-fit">{cs.industry}</span>
                <h3 className="mt-5 text-lg font-bold leading-snug text-white">{cs.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/55">{cs.challenge}</p>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  {cs.results.map((r) => (
                    <div key={r.label} className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-3 text-center">
                      <p className="text-sm font-extrabold text-mint-500">{r.value}</p>
                      <p className="mt-1 text-[10px] leading-tight text-white/40">{r.label}</p>
                    </div>
                  ))}
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-300 transition-all group-hover:gap-2.5">
                  View Case Study
                  <ArrowUpRight size={15} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={!!active} onClose={() => setActive(null)} labelledBy="case-study-title">
        {active && (
          <div className="max-h-[85vh] overflow-y-auto p-8 sm:p-10">
            <span className="eyebrow w-fit">{active.industry}</span>
            <h3 id="case-study-title" className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
              {active.title}
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Challenge</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{active.challenge}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Objective</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{active.objective}</p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Strategy</p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{active.strategy}</p>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Execution</p>
              <ul className="mt-3 space-y-2">
                {active.execution.map((e) => (
                  <li key={e} className="flex items-start gap-2.5 text-sm text-white/70">
                    <TrendingUp size={14} className="mt-1 shrink-0 text-accent-300" />
                    {e}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Results</p>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {active.results.map((r) => (
                  <div key={r.label} className="rounded-xl border border-mint-500/20 bg-mint-500/[0.06] px-3 py-4 text-center">
                    <p className="text-lg font-extrabold text-mint-500">{r.value}</p>
                    <p className="mt-1 text-[11px] leading-tight text-white/50">{r.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Analytics</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{active.analytics}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Key Lessons</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{active.lessons}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {active.tags.map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
