function Marquee({ items = [] }) {
  const list = items.length ? items : [
    'Breaking: Markets rally on policy shift',
    'Exclusive: Interview with award-winning author',
    'Live: City Council approves new arts fund',
    'Update: Tech trends reshaping media in 2025',
    'Sports: Underdogs clinch dramatic playoff spot'
  ]

  return (
    <section className="marquee" aria-label="Breaking news ticker">
      <div className="marquee-track">
        {[...list, ...list].map((text, i) => (
          <span className="marquee-item" key={i}>{text}</span>
        ))}
      </div>
    </section>
  )
}

export default Marquee