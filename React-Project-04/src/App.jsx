import React from 'react'
import Card from './components/Card'
import { useState } from 'react'

const App = () => {

  const [name, setName] = useState('');

  return (
    <div>
      <Card name={name} setName={setName} title="Card 1" />
      <Card name={name} setName={setName} title="Card 2" />
      
      {/* <p>Value inside Parent Component: {name}</p> */}
    </div>
  )
}

export default App
