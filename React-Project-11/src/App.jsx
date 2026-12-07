import React, { useState } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './features/counter/CounterSlice';

const App = () => {
  const [amount, setAmount] = useState(0);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const handleIncrementClick = () => {
    dispatch(increment());
  }

  const handleDecrementClick = () => {
    dispatch(decrement());
  }

  const handleResetClick = () => {
    dispatch(reset());
  }

  const handleIncrementAmountClick = () => {
    dispatch(incrementByAmount(Number(amount)));
  }

  return (
    <div>
      <p className='para'>Count: {count}</p>
      <button onClick={handleIncrementClick}>Increment Count</button>
      <button onClick={handleDecrementClick}>Decrement Count</button>
      <button onClick={handleResetClick}>Reset Count</button>
      <br /><br />
      <input type="Number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder='Enter Amount' />
      <button onClick={handleIncrementAmountClick}>Increment By Amount</button>
    </div>
  )
}

export default App
