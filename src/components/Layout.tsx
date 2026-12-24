import { useEffect, useState, type FormEvent } from 'react'
import { ArrowRight, Mail, MapPin, Phone, Send } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { FacebookIcon, InstagramIcon, LinkedInIcon } from './SocialIcons'

const navigation = [
  { label: 'About', to: '/about' },
  { label: 'Programmes', to: '/programmes' },
  { label: 'Impact', to: '/impact' },
  { label: 'Reports', to: '/reports' },
  { label: 'News', to: '/news' },
  { label: 'Get Involved', to: '/get-involved' },
]

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {navigation.map(({ label, to }) => (
        <NavLink key={to} to={to} onClick={onNavigate}>
          {label}
        </NavLink>
      ))}
    </>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'sent'>('idle')
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault()
    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(newsletterEmail)) {
      return
    }
    setNewsletterStatus('sent')
    setNewsletterEmail('')
    setTimeout(() => setNewsletterStatus('idle'), 6000)
  }

  return (
    <>
      <ScrollToTop />

      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container header-inner">
          <Link className="brand" to="/" aria-label="Skills for Change Foundation home">
            <motion.div
              initial={{ rotate: -8, scale: 0.9 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
            >
              <Logo className="brand__mark" />
            </motion.div>
            <span className="brand__text">
              <span className="brand__name">Skills for Change</span>
              <span className="brand__sub">Foundation</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Main navigation">
            <NavigationLinks />
          </nav>

          <div className="header-actions">
            <Link className="btn btn--primary btn--header-donate" to="/get-involved">
              <span aria-hidden="true">♥</span> Donate
            </Link>
            <Link className="btn btn--primary" to="/contact">
              Contact Us <ArrowRight size={15} />
            </Link>
            <button
              className={`burger${menuOpen ? ' open' : ''}`}
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav open"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.26, ease: [0.22, 0.68, 0.24, 1] }}
            >
              <NavigationLinks onNavigate={closeMenu} />
              <Link className="btn btn--primary" to="/contact" onClick={closeMenu}>
                Contact Us <ArrowRight size={15} />
              </Link>
              <Link className="btn btn--gold" to="/get-involved" onClick={closeMenu}>
                ♥ Donate
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 0.68, 0.24, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link className="brand" to="/">
                <Logo className="brand__mark" />
                <span className="brand__text">
                  <span className="brand__name">Skills for Change</span>
                  <span className="brand__sub">Foundation</span>
                </span>
              </Link>
              <p>
                Supporting education, skills development and opportunity through
                community-driven initiatives across South Africa.
              </p>
              <div className="socials" aria-label="Social media">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                  <FacebookIcon width={16} height={16} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <LinkedInIcon width={16} height={16} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <InstagramIcon width={16} height={16} />
                </a>
              </div>
            </div>

            <div>
              <h4>Explore</h4>
              <ul className="footer-links">
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/programmes">Programmes</Link></li>
                <li><Link to="/impact">Our Impact</Link></li>
                <li><Link to="/reports">Reports &amp; Governance</Link></li>
                <li><Link to="/news">News &amp; Events</Link></li>
              </ul>
            </div>

            <div>
              <h4>Get Involved</h4>
              <ul className="footer-links">
                <li><Link to="/get-involved">Volunteer</Link></li>
                <li><Link to="/partnerships">Partner With Us</Link></li>
                <li><Link to="/get-involved">Donate</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4>Stay Connected</h4>
              <form className="newsletter" onSubmit={handleNewsletter}>
                <label htmlFor="newsletter-email" className="newsletter__label">
                  Get quarterly programme updates
                </label>
                <div className="newsletter__field">
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="you@example.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    aria-label="Email address for newsletter"
                  />
                  <button
                    type="submit"
                    className="newsletter__btn"
                    aria-label="Subscribe to newsletter"
                  >
                    <Send size={15} />
                  </button>
                </div>
                {newsletterStatus === 'sent' && (
                  <span className="newsletter__ok">Thank you. We’ll be in touch.</span>
                )}
                <span className="newsletter__note">
                  We process your data in line with POPIA. Read our{' '}
                  <Link to="/privacy">privacy notice</Link>.
                </span>
              </form>

              <ul className="footer-links footer-contact">
                <li>
                  <Mail size={14} aria-hidden="true" />
                  <a href="mailto:skillsforchangefoundation@gmail.com">skillsforchangefoundation@gmail.com</a>
                </li>
                <li>
                  <Phone size={14} aria-hidden="true" />
                  <a href="tel:+2776327488">+27 76 362 7488</a>
                </li>
                <li>
                  <MapPin size={14} aria-hidden="true" />
                  South Africa
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Skills for Change Foundation · Registered NPO 339-713-NPO
            </span>
            <span className="footer-bottom__links">
              <Link to="/privacy">Privacy &amp; POPIA</Link>
              <span aria-hidden="true">·</span>
              <span>Building skills. Creating opportunity.</span>
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}