import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='header'>
      <p className='title'>Ashmit Singh</p>
      <div className='header'>
        <Link to={'/'}>Home</Link>
        <Link to={'/about'}>About</Link>
        <Link to={'/contact'}>Contact</Link>
        <Link to={'/profile'}>Profile</Link>
      </div>
    </div>
  )
}

export default Navbar
