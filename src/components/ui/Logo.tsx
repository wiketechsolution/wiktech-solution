import { Link } from "react-router-dom";
import { BRAND } from "../../data/site";

/**
 * The WikTech lockup (spec 3.0): the mark on the left, and a two-line wordmark
 * on the right — "WIKTECH" heavy above "SOLUTIONS" lighter and letter-spaced.
 *
 * `variant` selects the wordmark colour for the surface behind it: `light` for
 * dark or gradient backgrounds, `dark` for white ones.
 */
export default function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const wordmark = variant === "light" ? "text-white" : "text-navy";

  return (
    <Link
      to="/"
      aria-label={`${BRAND.wordmarkTop} ${BRAND.wordmarkBottom} — home`}
      className={`flex shrink-0 items-center gap-2.5 ${className}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary p-1.5">
        <img src={BRAND.mark} alt="" className="h-full w-full object-contain" />
      </span>
      <span className={`flex flex-col leading-none ${wordmark}`}>
        <span className="text-base font-extrabold uppercase tracking-tight sm:text-lg lg:text-xl">
          {BRAND.wordmarkTop}
        </span>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.3em] sm:text-[10px] lg:text-[11px]">
          {BRAND.wordmarkBottom}
        </span>
      </span>
    </Link>
  );
}
