import { FiMoon, FiSun } from 'react-icons/fi'
import useTheme from '../../hooks/useTheme'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark/light mode"
      className={`inline-flex items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-xl p-2 hover:bg-[var(--glass-bg)] ${className}`}
    >
      {theme === 'dark' ? (
        <FiSun className="h-4 w-4 text-[var(--secondary)]" />
      ) : (
        <FiMoon className="h-4 w-4 text-[var(--text)]" />
      )}
    </button>
  )
}

