import React, { useState } from 'react'
import Home from './pages/Home'
import Auth from './pages/Auth'
import { ToastContainer } from 'react-toastify'

function App() {
  const [loggedIn, setLoggedIn] = useState(() => localStorage.getItem('quickbite_logged_in') === 'true')

  const handleLogin = () => setLoggedIn(true)

  const handleLogout = () => {
    localStorage.removeItem('quickbite_logged_in')
    setLoggedIn(false)
  }

  return (
    <>
      {loggedIn ? <Home onLogout={handleLogout} /> : <Auth onLogin={handleLogin} />}
      <ToastContainer />
    </>
  )
}

export default App
