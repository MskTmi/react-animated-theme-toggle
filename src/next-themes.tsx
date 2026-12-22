import { useEffect } from "react"
import { useTheme } from "next-themes"
import {
  AnimatedThemeToggle,
  type AnimatedThemeToggleProps,
} from "./animated-theme-toggle"
import { useIsMounted } from "./use-is-mounted"

export interface ThemeToggleProps
  extends Omit<AnimatedThemeToggleProps, "isDark" | "onToggle"> {
  /**
   * Automatically migrate a legacy `"system"` value stored in `localStorage` to `"light"`.
   * Defaults to `true`.
   */
  migrateLegacySystem?: boolean
  /** Optional callback fired right after toggling to `"light"` or `"dark"`. */
  onThemeChange?: (nextTheme: "light" | "dark") => void
}

/**
 * Drop-in light/dark toggle integrated with `next-themes` (no "system" option).
 *
 * Must be rendered inside a `next-themes` `<ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>`.
 */
export function ThemeToggle({
  ariaLabel = "切换深浅色模式",
  migrateLegacySystem = true,
  onThemeChange,
  ...props
}: ThemeToggleProps) {
  const { theme, setTheme } = useTheme()
  const mounted = useIsMounted()

  useEffect(() => {
    if (migrateLegacySystem && theme === "system") {
      setTheme("light")
    }
  }, [migrateLegacySystem, theme, setTheme])

  const isDark = (theme ?? "light") === "dark"

  return (
    <AnimatedThemeToggle
      isDark={mounted && isDark}
      ariaLabel={ariaLabel}
      onToggle={(nextIsDark) => {
        const nextTheme = nextIsDark ? "dark" : "light"
        setTheme(nextTheme)
        onThemeChange?.(nextTheme)
      }}
      {...props}
    />
  )
}
