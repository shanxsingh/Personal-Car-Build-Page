import React, { useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Gallery from './pages/Gallery.jsx'
import Performance from './pages/Performance.jsx'
import BuildList from './pages/Buildlist.jsx'
import Videos from './pages/Videos.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  const navigate = useNavigate()

  // Keyboard shortcut: press "g" to go to Gallery
  useEffect(() => {
    const onKey = (e) => {
      if (e.key.toLowerCase() === 'g') navigate('/gallery')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  return (
    <div className="app">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/performance" element={<Performance />} />
        <Route path="/build-list" element={<BuildList />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  )
}
