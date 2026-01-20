import React from 'react'
import "./Navbar.css"
import {Link} from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
        <h1>Redux</h1>
        <ul>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/users">Users</Link>
            {/* <Link to="/user">user</Link> */}
        </ul>

    </nav>
  )
}

export default Navbar