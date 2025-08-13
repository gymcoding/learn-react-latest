import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/Layout'
import Home, { loader as homeLoader } from './pages/Home'
import About, { loader as aboutLoader } from './pages/About'
import Contact, { action as contactAction } from './pages/Contact'
import ErrorPage from './pages/ErrorPage'
import './App.css'

// Data Mode를 위한 createBrowserRouter 사용
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: homeLoader,
      },
      {
        path: 'about',
        element: <About />,
        loader: aboutLoader,
      },
      {
        path: 'contact',
        element: <Contact />,
        action: contactAction,
      },
    ],
  },
])

export default router
