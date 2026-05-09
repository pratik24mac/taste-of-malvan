import { useState, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import LazyImage from './LazyImage'

const images = [
  { src: '/images/dish-1.webp', ph: '/images/dish-1-placeholder.webp', alt: 'Malvani whole fried fish platter', span: 'col-span-2' },
  { src: '/images/dish-2.webp', ph: '/images/dish-2-placeholder.webp', alt: 'Fried fish baskets with chips' },
  { src: '/images/dish-3.webp', ph: '/images/dish-3-placeholder.webp', alt: 'Coastal fish with fresh salad' },
  { src: '/images/dish-4.webp', ph: '/images/dish-4-placeholder.webp', alt: 'Crispy fish fillet platter' },
  { src: '/images/dish-5.webp', ph: '/images/dish-5-placeholder.webp', alt: 'Gourmet fish and chips', span: 'col-span-2' },
  { src: '/images/hero-bg.webp', ph: '/images/hero-bg-placeholder.webp', alt: 'Signature Malvani seafood' },
]

function Lightbox({ images, index, onClose, onNav }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[5000] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.95)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center text-xl transition-colors"
      >
        ✕
      </button>

      {/* Prev */}
      <button
        onClick={() => onNav(-1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-primary/70 text-white text-2xl flex items-center justify-center transition-colors"
      >
        ‹
      </button>

      {/* Image */}
      <motion.img
        key={index}
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        src={images[index].src}
        alt={images[index].alt}
        className="max-w-[90vw] max-h-[88vh] object-contain rounded-lg"
        style={{ boxShadow: '0 0 80px rgba(0,0,0,0.8)' }}
      />

      {/* Next */}
      <button
        onClick={() => onNav(1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-primary/70 text-white text-2xl flex items-center justify-center transition-colors"
      >
        ›
      </button>

      {/* Dot indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => onNav(i - index)}
            className={`w-1.5 h-1.5 rounded-full transition-all ${i === index ? 'bg-primary w-5' : 'bg-white/30'}`}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default function GallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [headerRef, headerVisible] = useScrollReveal()
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.06 })

  const openLightbox = (i) => setLightboxIdx(i)
  const closeLightbox = () => setLightboxIdx(null)
  const navLightbox = (dir) =>
    setLightboxIdx((prev) => (prev + dir + images.length) % images.length)

  // Keyboard nav
  if (typeof window !== 'undefined') {
    window.onkeydown = (e) => {
      if (lightboxIdx === null) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') navLightbox(-1)
      if (e.key === 'ArrowRight') navLightbox(1)
    }
  }

  return (
    <section
      id="gallery"
      className="py-24 px-6"
      style={{ background: 'linear-gradient(180deg,#0d2016 0%,#0a1a0e 100%)' }}
    >
      {/* Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 24 }}
        animate={headerVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-10"
      >
        <div className="inline-flex items-center gap-2 text-accent text-[0.7rem] tracking-[0.22em] uppercase font-semibold mb-3">
          <span className="w-5 h-px bg-accent" />Gallery<span className="w-5 h-px bg-accent" />
        </div>
        <h2 className="font-display font-semibold text-white" style={{ fontSize: 'clamp(2.2rem,5vw,3.8rem)' }}>
          Feast With Your Eyes First
        </h2>
      </motion.div>

      {/* Masonry-style grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-[1100px] mx-auto"
      >
        {images.map(({ src, ph, alt, span }, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={gridVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.55, delay: i * 0.07, ease: 'easeOut' }}
            onClick={() => openLightbox(i)}
            className={`gallery-item relative rounded-xl overflow-hidden cursor-pointer group ${span || ''}`}
            style={{ minHeight: '220px' }}
            whileHover={{ scale: 1.02 }}
          >
            <Suspense fallback={<div className="skeleton w-full h-full min-h-[220px]" />}>
              <LazyImage
                src={src}
                placeholder={ph}
                alt={alt}
                className="w-full h-full min-h-[220px]"
              />
            </Suspense>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-dark/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-xl">
                🔍
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox
            images={images}
            index={lightboxIdx}
            onClose={closeLightbox}
            onNav={navLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
