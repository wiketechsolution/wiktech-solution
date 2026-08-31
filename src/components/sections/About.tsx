import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import { team } from "../../data/team";

const pillars = ["Strategy", "Creativity", "Technology", "Data", "Performance Marketing"];

export default function About() {
  return (
    <section id="about" className="section bg-ink-950/40">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="About WikTech Solution"
          title="We're marketers, strategists, creatives, and growth obsessives."
          description="WikTech Solution combines strategy, creativity, technology, data, and performance marketing into a single growth system — built for businesses that want results, not just activity."
        />

        <Reveal delay={100}>
          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2.5">
            {pillars.map((p) => (
              <span key={p} className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/70">
                {p}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 70}>
              <div className="card flex flex-col items-center p-6 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-mint-500 text-sm font-bold text-ink-950">
                  {member.initials}
                </span>
                <p className="mt-4 text-sm font-semibold text-white">{member.name}</p>
                <p className="mt-1 text-xs leading-snug text-white/45">{member.role}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mx-auto mt-8 max-w-xl text-center text-xs text-white/35">
            Meet the leadership and team behind WikTech Solution.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
