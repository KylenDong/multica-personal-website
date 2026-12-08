import { site } from "@/lib/site"

/** Contact mailto with an optional subject (kept in sync with `site.email`). */
export function mailto(subject?: string): string {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : ""
  return `mailto:${site.email}${query}`
}
