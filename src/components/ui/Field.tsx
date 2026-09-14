import { ReactElement, cloneElement, useId } from "react";

/**
 * One labelled form control, wired up for assistive technology.
 *
 * The control is passed as a child and cloned so each form keeps the markup it
 * already had; this component only supplies the plumbing that was missing:
 *  - a real `<label for>` pointing at the control's generated id,
 *  - `aria-invalid` while the field is in error,
 *  - `aria-describedby` linking the control to its message, so a screen reader
 *    reads the reason rather than just announcing "invalid".
 *
 * The message element keeps a stable id derived from `useId`, which is why the
 * control must be a single element that accepts these props.
 */
export default function Field({
  label,
  error,
  hint,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactElement;
  className?: string;
}) {
  const base = useId();
  const controlId = `${base}-control`;
  const errorId = `${base}-error`;
  const hintId = `${base}-hint`;

  // Only reference ids that are actually rendered, or the lookup fails silently.
  const describedBy = [error ? errorId : null, hint ? hintId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <label className="field-label" htmlFor={controlId}>
        {label}
      </label>
      {cloneElement(children, {
        id: controlId,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy || undefined,
      } as Partial<typeof children.props>)}
      {hint && (
        <p id={hintId} className="mt-1.5 text-xs text-ondark">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
