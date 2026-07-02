import { createBrowserRouter } from 'react-router-dom'
import Header from './Header'
import Home from './pages/Home'
import About from './pages/About'

const myRouter = createBrowserRouter([
  {
    element: <Header />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
    ],
  },
])

export default myRouter
