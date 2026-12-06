import React from 'react'
import './App.css'
import { useForm } from "react-hook-form"

const App = () => {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  return (
    <div>
      <form action="">
        <div>
          <label htmlFor="">First Name</label>
          <input type="text" placeholder='Enter First Name' />
        </div>

        <div>
          <label htmlFor="">Middle Name</label>
          <input type="text" placeholder='Enter Middle Name' />
        </div>

        <div>
          <label htmlFor="">Last Name</label>
          <input type="text" placeholder='Enter Last Name' />
        </div>
      </form>
    </div>
  )
}

export default App
