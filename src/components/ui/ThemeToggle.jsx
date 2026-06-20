import React from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext.jsx'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={!isDark}
      className="relative h-9 w-16 rounded-full border border-white/10 bg-white/5 flex items-center px-1 transition-colors"
    >
      <span
        className="absolute h-7 w-7 rounded-full bg-focusamber-500 shadow-amber-glow flex items-center justify-center transition-transform duration-300 ease-out"
        style={{ transform: isDark ? 'translateX(0px)' : 'translateX(28px)' }}
      >
        {isDark ? (
          <Moon size={14} className="text-midnight-950" strokeWidth={2.5} />
        ) : (
          <Sun size={14} className="text-midnight-950" strokeWidth={2.5} />
        )}
      </span>
    </button>
  )
}
