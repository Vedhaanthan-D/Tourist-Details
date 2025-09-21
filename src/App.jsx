import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Navbar from './components/Navbar'
import KYCInformation from './components/KYCInformation'
import UserDetails from './components/UserDetails'
import StayDetails from './components/StayDetails'
import DigitalIDSuccess from './components/DigitalIDSuccess'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true')
  
  useEffect(() => {
    // Store login state in localStorage to persist between page refreshes
    localStorage.setItem('isLoggedIn', isLoggedIn)
    
    // Listen for storage events (for when logout happens from navbar)
    const handleStorageChange = () => {
      const loginState = localStorage.getItem('isLoggedIn') === 'true'
      setIsLoggedIn(loginState)
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [isLoggedIn])

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn} />}
        <main className="flex-grow">
          <Routes>
            <Route path="/login" element={
              !isLoggedIn ? <Login setIsLoggedIn={setIsLoggedIn} /> : <Navigate to="/dashboard" />
            } />
            
            <Route path="/dashboard" element={
              isLoggedIn ? <Dashboard /> : <Navigate to="/login" />
            } />
            
            <Route path="/register/kyc-information" element={
              isLoggedIn ? <KYCInformation /> : <Navigate to="/login" />
            } />
            
            <Route path="/register/user-details" element={
              isLoggedIn ? <UserDetails /> : <Navigate to="/login" />
            } />

            <Route path="/register/stay-details" element={
              isLoggedIn ? <StayDetails /> : <Navigate to="/login" />
            } />
            
            <Route path="/register/success" element={
              isLoggedIn ? <DigitalIDSuccess /> : <Navigate to="/login" />
            } />
            
            <Route path="/" element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App