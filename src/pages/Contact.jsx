import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FloatingButtons from '../components/FloatingButtons'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, phone, message } = form
    if (!name || !message) return alert('Please fill in your name and message.')
    const text = encodeURIComponent(`Hi! I'm ${name}${phone ? ` (${phone})` : ''}.\n\n${message}`)
    window.open(`https://wa.me/919892906434?text=${text}`, '_blank')
    setSent(true)
    setForm({ name: '', phone: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  const inputClass = "w-full bg-white border border-black/8 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none rounded-xl px-4 py-3 text-[0.93rem] text-gray-800 font-body transition-all duration-200 placeholder-gray-400"

  return (
    <>
      <Helmet>
        <title>Contact — Taste of Malvan Powai</title>
        <meta name="description" content="Contact Taste of Malvan in Powai, Mumbai. Reserve a table, get directions, or send us a message." />
      </Helmet>

      <Navbar onMenuOpen={() => {}} />

      {/* Hero */}
      <section className="pt-[76px] bg-dark">
        <div className="relative py-20 px-6 text-center overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(12,157,78,0.1) 0%, transparent 65%)' }} />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-3 text-accent text-[0.68rem] tracking-[0.25em] uppercase font-medium mb-3">
              <span className="w-5 h-px bg-accent" />Get In Touch<span className="w-5 h-px bg-accent" />
            </div>
            <h1 className="font-display font-semibold text-white mb-2" style={{ fontSize: 'clamp(2.8rem,7vw,5.5rem)' }}>
              Come, <em className="text-primary not-italic">Eat With Us</em>
            </h1>
            <p className="text-white/50 text-[0.95rem] max-w-md mx-auto">
              We're in Powai, Mumbai — easily accessible from Andheri, Thane and Vikhroli.
            </p>
          </motion.div>
          {/* Wave */}
          <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
            <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="block w-full h-[50px]">
              <path d="M0,30 C480,60 960,0 1440,30 L1440,50 L0,50 Z" fill="#ececec" />
            </svg>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="bg-[#ececec] py-20 px-6">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Map + quick contacts */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="section-tag">Find Us</div>
            <h2 className="font-display font-semibold text-dark mb-4" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
              We're in Powai
            </h2>
            <p className="text-muted text-[0.93rem] leading-relaxed mb-6">
              Located in the vibrant Powai neighbourhood — a short drive from Hiranandani, IIT Bombay, and the Eastern Express Highway.
            </p>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden mb-6" style={{ height: 380, boxShadow: '0 16px 50px rgba(0,0,0,0.1)' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.5!2d72.905!3d19.12!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b91b90c5c4f3%3A0xa9d7936a9d3fc9d5!2sPowai%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1699999999999"
                className="w-full h-full border-none block"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Taste of Malvan location in Powai, Mumbai"
              />
            </div>

            {/* Quick contacts */}
            <div className="grid grid-cols-2 gap-3">
              <a href="tel:+919892906434"
                className="flex items-center gap-3 bg-white rounded-xl p-4 border border-black/5 hover:border-primary/30 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg flex-shrink-0">📞</div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-widest text-muted mb-0.5">Call</p>
                  <p className="text-[0.85rem] font-medium text-dark">+91 98929 06434</p>
                </div>
              </a>
              <a href="https://wa.me/919892906434" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 bg-white rounded-xl p-4 border border-black/5 hover:border-[#25D366]/30 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: 'rgba(37,211,102,0.1)' }}>💬</div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-widest text-muted mb-0.5">WhatsApp</p>
                  <p className="text-[0.85rem] font-medium text-dark">Reserve Table</p>
                </div>
              </a>
              <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-black/5">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-lg flex-shrink-0">📍</div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-widest text-muted mb-0.5">Location</p>
                  <p className="text-[0.85rem] font-medium text-dark">Powai, Mumbai</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-black/5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg flex-shrink-0">🕐</div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-widest text-muted mb-0.5">Hours</p>
                  <p className="text-[0.85rem] font-medium text-dark">12 PM – 11:30 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="section-tag">Message Us</div>
            <h2 className="font-display font-semibold text-dark mb-2" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
              Send a Message
            </h2>
            <p className="text-muted text-[0.92rem] mb-7 leading-relaxed">
              Have a special request or want to plan a celebration? Drop us a message — we'll get back to you on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-[0.72rem] font-semibold tracking-[0.1em] uppercase text-muted mb-2">Your Name *</label>
                <input type="text" placeholder="e.g. Rahul Sharma" required value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className={inputClass} />
              </div>
              <div>
                <label className="block text-[0.72rem] font-semibold tracking-[0.1em] uppercase text-muted mb-2">Phone Number</label>
                <input type="tel" placeholder="+91 98765 43210" value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className={inputClass} />
              </div>
              <div>
                <label className="block text-[0.72rem] font-semibold tracking-[0.1em] uppercase text-muted mb-2">Message *</label>
                <textarea rows={5} placeholder="Hi, I'd like to book a table for 4 on Saturday evening..." required
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  className={`${inputClass} resize-none`} />
              </div>

              {sent && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className="text-[0.85rem] text-primary bg-primary/8 border border-primary/20 rounded-xl px-4 py-3 flex items-center gap-2">
                  ✅ Sent via WhatsApp! We'll confirm your reservation shortly.
                </motion.div>
              )}

              <button type="submit"
                className="btn-whatsapp justify-center w-full text-[0.9rem]"
                style={{ boxShadow: '0 6px 24px rgba(37,211,102,0.3)' }}>
                💬 Send via WhatsApp
              </button>

              <p className="text-[0.72rem] text-muted text-center">
                This will open WhatsApp with your message pre-filled.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </>
  )
}
