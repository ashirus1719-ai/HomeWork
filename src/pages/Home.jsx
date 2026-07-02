import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <h1>Home</h1>
      <p>Это главная страница.</p>
      <nav>
        <Link to="/about">Перейти на страницу About</Link>
      </nav>
    </div>
  )
}

export default Home
