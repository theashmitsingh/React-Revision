import React from 'react'
import { ThemeContext } from '../App'
import { useContext } from 'react'

const ChildC = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const toggleTheme = () => {
    setTheme(theme === 'Light' ? 'Dark' : 'Light');
  }

  return (
    <div>
      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  )
}

export default ChildC
