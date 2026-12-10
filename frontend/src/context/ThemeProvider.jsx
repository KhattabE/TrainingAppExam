import { useEffect, useState } from 'react'
import ThemeContext from './ThemeContext'

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (localStorage.getItem('theme') === 'light') {
      return 'light'
    }

    return 'dark'
  })

  useEffect(() => {
    document.body.classList.remove('light', 'dark')
    document.body.classList.add(theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(currentTheme => {
      if (currentTheme === 'dark') {
        return 'light'
      }

      return 'dark'
    })
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider
