import React, { useState, useCallback } from 'react'
import './App.css'
import ChildComponent from './components/ChildComponent';
import ExpensiveComponent from './components/ExpensiveComponent';

const App = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = useCallback(() => {
    setCount(count + 1);
  }, []);

  return (
    <div>

      {/* <ExpensiveComponent /> */}
      
      <p>Count: {count}</p>
      <button onClick={handleIncrement}>Increment</button>

      <div>
        <ChildComponent buttonName="Click Me" handleClick={handleIncrement} />
      </div>
      
    </div>
  )
}

export default App
