import { Link } from "react-router-dom";
import { ArrowUpRight, TrendingUp, Users, Target, MousePointerClick } from "lucide-react";
import Reveal from "../ui/Reveal";
import Counter from "../ui/Counter";

const metrics = [
  { label: "Qualified Leads", value: 187, suffix: "%", prefix: "+", icon: Users },
  { label: "Website Traffic", value: 142, suffix: "%", prefix: "+", icon: TrendingUp },
  { label: "Average ROAS", value: 4.8, suffix: "x", decimals: 1, icon: Target },
  { label: "Conversion Rate", value: 73, suffix: "%", prefix: "+", icon: MousePointerClick },
];

export default function Hero() {
  return (
    <section id="home" className="section pt-12 sm:pt-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-grid-fade [background-size:auto,44px_44px,44px_44px]" />

      <div className="container-px mx-auto grid max-w-8xl grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Reveal>
            <span className="eyebrow">Digital Marketing Agency · Karachi &amp; Worldwide</span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Turn <span className="text-gradient">Attention</span> Into Customers.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              Full-service digital marketing built around one goal: helping your business
              attract the right audience, generate qualified leads, and grow revenue.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/booking" className="btn-primary">
                Book a Free Strategy Call
                <ArrowUpRight size={16} />
              </Link>
              <Link to="/#results" className="btn-secondary">
                See Our Results
              </Link>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-10 flex items-center gap-3 text-sm text-white/45">
              <span className="flex -space-x-2">
                {["NF", "IS", "OS", "AN"].map((i) => (
                  <span
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink-900 bg-accent-600/80 text-[10px] font-semibold text-white"
                  >
                    {i}
                  </span>
                ))}
              </span>
              Trusted by ambitious businesses ready to grow.
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-accent-500/20 blur-3xl" />
            <div className="card animate-float p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-white/40">
                    Growth Dashboard
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">Live Campaign Overview</p>
                </div>
                <span className="flex h-2.5 w-2.5 animate-pulse-slow rounded-full bg-mint-500" />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <m.icon size={16} className="text-accent-300" />
                    <p className="mt-3 text-2xl font-extrabold text-white">
                      <Counter
                        target={m.value}
                        prefix={m.prefix}
                        suffix={m.suffix}
                        decimals={m.decimals ?? 0}
                      />
                    </p>
                    <p className="mt-1 text-xs text-white/45">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-end gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                {[38, 52, 46, 64, 58, 74, 68, 88, 80, 96].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-accent-600 to-mint-400"
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
