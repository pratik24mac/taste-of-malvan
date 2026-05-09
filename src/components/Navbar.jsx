import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Menu', href: '/#menu' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar({ onMenuOpen }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Close mobile nav on route change
  useEffect(() => setMobileOpen(false), [pathname])

  const scrollTo = (e, href) => {
    if (href.startsWith('/#')) {
      e.preventDefault()
      const id = href.replace('/#', '')
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setMobileOpen(false)
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 transition-all duration-300 ${
          scrolled
            ? 'h-[62px] bg-dark/99 shadow-xl shadow-black/20'
            : 'h-[76px] bg-dark/90'
        }`}
        style={{ backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(12,157,78,0.15)' }}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="/images/logo.webp"
            alt="Taste of Malvan"
            width={44}
            height={44}
            className="rounded-full border-2 border-primary/40 group-hover:border-primary/80 transition-colors duration-200"
            style={{ width: 44, height: 44, objectFit: 'cover' }}
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-[1.1rem] font-semibold text-white tracking-wide">
              Taste of Malvan
            </span>
            <span className="text-[0.6rem] font-light text-accent tracking-[0.2em] uppercase">
              Powai, Mumbai
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={(e) => scrollTo(e, href)}
                className="nav-link text-white/70 hover:text-accent text-[0.78rem] font-medium tracking-[0.1em] uppercase transition-colors duration-200"
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://wa.me/919892906434?text=Hi%20I%20want%20to%20book%20a%20table"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-[0.78rem] font-semibold tracking-wide px-5 py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5"
              style={{ boxShadow: '0 4px 16px rgba(12,157,78,0.3)' }}
            >
              <span>💬</span> Reserve Table
            </a>
          </li>
          <li>
            <button
              onClick={onMenuOpen}
              className="flex items-center gap-2 border border-white/25 hover:border-accent/60 text-white/70 hover:text-accent text-[0.78rem] font-medium tracking-wide px-4 py-2 rounded-full transition-all duration-200"
            >
              📋 Menu
            </button>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-1.5 cursor-pointer bg-transparent border-none"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            className="block w-6 h-[2px] bg-white rounded"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-[2px] bg-white rounded"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            className="block w-6 h-[2px] bg-white rounded"
          />
        </button>
      </motion.nav>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[62px] left-0 right-0 z-40 flex flex-col gap-1 px-6 py-5"
            style={{
              background: 'rgba(10,26,14,0.98)',
              backdropFilter: 'blur(16px)',
              borderBottom: '1px solid rgba(12,157,78,0.2)',
            }}
          >
            {LINKS.map(({ label, href }, i) => (
              <motion.a
                key={label}
                href={href}
                onClick={(e) => scrollTo(e, href)}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="text-white/80 hover:text-accent py-3 text-[0.9rem] font-medium tracking-widest uppercase border-b border-white/6 transition-colors"
              >
                {label}
              </motion.a>
            ))}
            <motion.a
              href="https://wa.me/919892906434?text=Hi%20I%20want%20to%20book%20a%20table"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mt-3 btn-whatsapp justify-center text-sm"
              style={{ boxShadow: 'none' }}
            >
              💬 Reserve on WhatsApp
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
