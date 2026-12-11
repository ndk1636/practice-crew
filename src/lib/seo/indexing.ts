/**
 * Explicit environment-aware indexing switch.
 *
 * Defaults to `false` (staging / noindex, nofollow) unless
 * `NEXT_PUBLIC_ALLOW_INDEXING=true` is explicitly set for production.
 */
export function isIndexingAllowed(): boolean {
  return process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
}
