import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

export default function ThemeToggle({ withLabel = false }) {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'
  const Icon = isLight ? Moon : Sun
  const label = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'

  if (withLabel) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        className="surface-card flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold"
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
        <span>{label}</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      className="surface-card flex h-10 w-10 items-center justify-center rounded-full"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </button>
  )
}
