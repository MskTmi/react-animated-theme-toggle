import type { MouseEvent } from "react"

export type ThemeMode = "light" | "dark"

export interface StartThemeViewTransitionOptions {
  /** Click event used to derive the circular reveal origin. Defaults to viewport center. */
  event?: Pick<MouseEvent<HTMLElement>, "clientX" | "clientY"> | globalThis.MouseEvent
  /** Target theme mode after toggling. */
  newTheme: ThemeMode
  /** State update callback executed inside `document.startViewTransition`. */
  onChange: () => void
  /** View transition duration in milliseconds. Defaults to `300`. */
  duration?: number
  /** View transition easing curve. Defaults to `"ease-in-out"`. */
  easing?: string
  /**
   * Synchronously toggles `.dark` / `.light` class and `style.colorScheme` on `<html>`
   * inside the transition callback so the browser captures the new snapshot immediately.
   * Set to `false` if your app uses a different attribute (e.g. `data-theme`).
   * Defaults to `true`.
   */
  syncRootClass?: boolean
}

const DISABLE_TRANSITIONS_CSS = `
  *, *::before, *::after {
    -webkit-transition: none !important;
    -moz-transition: none !important;
    -o-transition: none !important;
    -ms-transition: none !important;
    transition: none !important;
  }
`

/**
 * Runs a circular reveal (to light) / shrink (to dark) View Transition around `onChange`.
 *
 * Gracefully falls back to calling `onChange()` directly when the View Transitions API
 * is unavailable or the user prefers reduced motion.
 */
export function startThemeViewTransition({
  event,
  newTheme,
  onChange,
  duration = 300,
  easing = "ease-in-out",
  syncRootClass = true,
}: StartThemeViewTransitionOptions): void {
  if (
    typeof document === "undefined" ||
    !document.startViewTransition ||
    (typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  ) {
    onChange()
    return
  }

  const x = event ? event.clientX : window.innerWidth / 2
  const y = event ? event.clientY : window.innerHeight / 2
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  )

  const style = document.createElement("style")
  style.appendChild(document.createTextNode(DISABLE_TRANSITIONS_CSS))
  document.head.appendChild(style)

  let cleaned = false
  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    document.documentElement.removeAttribute("data-theme-transitioning")
    style.remove()
  }

  if (newTheme === "dark") {
    document.documentElement.setAttribute("data-theme-transitioning", "to-dark")
  }

  const transition = document.startViewTransition(() => {
    if (syncRootClass) {
      document.documentElement.classList.toggle("dark", newTheme === "dark")
      document.documentElement.classList.toggle("light", newTheme === "light")
      document.documentElement.style.colorScheme = newTheme
    }
    onChange()
  })

  transition.ready
    .then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ]

      const animation = document.documentElement.animate(
        {
          // Switching to dark: shrink the old light snapshot to expose dark underneath.
          // Switching to light: expand the new light snapshot from the click origin.
          clipPath: newTheme === "dark" ? [...clipPath].reverse() : clipPath,
        },
        {
          duration,
          easing,
          pseudoElement:
            newTheme === "dark"
              ? "::view-transition-old(root)"
              : "::view-transition-new(root)",
        }
      )

      animation.addEventListener("finish", cleanup, { once: true })
      animation.addEventListener("cancel", cleanup, { once: true })
    })
    .catch(cleanup)

  transition.finished.finally(cleanup)
}
