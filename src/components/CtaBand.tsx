import { Link } from 'react-router-dom'
import { ArrowRight, Handshake, Heart, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function CtaBand() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          className="cta-band"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="cta-band__inner">
            <div>
              <span className="eyebrow">
                <Sparkles size={13} style={{ marginRight: '.35rem' }} />
                Work With Us
              </span>
              <h2>Partner with a foundation focused on real, measurable change.</h2>
              <p className="lede">
                Whether through corporate social investment, programme sponsorship, equipment
                donations or skills development partnerships, there is a meaningful way for your
                organisation to contribute.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1.5rem',
                  marginTop: '1.8rem',
                  paddingTop: '1.4rem',
                  borderTop: '1px solid rgba(255,255,255,.14)',
                  fontSize: '.78rem',
                  color: '#a9bacb',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem' }}>
                  <Handshake size={14} style={{ color: 'var(--color-gold-400)' }} />
                  Respond within 5 working days
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem' }}>
                  <Heart size={14} style={{ color: 'var(--color-gold-400)' }} />
                  Registered NPO 339-713-NPO
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
              <Link to="/partnerships" className="btn btn--gold">
                Partner With Us <ArrowRight size={15} />
              </Link>
              <Link to="/get-involved" className="btn btn--ghost">
                ♥ Support Our Mission
              </Link>
              <Link to="/reports" className="btn btn--ghost">
                Reports &amp; Governance <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}