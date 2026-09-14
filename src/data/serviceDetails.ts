/**
 * Per-service content for the service page template (build spec §6).
 *
 * Only the sections whose content genuinely exists are filled in here. The rest
 * are deliberately left empty: the template renders a visible "content needed"
 * note in their place rather than inventing benefits, statistics, awards or
 * client logos. Fill an entry in and the note disappears on its own.
 */
export interface ServiceDetail {
  /** One-line promise under the H1. Falls back to the service description. */
  heroLead?: string;
  /** Problem → solution split (spec §6.3). */
  problem?: { title: string; paragraphs: string[] };
  /** Benefit grid, 6 items (spec §6.5). */
  benefits?: { title: string; description: string }[];
  /** Detailed offerings, 4 cards (spec §6.6). */
  offerings?: { title: string; description: string }[];
  /** Tech stack tabs (spec §6.8): tab label -> tool names. */
  techStack?: Record<string, string[]>;
  /** Stats band, 4 figures (spec §6.11). */
  stats?: { value: string; label: string }[];
  /** Trends, 4 cards (spec §6.13). */
  trends?: { title: string; description: string }[];
}

/**
 * [[ADD: per-service content]] — every service below still needs its benefits,
 * offerings, tech stack, stats and trends written by WikTech. Nothing is
 * invented here; see the "content needed" notes on each live service page.
 */
export const serviceDetails: Record<string, ServiceDetail> = {};

export function getServiceDetail(id: string): ServiceDetail {
  return serviceDetails[id] ?? {};
}
