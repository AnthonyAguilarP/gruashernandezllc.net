import { useEffect, useState } from 'react'
import Preloader from './components/Preloader'
import Header from './components/Header'
import MobileMenu from './components/MobileMenu'
import HeroSection from './components/HeroSection'
import MarqueeSection from './components/MarqueeSection'
import AboutSection from './components/AboutSection'
import StatsSection from './components/StatsSection'
import ServicesSection from './components/ServicesSection'
import CTASection from './components/CTASection'
import TestimonialsSection from './components/TestimonialsSection'
import GallerySection from './components/GallerySection'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import './App.css'

function App() {
  const [preloaderHidden, setPreloaderHidden] = useState(false)
  const [headerScrolled, setHeaderScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrollToTopVisible, setScrollToTopVisible] = useState(false)

  // Preloader
  useEffect(() => {
    const timer = setTimeout(() => {
      setPreloaderHidden(true)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  // Header scroll + scroll-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      setHeaderScrolled(window.scrollY > 80)
      setScrollToTopVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on outside click
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  // Intersection Observer for fade-in animations
  useEffect(() => {
    if (!preloaderHidden) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated')
          }
        })
      },
      { threshold: 0.15 }
    )
    document.querySelectorAll('.fade-in, .reveal-img').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [preloaderHidden])

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Backdrop overlay when mobile menu is open
  const handleBackdropClick = () => setMobileMenuOpen(false)

  return (
    <>
      <Preloader hidden={preloaderHidden} />

      {/* Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={handleBackdropClick}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 9997,
          }}
        />
      )}

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <Header scrolled={headerScrolled} onMobileMenuOpen={() => setMobileMenuOpen(true)} />

      <main>
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <StatsSection />
        <ServicesSection />
        <CTASection />
        <TestimonialsSection />
        <GallerySection />
      </main>

      <Footer />

      <FloatingButtons />

      <button
        className={`scroll-to-top${scrollToTopVisible ? ' visible' : ''}`}
        id="scrollToTop"
        onClick={handleScrollToTop}
        aria-label="Volver arriba"
      >
        <i className="fas fa-chevron-up"></i>
      </button>
    </>
  )
}

export default App
