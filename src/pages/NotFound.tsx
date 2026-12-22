import { Link } from 'react-router-dom'
import { ArrowRight, Home, Search } from 'lucide-react'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <section className="section" style={{ paddingBlock: 'clamp(5rem, 12vw, 10rem)' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: 620 }}>
        <motion.span
          className="eyebrow"
          style={{ justifyContent: 'center' }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          Error 404
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          Page not found.
        </motion.h1>

        <motion.p
          className="lede"
          style={{ marginInline: 'auto' }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
        >
          The page you are looking for does not exist or may have moved. Try one of the links
          below.
        </motion.p>

        <motion.div
          className="btn-row"
          style={{ justifyContent: 'center' }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
        >
          <Link to="/" className="btn btn--primary">
            <Home size={15} /> Return Home
          </Link>
          <Link to="/programmes" className="btn btn--outline">
            <Search size={15} /> Explore Programmes
          </Link>
          <Link to="/contact" className="btn btn--outline">
            Contact Us <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}