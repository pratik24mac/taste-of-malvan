import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const categories = [
  {
    name: 'Malvani',
    subtitle: 'Coastal Specialties',
    icon: '🐟',
    img: '/images/dish-1.webp',
    desc: 'Authentic Konkan coast flavours — fiery curries, fresh pomfret, and the iconic Kombdi Vade.',
    color: '#0c9d4e',
  },
  {
    name: 'Continental',
    subtitle: 'International Classics',
    icon: '🥗',
    img: '/images/dish-4.webp',
    desc: 'Crispy schnitzels, grilled fish fillets, and fresh salads with a coastal twist.',
    color: '#2563eb',
  },
  {
    name: 'North Indian',
    subtitle: 'Rich Gravies & Kebabs',
    icon: '🍛',
    img: '/images/dish-3.webp',
    desc: 'Melt-in-mouth kebabs, buttery gravies, and smoky tandoor classics.',
    color: '#dc2626',
  },
  {
    name: 'Punjabi',
    subtitle: 'Bold & Hearty Flavours',
    icon: '🔥',
    img: '/images/dish-5.webp',
    desc: 'Robust Punjabi curries, dal makhni, and hearty dhaba-style comfort food.',
    color: '#d97706',
  },
  {
    name: 'Chinese',
    subtitle: 'Indo-Asian Favourites',
    icon: '🥢',
    img: '/images/dish-2.webp',
    desc: 'Schezwan fried rice, hakka noodles, crispy prawns — Indo-Chinese perfection.',
    color: '#7c3aed',
  },
]

export default function FoodCategories() {
  const [headerRef, headerVisible] = useScrollReveal()
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.08 })

  return (
    <section
      id="categories"
      className="py-24 px-6 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1a0e 0%, #0d2016 100%)' }}
    >
      {/* Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 28 }}
        animate={headerVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-12 max-w-xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 text-accent text-[0.7rem] tracking-[0.22em] uppercase font-semibold mb-3">
          <span className="w-5 h-px bg-accent block" />
          Explore Our Cuisine
          <span className="w-5 h-px bg-accent block" />
        </div>
        <h2
          className="font-display font-semibold text-white leading-tight mb-3"
          style={{ fontSize: 'clamp(2.2rem,5vw,3.8rem)' }}
        >
          Five Worlds of Flavour
        </h2>
        <p className="text-white/45 text-[0.92rem] leading-relaxed">
          From spice-kissed Konkan coasts to the streets of Punjab — every craving, covered.
        </p>
      </motion.div>

      {/* Categories grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-[1100px] mx-auto"
      >
        {categories.map(({ name, subtitle, icon, img, desc, color }, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 36 }}
            animate={gridVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group relative rounded-2xl overflow-hidden cursor-pointer"
            style={{ aspectRatio: '3/4' }}
            whileHover={{ scale: 1.03, y: -6 }}
          >
            {/* Background image */}
            <img
              src={img}
              alt={name}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
            />

            {/* Base overlay */}
            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(to top, rgba(10,26,14,0.92) 0%, rgba(10,26,14,0.35) 55%, transparent 100%)',
              }}
            />

            {/* Hover overlay with brand color tint */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-80 transition-opacity duration-300"
              style={{
                background: `linear-gradient(to top, ${color}dd 0%, ${color}55 55%, transparent 100%)`,
              }}
            />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4 flex flex-col items-center gap-1 text-center">
              <span className="text-[1.8rem] drop-shadow-md group-hover:scale-110 transition-transform duration-200">
                {icon}
              </span>
              <span className="font-display text-[1.2rem] font-semibold text-white leading-tight">
                {name}
              </span>
              <span className="text-[0.65rem] tracking-[0.1em] uppercase text-white/55 leading-none">
                {subtitle}
              </span>
              {/* Description — revealed on hover */}
              <p className="text-[0.75rem] text-white/80 leading-snug mt-1 max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-300">
                {desc}
              </p>
              <div className="w-7 h-7 rounded-full bg-white/15 group-hover:bg-white/30 flex items-center justify-center text-white text-sm mt-1 transition-colors duration-200">
                →
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
