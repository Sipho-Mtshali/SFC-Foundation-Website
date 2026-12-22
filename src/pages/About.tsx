import { Info, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import PageHead from '../components/PageHead'
import Placeholder from '../components/Placeholder'
import CtaBand from '../components/CtaBand'

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

const board = [
  { role: 'Chairperson', focus: 'Governance & strategic oversight' },
  { role: 'Treasurer', focus: 'Financial oversight & reporting' },
  { role: 'Executive Director', focus: 'Programme delivery & operations' },
  { role: 'Independent Non-Executive', focus: 'Community & education expertise' },
]

export default function About() {
  return (
    <>
      <PageHead
        eyebrow="About Us"
        title="Who we are, and why we exist."
        lede="Skills for Change Foundation is an independent South African nonprofit organisation focused on education, skills development, youth empowerment and community development."
      />

      <section className="section">
        <div className="container">
          <div className="split">
            <motion.div {...fadeUp} transition={{ duration: 0.45 }}>
              <span className="eyebrow">Our Story</span>
              <h2>Created to remove barriers to opportunity.</h2>
              <p style={{ color: 'var(--color-muted)' }}>
                Skills for Change Foundation was established to support education, skills
                development, youth empowerment and community development. The foundation exists to
                address barriers to educational opportunities, digital skills and access to
                technology, particularly among young people and underserved communities.
              </p>
              <p style={{ color: 'var(--color-muted)' }}>
                We work through community-driven initiatives, digital inclusion programmes and
                meaningful partnerships that create sustainable opportunities for individuals and
                communities.
              </p>
              <div className="notice" style={{ marginTop: '1.8rem' }}>
                <Info size={19} />
                <div>
                  <strong>An independent organisation.</strong> Skills for Change Foundation is a
                  separate nonprofit organisation. It is not a private college, commercial
                  training provider or subsidiary of any other company.
                </div>
              </div>
            </motion.div>
            <motion.div
              className="split__media"
              {...fadeUp}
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
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80"
                  alt="Community learning"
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
          <div className="grid grid-2">
            <motion.article
              className="card"
              style={{ background: 'var(--color-navy-900)', borderColor: 'transparent' }}
              {...fadeUp}
              transition={{ duration: 0.45 }}
            >
              <div className="card__num" style={{ color: 'var(--color-gold-400)' }}>
                Vision
              </div>
              <h3 style={{ color: '#fff', fontSize: 'clamp(1.3rem, 2vw, 1.6rem)' }}>
                A society where everyone has access to education, skills and opportunities to build
                a better future.
              </h3>
            </motion.article>
            <motion.article
              className="card"
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.07 }}
            >
              <div className="card__num">Mission</div>
              <h3
                style={{
                  fontSize: 'clamp(1.15rem, 1.7vw, 1.35rem)',
                  lineHeight: 1.45,
                }}
              >
                To empower individuals and communities through accessible education, practical
                skills development, digital inclusion and meaningful partnerships that create
                sustainable opportunities.
              </h3>
            </motion.article>
          </div>

          <div style={{ marginTop: '3.5rem', maxWidth: '62ch' }}>
            <span className="eyebrow">Theory of Change</span>
            <h2>Access → Skills → Opportunity.</h2>
            <p className="lede">
              Our work follows a simple, defensible pathway. We lower barriers to participation,
              build practical capability, and connect that capability to real opportunities.
            </p>
          </div>

          <div className="grid grid-3" style={{ marginTop: '2.5rem' }}>
            <motion.article className="card" {...fadeUp} transition={{ duration: 0.45 }}>
              <div className="card__num">01 — Access</div>
              <h3>Lower the threshold</h3>
              <p>
                Digital literacy and community learning make education and technology reachable for
                people who have previously been excluded from it.
              </p>
            </motion.article>
            <motion.article
              className="card"
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.07 }}
            >
              <div className="card__num">02 — Skills</div>
              <h3>Build practical capability</h3>
              <p>
                ICT, coding and youth empowerment programmes develop capabilities that learners can
                apply in study, work and their communities.
              </p>
            </motion.article>
            <motion.article
              className="card"
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.14 }}
            >
              <div className="card__num">03 — Opportunity</div>
              <h3>Connect to pathways</h3>
              <p>
                Career awareness, mentorship and partnerships help learners convert capability into
                further education, employment and community leadership.
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split split--reverse">
            <motion.div
              className="split__media"
              {...fadeUp}
              transition={{ duration: 0.45 }}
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
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
                  alt="Organisational values"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.08 }}>
              <span className="eyebrow">Our Values</span>
              <h2>The principles that guide our work.</h2>
              <ul className="rule-list">
                <li>
                  <span className="k">01</span>
                  <span className="v">
                    <strong>Accessibility</strong>
                    <span>Opportunity should be within reach of everyone, regardless of circumstance.</span>
                  </span>
                </li>
                <li>
                  <span className="k">02</span>
                  <span className="v">
                    <strong>Integrity</strong>
                    <span>We communicate honestly and do not overstate our impact or credentials.</span>
                  </span>
                </li>
                <li>
                  <span className="k">03</span>
                  <span className="v">
                    <strong>Collaboration</strong>
                    <span>Meaningful change is achieved through partnership, not in isolation.</span>
                  </span>
                </li>
                <li>
                  <span className="k">04</span>
                  <span className="v">
                    <strong>Empowerment</strong>
                    <span>We build capability, not dependency.</span>
                  </span>
                </li>
                <li>
                  <span className="k">05</span>
                  <span className="v">
                    <strong>Accountability</strong>
                    <span>We are responsible to the communities we serve and to those who support us.</span>
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Our Objectives</span>
            <h2>What we are working towards.</h2>
          </div>
          <div className="grid grid-3">
            {[
              ['Accessible Education', 'Expand access to educational opportunities for young people and underserved communities.'],
              ['Digital Skills', 'Build computer literacy and digital skills that enable participation in the modern economy.'],
              ['Technology Exposure', 'Introduce young people to technology, coding and emerging fields.'],
              ['Youth Development', 'Support young people transitioning into further education and employment.'],
              ['Community Learning', 'Deliver community-based learning initiatives shaped by local needs.'],
              ['Partnerships', 'Build meaningful partnerships that create sustainable opportunities.'],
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

      <section className="section">
        <div className="container">
          <div className="split">
            <motion.div {...fadeUp} transition={{ duration: 0.45 }}>
              <span className="eyebrow">Board &amp; Leadership</span>
              <h2>Governed by an accountable board.</h2>
              <p className="lede">
                SFC Foundation is governed by a board responsible for strategy, financial oversight
                and compliance with its NPO mandate.
              </p>
              <div className="notice" style={{ marginTop: '1.8rem' }}>
                <Users size={19} />
                <div>
                  <strong>Profiles in preparation.</strong> Individual board and leadership profiles
                  will be published with consent. Until then, roles and responsibilities are shown
                  here.
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.08 }}>
              <ul className="rule-list">
                {board.map((b, i) => (
                  <li key={b.role}>
                    <span className="k">0{i + 1}</span>
                    <span className="v">
                      <strong>{b.role}</strong>
                      <span>
                        Board member profile to be published — {b.focus}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="split">
            <motion.div {...fadeUp} transition={{ duration: 0.45 }}>
              <span className="eyebrow">Registration &amp; Compliance</span>
              <h2>Our organisational details.</h2>
              <p className="lede">
                We communicate our registration status accurately and do not claim credentials we
                do not hold.
              </p>
              <ul className="rule-list">
                <li>
                  <span className="k">Name</span>
                  <span className="v">
                    <strong>Skills for Change Foundation</strong>
                    <span>Abbreviation: SFC Foundation</span>
                  </span>
                </li>
                <li>
                  <span className="k">Type</span>
                  <span className="v">
                    <strong>Nonprofit Organisation (NPO)</strong>
                    <span>Registered in South Africa</span>
                  </span>
                </li>
                <li>
                  <span className="k">NPO</span>
                  <span className="v">
                    <strong>339-713-NPO</strong>
                    <span>Department of Social Development (DSD)</span>
                  </span>
                </li>
                <li>
                  <span className="k">Sector</span>
                  <span className="v">
                    <strong>Education and Research</strong>
                    <span>Service category: Vocational and Technical Schools</span>
                  </span>
                </li>
                <li>
                  <span className="k">Year-End</span>
                  <span className="v">
                    <strong>June</strong>
                    <span>Financial year-end</span>
                  </span>
                </li>
              </ul>
            </motion.div>
            <motion.div
              className="split__media"
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <Placeholder label="Documentation / registration photograph" light />
            </motion.div>
          </div>

          <motion.div
            className="notice"
            style={{ marginTop: '3rem' }}
            {...fadeUp}
            transition={{ duration: 0.45 }}
          >
            <Info size={19} />
            <div>
              <strong>Important clarification.</strong> NPO registration does not automatically
              imply PBO approval, Section 18A approval, SARS tax exemption, SETA or QCTO
              accreditation, or accredited training provider status. Skills for Change Foundation
              makes no such claims unless supporting documentation has been verified and published.
            </div>
          </motion.div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}