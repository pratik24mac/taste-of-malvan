import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const services = [
  {
    icon: '🦞',
    title: 'Fresh Daily Catch',
    desc: 'We source seafood directly from coastal fishermen every morning — freshest flavours on your plate, every single day.',
  },
  {
    icon: '🫙',
    title: 'Hand-Ground Masalas',
    desc: 'Our spice blends are ground fresh daily using age-old Malvani recipes. No shortcuts, no compromises — only authentic flavour.',
  },
  {
    icon: '🥂',
    title: 'Premium Bar',
    desc: 'Coastal-inspired cocktails, Kokum Mojito mocktails, craft beers, fine wines, and premium spirits to complement every meal.',
  },
  {
    icon: '🎉',
    title: 'Private Celebrations',
    desc: 'Host birthdays, anniversaries, and corporate events in our beautifully curated private dining space — up to 80 guests.',
  },
  {
    icon: '⚡',
    title: 'Instant WhatsApp Booking',
    desc: "Reserve your table in seconds — just WhatsApp us. No apps, no wait lists. We confirm within minutes.",
  },
  {
    icon: '🌿',
    title: 'Veg-Friendly Menu',
    desc: 'Extensive vegetarian selection with Malvani-style gravies, Chinese starters, North Indian classics, and indulgent desserts.',
  },
]

export default function ServicesSection() {
  const [headerRef, headerVisible] = useScrollReveal()
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.08 })

  return (
    <section id="services" className="bg-[#ececec] py-24 px-6 overflow-hidden">
      {/* Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 24 }}
        animate={headerVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-12 max-w-xl mx-auto"
      >
        <div className="section-tag justify-center">Why Choose Us</div>
        <h2
          className="font-display font-semibold text-dark leading-tight mb-3"
          style={{ fontSize: 'clamp(2.2rem,5vw,3.5rem)' }}
        >
          Beyond the Plate
        </h2>
        <p className="text-muted text-[0.93rem] leading-relaxed">
          We don't just serve food — we craft experiences that you carry home with you.
        </p>
      </motion.div>

      {/* Grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1000px] mx-auto"
      >
        {services.map(({ icon, title, desc }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 32 }}
            animate={gridVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
            className="group bg-cream rounded-2xl p-8 border border-black/5 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 relative overflow-hidden"
            style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}
          >
            {/* Top bar on hover */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl" />

            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-[1.6rem] mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
              style={{ background: 'linear-gradient(135deg, rgba(12,157,78,0.12), rgba(225,138,22,0.07))' }}
            >
              {icon}
            </div>
            <h3 className="font-display text-[1.45rem] font-semibold text-dark mb-2">
              {title}
            </h3>
            <p className="text-muted text-[0.87rem] leading-[1.75]">{desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
