import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Globe,
  GraduationCap,
  Handshake,
  Home as HomeIcon,
  Quote,
  Sparkles,
  Users,
} from 'lucide-react'
import { motion } from 'framer-motion'
import CtaBand from '../components/CtaBand'
import ProgrammeIcon from '../components/ProgrammeIcon'
import { programmes } from '../data/programmes'
import { testimonials } from '../data/news'

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

const focusAreas = [
  {
    icon: GraduationCap,
    title: 'Education & Skills Development',
    desc: 'Accessible educational opportunities, computer literacy, introductory programming and practical technology workshops.',
  },
  {
    icon: Globe,
    title: 'Digital Inclusion & Technology',
    desc: 'Promoting access to digital knowledge and introducing young people to technology and emerging fields.',
  },
  {
    icon: Users,
    title: 'Youth Empowerment',
    desc: 'Skills-building, career awareness and support for young people transitioning into further education and employment.',
  },
  {
    icon: HomeIcon,
    title: 'Community Development',
    desc: 'Community educational initiatives, outreach programmes and collaborative projects in underserved communities.',
  },
  {
    icon: Handshake,
    title: 'Partnerships & Collaboration',
    desc: 'Corporate social investment, educational partnerships, sponsorships and collaboration with schools and institutions.',
  },
]

const theory = [
  {
    n: '01',
    title: 'Access',
    desc: 'Digital literacy and community learning lower the barrier to education and technology.',
  },
  {
    n: '02',
    title: 'Skills',
    desc: 'ICT, coding and youth programmes build practical capability for study and work.',
  },
  {
    n: '03',
    title: 'Opportunity',
    desc: 'Career awareness, mentorship and partnerships convert capability into real pathways.',
  },
]

const partnerPlaceholders = [
  'Corporate CSI Partner',
  'Education Partner',
  'Technology Partner',
  'Community Partner',
  'Funding Partner',
  'Skills Partner',
]

const statCard = {
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid rgba(255,255,255,0.18)',
  borderRadius: 6,
  padding: '1.2rem 1.4rem',
  backdropFilter: 'blur(8px)',
} as const

export default function Home() {
  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(12,31,51,0.94) 0%, rgba(12,31,51,0.80) 45%, rgba(12,31,51,0.42) 100%)',
            zIndex: 1,
          }}
        />

        <div className="container">
          <div className="hero-grid">
            <div>
              <motion.div
                className="hero__rule"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 64, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              />
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
              >
                Empowering People.
                <br />
                Transforming Communities.
                <br />
                <em>Creating Opportunities.</em>
              </motion.h1>
              <motion.p
                className="lede"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3 }}
              >
                We believe that access to education, skills and opportunities can transform lives.
                Through community-driven initiatives, digital inclusion and meaningful
                partnerships, Skills for Change Foundation works towards a more empowered and
                inclusive society.
              </motion.p>
              <motion.p
                className="lede"
                style={{
                  marginTop: '1.2rem',
                  color: '#e3bf6a',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '.55rem',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.45 }}
              >
                <Sparkles size={14} aria-hidden="true" />
                First digital skills workshops launch in 2026 — partnership enquiries are now open.
              </motion.p>
              <motion.div
                className="btn-row"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
              >
                <Link to="/partnerships" className="btn btn--gold">
                  Partner With Us <ArrowRight size={15} />
                </Link>
                <Link to="/get-involved" className="btn btn--ghost">
                  ♥ Support Our Mission
                </Link>
              </motion.div>
            </div>

            <motion.div
              className="hero__media"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div style={statCard}>
                  <strong
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      color: '#fff',
                      display: 'block',
                      lineHeight: 1,
                    }}
                  >
                    339-713-NPO
                  </strong>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '.35rem',
                      fontSize: '.72rem',
                      fontWeight: 600,
                      letterSpacing: '.12em',
                      textTransform: 'uppercase',
                      color: 'var(--color-gold-400)',
                    }}
                  >
                    Registered Nonprofit
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={statCard}>
                    <strong
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '2rem',
                        color: '#fff',
                        display: 'block',
                        lineHeight: 1,
                      }}
                    >
                      6
                    </strong>
                    <span
                      style={{
                        display: 'block',
                        marginTop: '.35rem',
                        fontSize: '.7rem',
                        fontWeight: 600,
                        letterSpacing: '.12em',
                        textTransform: 'uppercase',
                        color: '#8fa3b8',
                      }}
                    >
                      Programme areas
                    </span>
                  </div>
                  <div style={statCard}>
                    <strong
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '2rem',
                        color: '#fff',
                        display: 'block',
                        lineHeight: 1,
                      }}
                    >
                      2026
                    </strong>
                    <span
                      style={{
                        display: 'block',
                        marginTop: '.35rem',
                        fontSize: '.7rem',
                        fontWeight: 600,
                        letterSpacing: '.12em',
                        textTransform: 'uppercase',
                        color: '#8fa3b8',
                      }}
                    >
                      First cohorts
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="strip">
        <div className="container">
          <div className="strip-grid">
            <div className="strip-item">
              <strong>Registered NPO</strong>
              <span>339-713-NPO</span>
            </div>
            <div className="strip-item">
              <strong>Department of Social Development</strong>
              <span>Registration Authority</span>
            </div>
            <div className="strip-item">
              <strong>Education &amp; Research</strong>
              <span>Sector</span>
            </div>
            <div className="strip-item">
              <strong>South Africa</strong>
              <span>Operating Region</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
              <span className="eyebrow">Who We Are</span>
              <h2>An independent nonprofit organisation focused on social impact.</h2>
              <p className="lede">
                Skills for Change Foundation exists to support education, skills development,
                youth empowerment and community development.
              </p>
              <p style={{ marginTop: '1.4rem', color: 'var(--color-muted)' }}>
                We aim to address barriers to educational opportunities, digital skills and access
                to technology — particularly among young people and underserved communities. Our
                work is built on the belief that opportunity should not be determined by
                circumstance.
              </p>
              <div className="btn-row">
                <Link to="/about" className="btn btn--outline">
                  Learn About Us <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="split__media"
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.1 }}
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
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80"
                  alt="Community learning session"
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
          <div style={{ maxWidth: '56ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Our Focus Areas</span>
            <h2>Five areas where we concentrate our effort.</h2>
            <p className="lede">
              Our work is structured around the areas where we believe education and opportunity
              can create the most meaningful and lasting change.
            </p>
          </div>
          <div className="grid grid-3">
            {focusAreas.map((f, i) => {
              const Icon = f.icon
              return (
                <motion.article
                  key={f.title}
                  className="card"
                  {...fadeUp}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                >
                  <div className="card__icon">
                    <Icon size={21} />
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '56ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Theory of Change</span>
            <h2>Access → Skills → Opportunity.</h2>
            <p className="lede">
              Our work follows a simple, defensible pathway. We lower barriers to participation,
              build practical capability, and connect that capability to real opportunities.
            </p>
          </div>
          <div className="grid grid-3">
            {theory.map((t, i) => (
              <motion.article
                key={t.n}
                className="card"
                {...fadeUp}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              >
                <div className="card__num">{t.n}</div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '56ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Featured Programmes</span>
            <h2>Practical initiatives that build capability.</h2>
            <p className="lede">
              Our programmes are designed to be accessible, practical and relevant to the
              realities of the communities we serve.
            </p>
          </div>
          <div className="grid grid-3">
            {programmes.slice(0, 3).map((p, i) => (
              <motion.article
                key={p.slug}
                className="card card--link"
                {...fadeUp}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <Link
                  to={`/programmes/${p.slug}`}
                  style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                >
                  <div className="card__icon">
                    <ProgrammeIcon name={p.icon} />
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <p
                    style={{
                      marginTop: '.9rem',
                      fontSize: '.85rem',
                      color: 'var(--color-navy-700)',
                      fontWeight: 600,
                    }}
                  >
                    After completion: {p.outcome}
                  </p>
                  <div className="card__more">
                    Explore Programme <ArrowRight size={14} />
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
          <div className="btn-row">
            <Link to="/programmes" className="btn btn--outline">
              View All Programmes <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Our Impact</span>
            <h2>Transparent reporting, honestly communicated.</h2>
            <p className="lede">
              We are committed to reporting on our work accurately. Baseline data collection is in
              progress — verified impact data will be published here as it becomes available.
            </p>
          </div>
          <div className="stats">
            <div className="stat">
              <strong>—</strong>
              <span>Learners Reached</span>
              <em>First cohort enrolment in progress (expected 2026 Q2)</em>
            </div>
            <div className="stat">
              <strong>—</strong>
              <span>Community Initiatives</span>
              <em>2 pilot programmes under design (expected 2026 Q3)</em>
            </div>
            <div className="stat">
              <strong>—</strong>
              <span>Active Partnerships</span>
              <em>Partnership enquiries now open</em>
            </div>
          </div>
          <div className="notice notice--dark" style={{ marginTop: '2.5rem' }}>
            <div>
              <strong>A note on our reporting.</strong> We do not publish beneficiary numbers,
              statistics or outcomes until they have been independently verified. This page will
              be updated as our monitoring and evaluation framework is implemented.
            </div>
          </div>
          <div className="btn-row">
            <Link to="/impact" className="btn btn--ghost">
              Read About Our Impact <ArrowRight size={15} />
            </Link>
            <Link to="/reports" className="btn btn--ghost">
              Reports &amp; Governance <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '56ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Voices</span>
            <h2>What participants and partners say.</h2>
            <p className="lede">
              Real stories from our community. Placeholder quotes are shown below and will be
              replaced with verified testimonials as our programmes launch.
            </p>
          </div>
          <div className="grid grid-3">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.name + i}
                className="card"
                style={{ margin: 0 }}
                {...fadeUp}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              >
                <Quote size={22} style={{ color: 'var(--color-gold-500)' }} aria-hidden="true" />
                <blockquote
                  style={{
                    margin: '1.2rem 0 1.4rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.05rem',
                    lineHeight: 1.5,
                    color: 'var(--color-navy-900)',
                  }}
                >
                  “{t.quote}”
                </blockquote>
                <figcaption style={{ marginTop: 'auto' }}>
                  <strong style={{ display: 'block', color: 'var(--color-navy-900)' }}>
                    {t.name}
                  </strong>
                  <span style={{ fontSize: '.82rem', color: 'var(--color-muted)' }}>
                    {t.detail}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '56ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Partners &amp; Funders</span>
            <h2>Who we work with.</h2>
            <p className="lede">
              We are building our partner network. Partner logos and funder acknowledgements will
              appear here once confirmed.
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
          <div className="btn-row">
            <Link to="/partnerships" className="btn btn--outline">
              Become a Partner <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split split--reverse">
            <motion.div className="split__media" {...fadeUp} transition={{ duration: 0.5 }}>
              <div
                style={{
                  aspectRatio: '5 / 4',
                  borderRadius: 6,
                  overflow: 'hidden',
                  boxShadow: '0 24px 60px -30px rgba(12,31,51,.55)',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
                  alt="Volunteers and community members collaborating"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <span className="eyebrow">Why Work With Us</span>
              <h2>A credible, focused partner for social impact.</h2>
              <ul className="rule-list">
                <li>
                  <span className="k">01</span>
                  <span className="v">
                    <strong>Registered and accountable</strong>
                    <span>
                      We are a registered nonprofit organisation, governed and accountable to our
                      mandate.
                    </span>
                  </span>
                </li>
                <li>
                  <span className="k">02</span>
                  <span className="v">
                    <strong>Focused on real barriers</strong>
                    <span>
                      Our work targets the specific barriers that limit access to education, skills
                      and technology.
                    </span>
                  </span>
                </li>
                <li>
                  <span className="k">03</span>
                  <span className="v">
                    <strong>Community-driven</strong>
                    <span>
                      Initiatives are developed with communities, so that they are relevant and
                      sustainable.
                    </span>
                  </span>
                </li>
                <li>
                  <span className="k">04</span>
                  <span className="v">
                    <strong>Honest communication</strong>
                    <span>
                      We do not overstate our claims. What we report is verified and transparent.
                    </span>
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