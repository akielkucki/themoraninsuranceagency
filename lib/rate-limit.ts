import "server-only";

const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

/**
 * Five requests per visitor every ten minutes. The count lives in memory, so it
 * is per server instance. That slows down a script without needing a database.
 */
export function isRateLimited(visitor: string) {
  const now = Date.now();
  for (const [key, times] of hits) {
    if (now - times[times.length - 1] > WINDOW) hits.delete(key);
  }
  const recent = (hits.get(visitor) ?? []).filter((time) => now - time < WINDOW);
  if (recent.length >= LIMIT) return true;
  hits.set(visitor, [...recent, now]);
  return false;
}
