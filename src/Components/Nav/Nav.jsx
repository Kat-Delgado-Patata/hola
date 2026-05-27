import React from 'react'
import  './Nav.css'
import { Link } from 'react-router-dom';


const Nav = () => {
  return (
    <nav>
        <ul>
            <Link to="/">Home</Link>
            <Link to="/characters">Characters</Link>
        </ul>
    </nav>
  )
}

export default Nav