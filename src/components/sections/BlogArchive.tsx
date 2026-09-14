import { useEffect, useMemo, useState } from "react";
import { Clock } from "lucide-react";
import Reveal from "../ui/Reveal";
import { blogPosts } from "../../data/blog";

const ALL = "All";
const PER_PAGE = 3;

/**
 * The blog archive: category chips plus pagination.
 *
 * Categories come from the posts themselves, so a chip always has posts behind
 * it. Changing the filter resets to page one — otherwise a reader on page 3 of
 * one category lands on an empty page in another.
 *
 * Cards are deliberately not links: a post has a title, image and summary but
 * no article body yet, so there is nowhere to send the reader. The summary is
 * shown in full instead of teasing a page that does not exist.
 */
export default function BlogArchive() {
  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(blogPosts.map((p) => p.category)))],
    []
  );
  const [active, setActive] = useState(ALL);
  const [page, setPage] = useState(1);

  const filtered = active === ALL ? blogPosts : blogPosts.filter((p) => p.category === active);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));

  // Guard against landing past the end when the filter shrinks the list.
  useEffect(() => {
    if (page > pageCount) setPage(1);
  }, [page, pageCount]);

  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <section id="blog" className="section bg-navy">
      <div className="container-px mx-auto max-w-8xl">
        {/* As above: keeps the article cards from following the page h1. */}
        <h2 className="sr-only">Articles</h2>

        <div className="flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filter articles by category">
          {categories.map((category) => {
            const selected = category === active;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setActive(category);
                  setPage(1);
                }}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                  selected
                    ? "border-primary bg-primary text-navy"
                    : "border-white/15 text-ondark hover:border-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="mt-6 text-center text-sm text-ondark">
          Showing {visible.length} of {filtered.length} articles
          {active !== ALL ? ` in ${active}` : ""} — page {page} of {pageCount}.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post, i) => (
            <Reveal key={post.id} delay={(i % 3) * 90}>
              <article className="card group flex h-full flex-col overflow-hidden">
                <div className="relative h-40 w-full overflow-hidden">
                  <img
                    src={post.image}
                    alt={`${post.category} illustration`}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale brightness-150 contrast-125 transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Same duotone treatment as the homepage cards. */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${post.gradient} opacity-70 mix-blend-multiply`}
                  />
                                  </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {post.category}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold leading-snug">{post.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ondark">
                    {post.description}
                  </p>
                  <span className="mt-5 flex items-center gap-1.5 text-xs text-ondark">
                    <Clock size={13} aria-hidden="true" />
                    {post.readingTime}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {pageCount > 1 && (
          <nav aria-label="Article pages" className="mt-12 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-ondark transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-current={n === page ? "page" : undefined}
                onClick={() => setPage(n)}
                className={`h-11 w-11 rounded-full border text-sm font-semibold transition-colors ${
                  n === page
                    ? "border-primary bg-primary text-navy"
                    : "border-white/15 text-ondark hover:border-primary"
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
              disabled={page === pageCount}
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-ondark transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
