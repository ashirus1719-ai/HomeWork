import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Header() {
  return (
    <>
      <header className="containerHeader">
        <nav>
          <Link to="/">Home</Link>
          {' '}
          <Link to="/about">About</Link>
        </nav>
      </header>
      <Outlet />
    </>
  )
}

export default Header
