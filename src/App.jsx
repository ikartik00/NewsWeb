import React from 'react'
import useAPI from './hooks/useAPI'
import Navbar from './components/Header/Navbar'
import Footer from './components/footer/Footer'
import { Outlet } from 'react-router-dom'

function App() {

  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar />
      <main className='grow'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App
