import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import LazyImage from './LazyImage'

const stats = [
  { num: '10+', label: 'Years of\nCoastal Love' },
  { num: '50+', label: 'Signature\nDishes' },
  { num: '4.5★', label: 'Google\nRating' },
  { num: '500+', label: 'Happy\nTables/Month' },
]

export default function AboutSection() {
  const [leftRef, leftVisible] = useScrollReveal()
  const [rightRef, rightVisible] = useScrollReveal()
  const [statsRef, statsVisible] = useScrollReveal({ threshold: 0.15 })

  const slideIn = (visible, dir = 'left') => ({
    opacity: visible ? 1 : 0,
    x: visible ? 0 : dir === 'left' ? -48 : 48,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section id="about" className="bg-cream py-24 px-6 overflow-hidden">
      <div className="max-w-[1100px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Images collage */}
          <motion.div
            ref={leftRef}
            animate={slideIn(leftVisible, 'left')}
            initial={{ opacity: 0, x: -48 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3">
              {/* Main wide image */}
              <div className="col-span-2 h-[300px] rounded-2xl overflow-hidden shadow-2xl shadow-black/10">
                <LazyImage
                  src="/images/dish-4.webp"
                  placeholder="/images/dish-4-placeholder.webp"
                  alt="Signature Malvani seafood dish"
                  className="w-full h-full"
                />
              </div>
              {/* Two smaller images */}
              <div className="h-[200px] rounded-xl overflow-hidden shadow-lg shadow-black/8">
                <LazyImage
                  src="/images/dish-2.webp"
                  placeholder="/images/dish-2-placeholder.webp"
                  alt="Fresh fried fish"
                  className="w-full h-full"
                />
              </div>
              <div className="h-[200px] rounded-xl overflow-hidden shadow-lg shadow-black/8">
                <LazyImage
                  src="/images/dish-3.webp"
                  placeholder="/images/dish-3-placeholder.webp"
                  alt="Malvani coastal platter"
                  className="w-full h-full"
                />
              </div>
            </div>

            {/* Badge overlay */}
            <div
              className="absolute -bottom-5 -right-4 w-[108px] h-[108px] rounded-full flex flex-col items-center justify-center text-white z-10 shadow-xl"
              style={{ background: 'linear-gradient(135deg, #0c9d4e 0%, #087a3c 100%)', boxShadow: '0 8px 32px rgba(12,157,78,0.45)' }}
            >
              <span className="font-display text-[2.1rem] font-bold leading-none">10+</span>
              <span className="text-[0.6rem] tracking-wider text-center opacity-85 uppercase leading-tight mt-0.5">Years of<br/>Coastal Love</span>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            ref={rightRef}
            animate={slideIn(rightVisible, 'right')}
            initial={{ opacity: 0, x: 48 }}
          >
            <div className="section-tag">Our Story</div>
            <h2 className="font-display font-semibold text-dark leading-[1.1] mb-5"
              style={{ fontSize: 'clamp(2.2rem,4.5vw,3.5rem)' }}>
              A Slice of the Konkan<br />
              <em className="text-primary not-italic">Coast in Mumbai</em>
            </h2>
            <p className="text-muted text-[0.95rem] leading-[1.8] mb-4">
              Nestled in the heart of Powai, Taste of Malvan brings you the soul of
              coastal Maharashtra — the bold spices, the fresh catch, and the
              warmth of Malvani hospitality. Every dish is a love letter to the sea.
            </p>
            <p className="text-muted text-[0.95rem] leading-[1.8] mb-7">
              From fiery Malvani curries to fragrant Kombdi Vade, our recipes have
              been lovingly preserved across generations. We source the freshest
              seafood daily and pair it with hand-ground masalas that carry the
              true taste of Malvan.
            </p>

            <a
              href="https://wa.me/919892906434?text=Hi%20I%20want%20to%20book%20a%20table"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex mb-10"
            >
              💬 Book a Table
            </a>
          </motion.div>
        </div>

        {/* Stats row */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14"
        >
          {stats.map(({ num, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 28 }}
              animate={statsVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
              className="bg-white rounded-2xl p-6 text-center border border-black/5 hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
              style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}
            >
              <span className="font-display text-[2.4rem] font-bold text-primary block leading-none mb-1">
                {num}
              </span>
              <span className="text-[0.72rem] text-muted tracking-wide uppercase leading-snug whitespace-pre-line">
                {label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
