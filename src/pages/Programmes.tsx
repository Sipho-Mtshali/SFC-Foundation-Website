import { Link } from 'react-router-dom'
import { ArrowRight, Info, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import PageHead from '../components/PageHead'
import CtaBand from '../components/CtaBand'
import ProgrammeIcon from '../components/ProgrammeIcon'
import { programmes } from '../data/programmes'

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

export default function Programmes() {
  return (
    <>
      <PageHead
        eyebrow="Our Programmes"
        title="Practical initiatives that build capability."
        lede="Our programme areas focus on accessible education, digital skills and youth empowerment — delivered in ways that respond to real community needs."
      />

      <section className="section">
        <div className="container">
          <motion.div
            className="notice"
            style={{ marginBottom: '3rem' }}
            {...fadeUp}
            transition={{ duration: 0.45 }}
          >
            <Info size={19} />
            <div>
              <strong>Programme status.</strong> Our programmes are delivered as workshops,
              non-accredited skills initiatives and community-based activities. We do not claim
              that these are accredited qualifications. Any future formally accredited programme
              would be clearly identified as such.
            </div>
          </motion.div>

          <div className="grid grid-2">
            {programmes.map((p, i) => (
              <motion.article
                key={p.slug}
                className="card card--link"
                style={{ padding: 0, overflow: 'hidden' }}
                {...fadeUp}
                transition={{ duration: 0.45, delay: i * 0.05 }}
              >
                <Link
                  to={`/programmes/${p.slug}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    color: 'inherit',
                  }}
                >
                  <div
                    style={{
                      aspectRatio: '16 / 9',
                      overflow: 'hidden',
                      position: 'relative',
                      background: 'var(--color-navy-900)',
                    }}
                  >
                    <img
                      src={
                        [
                          'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
                          'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
                          'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80',
                          'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
                          'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
                          'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
                        ][i % 6]
                      }
                      alt={`${p.title} programme placeholder`}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(180deg, rgba(12,31,51,0) 40%, rgba(12,31,51,0.55) 100%)',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        left: '1.2rem',
                        bottom: '1.2rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '.5rem',
                        background: 'rgba(255,255,255,.92)',
                        color: 'var(--color-navy-900)',
                        padding: '.35rem .7rem',
                        borderRadius: 999,
                        fontSize: '.7rem',
                        fontWeight: 700,
                        letterSpacing: '.13em',
                        textTransform: 'uppercase',
                      }}
                    >
                      <ProgrammeIcon name={p.icon} />
                      {p.title}
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '1.7rem 1.8rem 1.9rem',
                      display: 'flex',
                      flexDirection: 'column',
                      flex: 1,
                      gap: '.4rem',
                    }}
                  >
                    <h3 style={{ marginBottom: '.2rem' }}>{p.title}</h3>
                    <p style={{ color: 'var(--color-muted)' }}>{p.summary}</p>
                    <p
                      style={{
                        marginTop: '.6rem',
                        fontSize: '.85rem',
                        color: 'var(--color-navy-700)',
                        fontWeight: 600,
                      }}
                    >
                      After completion: {p.outcome}
                    </p>
                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: '1.2rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '.72rem',
                        fontWeight: 600,
                        letterSpacing: '.11em',
                        textTransform: 'uppercase',
                        color: 'var(--color-gold-600)',
                        borderTop: '1px solid var(--color-line)',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '.45rem' }}>
                        <Sparkles size={13} aria-hidden="true" />
                        {p.duration.split(',')[0]}
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '.5rem',
                          color: 'var(--color-navy-800)',
                        }}
                      >
                        View Programme <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="split">
            <motion.div {...fadeUp} transition={{ duration: 0.45 }}>
              <span className="eyebrow">How We Deliver</span>
              <h2>Accessible, practical and community-based.</h2>
              <p className="lede">
                Our programmes are designed to be delivered where people are, in formats that fit
                their circumstances, with an emphasis on practical participation.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.1 }}>
              <ul className="rule-list" style={{ borderColor: 'rgba(255,255,255,.14)' }}>
                <li>
                  <span className="k">01</span>
                  <span className="v">
                    <strong>Practical focus</strong>
                    <span>Learning is hands-on and applied, not purely theoretical.</span>
                  </span>
                </li>
                <li>
                  <span className="k">02</span>
                  <span className="v">
                    <strong>Accessible by design</strong>
                    <span>Programmes are designed for learners with limited prior exposure.</span>
                  </span>
                </li>
                <li>
                  <span className="k">03</span>
                  <span className="v">
                    <strong>Community-rooted</strong>
                    <span>Delivered in community venues and partner spaces.</span>
                  </span>
                </li>
                <li>
                  <span className="k">04</span>
                  <span className="v">
                    <strong>Partnership-enabled</strong>
                    <span>Delivered collaboratively with schools, organisations and businesses.</span>
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}