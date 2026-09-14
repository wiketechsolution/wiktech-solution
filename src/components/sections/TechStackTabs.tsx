import { useState } from "react";
import SectionHeader from "../ui/Section";
import Reveal from "../ui/Reveal";
import ContentNeeded from "../ui/ContentNeeded";
import { SHOW_PLACEHOLDERS } from "../../lib/contentFlags";

/**
 * Tech-stack tabs for a service page (spec §6.8), and the same filter grid the
 * homepage uses for core technologies (spec 5.8).
 *
 * Driven entirely by supplied data: with no stack passed it shows a "content
 * needed" note rather than listing tools WikTech may not actually use.
 */
export default function TechStackTabs({
  stack,
  serviceTitle,
  eyebrow = "Tech stack",
  title = "The tools behind the work",
}: {
  stack?: Record<string, string[]>;
  serviceTitle?: string;
  eyebrow?: string;
  title?: string;
}) {
  const groups = stack ? Object.keys(stack) : [];
  // "All" first, matching the mockup's filter row.
  const tabs = groups.length > 0 ? ["All", ...groups] : [];
  const [active, setActive] = useState("All");

  if (tabs.length === 0 && !SHOW_PLACEHOLDERS) return null;

  const visible =
    active === "All"
      ? groups.flatMap((g) => stack?.[g] ?? [])
      : (stack?.[active] ?? []);

  return (
    <section className="section bg-navy">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader eyebrow={eyebrow} title={title} />

        {tabs.length === 0 ? (
          <div className="mx-auto mt-14 max-w-2xl">
            <ContentNeeded
              label={serviceTitle ? `tech stack for ${serviceTitle}` : "core technologies"}
              detail="Group the tools you actually use under headings such as Language, Framework, Database and DevOps. Each group becomes a tab here."
            />
          </div>
        ) : (
          <>
            <div role="tablist" aria-label="Technology groups" className="no-scrollbar mt-12 flex justify-center gap-2.5 overflow-x-auto pb-1">
              {tabs.map((tab) => {
                const selected = tab === active;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActive(tab)}
                    className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                      selected
                        ? "border-primary bg-primary text-navy"
                        : "border-white/15 text-ondark hover:border-primary"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {visible.map((name, i) => (
                <Reveal key={`${active}-${name}`} delay={Math.min(i, 6) * 50}>
                  <div className="card flex h-full flex-col items-center gap-3 p-5 text-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-sm font-extrabold text-primary">
                      {name.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="text-sm font-semibold text-white">{name}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
