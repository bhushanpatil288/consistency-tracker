import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import Setup from './pages/Setup'
import Dashboard from './pages/Dashboard'
import Insights from './pages/Insights'

export default function App() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/setup" element={<Setup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/insights" element={<Insights />} />
        </Routes>
      </AnimatePresence>
      <Navigation />
    </div>
  )
}