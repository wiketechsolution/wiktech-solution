import ContentNeeded from "../ui/ContentNeeded";
import { SHOW_PLACEHOLDERS } from "../../lib/contentFlags";

/**
 * Infinite logo strip (spec 5.12 / §6.2).
 *
 * No client or press logos have been supplied, so the strip renders its
 * "content needed" note instead of a row of invented brands. Pass real logos
 * once they exist and the marquee takes over.
 */
export default function LogoMarquee({
  heading,
  logos = [],
}: {
  heading: string;
  /** Real client or publication logos: { name, src } from /public. */
  logos?: { name: string; src: string }[];
}) {
  // A strip with no logos is just a stray heading in production.
  if (logos.length === 0 && !SHOW_PLACEHOLDERS) return null;

  return (
    <section className="border-y border-white/10 bg-navy py-14">
      <div className="container-px mx-auto max-w-8xl">
        <h2 className="text-center text-xl font-bold">{heading}</h2>

        {logos.length === 0 ? (
          <div className="mx-auto mt-8 max-w-2xl">
            <ContentNeeded
              label="client / publication logos"
              detail="Drop the real logo files into /public/clients and pass them to this strip. Nothing is shown until then — placeholder brands would misrepresent who you have worked with."
            />
          </div>
        ) : (
          // Duplicated once so the translate-50% loop has no visible seam.
          <div
            className="mt-8 overflow-hidden"
            style={{ maskImage: "linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)" }}
          >
            <ul className="flex w-max animate-marquee gap-5 hover:[animation-play-state:paused]">
              {[...logos, ...logos].map((logo, i) => (
                <li
                  key={`${logo.name}-${i}`}
                  className="flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-navy-2 px-6"
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    loading="lazy"
                    className="max-h-10 w-auto opacity-70 transition-opacity hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
