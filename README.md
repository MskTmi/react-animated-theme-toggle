# react-animated-theme-toggle

一个带有日月变形动画（Framer Motion）与圆形扩散/收缩切换效果（View Transitions API）的 React 亮色/暗色切换组件。

在线演示：[https://demo.msktmi.com/react-animated-theme-toggle/](https://demo.msktmi.com/react-animated-theme-toggle/)

- 无 `shadcn`、`@radix-ui/react-slot`、`class-variance-authority`、`next-intl` 或 Tailwind 强依赖，可在任意 React / Vite / Next.js 项目中使用。
- 默认仅支持 `light` / `dark` 切换（移除“跟随系统”，默认亮色）。
- 提供可选的 `next-themes` 适配器（`react-animated-theme-toggle/next-themes`）。
- 完整支持 SSR 水合安全（内置 `useIsMounted`）、`prefers-reduced-motion` 以及无 View Transitions API 浏览器降级。
- 内置 `transition.finished` / `cancel` 安全清理，连续快速点击不会残留禁用过渡的 `<style>` 标签。

## 安装

### 通过 GitHub 安装

```bash
npm install framer-motion github:MskTmi/react-animated-theme-toggle
```

### 通过 npm 安装

```bash
npm install framer-motion react-animated-theme-toggle
```

如果使用 Next.js 集成入口（`react-animated-theme-toggle/next-themes`），请同时安装 `next-themes`：

```bash
npm install next-themes
```

## 快速使用

### 1. 通用 React / Vite 项目（受控模式）

```tsx
import { useEffect, useState } from "react"
import { AnimatedThemeToggle } from "react-animated-theme-toggle"
import "react-animated-theme-toggle/styles.css"

export function Header() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  return (
    <AnimatedThemeToggle
      isDark={isDark}
      onToggle={(nextIsDark) => setIsDark(nextIsDark)}
      ariaLabel="切换深浅色模式"
    />
  )
}
```

> 如果使用 Tailwind / shadcn 按钮样式，可只引入 `import "react-animated-theme-toggle/theme-transition.css"`，并传入 `unstyled className="..."`。

### 2. Next.js App Router + `next-themes`

在根布局中挂载 `ThemeProvider`（默认亮色，关闭跟随系统），并引入 CSS：

```tsx
// app/layout.tsx
import { ThemeProvider } from "next-themes"
import "react-animated-theme-toggle/styles.css"
import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

在页面或导航栏中直接使用：

```tsx
import { ThemeToggle } from "react-animated-theme-toggle/next-themes"

export function Header() {
  return <ThemeToggle ariaLabel="切换深浅色模式" />
}
```

`ThemeToggle` 会在挂载时自动把旧版本 `localStorage` 中遗留的 `"system"` 迁移为 `"light"`（可通过 `migrateLegacySystem={false}` 关闭）。

### 3. 单独使用图标或 View Transition 工具

```tsx
import {
  SolarSwitch,
  startThemeViewTransition,
  useIsMounted,
} from "react-animated-theme-toggle"
```

## Props API

### `AnimatedThemeToggle`

| Prop | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `isDark` | `boolean` | 必填 | 当前是否为暗色模式 |
| `onToggle` | `(nextIsDark: boolean, event) => void` | 必填 | 点击切换回调 |
| `ariaLabel` | `string` | `"Toggle theme"` | 无障碍标签 |
| `iconSize` | `number` | `20` | 图标尺寸（px） |
| `iconDuration` | `number` | `0.7` | 日月变形动画时长（s） |
| `enableViewTransition` | `boolean` | `true` | 是否启用圆形扩散/收缩 View Transition |
| `transitionDuration` | `number` | `300` | 扩散/收缩动画时长（ms） |
| `transitionEasing` | `string` | `"ease-in-out"` | 扩散/收缩缓动曲线 |
| `syncRootClass` | `boolean` | `true` | 是否在动画回调内同步切换 `html.dark` / `html.light` |
| `unstyled` | `boolean` | `false` | 设为 `true` 后不附带 `.att-button` 默认样式 |

### `ThemeToggle`（来自 `react-animated-theme-toggle/next-themes`）

继承 `AnimatedThemeToggle` 除 `isDark` / `onToggle` 外的所有属性，并额外支持：

| Prop | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | `"切换深浅色模式"` | 无障碍标签 |
| `migrateLegacySystem` | `boolean` | `true` | 自动将 `localStorage` 中旧值 `"system"` 迁移为 `"light"` |
| `onThemeChange` | `(nextTheme: "light" \| "dark") => void` | `undefined` | 切换完成后的回调 |

## 导出清单

- `react-animated-theme-toggle`：`AnimatedThemeToggle`、`SolarSwitch`、`startThemeViewTransition`、`useIsMounted`
- `react-animated-theme-toggle/next-themes`：`ThemeToggle`
- `react-animated-theme-toggle/styles.css`：View Transitions CSS + `.att-button` 默认样式
- `react-animated-theme-toggle/theme-transition.css`：仅包含 View Transitions CSS

## 本地开发与构建

```bash
npm install
npm run typecheck
npm run build
```

## License

MIT © [MskTmi](https://github.com/MskTmi)
