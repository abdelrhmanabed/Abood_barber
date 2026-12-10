import { LanguageProvider } from './language.jsx'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'

/* fade sections in as they enter the viewport */
function RevealManager() {
  useEffect(() => {
    const els = document.querySelectorAll('.section, .strip, .cta-banner')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('reveal-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => {
      el.classList.add('reveal-init')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return null
}

export default function App() {
  return (
    <LanguageProvider>
      <div className="app">
        <RevealManager />
        <Navbar />
        <main>
          <Home />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}
