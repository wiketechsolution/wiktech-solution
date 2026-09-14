/**
 * Whether to surface "content needed" notes for sections whose real content has
 * not been supplied yet.
 *
 * True only in development. In a production build the notes are hidden and the
 * sections that would be empty drop out of the page entirely, so visitors never
 * see internal to-do markers — and never see a heading with nothing under it.
 */
export const SHOW_PLACEHOLDERS = import.meta.env.DEV;
