function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-inner">
        <div className="brand">The Daily Press</div>
        <div className="legal">© {new Date().getFullYear()} The Daily Press. All rights reserved.</div>
      </div>
    </footer>
  )
}

export default Footer