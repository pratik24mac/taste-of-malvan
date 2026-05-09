import { useState, Suspense, lazy } from 'react'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/Navbar'
import FloatingButtons from '../components/FloatingButtons'
import PageSkeleton from '../components/PageSkeleton'

// Lazy load all below-fold sections for code splitting + performance
const HeroSection    = lazy(() => import('../components/HeroSection'))
const AboutSection   = lazy(() => import('../components/AboutSection'))
const FoodCategories = lazy(() => import('../components/FoodCategories'))
const ServicesSection= lazy(() => import('../components/ServicesSection'))
const GallerySection = lazy(() => import('../components/GallerySection'))
const MenuModal      = lazy(() => import('../components/MenuModal'))
const InstagramCTA   = lazy(() => import('../components/InstagramCTA'))
const CTASection     = lazy(() => import('../components/CTASection'))
const Footer         = lazy(() => import('../components/Footer'))

// Section skeleton fallback
const SectionSkeleton = ({ h = '400px' }) => (
  <div className="skeleton w-full" style={{ height: h, background: 'linear-gradient(90deg,#e5e7eb 25%,#f3f4f6 50%,#e5e7eb 75%)', backgroundSize: '200% 100%' }} />
)

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <Helmet>
        <title>Taste of Malvan Powai | Best Seafood Restaurant in Mumbai</title>
        <meta name="description" content="Experience authentic Malvani seafood, coastal flavours, and premium dining in Powai. Book your table now." />
        <meta property="og:title" content="Taste of Malvan Powai | Best Seafood Restaurant in Mumbai" />
        <meta property="og:description" content="Authentic Malvani seafood in Powai, Mumbai." />
        <link rel="canonical" href="https://tasteofmalvan.com" />
      </Helmet>

      {/* Navbar is always visible — not lazy */}
      <Navbar onMenuOpen={() => setMenuOpen(true)} />

      {/* Hero — eager load but wrapped for Suspense error boundary */}
      <Suspense fallback={<PageSkeleton />}>
        <HeroSection onMenuOpen={() => setMenuOpen(true)} />
      </Suspense>

      {/* All other sections lazy loaded */}
      <Suspense fallback={<SectionSkeleton h="500px" />}>
        <AboutSection />
      </Suspense>

      <Suspense fallback={<SectionSkeleton h="520px" />}>
        <FoodCategories />
      </Suspense>

      <Suspense fallback={<SectionSkeleton h="480px" />}>
        <ServicesSection />
      </Suspense>

      <Suspense fallback={<SectionSkeleton h="600px" />}>
        <GallerySection />
      </Suspense>

      {/* Menu section inline preview */}
      <section id="menu" className="bg-cream py-24 px-6">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Left */}
            <div>
              <div className="section-tag">Our Menu</div>
              <h2 className="font-display font-semibold text-dark leading-tight mb-4"
                style={{ fontSize: 'clamp(2.2rem,4.5vw,3.5rem)' }}>
                A Culinary Journey<br />Across Coasts
              </h2>
              <p className="text-muted text-[0.95rem] leading-[1.8] mb-5">
                From the signature Machli Bazaar platter to hand-crafted cocktails like the Kokum Coastal Mule — our menu celebrates everything coastal and bold.
              </p>
              <div className="bg-[#ececec] rounded-2xl p-5 mb-6 border border-black/5">
                <p className="text-[0.68rem] tracking-widest uppercase text-muted mb-3 font-semibold">Menu Highlights</p>
                <div className="grid grid-cols-2 gap-y-2 gap-x-3">
                  {['Pomfret Malvani Curry','Kombdi Vade','Machli Bazaar Platter','Kokum Mojito','Crab Sukka Masala','Rawas Boneless','Mutton Galouti Kebab','Gadbad Ice Cream'].map(item => (
                    <div key={item} className="flex items-center gap-2 text-[0.83rem] text-gray-700">
                      <span className="text-primary text-[0.6rem]">✦</span>{item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 flex-wrap">
                <button onClick={() => setMenuOpen(true)}
                  className="btn-primary">📋 View Full Menu</button>
                <a href="/food_menu.pdf" download="TasteOfMalvan_Menu.pdf"
                  className="inline-flex items-center gap-2 border border-primary text-primary hover:bg-primary hover:text-white px-5 py-3 rounded-full text-[0.85rem] font-medium transition-all duration-200">
                  ⬇ Download PDF
                </a>
              </div>
            </div>

            {/* Right — mini menu card */}
            <div className="rounded-2xl overflow-hidden" style={{ background: '#0a1a0e', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
              <div className="px-6 py-4 border-b border-white/8">
                <h3 className="font-display text-accent text-[1.3rem] font-semibold">Quick Menu Preview</h3>
                <p className="text-white/30 text-[0.7rem] tracking-wide">Click to open full menu</p>
              </div>
              <div className="p-5 max-h-[420px] overflow-y-auto menu-scroll space-y-5">
                {[
                  { cat: '🐟 Seafood Mains', items: [['Pomfret', '₹999'],['King Prawns','₹750'],['Rawas Boneless','₹599'],['Surmai Boneless','₹699']] },
                  { cat: '🍛 Malvani Specials', items: [['Kombdi Vade Combo','₹499'],['Chicken Sukka (Half)','₹495'],['Machli Bazaar Platter','₹3,999'],['Egg Malwani Curry','₹299']] },
                  { cat: '🥂 Bar Favourites', items: [['Kokum Mojito','₹249'],['Konkan Delight','₹335'],['Malvan Spice Martini','₹555'],['Kokum Coastal Mule','₹535']] },
                ].map(({ cat, items }) => (
                  <div key={cat}>
                    <p className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-primary mb-2">{cat}</p>
                    {items.map(([name, price]) => (
                      <div key={name} className="flex justify-between py-1.5 border-b border-white/5">
                        <span className="text-[0.83rem] text-white/70">{name}</span>
                        <span className="font-display text-accent text-[0.95rem]">{price}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="px-5 py-4 border-t border-white/6">
                <button onClick={() => setMenuOpen(true)}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-xl text-[0.85rem] font-semibold transition-colors duration-200">
                  📋 Open Complete Menu
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<SectionSkeleton h="440px" />}>
        <InstagramCTA/>
      </Suspense>

      <Suspense fallback={<SectionSkeleton h="360px" />}>
        <CTASection />
      </Suspense>

      <Suspense fallback={<SectionSkeleton h="380px" />}>
        <Footer />
      </Suspense>

      {/* Menu Modal */}
      <Suspense fallback={null}>
        <MenuModal open={menuOpen} onClose={() => setMenuOpen(false)} />
      </Suspense>

      {/* Floating action buttons */}
      <FloatingButtons />
    </>
  )
}