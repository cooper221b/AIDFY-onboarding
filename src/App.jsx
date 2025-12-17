import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import EnterWebsite from './pages/EnterWebsite'
import BrandKit from './pages/BrandKit'
import BrandProfile from './pages/BrandProfile'
import SelectAssets from './pages/SelectAssets'
import Calendar from './pages/Calendar'
import './App.css'

function App() {
  const [userData, setUserData] = useState({
    website: '',
    language: 'English (US)',
    selectedAssets: {
      social: true,
      blog: true,
      email: true
    }
  })

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/enter-website" replace />} />
        <Route
          path="/enter-website"
          element={<EnterWebsite userData={userData} setUserData={setUserData} />}
        />
        <Route
          path="/brand-kit"
          element={<BrandKit userData={userData} setUserData={setUserData} />}
        />
        <Route
          path="/brand-profile"
          element={<BrandProfile userData={userData} setUserData={setUserData} />}
        />
        <Route
          path="/select-assets"
          element={<SelectAssets userData={userData} setUserData={setUserData} />}
        />
        <Route
          path="/calendar"
          element={<Calendar userData={userData} />}
        />
      </Routes>
    </Router>
  )
}

export default App
