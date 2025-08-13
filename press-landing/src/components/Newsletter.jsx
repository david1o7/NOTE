import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

function Newsletter() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.newsletter-box', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section className="newsletter" id="newsletter" ref={ref}>
      <div className="newsletter-box">
        <h2>Stay in the know</h2>
        <p>Weekly highlights, delivered to your inbox. No noise, just the stories that matter.</p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Your email address" aria-label="Email address" required />
          <button className="btn btn-primary" type="submit">Subscribe</button>
        </form>
        <small className="muted">By subscribing you agree to our Terms and Privacy Policy.</small>
      </div>
    </section>
  )
}

export default Newsletter