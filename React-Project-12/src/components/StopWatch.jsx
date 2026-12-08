import React, { useState, useEffect, useRef } from 'react'

const Timer = () => {
  const [timer, setTimer] = useState(0);
  const timerRef = useRef(null);

  const startTimer = () => {
    if (timerRef.current !== null) return;
    timerRef.current = setInterval(() => {
      setTimer((prevTimer) => prevTimer + 1);
  }, 1000);
  }

  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }

  const resetTimer = () => {
    stopTimer();
    setTimer(0);
  }

  useEffect(() => {
    return () => stopTimer();
  }, [])

  return (
    <div>

      <p>Stop Watch: {timer}</p>
      <button onClick={startTimer}>Start Timer</button>
      <button onClick={stopTimer}>Stop Timer</button>
      <button onClick={resetTimer}>Reset Timer</button>
    </div>
  )
}

export default Timer
