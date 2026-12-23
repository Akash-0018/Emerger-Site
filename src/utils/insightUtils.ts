const WORDS_PER_MINUTE = 220;

/** Reading time in whole minutes (at least 1). */
export function estimateReadTimeMinutes(wordCount: number): number {
  return Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
}

/** "Oct 13, 2026" — fixed locale and UTC so server and browser render the same text. */
export function formatInsightDate(isoDate: string): string {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatReadTime(minutes: number): string {
  return `${minutes} min read`;
}

/** True for links that stay on this site (rendered with next/link). */
export function isInternalHref(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}
