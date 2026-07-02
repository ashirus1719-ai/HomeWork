import React from 'react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <div>
      <h1>About</h1>
      <p>Это страница About.</p>
      <nav>
        <Link to="/">Перейти на страницу Home</Link>
      </nav>
    </div>
  )
}

export default About
