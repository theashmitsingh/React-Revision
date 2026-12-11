import UserCard from "./components/UserCard"
import "./App.css"

import image1 from './assets/image1.jpeg'
import image2 from './assets/image2.jpeg'
import image3 from './assets/image3.jpeg'

function App() {
  return (
    <div className="container">
      <UserCard name="Alice" role="Admin" image={image1} />
      <UserCard name="Bob" role="Developer" image={image2} />
      <UserCard name="Charlie" role="Member" image={image3} />
    </div>
  )
}

export default App
