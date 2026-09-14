import { Clock } from "lucide-react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import { blogPosts } from "../../data/blog";

export default function Blog({ hideHeader = false }: { hideHeader?: boolean } = {}) {
  return (
    <section id="blog" className="section bg-navy">
      <div className="container-px mx-auto max-w-8xl">
                  {/* Keeps the page outline intact when the visible header is
              suppressed — without it the cards below jump from h1 to h3. */}
          {hideHeader && <h2 className="sr-only">Resources</h2>}

{!hideHeader && (
          <SectionHeader
            eyebrow="Resources"
            title="Growth insights worth your time."
            description="Practical marketing thinking from the team behind the campaigns."
          />
        )}

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.id} delay={(i % 3) * 100}>
              <article className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/30">
                <div className="relative h-40 w-full overflow-hidden">
                  <img
                    src={post.image}
                    alt={`${post.category} illustration`}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale brightness-150 contrast-125 transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* The supplied covers are blue and clash with the palette.
                      Desaturating and multiplying the brand gradient over them
                      turns each into a teal/lavender duotone without altering
                      the source files. */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${post.gradient} opacity-70 mix-blend-multiply`}
                  />
                                  </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {post.category}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold leading-snug text-white">{post.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ondark">{post.description}</p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs text-ondark">
                      <Clock size={13} aria-hidden="true" />
                      {post.readingTime}
                    </span>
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
