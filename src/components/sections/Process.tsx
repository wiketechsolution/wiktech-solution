import { Search, Compass, Rocket, LineChart } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";

const steps = [
  {
    number: "01",
    title: "Discover",
    icon: Search,
    description:
      "We learn about your business, audience, competitors, goals, and current marketing performance.",
  },
  {
    number: "02",
    title: "Strategize",
    icon: Compass,
    description: "We build a customized marketing strategy based on your goals and available budget.",
  },
  {
    number: "03",
    title: "Execute",
    icon: Rocket,
    description:
      "Our team launches campaigns, creates content, optimizes your website, and executes the strategy.",
  },
  {
    number: "04",
    title: "Optimize",
    icon: LineChart,
    description:
      "We analyze the data, identify opportunities, improve performance, and continuously scale what works.",
  },
];

export default function Process() {
  return (
    <section className="section bg-ink-950/40">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader eyebrow="How We Work" title="A smarter way to grow." />

        <div className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-4">
          <div
            className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block"
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 120} className="relative">
              <div className="relative flex flex-col items-start">
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-ink-800 text-accent-300 shadow-glow">
                  <step.icon size={26} />
                </div>
                <span className="mt-5 text-xs font-semibold tracking-widest text-white/30">
                  STEP {step.number}
                </span>
                <h3 className="mt-2 text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/55">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
