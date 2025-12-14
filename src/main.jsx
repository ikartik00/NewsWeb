import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Technology from './pages/Technology.jsx'
import Cricket from './pages/Cricket.jsx'
import Finance from './pages/Finance.jsx'
import Sport from './pages/Sport.jsx'
import Search from './pages/Search.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: "",
        element: <Home />
      },
      {
        path: "/technology",
        element: <Technology />
      },
      {
        path: "/finance",
        element: <Finance/>
      },
      {
        path: "/sport",
        element: <Sport />
      },
       {
        path: "/cricket",
        element: <Cricket />
      },
       {
        path: "/search",
        element: <Search />
      }
    ]
  }
])



createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
