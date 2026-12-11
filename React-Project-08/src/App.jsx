import React from 'react'
import './App.css'
import { useState } from 'react'
import { createContext } from 'react'
import ChildA from './components/ChildA';

const ThemeContext = createContext();

const App = () => {
  const [theme, setTheme] = useState('Light');

  return (
    <ThemeContext.Provider value={{theme, setTheme}}>
      <ChildA />
    </ThemeContext.Provider>
  )
}

export default App
export {ThemeContext}
