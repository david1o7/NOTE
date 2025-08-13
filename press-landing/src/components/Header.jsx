import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

function Header() {
  const headerRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nav', {
        y: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      })
    }, headerRef)

    return () => ctx.revert()
  }, [])

  return (
    <header ref={headerRef} className="header">
      <nav className="nav">
        <div className="brand">The Daily Press</div>
        <ul className="nav-links">
          <li><a href="#top">Home</a></li>
          <li><a href="#sections">Sections</a></li>
          <li><a href="#opinion">Opinion</a></li>
          <li><a href="#about">About</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header