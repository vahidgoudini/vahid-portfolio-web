"use client";

import { Moon, Sun } from "lucide-react"
import { useTheme } from "../context/ThemeContext"

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="inline-flex items-center justify-center w-9 h-9 rounded-full text-vercel-black shadow-border hover:shadow-border-hover dark:text-vercel-white dark:shadow-dark-border dark:hover:shadow-dark-card transition-[box-shadow] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-vercel-focus"
      aria-label="تغییر تم"
    >
      {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  )
}