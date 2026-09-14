export interface HeadlineStat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

/**
 * [[ADD: headline figures]] — the three animated numbers in the hero
 * (spec 5.1), for example:
 *
 *   { label: "Years of experience", value: 6,   suffix: "+" }
 *   { label: "Projects delivered",  value: 250, suffix: "+" }
 *   { label: "Client satisfaction", value: 98,  suffix: "%" }
 *
 * Left empty on purpose: these are public claims about the business, so they
 * must be WikTech's real numbers. Until they are filled in the hero shows a
 * "content needed" note instead.
 */
export const heroStats: HeadlineStat[] = [];
