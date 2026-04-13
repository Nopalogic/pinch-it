/**
 * Query key factory for the link feature.
 * Centralises all cache keys so invalidation is consistent across the feature.
 *
 * @example
 *   queryClient.invalidateQueries({ queryKey: linkKeys.all });
 *   queryClient.invalidateQueries({ queryKey: linkKeys.detail(id) });
 */
export const linkKeys = {
  all: ["links"] as const,
  detail: (id: string) => [...linkKeys.all, id] as const,
} as const;

// ── Convenience accessors (backwards-compatible) ──────────────────────────────

/** Returns the root key for all link list queries. */
export const getLinksQueryKey = () => linkKeys.all;

/** Returns the cache key for a single link. */
export const getLinkQueryKey = (id: string) => linkKeys.detail(id);
