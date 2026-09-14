import { AlertCircle } from "lucide-react";
import { SHOW_PLACEHOLDERS } from "../../lib/contentFlags";

/**
 * Marks a section whose real content has not been supplied yet.
 *
 * The section keeps its place in the page so the structure can be reviewed,
 * but nothing is invented to fill it. Visible on purpose — these are meant to
 * be spotted and replaced before launch, not quietly shipped.
 */
export default function ContentNeeded({
  label,
  detail,
}: {
  label: string;
  detail: string;
}) {
  // Never ships to visitors; the surrounding section hides itself too.
  if (!SHOW_PLACEHOLDERS) return null;

  return (
    <div className="rounded-2xl border border-dashed border-primary/40 bg-primary/[0.06] p-6 text-left">
      <p className="flex items-center gap-2 text-sm font-bold text-primary">
        <AlertCircle size={16} aria-hidden="true" />
        Content needed: {label}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ondark">{detail}</p>
    </div>
  );
}
