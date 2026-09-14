import { CSSProperties, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "../../hooks/useReducedMotion";

/**
 * How loud a click reads. Calls to action get the full white burst, ordinary
 * buttons and links the indigo one, and bare background clicks a quiet ring so
 * every tap on the site answers back without the page turning into fireworks.
 */
type Tier = "strong" | "normal" | "subtle";

interface Spark {
  angle: number;
  distance: number;
  size: number;
  delay: number;
}

interface Burst {
  id: number;
  x: number;
  y: number;
  tier: Tier;
  sparks: Spark[];
}

/** Anything that should feel pressable gets the full burst.
 *
 * A label counts when it wraps its own control — the booking service picker
 * paints each choice as a label around an `sr-only` radio, so the pill under
 * the pointer is the label itself. A caption label pointing at a text field is
 * deliberately not here: its field is a quiet zone, so it should be too. */
const INTERACTIVE =
  'a, button, summary, label:has(input), [role="button"], [role="tab"], ' +
  'input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"], input[type="range"], select';

/** The primary calls to action, which earn the brighter treatment. */
const STRONG = ".btn-primary, .btn-hero, button[type='submit'], input[type='submit']";

/** Text entry: clicking here is someone about to type, not tapping a control,
 *  so it stays silent. Listed as the types that take text rather than as
 *  exclusions, so a control type added later is treated as interactive. */
const QUIET_ZONE =
  'textarea, input:not([type]), input[type="text"], input[type="email"], input[type="tel"], ' +
  'input[type="url"], input[type="search"], input[type="password"], input[type="number"], ' +
  'input[type="date"], input[type="time"], input[type="datetime-local"]';

/** Controls a squash would deform rather than flatter — a slider track reads as
 *  broken when it scales, so these get the burst but keep their geometry. */
const NO_PRESS = 'input[type="range"]';

const SPARK_COUNT = 11;
/** Longest burst animation, after which the nodes are dropped. */
const BURST_MS = 760;
/** Length of the press squash on the element itself. */
const PRESS_MS = 280;
/** Marks the squash so a fast second click replaces it instead of stacking. */
const PRESS_ID = "fx-press";
/** Cap on live bursts so a rapid-fire clicker can't pile up nodes. */
const MAX_BURSTS = 6;

function makeSparks(tier: Tier): Spark[] {
  if (tier === "subtle") return [];
  const origin = Math.random() * Math.PI * 2;
  const spread = tier === "strong" ? 58 : 40;

  return Array.from({ length: SPARK_COUNT }, (_, i) => {
    // An even fan, jittered so no two clicks throw the same shape.
    const angle = origin + (i / SPARK_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.55;
    return {
      angle: (angle * 180) / Math.PI,
      distance: spread + Math.random() * 36,
      size: 3 + Math.random() * 3.5,
      delay: Math.random() * 70,
    };
  });
}

/**
 * Site-wide click feedback: a ripple, a glow and a spark burst drawn at the
 * pointer, plus a squash on whatever was pressed. Mounted once from App; it
 * listens on the document, so nothing else in the tree has to opt in.
 *
 * The artwork lives in a fixed, pointer-events-none overlay above the page
 * rather than inside the pressed element, so it never has to fight a parent's
 * `overflow: hidden` or add a stacking context to someone's layout.
 */
export default function ClickFx() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const nextId = useRef(0);
  const timers = useRef(new Set<number>());
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    /** Runs the callback later and keeps the handle so unmount can cancel it. */
    const later = (fn: () => void, ms: number) => {
      const handle = window.setTimeout(() => {
        timers.current.delete(handle);
        fn();
      }, ms);
      timers.current.add(handle);
    };

    const onPointerDown = (e: PointerEvent) => {
      // Only a real primary press — right- and middle-clicks aren't taps.
      if (e.button !== 0) return;

      const el = e.target instanceof Element ? e.target : null;
      if (!el || el.closest("[data-no-click-fx]") || el.closest(QUIET_ZONE)) return;

      const target = el.closest<HTMLElement>(INTERACTIVE);
      const disabled = target?.hasAttribute("disabled") || target?.getAttribute("aria-disabled") === "true";

      const tier: Tier = !target || disabled ? "subtle" : target.matches(STRONG) ? "strong" : "normal";

      const id = nextId.current++;
      setBursts((prev) => [
        // Drop the oldest once we are at the cap.
        ...prev.slice(-(MAX_BURSTS - 1)),
        { id, x: e.clientX, y: e.clientY, tier, sparks: makeSparks(tier) },
      ]);
      later(() => setBursts((prev) => prev.filter((b) => b.id !== id)), BURST_MS);

      if (target && !disabled && !target.matches(NO_PRESS)) {
        // Driven through the Web Animations API rather than a CSS class: many
        // of these elements rebuild their className on the state change the
        // click just caused, which would strip a class mid-squash.
        //
        // Animating `scale` (its own property) instead of `transform` also
        // leaves an element's hover lift or scale untouched underneath.
        target.getAnimations().find((a) => a.id === PRESS_ID)?.cancel();
        target.animate(
          [{ scale: "1" }, { scale: "0.94", offset: 0.38 }, { scale: "1" }],
          { duration: PRESS_MS, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", id: PRESS_ID }
        );
      }
    };

    // Capture, so a handler that stops propagation still gets its feedback.
    document.addEventListener("pointerdown", onPointerDown, true);
    const pending = timers.current;
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      pending.forEach((handle) => window.clearTimeout(handle));
      pending.clear();
    };
  }, [reduced]);

  if (reduced || bursts.length === 0) return null;

  return createPortal(
    <div className="fx-layer" aria-hidden="true">
      {bursts.map((burst) => (
        <span
          key={burst.id}
          className={`fx-burst fx-burst-${burst.tier}`}
          style={{ left: burst.x, top: burst.y }}
        >
          <span className="fx-ring" />
          {burst.tier !== "subtle" && <span className="fx-ring fx-ring-trail" />}
          <span className="fx-glow" />
          {burst.sparks.map((spark, i) => (
            <span
              key={i}
              className="fx-spark"
              style={
                {
                  "--fx-angle": `${spark.angle}deg`,
                  "--fx-distance": `${spark.distance}px`,
                  width: `${spark.size}px`,
                  height: `${spark.size}px`,
                  animationDelay: `${spark.delay}ms`,
                } as CSSProperties
              }
            />
          ))}
        </span>
      ))}
    </div>,
    document.body
  );
}
