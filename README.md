# 🐟 Taste of Malvan — React Website

**Production-ready restaurant website** built with React + Vite, Tailwind CSS, Framer Motion, and React Router.

## 🛠 Tech Stack

| Tech | Purpose |
|------|---------|
| **React 18 + Vite** | Fast dev server, optimized builds |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Page/section animations, lightbox |
| **React Router v6** | Client-side routing |
| **React Lazy + Suspense** | Code splitting — each section loads on demand |
| **Intersection Observer API** | Scroll-triggered reveals (no library overhead) |
| **WebP images** | All images compressed to WebP (52–298 KB each) |
| **react-helmet-async** | SEO meta tags per page |

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → http://localhost:5173

# 3. Production build
npm run build

# 4. Preview production build
npm run preview
```

## 📁 Project Structure

```
taste-of-malvan/
├── public/
│   ├── images/          # WebP optimized images (all compressed)
│   │   ├── hero-bg.webp           (298 KB)
│   │   ├── dish-1..5.webp         (52–105 KB each)
│   │   ├── *-placeholder.webp     (tiny blur placeholders)
│   │   └── logo.webp / logo.png
│   └── food_menu.pdf    # Full menu PDF
├── src/
│   ├── components/
│   │   ├── HeroSection.jsx        ← Looping cooking video bg
│   │   ├── Navbar.jsx             ← Sticky, responsive
│   │   ├── AboutSection.jsx       ← Photo collage + stats
│   │   ├── FoodCategories.jsx     ← 5 cuisine cards with hover
│   │   ├── ServicesSection.jsx    ← 6 service cards
│   │   ├── GallerySection.jsx     ← Masonry + lightbox
│   │   ├── MenuModal.jsx          ← PDF viewer modal
│   │   ├── InstagramCTA.jsx       ← Instagram + CTA sections
│   │   ├── Footer.jsx
│   │   ├── FloatingButtons.jsx    ← WhatsApp + Call FABs
│   │   ├── LazyImage.jsx          ← Custom lazy image with blur-up
│   │   └── PageSkeleton.jsx       ← Loading skeleton UI
│   ├── hooks/
│   │   └── useScrollReveal.js     ← Intersection Observer hook
│   ├── pages/
│   │   ├── Home.jsx               ← All sections, lazy loaded
│   │   └── Contact.jsx            ← Maps + contact form
│   ├── main.jsx                   ← React.lazy routing entry
│   └── index.css                  ← Tailwind + custom CSS
└── index.html                     ← SEO meta tags + JSON-LD schema
```

## ⚡ Performance Features

- **Code splitting**: Every section is `React.lazy()` — initial JS bundle is tiny
- **Suspense skeletons**: Shimmer placeholders while sections load
- **Lazy images**: Only load when entering viewport (200px preload margin)
- **Blur-up placeholders**: Tiny 20×20px WebP blurred while full image loads
- **WebP format**: All images converted and compressed (avg 60–70% smaller)
- **Video deferred**: Hero video loads 300ms after paint, static image shown first
- **Framer Motion code-split**: Animation library loaded separately
- **Intersection Observer**: Native scroll reveal (no ScrollMagic/AOS overhead)

## 📞 Business Info

- **WhatsApp**: https://wa.me/919892906434
- **Instagram**: https://instagram.com/taste_of_malvan_powai
- **Location**: Powai, Mumbai, Maharashtra

## 🎥 Hero Video

The hero section uses free Pexels cooking videos (CC0 license):
- Primary: `videos.pexels.com/video-files/3190919/...`
- Fallback 1: `videos.pexels.com/video-files/3209828/...`
- Fallback 2: `videos.pexels.com/video-files/2792369/...`

The video fades in after load; a static WebP image shows first for instant LCP.

## 🌐 Deployment

Deploy to **Vercel** (recommended):
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or **Netlify** — just drag the `dist/` folder after `npm run build`.
