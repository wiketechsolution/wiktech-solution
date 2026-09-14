import Counter from "../ui/Counter";
import ContentNeeded from "../ui/ContentNeeded";
import { heroStats } from "../../data/stats";
import { SHOW_PLACEHOLDERS } from "../../lib/contentFlags";

/**
 * The three animated figures under the hero call to action (spec 5.1).
 *
 * Each counts up from zero when it scrolls into view. The values come from
 * `src/data/stats.ts`; while that is empty the hero shows what it needs rather
 * than a set of invented achievements, which would be the most visible false
 * claim on the whole site.
 */
export default function HeroStats() {
  if (heroStats.length === 0) {
    if (!SHOW_PLACEHOLDERS) return null;
    return (
      <div className="mx-auto max-w-xl">
        <ContentNeeded
          label="3 headline figures for the hero"
          detail="For example years in business, projects completed and client satisfaction. Add them to src/data/stats.ts and they animate into place here."
        />
      </div>
    );
  }

  return (
    <dl className="flex flex-wrap items-start justify-center gap-x-14 gap-y-8">
      {heroStats.map((stat) => (
        <div key={stat.label} className="text-center">
          <dt className="text-sm text-ondark">{stat.label}</dt>
          <dd className="mt-1.5 font-display text-4xl font-extrabold text-white sm:text-[2.6rem]">
            <Counter
              target={stat.value}
              suffix={stat.suffix}
              decimals={stat.decimals ?? 0}
            />
          </dd>
        </div>
      ))}
    </dl>
  );
}
