import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import { caseStudies } from "../../data/caseStudies";

/**
 * Case studies as a tab strip (spec 5.4, matching the mockup): client names
 * across the top, each panel showing the story and its results beside a
 * project image.
 *
 * Tabs follow the WAI-ARIA tabs pattern — arrow keys move between them, Home
 * and End jump to the ends, and only the selected tab is in the tab order, so
 * Tab steps straight from the strip into the open panel.
 */
export default function CaseStudyTabs({
  eyebrow = "Case studies",
  title = "Success stories",
  description = "How we have helped businesses grow with the right mix of strategy, design and marketing.",
  limit = 6,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  limit?: number;
}) {
  const shown = caseStudies.slice(0, limit);
  const [active, setActive] = useState(0);
  const base = useId();

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = shown.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <section id="case-studies" className="section bg-navy">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />

        <div
          role="tablist"
          aria-label="Case studies"
          onKeyDown={onKeyDown}
          className="no-scrollbar mt-12 flex justify-start gap-2.5 overflow-x-auto pb-1 lg:justify-center"
        >
          {shown.map((cs, i) => {
            const selected = i === active;
            return (
              <button
                key={cs.id}
                id={`${base}-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${base}-panel-${i}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                  selected
                    ? "border-primary bg-primary text-navy"
                    : "border-white/15 text-ondark hover:border-primary"
                }`}
              >
                {cs.industry}
              </button>
            );
          })}
        </div>

        {shown.map((cs, i) => (
          <div
            key={cs.id}
            id={`${base}-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`${base}-tab-${i}`}
            hidden={i !== active}
            tabIndex={0}
            className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-2"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {cs.industry}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">{cs.title}</h3>
              <p className="mt-4 leading-relaxed text-ondark">{cs.challenge}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                {cs.results.map((r) => (
                  <div key={r.label} className="min-w-[150px] rounded-2xl bg-navy-2 px-5 py-4">
                    <p className="text-2xl font-extrabold text-white">{r.value}</p>
                    <p className="mt-1 text-xs font-medium text-primary">{r.label}</p>
                  </div>
                ))}
              </div>

              <Link to={`/case-studies/${cs.slug}`} className="btn-primary mt-8">
                Explore This Case Study
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <Reveal delay={80}>
              <div className="rounded-3xl border border-white/10 bg-navy-2 p-7">
                <p className="text-sm font-bold text-white">Strategy</p>
                <p className="mt-2 text-sm leading-relaxed text-ondark">{cs.strategy}</p>
                <ul className="mt-5 space-y-2.5">
                  {cs.execution.slice(0, 4).map((step) => (
                    <li key={step} className="flex gap-2.5 text-sm text-ondark">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        ))}

        <div className="mt-14 text-center">
          <Link to="/case-studies" className="btn-hero-secondary">View All Case Studies</Link>
        </div>
      </div>
    </section>
  );
}
