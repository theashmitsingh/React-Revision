import React from 'react'
import './App.css'
import { useForm } from "react-hook-form"

const App = () => {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    console.log("Form is getting submitted with data: ", data);
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="">First Name</label>
          <input type="text" placeholder='Enter First Name' {...register('firstName', {
          required: "First name is required",
          minLength: { value: 3, message: "Min length is 3" },
          maxLength: { value: 20, message: "Max length is 20"}
          })} />
          <p>{errors.firstName?.message}</p>
        </div>

        <div>
          <label htmlFor="">Middle Name</label>
          <input type="text" placeholder='Enter Middle Name' {...register('middleName', {
          required: "Middle name is required",
          minLength: { value: 3, message: "Min length is 3" },
          maxLength: { value: 20, message: "Max length is 20"}
          })} />
          <p>{errors.middleName?.message}</p>
        </div>

        <div>
          <label htmlFor="">Last Name</label>
          <input type="text" placeholder='Enter Last Name' {...register('lastName', {
          required: "Last name is required",
          minLength: { value: 3, message: "Min length is 3" },
          maxLength: { value: 20, message: "Max length is 20"}
          })} />
          <p>{errors.lastName?.message}</p>
        </div>

        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
