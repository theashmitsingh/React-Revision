import React from 'react'
import './ExpensiveComponent.css'
import { useState } from 'react'
import { useCallback } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';

const ExpensiveComponent = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  const previousFunction = useRef(null);

  const handleIncrement = () => {
    setCount (count + 1);
  }

  const handleChange = (e) => {
    setText(e.target.value);
  }

  const expensiveCalculation = useCallback(() => {
    console.log("Running Expensive Calculation...");
    let result = 0;

    for (let i = 0; i < 1000000000; i++) {
        result = result + i;
    }

    return result;
  }, [count])

  useEffect(() => {
    if (previousFunction.current) {
        if (previousFunction.current === expensiveCalculation) {
            console.log("Function not re-created");
        } else {
            console.log("Function got re-created");
        }
    } else {
        previousFunction.current = expensiveCalculation;
    }
  }, [expensiveCalculation]);

  return (
    <div>
      <input type="text" value={text} onChange={handleChange} placeholder='Type something...' />

      <p>Expensive Calculation Result: {expensiveCalculation()}</p>
      <button onClick={handleIncrement}>Increment Count</button>
    </div>
  )
}

export default ExpensiveComponent
