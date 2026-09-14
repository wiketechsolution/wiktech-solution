/**
 * Moves focus to the first control that failed validation.
 *
 * Fields are looked up by `name` inside the submitted form, so the order comes
 * from the markup rather than from the order keys happen to sit in the errors
 * object. Without this a keyboard or screen-reader user submits, hears nothing,
 * and is left at the button with no idea which field needs attention.
 */
export function focusFirstInvalid(
  form: HTMLFormElement | null,
  errors: Record<string, string | undefined>
) {
  if (!form) return;
  const failed = Object.keys(errors).filter((key) => errors[key]);
  if (failed.length === 0) return;

  const controls = Array.from(
    form.querySelectorAll<HTMLElement>("input, select, textarea")
  );
  const first = controls.find((el) => failed.includes(el.getAttribute("name") ?? ""));
  // Fall back to whatever the browser marked invalid if nothing carries a name.
  (first ?? form.querySelector<HTMLElement>("[aria-invalid='true']"))?.focus();
}
