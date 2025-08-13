import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Spline from '@splinetool/react-spline'

gsap.registerPlugin(ScrollTrigger)

const SPLINE_SCENE_URL = 'https://prod.spline.design/6a3U1R1LBFx4sZSk/scene.splinecode'

function Hero() {
  const heroRef = useRef(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' })
      gsap.from('.hero-title span', { yPercent: 100, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.06, delay: 0.1 })
      gsap.from('.hero-cta', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.4 })

      gsap.to('.hero-parallax', {
        yPercent: -10,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className="hero" id="top">
      <div className="spline-wrap">
        <div className="spline-overlay" />
        <div className="spline-canvas hero-parallax">
          <Spline scene={SPLINE_SCENE_URL} onLoad={() => setIsLoaded(true)} />
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-kicker">Today’s Edition</div>
        <h1 className="hero-title" aria-label="Stories that move you">
          {"Stories that move you".split('').map((ch, i) => (
            <span key={i} className="hero-title-chunk">{ch === ' ' ? '\u00A0' : ch}</span>
          ))}
        </h1>
        <p className="hero-sub">Independent journalism, immersive visuals, and perspectives that matter.</p>
        <div className="hero-actions hero-cta">
          <a className="btn btn-primary" href="#featured">Read today’s paper</a>
          <a className="btn btn-ghost" href="#newsletter">Subscribe</a>
        </div>
        <div className="hero-status" role="status">
          {isLoaded ? 'Interactive 3D loaded' : 'Loading interactive scene…'}
        </div>
      </div>
    </section>
  )
}

export default Hero