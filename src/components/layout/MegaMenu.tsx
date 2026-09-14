import { FocusEvent, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { MEGA_MENU_COLUMNS, MEGA_MENU_PROMO } from "../../data/site";

/**
 * The desktop Services mega menu (spec 4.2): a full-width panel with a promo
 * zone on the left and a grid of service categories on the right, each listing
 * its sub-services with a check icon.
 *
 * This is a disclosure, not a dialog, so it deliberately does NOT take focus or
 * trap it. Opening leaves focus on the Services button; because the panel is
 * rendered immediately after that button in the DOM, the next Tab steps into
 * the menu links in the order they are read. Tabbing back out past either end
 * closes the panel and lets focus continue naturally.
 *
 * Escape and outside clicks are handled by the Navbar, which owns the trigger,
 * its `aria-expanded`, and returning focus to it.
 */
export default function MegaMenu({ onClose }: { onClose: (restoreFocus: boolean) => void }) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Tab (or Shift+Tab) landing outside the panel closes it. Focus has already
  // moved somewhere sensible on its own, so nothing is pulled back here.
  const handleBlur = (e: FocusEvent<HTMLDivElement>) => {
    const next = e.relatedTarget as Node | null;
    if (next && e.currentTarget.contains(next)) return;
    onClose(false);
  };

  return (
    <div
      ref={panelRef}
      onBlur={handleBlur}
      id="services-mega-menu"
      className="absolute left-0 right-0 top-full z-50 pt-3"
    >
      <div className="container-px mx-auto max-w-8xl">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr]">
            {/* Promo zone */}
            <div className="bg-brand-gradient p-8">
              <h3 className="text-xl font-extrabold leading-tight text-white">
                {MEGA_MENU_PROMO.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ondark">
                {MEGA_MENU_PROMO.description}
              </p>
              <img
                src={MEGA_MENU_PROMO.image}
                alt=""
                loading="lazy"
                className="mt-5 h-32 w-full rounded-xl object-cover"
              />
              <Link
                to={MEGA_MENU_PROMO.ctaHref}
                onClick={() => onClose(false)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
              >
                {MEGA_MENU_PROMO.ctaLabel}
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Category columns */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-7 p-8 lg:grid-cols-3 xl:grid-cols-5">
              {MEGA_MENU_COLUMNS.map((column) => (
                <div key={column.title}>
                  <Link
                    to={column.href}
                    onClick={() => onClose(false)}
                    className="text-sm font-extrabold text-white hover:text-primary"
                  >
                    {column.title}
                  </Link>
                  <ul className="mt-3 space-y-2">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.href}
                          onClick={() => onClose(false)}
                          className="group flex items-start gap-2 text-sm text-ondark hover:text-primary"
                        >
                          <Check
                            size={14}
                            className="mt-0.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
