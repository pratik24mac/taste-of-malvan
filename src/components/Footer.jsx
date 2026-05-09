import { Link } from 'react-router-dom'

const footerLinks = {
  'Quick Links': [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/#about' },
    { label: 'Gallery', href: '/#gallery' },
    { label: 'Menu', href: '/#menu' },
    { label: 'Contact', href: '/contact' },
  ],
  Cuisine: [
    { label: 'Malvani Seafood', href: '#' },
    { label: 'Continental', href: '#' },
    { label: 'North Indian', href: '#' },
    { label: 'Punjabi', href: '#' },
    { label: 'Chinese', href: '#' },
  ],
}

export default function Footer() {
  const scrollTo = (e, href) => {
    if (href.startsWith('/#')) {
      e.preventDefault()
      const id = href.replace('/#', '')
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer style={{ background: '#071209' }}>
      <div className="max-w-[1100px] mx-auto px-6 pt-14 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/6">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src="/images/logo.webp" alt="Taste of Malvan" width={50} height={50}
                className="rounded-full border-2 border-primary/30"
                style={{ width: 50, height: 50, objectFit: 'cover' }} />
              <div>
                <div className="font-display text-[1.25rem] font-semibold text-white">Taste of Malvan</div>
                <div className="text-[0.6rem] text-accent tracking-[0.18em] uppercase">Powai, Mumbai</div>
              </div>
            </div>
            <p className="text-white/45 text-[0.83rem] leading-[1.75] mb-5 max-w-[280px]">
              Authentic Malvani coastal cuisine, lovingly crafted with the freshest seafood and age-old spice blends from the Konkan coast.
            </p>
            <div className="flex gap-2">
              {[
                { icon: '📸', href: 'https://www.instagram.com/taste_of_malvan_powai', label: 'Instagram' },
                { icon: '💬', href: 'https://wa.me/919892906434', label: 'WhatsApp' },
                { icon: '📞', href: 'tel:+919892906434', label: 'Call' },
              ].map(({ icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/7 hover:bg-primary flex items-center justify-center text-base transition-all duration-200 hover:scale-110">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-[1.05rem] font-semibold text-white mb-4">{title}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} onClick={(e) => scrollTo(e, href)}
                      className="text-white/45 hover:text-accent text-[0.83rem] transition-colors duration-200">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="font-display text-[1.05rem] font-semibold text-white mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3">
              {[
                { icon: '📍', text: 'Powai, Mumbai, Maharashtra 400076' },
                { icon: '📞', text: '+91 98929 06434', href: 'tel:+919892906434' },
                { icon: '🕐', text: 'Mon–Sun: 12:00 PM – 11:30 PM' },
                { icon: '📸', text: '@taste_of_malvan_powai', href: 'https://instagram.com/taste_of_malvan_powai' },
              ].map(({ icon, text, href }) => (
                <div key={text} className="flex gap-2.5 text-[0.82rem] text-white/45">
                  <span className="text-primary flex-shrink-0 mt-0.5">{icon}</span>
                  {href
                    ? <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">{text}</a>
                    : <span>{text}</span>
                  }
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-white/25 text-[0.75rem]">
          © 2025 Taste of Malvan, Powai. All rights reserved. &nbsp;·&nbsp; Made with ❤️ for coastal food lovers.
        </div>
      </div>
    </footer>
  )
}
