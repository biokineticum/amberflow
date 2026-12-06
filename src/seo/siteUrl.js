/** Production origin. Override with the VITE_SITE_URL environment variable. */
export const DEFAULT_SITE_URL = "https://www.amberflow.pl";

export function resolveSiteUrl(override) {
  return (override || DEFAULT_SITE_URL).trim().replace(/\/+$/, "");
}
