import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NewsTicker from '@/components/layout/NewsTicker'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Products from '@/pages/Products'
import Locations from '@/pages/Locations'
import HowItWorks from '@/pages/HowItWorks'
import Contact from '@/pages/Contact'
import NotFound from '@/pages/NotFound'
import ScrollToTop from '@/components/utils/ScrollToTop'

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-page flex flex-col">
      <ScrollToTop />
      <NewsTicker />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
