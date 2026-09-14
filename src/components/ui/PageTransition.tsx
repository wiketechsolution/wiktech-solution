import { ReactElement, cloneElement, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, type Location } from "react-router-dom";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/** Must stay in step with the book-turn animation in index.css. */
const TURN_MS = 720;

interface Leaf {
  /** The route being turned away from. */
  location: Location;
  /** Where the page sat in the viewport, so the leaf lines up with what the
   *  reader was looking at. Measured from the wrapper rather than taken from
   *  window.scrollY, which would ignore the navbar's height above it. */
  offsetTop: number;
}

/**
 * Turns the page like a leaf in a book on every route change: the outgoing page
 * pivots away on its left edge while the incoming one is revealed beneath it.
 *
 * Both pages have to be on screen at once for that, so the outgoing route is
 * kept mounted for the length of the turn and rendered from its own `location`.
 * Every page here is a pure render over static data — no page or section runs an
 * effect or fetches on mount — so the second render costs nothing but paint.
 *
 * The leaf sits at z-30, under the navbar (z-50) and the floating WhatsApp
 * button (z-40): the site's chrome is the binding, and only the page turns.
 */
export default function PageTransition({
  children,
}: {
  children: ReactElement<{ location?: Location }>;
}) {
  const location = useLocation();
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState<Location>(location);
  const [leaf, setLeaf] = useState<Leaf | null>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  // A layout effect on purpose: it has to read the scroll position before
  // ScrollToTop's own effect sends the window back to the top.
  useLayoutEffect(() => {
    if (location.pathname === current.pathname) {
      // Same page, new hash or query — let in-page anchors scroll undisturbed.
      if (location !== current) setCurrent(location);
      return;
    }
    if (!reduced) {
      setLeaf({ location: current, offsetTop: bookRef.current?.getBoundingClientRect().top ?? 0 });
    }
    setCurrent(location);
  }, [location, current, reduced]);

  useEffect(() => {
    if (!leaf) return;
    const timer = window.setTimeout(() => setLeaf(null), TURN_MS);
    return () => window.clearTimeout(timer);
  }, [leaf]);

  return (
    <div className="book" ref={bookRef}>
      {/* The live page comes first in the DOM so App's hash scrolling finds it
          by id rather than the copy sitting inside the leaf. */}
      <div key={current.pathname} className="book-page">
        {cloneElement(children, { location: current })}
      </div>

      {leaf && (
        // Keyed, so a second navigation mid-turn starts a fresh leaf.
        <div key={leaf.location.key} className="book-leaf" aria-hidden="true">
          <div className="book-leaf-page" style={{ marginTop: leaf.offsetTop }}>
            {cloneElement(children, { location: leaf.location })}
          </div>
          <span className="book-leaf-shade" />
          <span className="book-leaf-edge" />
        </div>
      )}
    </div>
  );
}
