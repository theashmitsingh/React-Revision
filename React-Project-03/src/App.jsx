import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div>
      <Card name="Ashmit Singh">
        <h1>Web Development Course</h1>
        <p>I am currently learning Web Development.</p>
        <p>I will complete my Web Development journey soon.</p>
      </Card>

      <Card children="I am a children of card 2">
        {/* <p>Another Card Component has been created.</p> */}
      </Card>
    </div>
  )
}

export default App
