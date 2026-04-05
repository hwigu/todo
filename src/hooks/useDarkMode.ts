import { useState, useEffect } from 'react'
import { loadDarkMode, saveDarkMode } from '../utils/localStorage'

export function useDarkMode(): [boolean, () => void] {
  const [isDark, setIsDark] = useState(loadDarkMode)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    saveDarkMode(isDark)
  }, [isDark])

  return [isDark, () => setIsDark((v) => !v)]
}
