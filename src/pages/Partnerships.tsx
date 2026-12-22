import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Handshake,
  Info,
  Laptop,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { motion } from 'framer-motion'
import PageHead from '../components/PageHead'
import CtaBand from '../components/CtaBand'
import ContactForm from '../components/ContactForm'

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

const OPPORTUNITIES = [
  ['Corporate Social Investment', 'Structured CSI partnerships aligned to your organisation’s social impact priorities.'],
  ['Programme Sponsorship', 'Sponsor a specific programme area or community initiative.'],
  ['Equipment & Technology Donations', 'Donate computers, devices or technology to support our programmes.'],
  ['Skills Development Partnerships', 'Collaborate on skills development initiatives that build capability.'],
  ['Community Outreach Partnerships', 'Partner on outreach activities in underserved communities.'],
  ['Youth Empowerment Initiatives', 'Support youth development, career awareness and pathways into opportunity.'],
]

const TIERS = [
  ['Programme Sponsor', 'From R50,000', 'Fund one 12-week digital literacy workshop for 20 learners.', '20 learners · 24 sessions'],
  ['Equipment Partner', 'In-kind donation', 'Donate 10 computers to establish one community computer lab.', '10 devices · 1 lab'],
  ['Skills Partner', 'Time / expertise', 'Provide 4 career guidance sessions to 50 youth.', '50 youth · 4 sessions'],
  ['Community Partner', 'Joint project', 'Co-deliver one community education initiative.', '1 initiative · 1 community'],
]

const partnerPlaceholders = [
  'Corporate CSI Partner',
  'Education Partner',
  'Technology Partner',
  'Community Partner',
  'Funding Partner',
  'Skills Partner',
]

const whyPartner = [
  {
    icon: CheckCircle2,
    title: 'Clear focus',
    desc: 'Our work is concentrated on education, digital inclusion, youth empowerment and community development.',
  },
  {
    icon: ShieldCheck,
    title: 'Registered NPO',
    desc: 'Registration number 339-713-NPO with the Department of Social Development.',
  },
  {
    icon: Users,
    title: 'Transparent reporting',
    desc: 'We report honestly and do not overstate outcomes. Verified data only.',
  },
  {
    icon: Handshake,
    title: 'Collaborative approach',
    desc: 'We work with partners to shape initiatives that are relevant and sustainable.',
  },
]

export default function Partnerships() {
  return (
    <>
      <PageHead
        eyebrow="Partnerships"
        title="A credible partner for corporate and institutional collaboration."
        lede="We work with corporate organisations, government departments, educational institutions and funding partners to create sustainable opportunities."
      />

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Partnership Opportunities</span>
            <h2>Where partners make a difference.</h2>
          </div>
          <div className="grid grid-3">
            {OPPORTUNITIES.map(([t, d], i) => (
              <motion.article
                key={t}
                className="card"
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.05 }}
              >
                <div className="card__icon">
                  <Building2 size={21} />
                </div>
                <h3>{t}</h3>
                <p>{d}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">What Your Investment Can Do</span>
            <h2>Concrete outcomes, not vague promises.</h2>
            <p className="lede">
              Below are indicative tiers. Figures are placeholders pending finalisation of
              programme budgets and will be confirmed in writing before any partnership begins.
            </p>
          </div>

          <div className="grid grid-4">
            {TIERS.map(([tier, amount, outcome, metric], i) => (
              <motion.article
                key={tier}
                className="card"
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.06 }}
              >
                <div className="card__icon">
                  <Laptop size={21} />
                </div>
                <div className="card__num">{tier}</div>
                <h3 style={{ fontSize: '1.25rem' }}>{amount}</h3>
                <p style={{ marginTop: '.7rem' }}>{outcome}</p>
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--color-line)',
                    fontSize: '.78rem',
                    fontWeight: 600,
                    letterSpacing: '.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold-600)',
                  }}
                >
                  {metric}
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            className="notice"
            style={{ marginTop: '2.5rem' }}
            {...fadeUp}
            transition={{ duration: 0.42 }}
          >
            <Info size={19} />
            <div>
              <strong>Placeholder figures.</strong> The amounts above are indicative only and will
              be confirmed once programme budgets are finalised. No financial commitments are
              implied until agreed in writing.
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="split">
            <motion.div {...fadeUp} transition={{ duration: 0.45 }}>
              <span className="eyebrow">Why Partner With Us</span>
              <h2>Focused, honest and accountable.</h2>
              <p className="lede">
                Partners want confidence that their contribution is used well and reported
                accurately. That is what we are building.
              </p>
            </motion.div>

            <motion.div
              style={{ display: 'grid', gap: '1rem' }}
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              {whyPartner.map((w, i) => {
                const Icon = w.icon
                return (
                  <motion.div
                    key={w.title}
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      alignItems: 'flex-start',
                      padding: '1rem 1.2rem',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      borderRadius: 6,
                    }}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 6,
                        display: 'grid',
                        placeItems: 'center',
                        background: 'rgba(212,168,67,0.16)',
                        color: 'var(--color-gold-400)',
                        flex: 'none',
                      }}
                    >
                      <Icon size={19} />
                    </div>
                    <div>
                      <strong style={{ color: '#fff', display: 'block' }}>{w.title}</strong>
                      <span style={{ color: '#a9bacb', fontSize: '.9rem' }}>{w.desc}</span>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">CSI / CSR Recognition</span>
            <h2>Aligned to corporate social investment priorities.</h2>
            <p className="lede">
              We work with corporate partners to structure partnerships that meet their CSI and
              CSR objectives, including skills development, education access and digital inclusion.
            </p>
          </div>

          <div className="grid grid-2">
            <motion.article
              className="card"
              {...fadeUp}
              transition={{ duration: 0.42 }}
            >
              <div className="card__icon">
                <ShieldCheck size={21} />
              </div>
              <h3>B-BBEE &amp; Socio-Economic Development</h3>
              <p>
                Skills development and socio-economic development contributions may qualify under
                your organisation’s B-BBEE scorecard. We do not make B-BBEE claims on your behalf
                — please confirm with your B-BBEE advisor.
              </p>
            </motion.article>

            <motion.article
              className="card"
              {...fadeUp}
              transition={{ duration: 0.42, delay: 0.07 }}
            >
              <div className="card__icon">
                <Info size={21} />
              </div>
              <h3>No PBO / 18A claims</h3>
              <p>
                We do not claim PBO status or Section 18A approval. Any partnership arrangement
                will be discussed openly and accurately, including the tax treatment of any
                contribution.
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Current Partners</span>
            <h2>Who we work with.</h2>
            <p className="lede">
              We are building our partner network. Partner logos and acknowledgements will appear
              here once confirmed and consented.
            </p>
          </div>

          <div className="grid grid-3">
            {partnerPlaceholders.map((label, i) => (
              <motion.div
                key={label}
                className="card"
                style={{ alignItems: 'center', textAlign: 'center' }}
                {...fadeUp}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    background: 'var(--color-gold-100)',
                    color: 'var(--color-gold-600)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    marginBottom: '1rem',
                    letterSpacing: '.05em',
                  }}
                >
                  {label
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 3)}
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: '.3rem' }}>{label}</h3>
                <p style={{ fontSize: '.82rem' }}>Placeholder — partner to be announced</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <motion.div {...fadeUp} transition={{ duration: 0.45 }}>
              <span className="eyebrow">Partnership Enquiry</span>
              <h2>Start a conversation.</h2>
              <p className="lede">
                Tell us about your organisation and what you would like to explore. We aim to
                respond within five working days with a proposal tailored to your CSI or CSR
                priorities.
              </p>
              <div className="notice" style={{ marginTop: '1.8rem' }}>
                <Info size={19} />
                <div>
                  <strong>No claims, no assumptions.</strong> We do not claim PBO status, Section
                  18A approval, tax exemption or accreditation. Any partnership arrangement will
                  be discussed openly and accurately.
                </div>
              </div>
              <div className="btn-row">
                <Link to="/reports" className="btn btn--outline">
                  Reports &amp; Governance <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.08 }}>
              <ContactForm variant="partnership" />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}