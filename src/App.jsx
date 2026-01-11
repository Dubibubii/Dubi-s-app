import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import VibeCoding from './pages/VibeCoding'
import Projects from './pages/Projects'
import Connect from './pages/Connect'

function App() {
  const location = useLocation()

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/vibe-coding" element={<VibeCoding />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/connect" element={<Connect />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
