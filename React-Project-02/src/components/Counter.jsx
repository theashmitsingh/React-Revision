import React from 'react';
import './Counter.css';
import { useState } from 'react';

const Counter = () => {

  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <span className="counter-badge">Interactive Counter</span>
      <p id="para">You have clicked {count} times.</p>
      <button id="btn" onClick={() => {setCount(count + 1)}}>Click me</button>
    </div>
  );
};

export default Counter;