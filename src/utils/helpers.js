import { avatarColors } from "../styles/theme";

/**
 * Format a number as a compact currency string.
 * @param {number} n
 * @returns {string}
 */
export function fmtCurrency(n) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `$${(n / 1_000).toFixed(1)}K`;
  return `$${n}`;
}

/**
 * Derive a consistent avatar background color from an initials string.
 * @param {string} str - Initials, e.g. "AC"
 * @returns {string} CSS color value
 */
export function avatarColor(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h + str.charCodeAt(i)) % avatarColors.length;
  }
  return avatarColors[h];
}

/**
 * Return a greeting based on the current hour.
 * @returns {'morning'|'afternoon'|'evening'}
 */
export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
}

/**
 * Generate initials from a full name.
 * @param {string} name
 * @returns {string}
 */
export function getInitials(name = "") {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
