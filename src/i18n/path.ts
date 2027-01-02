import type { Locale } from "./config";

/**
 * Build a locale-prefixed path.
 *   localePath("/services", "ja") -> "/ja/services"
 *   localePath("/", "en")         -> "/en"
 */
export function localePath(path: string, locale: Locale): string {
  const normalized = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized}`;
}
