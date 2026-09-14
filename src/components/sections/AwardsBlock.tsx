import SectionHeader from "../ui/Section";
import ContentNeeded from "../ui/ContentNeeded";
import { SHOW_PLACEHOLDERS } from "../../lib/contentFlags";

/**
 * Awards and honours (spec 5.9 / §6.14): an overall rating beside a row of
 * award badges.
 *
 * A rating and a badge row are claims about the business, so neither is
 * invented here. With nothing supplied the section explains exactly what it
 * needs; pass a real rating and real badges and it renders them.
 */
export default function AwardsBlock({
  rating,
  reviewCount,
  badges = [],
}: {
  /** Real average rating, e.g. 4.8 — omit until it can be evidenced. */
  rating?: number;
  reviewCount?: number;
  /** Real award badges: { name, src } from /public. */
  badges?: { name: string; src: string }[];
}) {
  const hasContent = typeof rating === "number" || badges.length > 0;

  if (!hasContent && !SHOW_PLACEHOLDERS) return null;

  return (
    <section className="section bg-navy-2">
      <div className="container-px mx-auto max-w-8xl">
        <SectionHeader
          eyebrow="Recognition"
          title="Awards and honours"
          description="Ratings and recognition from the clients and platforms we work with."
        />

        <div className="mt-14">
          {!hasContent ? (
            <div className="mx-auto max-w-2xl">
              <ContentNeeded
                label="average rating and award badges"
                detail="Supply the real rating (with the platform and number of reviews it comes from) and the badge image files. Ratings and awards cannot be filled in on your behalf."
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[300px_1fr]">
              {typeof rating === "number" && (
                <div className="rounded-3xl bg-navy p-9 text-center">
                  <p className="text-6xl font-extrabold leading-none text-white">{rating}</p>
                  <div className="mt-3 flex justify-center gap-1" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className={i < Math.round(rating) ? "text-primary" : "text-white/20"}>
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-ondark">
                    Average client rating
                    {typeof reviewCount === "number" ? ` from ${reviewCount} reviews` : ""}
                  </p>
                </div>
              )}

              {badges.length > 0 && (
                <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4">
                  {badges.map((b) => (
                    <li key={b.name} className="card flex h-36 items-center justify-center p-5">
                      <img src={b.src} alt={b.name} loading="lazy" className="max-h-20 w-auto" />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
