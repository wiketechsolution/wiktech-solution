import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import Counter from "../ui/Counter";

const stats = [
  { target: 250, prefix: "", suffix: "+", label: "Campaigns Launched" },
  { target: 180, prefix: "+", suffix: "%", label: "Average Lead Growth" },
  { target: 4.8, prefix: "", suffix: "x", decimals: 1, label: "Average ROAS" },
  { target: 92, prefix: "", suffix: "%", label: "Client Retention" },
  { target: 35, prefix: "", suffix: "M+", label: "Impressions Generated" },
];

interface ResultsProps {
  /** Hide the built-in header when a PageHero supplies the title. */
  hideHeader?: boolean;
  /** Renders a "See detailed results" link below the stat grid. */
  viewAllHref?: string;
}

export default function Results({ hideHeader, viewAllHref }: ResultsProps = {}) {
  return (
    <section id="results" className="section bg-navy text-white">
      <div className="container-px mx-auto max-w-8xl">
                  {/* Keeps the page outline intact when the visible header is
              suppressed — without it the cards below jump from h1 to h3. */}
          {hideHeader && <h2 className="sr-only">Results</h2>}

{!hideHeader && (
          <SectionHeader
            eyebrow="Results"
            title="Results speak louder than promises."
            description="A snapshot of the outcomes our strategies are built to deliver."
            theme="light"
          />
        )}

        <Reveal delay={100}>
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-3 lg:grid-cols-5">
            {stats.map((s) => (
              <div key={s.label} className="bg-navy px-5 py-10 text-center transition-colors duration-300 hover:bg-navy-2">
                <p className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  <Counter target={s.target} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </p>
                <p className="mt-3 text-xs font-medium text-ondark sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {viewAllHref && (
          <Reveal delay={200}>
            <div className="mt-12 text-center">
              <Link
                to={viewAllHref}
                className="btn border border-white/10 bg-navy text-white hover:-translate-y-0.5 hover:bg-navy active:translate-y-0"
              >
                See detailed results
                <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        )}

        <Reveal delay={300}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-ondark">
            *Figures above are representative results based on aggregated campaign performance and are shown
            for illustrative purposes. Individual results vary by industry, budget, and market conditions.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
