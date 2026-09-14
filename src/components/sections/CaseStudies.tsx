import { useState } from "react";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import Modal from "../ui/Modal";
import SectionPhotoBg from "../ui/SectionPhotoBg";
import { caseStudies } from "../../data/caseStudies";
import { CaseStudy } from "../../types";

export default function CaseStudies({ hideHeader = false }: { hideHeader?: boolean } = {}) {
  const [selectedId, setSelectedId] = useState(caseStudies[0].id);
  const [active, setActive] = useState<CaseStudy | null>(null);
  const selected = caseStudies.find((cs) => cs.id === selectedId) ?? caseStudies[0];

  return (
    <section id="case-studies" className="section bg-navy">
      <SectionPhotoBg src="/backgrounds/process.jpg" />
      <div className="container-px relative z-10 mx-auto max-w-8xl">
                  {/* Keeps the page outline intact when the visible header is
              suppressed — without it the cards below jump from h1 to h3. */}
          {hideHeader && <h2 className="sr-only">Case Studies</h2>}

{!hideHeader && (
          <SectionHeader
            eyebrow="Case Studies"
            title="Real strategies. Real growth."
            description="A closer look at how we approach challenges across different industries."
          />
        )}

        <Reveal delay={100}>
          <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr] lg:gap-6">
            <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {caseStudies.map((cs) => (
                <button
                  key={cs.id}
                  onClick={() => setSelectedId(cs.id)}
                  className={`shrink-0 rounded-xl border px-5 py-4 text-left transition-colors duration-200 lg:shrink ${
                    selectedId === cs.id
                      ? "border-primary/50 bg-navy-2"
                      : "border-white/10 bg-navy hover:border-white/10 hover:bg-navy"
                  }`}
                >
                  <p className={`text-[11px] font-semibold uppercase tracking-wider ${selectedId === cs.id ? "text-primary" : "text-ondark"}`}>
                    {cs.industry}
                  </p>
                  <p className="mt-1 whitespace-nowrap text-sm font-semibold text-white lg:whitespace-normal">{cs.title}</p>
                </button>
              ))}
            </div>

            <div key={selected.id} className="card animate-fade-up p-7 sm:p-9">
              <span className="eyebrow w-fit">{selected.industry}</span>
              <h3 className="mt-5 text-xl font-bold leading-snug text-white sm:text-2xl">{selected.title}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ondark sm:text-base">{selected.challenge}</p>

              <div className="mt-7 grid grid-cols-3 gap-3 sm:max-w-md">
                {selected.results.map((r) => (
                  <div key={r.label} className="rounded-xl border border-white/10 bg-navy px-3 py-4 text-center">
                    <p className="text-lg font-extrabold text-primary sm:text-xl">{r.value}</p>
                    <p className="mt-1 text-[11px] leading-tight text-ondark">{r.label}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setActive(selected)}
                className="group mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all hover:gap-2.5"
              >
                View Full Case Study
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </Reveal>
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
                <p className="text-xs font-semibold uppercase tracking-widest text-ondark">Challenge</p>
                <p className="mt-2 text-sm leading-relaxed text-ondark">{active.challenge}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-ondark">Objective</p>
                <p className="mt-2 text-sm leading-relaxed text-ondark">{active.objective}</p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-ondark">Strategy</p>
              <p className="mt-2 text-sm leading-relaxed text-ondark">{active.strategy}</p>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-ondark">Execution</p>
              <ul className="mt-3 space-y-2">
                {active.execution.map((e) => (
                  <li key={e} className="flex items-start gap-2.5 text-sm text-ondark">
                    <TrendingUp size={14} className="mt-1 shrink-0 text-primary" />
                    {e}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-ondark">Results</p>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {active.results.map((r) => (
                  <div key={r.label} className="rounded-xl border border-primary/25 bg-primary0/[0.06] px-3 py-4 text-center">
                    <p className="text-lg font-extrabold text-primary">{r.value}</p>
                    <p className="mt-1 text-[11px] leading-tight text-ondark">{r.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-ondark">Analytics</p>
                <p className="mt-2 text-sm leading-relaxed text-ondark">{active.analytics}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-ondark">Key Lessons</p>
                <p className="mt-2 text-sm leading-relaxed text-ondark">{active.lessons}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {active.tags.map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-navy-2 px-3 py-1 text-xs text-ondark">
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
