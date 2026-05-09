import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

// Free-to-use cooking video from Pexels CDN (no auth needed, direct MP4)
// Multiple fallback videos in case one fails
const COOKING_VIDEOS = [
  'https://videos.pexels.com/video-files/3296399/3296399-uhd_2732_1440_25fps.mp4',
  '',
]

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function HeroSection({ onMenuOpen }) {
  const videoRef = useRef(null)
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [videoIndex, setVideoIndex] = useState(0)

  // Lazy-load the video after page paint
  useEffect(() => {
    const timer = setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.load()
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [videoIndex])

  const handleVideoLoad = () => setVideoLoaded(true)
  const handleVideoError = () => {
    // Try next video source
    if (videoIndex < COOKING_VIDEOS.length - 1) {
      setVideoIndex(i => i + 1)
      setVideoLoaded(false)
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1a0e 0%, #0d2016 100%)' }}
    >
      {/* ── LOOPING COOKING VIDEO BACKGROUND ── */}
      <video
        ref={videoRef}
        className={`hero-video${videoLoaded ? ' loaded' : ''}`}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="/images/hero-bg.webp"
        onCanPlay={handleVideoLoad}
        onError={handleVideoError}
      >
        <source src={COOKING_VIDEOS[videoIndex]} type="video/mp4" />
      </video>

      {/* Fallback static image (shows while video loads) */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-700"
        style={{
          backgroundImage: 'url(/images/hero-bg.webp)',
          opacity: videoLoaded ? 0 : 0.35,
        }}
      />

      {/* Gradient overlays */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(10,26,14,0.55) 0%, rgba(10,26,14,0.28) 40%, rgba(10,26,14,0.82) 100%)',
        }}
      />
      {/* Green ambient glow */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 60%, rgba(12,157,78,0.12) 0%, transparent 55%), radial-gradient(ellipse at 80% 20%, rgba(225,138,22,0.08) 0%, transparent 50%)',
        }}
      />

      {/* ── HERO CONTENT ── */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.1}
          className="flex items-center justify-center gap-3 text-accent text-[0.7rem] tracking-[0.28em] uppercase font-medium mb-5"
        >
          <span className="block w-7 h-px bg-accent" />
          Authentic Coastal Cuisine · Powai, Mumbai
          <span className="block w-7 h-px bg-accent" />
        </motion.div>

        {/* Main title */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.2}
          className="font-display font-semibold text-white leading-[0.95] mb-3"
          style={{ fontSize: 'clamp(3.5rem,9vw,7.5rem)', textShadow: '0 2px 40px rgba(0,0,0,0.5)' }}
        >
          Taste of{' '}
          <em className="text-primary not-italic">Malvan</em>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.3}
          className="font-display font-light italic text-white/70 mb-5"
          style={{ fontSize: 'clamp(1.3rem,3vw,2rem)' }}
        >
          Where the Sea Meets the Spice
        </motion.p>

        {/* Description */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.4}
          className="text-white/55 text-[0.95rem] leading-[1.75] max-w-[520px] mx-auto mb-9"
        >
          Experience the rich, bold flavours of Malvani seafood — hand-crafted
          recipes from the Konkan coast, served with warmth in the heart of Powai.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.5}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="https://wa.me/919892906434?text=Hi%20I%20want%20to%20book%20a%20table"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-[0.88rem] px-7 py-3.5"
          >
            💬 Reserve on WhatsApp
          </a>
          <button
            onClick={onMenuOpen}
            className="btn-outline text-[0.88rem] px-7 py-3.5"
          >
            📋 View Menu
          </button>
        </motion.div>

        {/* Floating badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="flex items-center justify-center gap-6 mt-10 flex-wrap"
        >
          {[
            { icon: '🦞', label: 'Fresh Daily Catch' },
            { icon: '⭐', label: '4.5 Star Rated' },
            { icon: '🍽️', label: '50+ Dishes' },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-white/50 text-[0.75rem] tracking-wider"
            >
              <span className="text-base">{icon}</span>
              {label}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-28 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/35 text-[0.65rem] tracking-[0.2em] uppercase"
      >
        <span>Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/40 to-transparent animate-wave-scroll" />
      </motion.div>

      {/* Bottom wave SVG */}
      <div className="absolute bottom-0 left-0 right-0 z-[2] overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-[70px]"
        >
          <path
            d="M0,55 C360,10 720,80 1080,30 C1260,10 1380,60 1440,55 L1440,80 L0,80 Z"
            fill="#ececec"
          />
        </svg>
      </div>
    </section>
  )
}
