import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'

const highlights = [
  { cat: '🐟 Seafood Mains', items: [['Pomfret (Malvani/Goan)', '₹999'], ['King Prawns', '₹750'], ['Rawas Boneless', '₹599'], ['Surmai Boneless', '₹699']] },
  { cat: '🍛 Malvani Specials', items: [['Kombdi Vade Combo', '₹499'], ['Machli Bazaar Platter', '₹3,999'], ['Chicken Sukka Half', '₹495'], ['Crab Tandoori', 'APS']] },
  { cat: '🥂 Signature Drinks', items: [['Kokum Mojito', '₹249'], ['Konkan Delight', '₹335'], ['Malvan Spice Martini', '₹555'], ['Tender Coconut Sunshine', '₹325']] },
  { cat: '🔥 Tandoor', items: [['Pomfret Tandoori', '₹549'], ['Prawns Tandoori', '₹599'], ['Mutton Galouti (6pcs)', '₹599'], ['Chicken Hariyali', '₹449']] },
]

export default function MenuModal({ open, onClose }) {
  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[4000] flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(6px)' }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden"
            style={{ background: '#0a1a0e', border: '1px solid rgba(12,157,78,0.2)' }}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/8 flex-shrink-0">
              <div>
                <h3 className="font-display text-[1.4rem] text-accent font-semibold">Taste of Malvan — Full Menu</h3>
                <p className="text-white/35 text-[0.7rem] tracking-wide">Powai, Mumbai · All prices inclusive of taxes</p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/food_menu.pdf"
                  download="TasteOfMalvan_Menu.pdf"
                  className="flex items-center gap-1.5 text-[0.75rem] text-primary border border-primary/30 hover:bg-primary hover:text-white px-3 py-1.5 rounded-lg transition-all duration-200"
                >
                  ⬇ Download PDF
                </a>
                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-full bg-white/8 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Two-panel layout: preview + PDF iframe */}
            <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
              {/* Left — Quick preview */}
              <div className="md:w-[280px] flex-shrink-0 overflow-y-auto menu-scroll border-r border-white/6 p-5">
                <p className="text-[0.65rem] tracking-[0.15em] uppercase text-white/30 mb-4 font-medium">Quick Preview</p>
                {highlights.map(({ cat, items }) => (
                  <div key={cat} className="mb-5">
                    <p className="text-[0.72rem] font-semibold text-primary tracking-wider uppercase mb-2">{cat}</p>
                    {items.map(([name, price]) => (
                      <div key={name} className="flex justify-between items-baseline py-1.5 border-b border-white/4">
                        <span className="text-[0.82rem] text-white/75">{name}</span>
                        <span className="font-display text-accent text-[0.95rem] ml-3 flex-shrink-0">{price}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Right — PDF iframe */}
              <div className="flex-1 overflow-hidden">
                <iframe
                  src="/food_menu.pdf#toolbar=0"
                  title="Taste of Malvan Complete Menu"
                  className="w-full h-full border-none block"
                  style={{ minHeight: '60vh' }}
                />
              </div>
            </div>

            {/* Footer CTA */}
            <div className="px-6 py-4 border-t border-white/8 flex items-center justify-between flex-shrink-0">
              <span className="text-white/35 text-[0.78rem]">Ready to order? Reserve your table now.</span>
              <a
                href="https://wa.me/919892906434?text=Hi%20I%20want%20to%20book%20a%20table"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-5 py-2.5 rounded-full text-[0.82rem] font-semibold transition-all hover:-translate-y-0.5"
                style={{ boxShadow: '0 4px 16px rgba(37,211,102,0.3)' }}
              >
                💬 Reserve on WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
