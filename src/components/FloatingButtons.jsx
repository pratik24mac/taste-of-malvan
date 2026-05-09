import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FloatingButtons() {
  const [showLabel, setShowLabel] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', handler, { passive: true })
    // Show labels briefly on first scroll
    const timer = setTimeout(() => { setShowLabel(true); setTimeout(() => setShowLabel(false), 3000) }, 2000)
    return () => { window.removeEventListener('scroll', handler); clearTimeout(timer) }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 60 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-7 right-5 z-[900] flex flex-col gap-3 items-end"
        >
          {/* Call button */}
          <div className="relative group flex items-center">
            <AnimatePresence>
              {showLabel && (
                <motion.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  className="absolute right-14 bg-dark/90 text-white text-[0.72rem] px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none"
                >
                  Call Us
                </motion.span>
              )}
            </AnimatePresence>
            <span className="absolute right-14 bg-dark/85 text-white text-[0.72rem] px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Call Us
            </span>
            <a
              href="tel:+919892906434"
              className="w-13 h-13 rounded-full flex items-center justify-center text-xl text-white transition-all duration-200 hover:scale-110 hover:shadow-xl"
              aria-label="Call us"
              style={{ width: 52, height: 52, background: '#0c9d4e', boxShadow: '0 4px 20px rgba(12,157,78,0.4)' }}
            >
              📞
            </a>
          </div>

          {/* WhatsApp button with pulse ring */}
          <div className="relative group flex items-center">
            <AnimatePresence>
              {showLabel && (
                <motion.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ delay: 0.1 }}
                  className="absolute right-14 bg-dark/90 text-white text-[0.72rem] px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none"
                >
                  Reserve Table
                </motion.span>
              )}
            </AnimatePresence>
            <span className="absolute right-14 bg-dark/85 text-white text-[0.72rem] px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Reserve Table
            </span>
            <div className="relative">
              {/* Pulse rings */}
              <span className="absolute inset-0 rounded-full animate-pulse2" style={{ background: 'rgba(37,211,102,0.35)' }} />
              <a
                href="https://wa.me/919892906434?text=Hi%20I%20want%20to%20book%20a%20table"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 flex items-center justify-center text-xl text-white transition-all duration-200 hover:scale-110 rounded-full"
                aria-label="Reserve on WhatsApp"
                style={{ width: 56, height: 56, background: '#25D366', boxShadow: '0 6px 24px rgba(37,211,102,0.45)' }}
              >
                💬
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
