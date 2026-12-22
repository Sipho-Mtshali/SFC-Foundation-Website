import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Info,
  Quote,
  TrendingUp,
  Users,
} from 'lucide-react'
import { motion } from 'framer-motion'
import PageHead from '../components/PageHead'
import CtaBand from '../components/CtaBand'
import { gallery } from '../data/news'

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

const outcomesTable = [
  {
    output: 'Digital literacy workshops delivered',
    outcome: 'Participants can use computers for online applications and everyday tasks',
    impact: 'Increased access to the digital economy',
  },
  {
    output: 'ICT & technology workshops delivered',
    outcome: 'Participants understand hardware, networks and troubleshooting',
    impact: 'Practical technology capability for study and work',
  },
  {
    output: 'Coding workshops delivered',
    outcome: 'Participants can build simple interactive projects',
    impact: 'Pathways into further IT study and careers',
  },
  {
    output: 'Youth empowerment sessions delivered',
    outcome: 'Participants can write a CV and prepare for interviews',
    impact: 'Smoother transition into education and employment',
  },
  {
    output: 'Community education initiatives delivered',
    outcome: 'Community members use new skills to support family learning',
    impact: 'Stronger community learning culture',
  },
]

const galleryImages = [
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
]

const caseStudies = [
  {
    need: 'First-time computer user, looking for work, unsure how to apply online.',
    did: 'Completed a six-week digital literacy workshop series.',
    change: 'Now independently applies for jobs online and helps siblings with schoolwork.',
    ask: 'Sponsor a workshop seat for R2,500.',
    tag: 'Learner story — placeholder',
  },
  {
    need: 'Unemployed youth, interested in technology but no prior exposure.',
    did: 'Joined an introductory coding workshop series.',
    change: 'Built a simple interactive web page and wants to study IT further.',
    ask: 'Sponsor a laptop for a coding learner.',
    tag: 'Learner story — placeholder',
  },
  {
    need: 'Community organisation wanting to support local learners.',
    did: 'Co-designed and co-delivered a community education initiative.',
    change: 'Community members now support learning within their families.',
    ask: 'Partner on a community education initiative.',
    tag: 'Community story — placeholder',
  },
]

export default function Impact() {
  return (
    <>
      <PageHead
        eyebrow="Our Impact"
        title="Transparent reporting, honestly communicated."
        lede="We are committed to reporting on our work accurately. Verified impact data will be published here as it becomes available."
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
              <strong>Verified data only.</strong> Skills for Change Foundation does not publish
              beneficiary numbers, statistics, partnerships or achievements until they have been
              verified. The figures below reflect current, honest status.
            </div>
          </motion.div>

          <div className="stats">
            <motion.div
              className="stat"
              {...fadeUp}
              transition={{ duration: 0.42 }}
            >
              <strong>—</strong>
              <span>Learners Reached</span>
              <em>First cohort enrolment in progress (expected 2026 Q2)</em>
            </motion.div>
            <motion.div
              className="stat"
              {...fadeUp}
              transition={{ duration: 0.42, delay: 0.07 }}
            >
              <strong>—</strong>
              <span>Community Initiatives</span>
              <em>2 pilot programmes under design (expected 2026 Q3)</em>
            </motion.div>
            <motion.div
              className="stat"
              {...fadeUp}
              transition={{ duration: 0.42, delay: 0.14 }}
            >
              <strong>—</strong>
              <span>Active Partnerships</span>
              <em>Partnership enquiries now open</em>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Outcomes Framework</span>
            <h2>Output → Outcome → Impact.</h2>
            <p className="lede">
              How each programme activity is designed to convert into measurable, meaningful
              change. Each row will carry verified numbers once data collection is complete.
            </p>
          </div>

          <div className="grid grid-1" style={{ display: 'grid', gap: '1rem' }}>
            {outcomesTable.map((row, i) => (
              <motion.article
                key={row.output}
                className="card"
                style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.1fr 1fr', gap: '1.5rem' }}
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.05 }}
              >
                <div>
                  <div className="card__num">Output</div>
                  <p style={{ color: 'var(--color-navy-900)', fontWeight: 600 }}>{row.output}</p>
                </div>
                <div>
                  <div className="card__num">Outcome</div>
                  <p>{row.outcome}</p>
                </div>
                <div>
                  <div className="card__num">Long-term impact</div>
                  <p>{row.impact}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Reporting Framework</span>
            <h2>When our data will be available.</h2>
          </div>
          <div className="grid grid-3">
            {[
              ['2026 Q1–Q2', 'Baseline data collection', 'Enrolment, attendance and programme reach baseline collection in progress.'],
              ['2026 Q4', 'Mid-term review', 'First internal review of programme delivery and learner outcomes.'],
              ['2027 Q1', 'First annual impact report', 'Public report with verified beneficiary numbers, outcomes and financials.'],
            ].map(([num, title, desc], i) => (
              <motion.article
                key={num}
                className="card"
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.07 }}
              >
                <div className="card__num">{num}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </motion.article>
            ))}
          </div>

          <div className="btn-row">
            <Link to="/reports" className="btn btn--outline">
              Reports &amp; Governance <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Success Stories</span>
            <h2>The change we are working towards.</h2>
            <p className="lede">
              Each story below follows a simple structure: the need, what we did, the change, and
              the ask. Placeholder stories are shown and will be replaced with verified case
              studies as our programmes launch.
            </p>
          </div>

          <div className="grid grid-3">
            {caseStudies.map((c, i) => (
              <motion.article
                key={c.need}
                className="card"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  borderColor: 'rgba(255,255,255,0.14)',
                }}
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.07 }}
              >
                <Quote
                  size={22}
                  style={{ color: 'var(--color-gold-400)' }}
                  aria-hidden="true"
                />
                <div
                  className="card__num"
                  style={{ color: 'var(--color-gold-400)', marginTop: '1rem' }}
                >
                  {c.tag}
                </div>
                <h3 style={{ color: '#fff' }}>{c.need}</h3>
                <p style={{ color: '#a9bacb', marginTop: '.4rem' }}>
                  <strong style={{ color: '#fff' }}>What we did:</strong> {c.did}
                </p>
                <p style={{ color: '#a9bacb' }}>
                  <strong style={{ color: '#fff' }}>The change:</strong> {c.change}
                </p>
                <p
                  style={{
                    color: 'var(--color-gold-400)',
                    fontWeight: 600,
                    marginTop: 'auto',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(255,255,255,.14)',
                  }}
                >
                  <TrendingUp size={14} style={{ verticalAlign: 'middle', marginRight: '.4rem' }} />
                  {c.ask}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Programme Highlights</span>
            <h2>Where our work takes place.</h2>
          </div>
          <div className="grid grid-3">
            {[
              ['Community Initiatives', 'Educational initiatives delivered in partnership with community organisations and local stakeholders.'],
              ['Educational Outreach', 'Outreach activities that connect learners with learning opportunities and support.'],
              ['Learner Participation', 'Practical participation in workshops and skills-building activities.'],
              ['Success Stories', 'Stories of learners and community members will be published once verified and consent is obtained.'],
              ['Photographic Evidence', 'Programme photography will be published here once available and consented to.'],
              ['Annual Reporting', 'Annual impact reporting will be published as our reporting framework is implemented.'],
            ].map(([t, d], i) => (
              <motion.article
                key={t}
                className="card"
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.05 }}
              >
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
            <span className="eyebrow">Photo Gallery</span>
            <h2>Moments from our work.</h2>
            <p className="lede">
              Photographs will be published here once available with consent. Stock imagery is
              never presented as representing real beneficiaries or events.
            </p>
          </div>

          <div className="grid grid-3">
            {gallery.slice(0, 9).map((item, i) => (
              <motion.figure
                key={item.id}
                style={{ margin: 0 }}
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.04 }}
              >
                <div
                  style={{
                    position: 'relative',
                    aspectRatio: '4 / 3',
                    overflow: 'hidden',
                    borderRadius: 6,
                    boxShadow: '0 12px 30px -18px rgba(12,31,51,.4)',
                  }}
                >
                  <img
                    src={galleryImages[i % galleryImages.length]}
                    alt={item.caption}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  <figcaption
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: 0,
                      padding: '.9rem 1rem',
                      background:
                        'linear-gradient(180deg, rgba(12,31,51,0) 0%, rgba(12,31,51,0.85) 100%)',
                      color: '#fff',
                      fontSize: '.78rem',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '.5rem',
                    }}
                  >
                    <CheckCircle2 size={13} style={{ color: 'var(--color-gold-400)' }} />
                    {item.caption}
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </div>

          <div className="btn-row">
            <Link to="/news" className="btn btn--outline">
              News &amp; Events <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <motion.div {...fadeUp} transition={{ duration: 0.45 }}>
              <span className="eyebrow">Annual Reporting</span>
              <h2>Reports published as they are verified.</h2>
              <p className="lede">
                Our first annual impact report is expected in 2027 Q1. Until then, reporting
                framework and compliance details are available on the Reports page.
              </p>
              <div className="btn-row">
                <Link to="/reports" className="btn btn--primary">
                  <FileText size={15} /> Reports &amp; Governance
                </Link>
                <Link to="/contact" className="btn btn--outline">
                  <Download size={15} /> Request documents
                </Link>
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.08 }}>
              <div className="card" style={{ padding: '2.2rem' }}>
                <div className="card__icon">
                  <Users size={21} />
                </div>
                <h3>Consent and dignity</h3>
                <p>
                  No photographs, stories or outcomes of real beneficiaries will be published
                  without informed consent. Placeholders and stock imagery are always clearly
                  labelled.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}