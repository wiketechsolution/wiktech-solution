import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import { caseStudies } from "../../data/caseStudies";

const ALL = "All";

/**
 * The case studies archive: filter chips over a grid of study cards.
 *
 * Chips are derived from the industries actually present in the data, so the
 * filter can never offer a category with nothing behind it.
 */
export default function CaseStudyArchive() {
  const industries = useMemo(
    () => [ALL, ...Array.from(new Set(caseStudies.map((c) => c.industry)))],
    []
  );
  const [active, setActive] = useState(ALL);

  const shown = active === ALL ? caseStudies : caseStudies.filter((c) => c.industry === active);

  return (
    <section className="section bg-navy">
      <div className="container-px mx-auto max-w-8xl">
        {/* The page h1 is in the hero; without this the cards below would
            jump straight to h3. */}
        <h2 className="sr-only">Case Studies</h2>

        <div className="flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filter case studies by industry">
          {industries.map((industry) => {
            const selected = industry === active;
            return (
              <button
                key={industry}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(industry)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                  selected
                    ? "border-primary bg-primary text-navy"
                    : "border-white/15 text-ondark hover:border-primary"
                }`}
              >
                {industry}
              </button>
            );
          })}
        </div>

        {/* Announced so filtering is not a silent change for screen readers. */}
        <p aria-live="polite" className="mt-6 text-center text-sm text-ondark">
          Showing {shown.length} of {caseStudies.length} case studies
          {active !== ALL ? ` in ${active}` : ""}.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((study, i) => (
            <Reveal key={study.id} delay={(i % 3) * 90}>
              <article className="card flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {study.industry}
                </span>
                <h3 className="mt-3 text-lg font-bold leading-snug">{study.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ondark">
                  {study.challenge}
                </p>

                <dl className="mt-6 flex flex-wrap gap-4">
                  {study.results.slice(0, 2).map((result) => (
                    <div key={result.label}>
                      <dt className="sr-only">{result.label}</dt>
                      <dd className="text-xl font-extrabold text-white">{result.value}</dd>
                      <p className="text-xs text-ondark">{result.label}</p>
                    </div>
                  ))}
                </dl>

                <Link
                  to={`/case-studies/${study.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-primary"
                >
                  Explore This Case Study
                  <ArrowUpRight size={15} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
