import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/**
 * Returns `true` after client hydration has mounted, and `false` during SSR.
 *
 * Uses `useSyncExternalStore` instead of `useState + useEffect` to avoid
 * cascading re-renders on mount.
 */
export function useIsMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
}
