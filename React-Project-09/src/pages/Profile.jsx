import React from 'react'
import './Profile.css'
import Navbar from '../components/Navbar'
import { useParams } from 'react-router-dom'

const Profile = () => {

  const { name } = useParams();
  const data = useParams();
  console.log(data);
  console.log(name);

  return (
    <div>
      <Navbar />
      <p className='para'>Hey {data.name}, how are you?</p>
    </div>
  )
}

export default Profile
