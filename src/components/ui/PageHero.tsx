import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  /** Photo behind the header, e.g. "/backgrounds/services.jpg". */
  image: string;
  /** Current page name shown in the breadcrumb. */
  crumb: string;
}

/**
 * Standard header for every inner page. Extends behind the transparent navbar
 * so the photo reaches the top of the screen, matching the home page hero.
 */
export default function PageHero({ eyebrow, title, description, image, crumb }: PageHeroProps) {
  return (
    <section className="page-hero on-dark relative isolate overflow-hidden pb-10 pt-14 sm:pb-12 sm:pt-20">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -top-40 -z-10" aria-hidden="true">
        <img src={image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/95 via-navy/90 to-navy" />
      </div>

      <div className="container-px mx-auto max-w-8xl">
        <Reveal>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ondark">
            <Link to="/" className="inline-block py-2 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight size={13} className="shrink-0 text-ondark" />
            <span className="font-medium text-primary">{crumb}</span>
          </nav>
        </Reveal>

        <div className="mt-7 max-w-3xl">
          <Reveal delay={60}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              {eyebrow}
            </span>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-4 text-balance text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem]">
              {title}
            </h1>
          </Reveal>

          {description && (
            <Reveal delay={180}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ondark sm:text-lg">
                {description}
              </p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
