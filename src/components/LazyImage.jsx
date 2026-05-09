import { useRef, useState, useEffect } from 'react'

/**
 * LazyImage — only loads image when entering viewport.
 * Shows a blurred placeholder (tiny WebP) until full image loads.
 * Supports srcset for responsive sizes.
 */
export default function LazyImage({
  src,
  placeholder,
  alt,
  className = '',
  width,
  height,
  sizes,
  srcSet,
  style = {},
  onLoad,
}) {
  const imgRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [inView, setInView] = useState(false)

  // Intersection Observer — only load when near viewport
  useEffect(() => {
    const el = imgRef.current
    if (!el) return

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInView(true)
            observer.unobserve(el)
          }
        },
        { rootMargin: '200px 0px' } // preload 200px before visible
      )
      observer.observe(el)
      return () => observer.disconnect()
    } else {
      setInView(true) // fallback for old browsers
    }
  }, [])

  const handleLoad = () => {
    setLoaded(true)
    onLoad?.()
  }

  return (
    <div
      ref={imgRef}
      className={`relative overflow-hidden ${className}`}
      style={style}
    >
      {/* Blur placeholder — always visible until real image loads */}
      {placeholder && (
        <img
          src={placeholder}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-105"
          style={{
            filter: 'blur(12px)',
            transition: 'opacity 0.4s ease',
            opacity: loaded ? 0 : 1,
          }}
        />
      )}

      {/* Real image — loads only when in viewport */}
      {inView && (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          onLoad={handleLoad}
          className="w-full h-full object-cover"
          style={{
            transition: 'opacity 0.6s ease',
            opacity: loaded ? 1 : 0,
          }}
        />
      )}
    </div>
  )
}
