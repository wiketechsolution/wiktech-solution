import { RefObject, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import Logo from "../ui/Logo";
import { NAV_LINKS } from "../../data/constants";
import { NavItem } from "../../types";

/**
 * Full-height slide-in drawer for narrow screens (spec 4.3). Grouped nav
 * entries become accordions listing their sub-links, with the primary call to
 * action pinned at the bottom.
 */
export default function MobileMenu({
  open,
  onClose,
  pathname,
  returnFocusTo,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  /** Focus goes back here on close — the hamburger that opened the drawer. */
  returnFocusTo?: RefObject<HTMLElement>;
}) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  /** Focusable children of the panel, in document order. */
  const focusables = useCallback(
    () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) ?? []
      ).filter((el) => el.offsetParent !== null),
    []
  );

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // The drawer is portalled to <body>, so marking the app root inert takes the
    // whole page behind it out of the tab order and away from screen readers,
    // without touching the drawer itself.
    const appRoot = document.getElementById("root");
    appRoot?.setAttribute("inert", "");

    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      // Wrap Tab and Shift+Tab around the panel's own controls.
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (active === first || !panelRef.current?.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      appRoot?.removeAttribute("inert");
      document.removeEventListener("keydown", onKeyDown);
      returnFocusTo?.current?.focus();
    };
  }, [open, onClose, focusables, returnFocusTo]);

  if (!open) return null;

  const isActive = (item: NavItem) =>
    item.href ? item.href === pathname : item.children?.some((c) => c.href === pathname);

  return createPortal(
    <div className="fixed inset-0 z-[120] lg:hidden">
      <div
        className="absolute inset-0 bg-navy/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-navy shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <Logo variant="dark" />
          <button
            type="button"
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:bg-navy-2"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            if (item.href) {
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={onClose}
                  aria-current={item.href === pathname ? "page" : undefined}
                  className={`block rounded-xl px-3 py-3 text-base font-bold transition-colors ${
                    isActive(item) ? "bg-navy-2 text-primary" : "text-white hover:bg-navy-2"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            const expanded = openGroup === item.label;
            return (
              <div key={item.label} className="border-b border-white/10/70 last:border-b-0">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenGroup(expanded ? null : item.label)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-bold transition-colors ${
                    isActive(item) ? "text-primary" : "text-white"
                  }`}
                >
                  {item.label}
                  <ChevronDown
                    size={17}
                    className={`shrink-0 text-ondark transition-transform duration-300 ${
                      expanded ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="pb-2 pl-3">
                      {item.children?.map((child) => (
                        <li key={child.href}>
                          <Link
                            to={child.href}
                            onClick={onClose}
                            aria-current={child.href === pathname ? "page" : undefined}
                            className={`block rounded-lg px-3 py-2.5 text-sm transition-colors ${
                              child.href === pathname
                                ? "font-semibold text-primary"
                                : "text-ondark hover:text-primary"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-5">
          <Link to="/booking" onClick={onClose} className="btn-brand w-full">
            Contact us
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>,
    document.body
  );
}
