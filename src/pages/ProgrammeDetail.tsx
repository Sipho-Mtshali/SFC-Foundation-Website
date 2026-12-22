import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Calendar, Check, Clock, Info, MapPin, UserCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import ProgrammeIcon from '../components/ProgrammeIcon'
import { programmes } from '../data/programmes'

export default function ProgrammeDetail() {
  const { slug } = useParams()
  const p = programmes.find((x) => x.slug === slug)

  if (!p) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 620, textAlign: 'center' }}>
          <h1>Programme not found.</h1>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <Link to="/programmes" className="btn btn--primary">
              Back to Programmes
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="detail-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/programmes">Programmes</Link>
            <span>/</span>
            {p.title}
          </div>
          <motion.div
            className="card__icon"
            style={{
              background: 'rgba(212,168,67,.16)',
              color: 'var(--color-gold-400)',
              marginBottom: '1.6rem',
            }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ProgrammeIcon name={p.icon} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            {p.title}
          </motion.h1>
          <motion.p
            className="lede"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            {p.tagline}
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <span className="eyebrow">Overview</span>
              <h2>{p.summary}</h2>
              <p style={{ color: 'var(--color-muted)', marginTop: '1.4rem' }}>{p.intro}</p>
              {p.body.map((t) => (
                <p key={t} style={{ color: 'var(--color-muted)' }}>
                  {t}
                </p>
              ))}
              <div className="notice" style={{ marginTop: '1.8rem' }}>
                <Info size={19} />
                <div>
                  <strong>After completion:</strong> {p.outcome}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="split__media"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <div
                style={{
                  aspectRatio: '5 / 4',
                  borderRadius: 6,
                  overflow: 'hidden',
                  boxShadow: '0 24px 60px -30px rgba(12,31,51,.55)',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80"
                  alt={`${p.title} — programme photograph placeholder`}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '2.5rem' }}>
            <span className="eyebrow">Practical Information</span>
            <h2>Who it is for, when it runs, where it happens.</h2>
          </div>

          <div className="grid grid-4">
            <motion.article
              className="card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="card__icon">
                <UserCheck size={21} />
              </div>
              <div className="card__num">Who it is for</div>
              <h3 style={{ fontSize: '1.05rem' }}>Eligibility</h3>
              <p style={{ fontSize: '.88rem' }}>{p.eligibility}</p>
            </motion.article>

            <motion.article
              className="card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.06 }}
            >
              <div className="card__icon">
                <Clock size={21} />
              </div>
              <div className="card__num">Duration</div>
              <h3 style={{ fontSize: '1.05rem' }}>Schedule</h3>
              <p style={{ fontSize: '.88rem' }}>{p.duration}</p>
            </motion.article>

            <motion.article
              className="card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.12 }}
            >
              <div className="card__icon">
                <MapPin size={21} />
              </div>
              <div className="card__num">Location</div>
              <h3 style={{ fontSize: '1.05rem' }}>Venue</h3>
              <p style={{ fontSize: '.88rem' }}>{p.location}</p>
            </motion.article>

            <motion.article
              className="card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.18 }}
            >
              <div className="card__icon">
                <Calendar size={21} />
              </div>
              <div className="card__num">How to apply</div>
              <h3 style={{ fontSize: '1.05rem' }}>Enrolment</h3>
              <p style={{ fontSize: '.88rem' }}>{p.howToApply}</p>
            </motion.article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <span className="eyebrow">What's Covered</span>
              <h2>Areas of focus.</h2>
              <ul className="check-list">
                {p.covers.map((c) => (
                  <li key={c}>
                    <Check size={17} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <div className="card" style={{ padding: '2.2rem' }}>
                <h3>Format</h3>
                <p style={{ marginTop: '.8rem' }}>{p.format}</p>
              </div>
              <div className="notice" style={{ marginTop: '1.5rem' }}>
                <Info size={19} />
                <div>
                  <strong>Accreditation status.</strong> {p.disclaimer}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band__inner">
              <div>
                <span className="eyebrow">Get Involved</span>
                <h2>Help us bring this programme to more people.</h2>
                <p className="lede">
                  Programme sponsorship, equipment donations and volunteer support all make a
                  direct difference to what we are able to deliver.
                </p>
              </div>
              <div className="btn-row" style={{ marginTop: 0 }}>
                <Link to="/get-involved" className="btn btn--gold">
                  Support This Programme <ArrowRight size={15} />
                </Link>
                <Link to="/partnerships" className="btn btn--ghost">
                  Partner With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}