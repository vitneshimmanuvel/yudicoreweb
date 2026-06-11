import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function CarouselBanner({ title, description, slides = [], parentPath = 'Home', parentUrl = '/' }) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) return
    const timer = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [slides.length])

  if (!slides || slides.length === 0) return null

  const handlePrev = (e) => {
    e.stopPropagation()
    setActiveIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1))
  }

  const handleNext = (e) => {
    e.stopPropagation()
    setActiveIndex((prevIndex) => (prevIndex + 1) % slides.length)
  }

  return (
    <div className="carousel-banner-wrapper" style={{
      position: 'relative',
      width: '100%',
      height: '420px',
      overflow: 'hidden',
      background: 'var(--color-dark-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderBottom: '1px solid var(--color-border)'
    }}>
      {/* Background Slideshow */}
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex
        return (
          <div 
            key={idx} 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              opacity: isActive ? 1 : 0,
              transition: 'opacity 0.8s ease-in-out',
              zIndex: isActive ? 1 : 0,
              pointerEvents: isActive ? 'auto' : 'none'
            }}
          >
            {/* Background Image with Dark Linear Gradient Overlay */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.75), rgba(15, 23, 42, 0.85)), url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }} />
          </div>
        )
      })}

      {/* Foreground Content (Overlaid permanently in center) */}
      <div className="container" style={{
        position: 'relative',
        zIndex: 5,
        textAlign: 'center',
        color: '#ffffff',
        padding: '0 var(--space-lg)',
        maxWidth: '850px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.85rem',
          color: 'var(--color-primary-light)',
          marginBottom: '1rem',
          fontWeight: '500',
          letterSpacing: '0.05em'
        }}>
          <Link to={parentUrl} style={{ color: 'var(--color-primary-light)', textDecoration: 'none' }}>{parentPath}</Link>
          <span>/</span>
          <span style={{ color: '#ffffff' }}>{title}</span>
        </div>
        
        <h1 style={{ 
          fontSize: '3rem', 
          fontWeight: '700', 
          marginBottom: '1rem', 
          color: '#ffffff', 
          letterSpacing: '-0.02em',
          textShadow: '0 2px 8px rgba(0,0,0,0.5)'
        }}>
          {title}
        </h1>
        
        <p style={{ 
          fontSize: '1.1rem', 
          lineHeight: '1.6', 
          color: '#cbd5e1', 
          margin: '0 auto',
          maxWidth: '700px',
          textShadow: '0 1px 4px rgba(0,0,0,0.5)'
        }}>
          {description}
        </p>
      </div>

      {/* Featured Caption Indicator in Bottom-Left Corner */}
      <div style={{
        position: 'absolute',
        bottom: '1.5rem',
        left: '2rem',
        zIndex: 5,
        color: '#ffffff',
        fontSize: '0.8rem',
        background: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(4px)',
        padding: '0.4rem 0.8rem',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid rgba(255,255,255,0.1)',
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-primary)', display: 'inline-block' }}></span>
        <span>Featured: <strong style={{ fontWeight: '600' }}>{slides[activeIndex]?.title}</strong></span>
      </div>

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button 
            onClick={handlePrev} 
            style={{
              position: 'absolute',
              top: '50%',
              left: '1.5rem',
              transform: 'translateY(-50%)',
              background: 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              cursor: 'pointer',
              zIndex: 6,
              transition: 'background var(--transition-fast)'
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--color-primary)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
            aria-label="Previous background"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={handleNext} 
            style={{
              position: 'absolute',
              top: '50%',
              right: '1.5rem',
              transform: 'translateY(-50%)',
              background: 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              cursor: 'pointer',
              zIndex: 6,
              transition: 'background var(--transition-fast)'
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--color-primary)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
            aria-label="Next background"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {/* Dots/Indicators (Bottom Center/Right) */}
      {slides.length > 1 && (
        <div style={{
          position: 'absolute',
          bottom: '1.5rem',
          right: '2rem',
          display: 'flex',
          gap: '0.4rem',
          zIndex: 6
        }}>
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: idx === activeIndex ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.35)',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'background var(--transition-fast)'
              }}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
