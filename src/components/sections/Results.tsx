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

export default function Results() {
  return (
    <section id="results" className="section">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="Results"
          title="Results speak louder than promises."
          description="A snapshot of the outcomes our strategies are built to deliver."
        />

        <Reveal delay={100}>
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-5">
            {stats.map((s) => (
              <div key={s.label} className="bg-ink-900 px-5 py-10 text-center transition-colors duration-300 hover:bg-white/[0.03]">
                <p className="text-4xl font-extrabold tracking-tight text-gradient sm:text-5xl">
                  <Counter target={s.target} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </p>
                <p className="mt-3 text-xs font-medium text-white/50 sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={300}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-white/35">
            *Figures above are representative results based on aggregated campaign performance and are shown
            for illustrative purposes. Individual results vary by industry, budget, and market conditions.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
