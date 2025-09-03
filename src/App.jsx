import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Outlet } from 'react-router-dom'
import Home from './page/home/Home'

function App() {

  return (
  


<div>
  {/* This will render the routes */}
  <Navbar />
  <Outlet />
  <Footer />
</div>

  )
}

export default App
