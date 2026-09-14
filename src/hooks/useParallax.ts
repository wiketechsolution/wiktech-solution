import { useEffect, useRef } from "react";

/**
 * Drifts an element against the scroll so it reads as slightly slower than the
 * page. Apparent speed is (1 - strength), so 0.12 lags by ~12%.
 *
 * The offset is clamped because an unbounded parallax on a heading will happily
 * push it out of its own section on a tall viewport.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>(
  strength = 0.12,
  maxOffset = 36
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    let frame = 0;
    let visible = true;

    const update = () => {
      frame = 0;
      if (!visible) return;
      const rect = node.getBoundingClientRect();
      // Distance from the element's centre to the viewport's centre. Negating it
      // subtracts part of the scroll delta, which is what slows the element down.
      const delta = rect.top + rect.height / 2 - window.innerHeight / 2;
      const offset = Math.max(-maxOffset, Math.min(maxOffset, -delta * strength));
      node.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    // Skip the maths entirely while the heading is nowhere near the viewport.
    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) onScroll();
        },
        { rootMargin: "200px" }
      );
      observer.observe(node);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      node.style.transform = "";
    };
  }, [strength, maxOffset]);

  return ref;
}
