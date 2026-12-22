import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import ChatWidget from './components/ChatWidget'

const Home = lazy(() => import('./pages/Home'))
const Menu = lazy(() => import('./pages/Menu'))
const About = lazy(() => import('./pages/About'))
const Reserve = lazy(() => import('./pages/Reserve'))
const Contact = lazy(() => import('./pages/Contact'))

const AnimatedRoutes = () => {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/reserve" element={<Reserve />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#1a1a2e] flex flex-col cursor-none">
        <CustomCursor />
        <Navbar />
        <Suspense fallback={
          <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center text-[#c8a96e] text-2xl">
            Loading...
          </div>
        }>
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
        </Suspense>
        <Footer />
        <ChatWidget />
      </div>
    </BrowserRouter>
  )
}

export default App