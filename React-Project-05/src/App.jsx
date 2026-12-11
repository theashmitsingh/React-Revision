import React from 'react'
import { useState } from 'react'
import LogoutButton from './components/LogoutButton';
import LoginButton from './components/LoginButton';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <>
        <LoginButton />
      </>
    )
  }

  return (
    <>
      <div>
        { isLoggedIn && <LogoutButton /> }
      </div>
    </>
  )


  /* Ternary Operator
  return (
    <>
      { isLoggedIn ? <LogoutButton /> : <LoginButton /> }
    </>
  )
  */

  /* if else conditions
  if (isLoggedIn) {
    return (
      <>
        <LogoutButton />
      </>
    )
  } else {
    return (
      <>
        <LoginButton />
      </>
    )
  }
  */
}

export default App
