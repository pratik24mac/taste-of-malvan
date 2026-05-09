import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function CTASection() {
  const [ref, visible] = useScrollReveal()

  return (
    <section
      id="cta"
      className="relative py-28 px-6 text-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a1a0e 0%, #152b1a 100%)' }}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(12,157,78,0.13) 0%, transparent 65%)',
        }}
      />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 32 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-2xl mx-auto"
      >
        <div className="inline-flex items-center gap-3 text-accent text-[0.7rem] tracking-[0.25em] uppercase font-medium mb-4">
          <span className="w-6 h-px bg-accent" />
          Reserve Your Table
          <span className="w-6 h-px bg-accent" />
        </div>
        <h2
          className="font-display font-semibold text-white mb-3"
          style={{ fontSize: 'clamp(2.5rem,6vw,5rem)' }}
        >
          Ready for an<br />
          <span className="text-primary">Unforgettable Meal?</span>
        </h2>
        <p className="text-white/55 text-[0.95rem] max-w-md mx-auto mb-8 leading-relaxed">
          Book your table via WhatsApp — we confirm within minutes. No apps, no forms, just a quick message.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <a
            href="https://wa.me/919892906434?text=Hi%20I%20want%20to%20book%20a%20table"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            💬 Reserve on WhatsApp
          </a>
          <a href="tel:+919892906434" className="btn-outline text-[0.92rem] px-8 py-4">
            📞 Call Us Now
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {[
            ['📞', 'Phone', '+91 98929 06434'],
            ['📍', 'Location', 'Powai, Mumbai'],
            ['🕐', 'Hours', '12 PM – 11:30 PM'],
          ].map(([icon, label, val]) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-base">{icon}</span>
              <span className="text-white/30 text-[0.65rem] uppercase tracking-widest">{label}</span>
              <span className="text-white/75 text-[0.88rem]">{val}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}