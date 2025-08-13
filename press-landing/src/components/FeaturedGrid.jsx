import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const demoArticles = [
  {
    title: 'Inside the newsroom of the future',
    tag: 'Feature',
    excerpt: 'How AI and human creativity are redefining storytelling.',
    image: 'https://images.unsplash.com/photo-1520975693413-564e0b0820f6?q=80&w=1400&auto=format&fit=crop'
  },
  {
    title: 'The art of attention',
    tag: 'Ideas',
    excerpt: 'Designing media for minds that move fast.',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1400&auto=format&fit=crop'
  },
  {
    title: 'City soundscapes',
    tag: 'Culture',
    excerpt: 'A sonic tour through streets at dawn.',
    image: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=1400&auto=format&fit=crop'
  },
  {
    title: 'Under the microscope',
    tag: 'Science',
    excerpt: 'Tiny worlds that change everything we know.',
    image: 'https://images.unsplash.com/photo-1559757175-08c8f4f95f1d?q=80&w=1400&auto=format&fit=crop'
  },
  {
    title: 'Routes and rituals',
    tag: 'Travel',
    excerpt: 'Journeys that transform the traveler.',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1400&auto=format&fit=crop'
  },
  {
    title: 'A chef’s notebook',
    tag: 'Food',
    excerpt: 'Recipes annotated with stories and memory.',
    image: 'https://images.unsplash.com/photo-1543332164-6e82f355bad1?q=80&w=1400&auto=format&fit=crop'
  }
]

function FeaturedGrid({ articles = demoArticles }) {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.featured-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%'
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="featured" id="featured" ref={sectionRef}>
      <div className="section-header">
        <h2>Today’s highlights</h2>
        <a className="link" href="#sections">View all sections →</a>
      </div>
      <div className="grid">
        {articles.map((a, i) => (
          <article className="featured-card" key={i}>
            <div className="media" style={{ backgroundImage: `url(${a.image})` }} />
            <div className="meta">
              <span className="tag">{a.tag}</span>
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default FeaturedGrid