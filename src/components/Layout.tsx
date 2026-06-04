import { Link } from 'react-router-dom'
import { useThemeStore } from '../stores/themeStore'

export function Layout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useThemeStore()

  return (
    <div data-theme={theme} className="min-h-screen bg-[rgb(var(--color-bg))]">
      <header className="header sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link
            to="/"
            className="font-display text-2xl tracking-tight text-[rgb(var(--color-text))] hover:text-violet-500 transition-colors"
          >
            Gym Tracker
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            data-theme={theme}
            aria-label="Cambiar tema"
          />
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-8">{children}</main>
    </div>
  )
}