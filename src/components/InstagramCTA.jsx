import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import LazyImage from './LazyImage'

const instaImages = [
  { src: '/images/dish-1.webp', ph: '/images/dish-1-placeholder.webp' },
  { src: '/images/dish-2.webp', ph: '/images/dish-2-placeholder.webp' },
  { src: '/images/dish-3.webp', ph: '/images/dish-3-placeholder.webp' },
  { src: '/images/dish-4.webp', ph: '/images/dish-4-placeholder.webp' },
]

export default function InstagramSection() {
  const [ref, visible] = useScrollReveal()
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 })

  return (
    <section id="instagram" className="bg-[#ececec] py-24 px-6">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-10"
      >
        <div className="section-tag justify-center">Social Media</div>
        <h2 className="font-display font-semibold text-dark mb-3" style={{ fontSize: 'clamp(2rem,4.5vw,3.4rem)' }}>
          Follow Our Flavour Journey
        </h2>
        <p className="text-muted text-[0.92rem] max-w-md mx-auto mb-5 leading-relaxed">
          Real food, real moments — follow us for the latest specials, reels, and Malvani goodness.
        </p>
        <a
          href="https://www.instagram.com/taste_of_malvan_powai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary text-[0.88rem] font-medium bg-primary/8 hover:bg-primary hover:text-white px-5 py-2.5 rounded-full border border-primary/20 transition-all duration-200"
        >
          📸 @taste_of_malvan_powai
        </a>
      </motion.div>

      {/* Grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-[900px] mx-auto"
      >
        {instaImages.map(({ src, ph }, i) => (
          <motion.a
            key={src}
            href="https://www.instagram.com/taste_of_malvan_powai"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={gridVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group aspect-square rounded-xl overflow-hidden relative"
            whileHover={{ scale: 1.03 }}
          >
            <LazyImage src={src} placeholder={ph} alt={`Instagram post ${i + 1}`} className="w-full h-full" />
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/70 transition-all duration-300 flex flex-col items-center justify-center gap-1 opacity-0 group-hover:opacity-100">
              <span className="text-white text-2xl">📷</span>
              <span className="text-white text-[0.72rem] tracking-wider">View Post</span>
            </div>
          </motion.a>
        ))}
      </div>

      <div className="text-center mt-8">
        <a
          href="https://www.instagram.com/taste_of_malvan_powai"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex mx-auto"
        >
          Follow on Instagram ↗
        </a>
      </div>
    </section>
  )
}