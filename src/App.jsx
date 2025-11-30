import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import AdminLogin from './pages/AdminLogin'
import StudentLogin from './pages/StudentLogin'
import AdminSignup from './pages/AdminSignup'
import StudentSignup from './pages/StudentSignup'
import AdminDashboard from './pages/AdminDashboard'
import StudentDashboard from './pages/StudentDashboard'
import DebugPanel from './components/DebugPanel'

function App() {
  // Show debug panel in development
  const showDebug = new URLSearchParams(window.location.search).get('debug') === 'true'

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/admin-signup" element={<AdminSignup />} />
        <Route path="/student-signup" element={<StudentSignup />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
      </Routes>
      {showDebug && <DebugPanel />}
    </BrowserRouter>
  )
}

export default App
