import { useEffect, useState } from "react"
import { AnimatedThemeToggle, SolarSwitch } from "react-animated-theme-toggle"

const STORAGE_KEY = "att-demo-theme"

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "dark"
    } catch {
      return false
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
    document.documentElement.classList.toggle("light", !isDark)
    document.documentElement.style.colorScheme = isDark ? "dark" : "light"
    try {
      localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light")
    } catch {
      // ignore storage errors
    }
  }, [isDark])

  const handleToggle = (nextIsDark: boolean) => {
    setIsDark(nextIsDark)
  }

  return (
    <div className="page">
      <header className="topbar">
        <span className="brand">react-animated-theme-toggle</span>
        <AnimatedThemeToggle
          isDark={isDark}
          onToggle={handleToggle}
          ariaLabel="切换深浅色模式"
        />
      </header>

      <main className="content">
        <section className="hero">
          <span className="badge">本地预览 Demo · 默认亮色</span>
          <h1>亮色 / 暗色圆形扩散切换测试</h1>
          <p className="subtitle">
            点击任意切换按钮，以点击坐标为圆心触发 View Transitions
            扩散（切回亮色）或收缩（切到暗色）动画，并伴随 Framer Motion
            日月图标变形。
          </p>
        </section>

        <section className="grid">
          <article className="card">
            <h2>默认样式 + View Transition</h2>
            <p>默认 300ms 圆形扩散/收缩动画与 0.7s 日月路径动画。</p>
            <div className="demo-row">
              <AnimatedThemeToggle
                isDark={isDark}
                onToggle={handleToggle}
                ariaLabel="切换深浅色模式"
              />
              <span className="state-pill">
                theme: {isDark ? "dark" : "light"}
              </span>
            </div>
          </article>

          <article className="card">
            <h2>慢速动画 (600ms)</h2>
            <p>放慢扩散/收缩速度，便于观察 z-index 层级与圆心轨迹。</p>
            <div className="demo-row">
              <AnimatedThemeToggle
                isDark={isDark}
                onToggle={handleToggle}
                transitionDuration={600}
                ariaLabel="慢速切换深浅色模式"
              />
              <span className="state-pill">duration: 600ms</span>
            </div>
          </article>

          <article className="card">
            <h2>Unstyled 自定义按钮</h2>
            <p>传入 unstyled 属性，完全自定义按钮尺寸、圆角和配色。</p>
            <div className="demo-row">
              <AnimatedThemeToggle
                isDark={isDark}
                onToggle={handleToggle}
                unstyled
                className="custom-btn"
                iconSize={22}
                ariaLabel="自定义样式切换主题"
              />
              <span className="state-pill">unstyled</span>
            </div>
          </article>

          <article className="card">
            <h2>纯图标切换 (无扩散)</h2>
            <p>关闭 View Transition，仅保留 SolarSwitch 图标变形。</p>
            <div className="demo-row">
              <AnimatedThemeToggle
                isDark={isDark}
                onToggle={handleToggle}
                enableViewTransition={false}
                ariaLabel="仅图标动画切换主题"
              />
              <SolarSwitch isDark={isDark} size={24} />
            </div>
          </article>
        </section>

        <p className="corner-note">
          当前主题状态会保存在 localStorage（仅支持 light / dark，无跟随系统）。
        </p>
      </main>
    </div>
  )
}
