/**
 * Hairline rule that fades in from both edges toward the accent colour. Marks the
 * start of a new section, so it sits above the section heading.
 */
export default function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`mx-auto h-px w-full max-w-4xl bg-gradient-to-r from-transparent via-primary to-transparent ${className}`}
      aria-hidden="true"
    />
  );
}
