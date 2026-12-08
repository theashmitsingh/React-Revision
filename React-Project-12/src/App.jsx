import React from 'react'
import './App.css'
import { useState } from 'react'
import { useEffect } from 'react';
import { useRef } from 'react';
import StopWatch from './components/StopWatch'

const App = () => {
  const [count, setCount] = useState(0);
  let val = useRef(0);
  let btnRef = useRef();

  const handleIncrement = () => {
    val.current = val.current + 1;
    console.log("Value of val: ", val.current);
    setCount(count + 1);
  }

  const changeColor = () => {
    btnRef.current.style.backgroundColor = "blue";
    btnRef.current.style.color = "white";
  }

  useEffect(() => {
    console.log("Component re-rendered");
  })

  return (
    <div>
      <StopWatch />

      {/* <p>Count: {count}</p>
      <button ref={btnRef} onClick={handleIncrement}>Increment</button>
      <button onClick={changeColor}>Change Color</button> */}
    </div>
  )
}

export default App
