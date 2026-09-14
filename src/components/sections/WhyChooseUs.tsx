import { Link } from "react-router-dom";
import { ArrowUpRight, Eye, Gauge, MessageSquare, Users, LucideIcon } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";

interface Differentiator {
  icon: LucideIcon;
  title: string;
  description: string;
}

const differentiators: Differentiator[] = [
  {
    icon: Eye,
    title: "Full Transparency",
    description:
      "You see the same dashboards we do. Every rupee of ad spend is traceable to a result, not buried in a monthly summary.",
  },
  {
    icon: Users,
    title: "One Team, Start to Finish",
    description:
      "The people who plan your strategy are the ones who run it. No handoffs to a junior team once the contract is signed.",
  },
  {
    icon: Gauge,
    title: "Built Around Your Numbers",
    description:
      "We optimise toward leads, bookings, and revenue — the metrics that pay your bills, not impressions that flatter a report.",
  },
  {
    icon: MessageSquare,
    title: "Straight Answers",
    description:
      "Plain language, no jargon, and an honest no when something will not work for your business. You always know where you stand.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section on-dark bg-brand-gradient">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Why businesses stay with us."
          description="Plenty of agencies can run an ad. These are the reasons clients keep renewing."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {differentiators.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} delay={i * 80}>
              <article className="flex h-full gap-5 rounded-xl border border-white/10 bg-navy-2 p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/50">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-2"
                  aria-hidden="true"
                >
                  <Icon size={22} strokeWidth={1.5} className="text-primary" />
                </span>
                <div>
                  <h3 className="font-sans text-lg font-semibold tracking-[-0.01em] text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ondark">{description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={240}>
          <div className="mt-[60px] flex justify-center">
            <Link to="/booking" className="btn-hero">
              Book a Free Consultation
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
