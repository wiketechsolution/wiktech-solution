import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import Logo from "../ui/Logo";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import { NAV_LINKS } from "../../data/constants";
import { NavItem } from "../../types";

/** The entry whose dropdown is the full-width mega menu rather than a list. */
const MEGA_MENU_LABEL = "Services";

/** True when this entry — or any page grouped under it — is the current route. */
function isItemActive(item: NavItem, pathname: string) {
  if (item.href) return item.href === pathname;
  return item.children?.some((c) => c.href === pathname) ?? false;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const barRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  /** The button that opened each group, so closing can hand focus back to it. */
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  /**
   * Closes the open group. `restoreFocus` puts focus back on the trigger, which
   * matters whenever the element the user was on is about to be unmounted —
   * otherwise focus falls to <body> and the next Tab restarts from the top.
   */
  const closeGroup = useCallback((restoreFocus: boolean) => {
    setOpenGroup((current) => {
      if (current && restoreFocus) triggerRefs.current[current]?.focus();
      return null;
    });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenGroup(null);
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (!openGroup) return;
    const onPointerDown = (e: PointerEvent) => {
      if (barRef.current?.contains(e.target as Node)) return;
      // Only pull focus back if it was inside the bar; a plain mouse click
      // elsewhere should not move the keyboard position at all.
      closeGroup(barRef.current?.contains(document.activeElement) ?? false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      closeGroup(true);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openGroup, closeGroup]);

  // The bar is solid white with navy type at every scroll position. The spec's
  // transparent-over-hero state needs the header to overlay the hero, but it is
  // a sticky sibling above <main> and so occupies its own band on the white
  // page ground — white-on-white, invisible. Only the shadow reacts to scroll.
  const onDark = true;

  const entryClass = (active: boolean) =>
    `relative flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors after:absolute after:bottom-0.5 after:left-3.5 after:right-3.5 after:h-0.5 after:rounded-full after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100 ${
      active ? "after:scale-x-100" : "after:scale-x-0"
    } ${
      onDark
        ? `text-white/85 hover:text-white ${active ? "text-white" : ""}`
        : `text-ondark hover:text-white ${active ? "text-white" : ""}`
    }`;

  const childClass = (active: boolean) =>
    `block whitespace-nowrap rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-navy-2 hover:text-primary ${
      active ? "bg-navy-2 font-semibold text-primary" : "text-ondark"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-navy py-2 shadow-[0_6px_24px_-12px_rgba(0,0,0,0.65)]" : "bg-navy py-4"
      }`}
    >
      <div ref={barRef} className="relative">
        <div className="container-px mx-auto max-w-8xl">
          <div className="flex items-center justify-between gap-5">
            <Logo variant={onDark ? "light" : "dark"} />

            {/* Desktop — centred between the logo and the call to action. */}
            <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="Primary">
              {NAV_LINKS.map((item) => {
                const active = isItemActive(item, location.pathname);

                if (item.href) {
                  return (
                    <Link
                      key={item.label}
                      to={item.href}
                      aria-current={active ? "page" : undefined}
                      className={entryClass(active)}
                    >
                      {item.label}
                    </Link>
                  );
                }

                const expanded = openGroup === item.label;
                const isMega = item.label === MEGA_MENU_LABEL;

                return (
                  <div key={item.label} className={isMega ? undefined : "relative"}>
                    <button
                      type="button"
                      ref={(el) => (triggerRefs.current[item.label] = el)}
                      aria-expanded={expanded}
                      aria-controls={isMega ? "services-mega-menu" : undefined}
                      onClick={() => (expanded ? closeGroup(false) : setOpenGroup(item.label))}
                      className={entryClass(active)}
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                      />
                    </button>

                    {expanded && isMega && <MegaMenu onClose={closeGroup} />}

                    {expanded && !isMega && (
                      <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2">
                        <div className="min-w-[220px] overflow-hidden rounded-2xl border border-white/10 bg-navy-2 p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]">
                          {item.children?.map((child) => (
                            <Link
                              key={child.href}
                              to={child.href}
                              aria-current={child.href === location.pathname ? "page" : undefined}
                              className={childClass(child.href === location.pathname)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link to="/booking" className="btn-brand hidden !px-5 !py-2.5 text-[13px] sm:inline-flex">
                Contact us
                <ArrowUpRight size={15} />
              </Link>
              <button
                type="button"
                ref={burgerRef}
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                  onDark
                    ? "border-white/30 text-white hover:bg-white/10"
                    : "border-white/10 text-white hover:bg-navy-2"
                }`}
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>

      </div>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={location.pathname}
        returnFocusTo={burgerRef}
      />
    </header>
  );
}
