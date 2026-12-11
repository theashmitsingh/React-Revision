import React from 'react'
import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';

const App = () => {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleCountClick = () => {
    setCount(count + 1);
  }

  const handleTotalClick = () => {
    setTotal(total + 1);
  }

  // Variation 1: Runs on Every Render
  // useEffect(() => {
  //   console.log("Run on every render");
  // });

  // Variation 2: Runs on only first render
  // useEffect(() => {
  //   console.log("Runs on only first render");
  // }, []);

  // Variation 3: Runs on every change on UI
  useEffect(() => {
    console.log("Runs only when count is changed");
  }, [count]);

  // Variation 4: Runs on multiple dependencies
  // useEffect(() => {
  //   console.log("Runs only when dependencies changes");
  // }, [count, total]);

  // Variation 5: Clean up Function
  // useEffect(() => {
  //   console.log("Count is increased");
  
  //   return () => {
  //     console.log("Count is unmounted from UI - Cleanup Function");
  //   }
  // }, [count])
  


  return (
    <div>
      <button onClick={handleCountClick}>Update Count</button>
      <p>Count is: {count}</p>

      <br />

      <button onClick={handleTotalClick}>Update Total</button>
      <p>Total is: {total}</p>
    </div>
  )
}

export default App
