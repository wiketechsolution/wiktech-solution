import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import AvatarArt from "../ui/AvatarArt";
import SectionPhotoBg from "../ui/SectionPhotoBg";
import { team } from "../../data/team";

const pillars = ["Strategy", "Creativity", "Technology", "Data", "Performance Marketing"];

export default function About({ hideHeader = false }: { hideHeader?: boolean } = {}) {
  return (
    <section id="about" className="section">
      <SectionPhotoBg src="/backgrounds/about.jpg" />
      <div className="container-px relative z-10 mx-auto max-w-8xl">
                  {/* Keeps the page outline intact when the visible header is
              suppressed — without it the cards below jump from h1 to h3. */}
          {hideHeader && <h2 className="sr-only">About WikTech Solution</h2>}

{!hideHeader && (
          <SectionHeader
            eyebrow="About WikTech Solution"
            title="We're marketers, strategists, creatives, and growth obsessives."
            description="WikTech Solution combines strategy, creativity, technology, data, and performance marketing into a single growth system — built for businesses that want results, not just activity."
          />
        )}

        <Reveal delay={100}>
          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2.5">
            {pillars.map((p) => (
              <span key={p} className="rounded-full border border-white/10 bg-navy-2 px-4 py-1.5 text-sm text-ondark">
                {p}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 70}>
              <div className="card group flex flex-col items-center p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
                <AvatarArt
                  seed={member.name}
                  size={64}
                  className="ring-2 ring-white/10 transition-all duration-300 group-hover:ring-primary/40"
                />
                <p className="mt-4 text-sm font-semibold text-white">{member.name}</p>
                <p className="mt-1 text-xs leading-snug text-ondark">{member.role}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mx-auto mt-8 max-w-xl text-center text-xs text-ondark">
            Meet the leadership and team behind WikTech Solution.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
