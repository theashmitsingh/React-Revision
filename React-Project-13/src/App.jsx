import React, { useState, useMemo } from 'react'
import './App.css'

const App = () => {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState(0);

  const handleIncrement = () => {
    setCount ((prevCount) => prevCount + 1);
  }

  const handleInputChange = function (e) {
    setInput(e.target.value);
  }

  const expensiveTask = function (num) {
    console.log("Inside Expensive Task");
    for (let i = 0; i < 1000000000; i++) {}
    return num * 2;
  }

  let doubleValue = useMemo(() => expensiveTask(input), [input]);
  

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleIncrement}>Increment</button>
      
      <input type="Number"
      placeholder='Enter Number'
      value={input}
      onChange={handleInputChange}
      />
      <div>Double: {doubleValue}</div>
    </div>
  )
}

export default App
