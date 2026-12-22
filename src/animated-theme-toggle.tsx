import type { ButtonHTMLAttributes, MouseEvent } from "react"
import { SolarSwitch } from "./solar-switch"
import { startThemeViewTransition } from "./view-transition"

export interface AnimatedThemeToggleProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onToggle"> {
  /** Whether dark mode is currently active. */
  isDark: boolean
  /**
   * Callback invoked when the user clicks the toggle button.
   * When `enableViewTransition` is `true`, this runs inside `document.startViewTransition`.
   */
  onToggle: (nextIsDark: boolean, event: MouseEvent<HTMLButtonElement>) => void
  /** Accessible label for the button. Defaults to `"Toggle theme"`. */
  ariaLabel?: string
  /** Icon size in pixels. Defaults to `20`. */
  iconSize?: number
  /** Icon morph animation duration in seconds. Defaults to `0.7`. */
  iconDuration?: number
  /** Enable the circular View Transitions reveal/shrink effect. Defaults to `true`. */
  enableViewTransition?: boolean
  /** Circular View Transition duration in milliseconds. Defaults to `300`. */
  transitionDuration?: number
  /** Circular View Transition easing curve. Defaults to `"ease-in-out"`. */
  transitionEasing?: string
  /**
   * Synchronously toggles `html.dark` / `html.light` and `colorScheme` inside the
   * View Transition callback. Set `false` if using `data-theme` or another strategy.
   * Defaults to `true`.
   */
  syncRootClass?: boolean
  /** Omit default `.att-button` class so you can apply completely custom styling. */
  unstyled?: boolean
}

/**
 * Framework-agnostic animated light/dark toggle button.
 *
 * Pair with `react-animated-theme-toggle/styles.css` for default button + View Transition styles,
 * or `react-animated-theme-toggle/theme-transition.css` when providing your own button styles.
 */
export function AnimatedThemeToggle({
  isDark,
  onToggle,
  ariaLabel = "Toggle theme",
  iconSize = 20,
  iconDuration = 0.7,
  enableViewTransition = true,
  transitionDuration = 300,
  transitionEasing = "ease-in-out",
  syncRootClass = true,
  unstyled = false,
  className,
  onClick,
  type = "button",
  ...props
}: AnimatedThemeToggleProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return

    const nextIsDark = !isDark

    if (enableViewTransition) {
      startThemeViewTransition({
        event,
        newTheme: nextIsDark ? "dark" : "light",
        duration: transitionDuration,
        easing: transitionEasing,
        syncRootClass,
        onChange: () => onToggle(nextIsDark, event),
      })
      return
    }

    onToggle(nextIsDark, event)
  }

  const classes = unstyled
    ? className
    : ["att-button", className].filter(Boolean).join(" ")

  return (
    <button
      type={type}
      onClick={handleClick}
      className={classes}
      aria-label={props["aria-label"] ?? ariaLabel}
      aria-pressed={props["aria-pressed"] ?? isDark}
      data-theme-state={isDark ? "dark" : "light"}
      {...props}
    >
      <SolarSwitch isDark={isDark} size={iconSize} duration={iconDuration} />
    </button>
  )
}
