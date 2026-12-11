import React from 'react'
import './App.css'

const App = () => {

  const handleChange = (e) => {
    console.log("Value: ", e.target.value);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    alert ("Form Submitted!");
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" onChange={handleChange} />
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default App
