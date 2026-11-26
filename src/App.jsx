import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Nav from './components/Nav'
import GrainOverlay from './components/GrainOverlay'
import CustomCursor from './components/CustomCursor'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
// import Paintings from './pages/Paintings'
import Films from './pages/Films'

export default function App() {
  const location = useLocation()

  return (
    <div className="relative min-h-screen flex flex-col">
      <CustomCursor />
      <GrainOverlay />
      <Nav />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            {/* Paintings — disabled for now; may come back later.
                Uncomment this route and the import above to restore. */}
            {/* <Route path="/paintings" element={<PageTransition><Paintings /></PageTransition>} /> */}
            <Route path="/films" element={<PageTransition><Films /></PageTransition>} />
            {/* Anything else (incl. /paintings) falls back to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  )
}
