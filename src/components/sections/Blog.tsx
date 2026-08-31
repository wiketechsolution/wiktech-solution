import { ArrowRight, Clock } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import { blogPosts } from "../../data/blog";

export default function Blog() {
  return (
    <section id="blog" className="section bg-ink-950/40">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="Resources"
          title="Growth insights worth your time."
          description="Practical marketing thinking from the team behind the campaigns."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.id} delay={(i % 3) * 100}>
              <article className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/30">
                <div className="relative h-40 w-full overflow-hidden">
                  <img
                    src={post.image}
                    alt={`${post.category} illustration`}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${post.gradient} opacity-25 mix-blend-overlay`} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent-300">
                    {post.category}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold leading-snug text-white">{post.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">{post.description}</p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs text-white/40">
                      <Clock size={13} />
                      {post.readingTime}
                    </span>
                    <button className="inline-flex items-center gap-1 text-sm font-semibold text-accent-300 transition-all group-hover:gap-2">
                      Read Article
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
