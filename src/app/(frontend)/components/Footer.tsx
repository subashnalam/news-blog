import Link from 'next/link'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-shell">
        <div className="footer-top">
          <Link href="/" className="footer-brand">
            NEWS<span className="gradient-text">BLOG</span>
          </Link>
          <p className="footer-tagline">
            Clear tech reporting for builders, founders, and curious minds.
          </p>
        </div>

        <div className="footer-grid">
          <div className="footer-column">
            <h3 className="footer-title">Sections</h3>
            <ul className="footer-list">
              <li><Link href="/">Home</Link></li>
              <li><span>Latest</span></li>
              <li><span>Startups</span></li>
              <li><span>AI</span></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Company</h3>
            <ul className="footer-list">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><span>Advertise</span></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Resources</h3>
            <ul className="footer-list">
              <li><span>Privacy</span></li>
              <li><span>Terms</span></li>
              <li><span>RSS</span></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Follow</h3>
            <div className="footer-socials">
              <a href="#" aria-label="Follow us on X" className="footer-social">X</a>
              <a href="#" aria-label="Follow us on LinkedIn" className="footer-social">in</a>
              <a href="#" aria-label="Follow us on GitHub" className="footer-social">GH</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright {year} NewsBlog. All rights reserved.</p>
          <p>Built with Next.js and Payload CMS.</p>
        </div>
      </div>
    </footer>
  )
}

