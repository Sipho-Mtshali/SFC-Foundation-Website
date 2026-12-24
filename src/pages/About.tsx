import { useState } from 'react'
import {
  Calendar,
  Download,
  ExternalLink,
  FileCheck,
  Info,
  MapPin,
  ShieldCheck,
  Users,
  X,
  ZoomIn,
} from 'lucide-react'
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
  {
    name: 'Sipho Mtshali',
    role: 'Chairperson',
    focus: 'Board leadership, governance & strategic oversight',
  },
  {
    name: 'Thandeka Nkosi',
    role: 'Director',
    focus: 'Programme oversight & community partnerships',
  },
  {
    name: 'Anita Ndevu',
    role: 'Secretary',
    focus: 'Administration, records & NPO compliance',
  },
]

export default function About() {
  const [showCert, setShowCert] = useState(false)
  const [certError, setCertError] = useState(false)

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
                development, youth empowerment and community development. The foundation exists
                to address barriers to educational opportunities, digital skills and access to
                technology, particularly among young people and underserved communities.
              </p>
              <p style={{ color: 'var(--color-muted)' }}>
                We work through community-driven initiatives, digital inclusion programmes and
                meaningful partnerships that create sustainable opportunities for individuals
                and communities.
              </p>
              <div className="notice" style={{ marginTop: '1.8rem' }}>
                <Info size={19} />
                <div>
                  <strong>An independent organisation.</strong> Skills for Change Foundation is
                  a registered nonprofit organisation (NPO 339-713-NPO). It is not a private
                  college, commercial training provider or subsidiary of any other company.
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
                A society where everyone has access to education, skills and opportunities to
                build a better future.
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
                Digital literacy and community learning make education and technology reachable
                for people who have previously been excluded from it.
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
                ICT, coding and youth empowerment programmes develop capabilities that learners
                can apply in study, work and their communities.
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
                Career awareness, mentorship and partnerships help learners convert capability
                into further education, employment and community leadership.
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
                    <span>
                      Opportunity should be within reach of everyone, regardless of circumstance.
                    </span>
                  </span>
                </li>
                <li>
                  <span className="k">02</span>
                  <span className="v">
                    <strong>Integrity</strong>
                    <span>
                      We communicate honestly and do not overstate our impact or credentials.
                    </span>
                  </span>
                </li>
                <li>
                  <span className="k">03</span>
                  <span className="v">
                    <strong>Collaboration</strong>
                    <span>
                      Meaningful change is achieved through partnership, not in isolation.
                    </span>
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
                    <span>
                      We are responsible to the communities we serve and to those who support
                      us.
                    </span>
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
              [
                'Accessible Education',
                'Expand access to educational opportunities for young people and underserved communities.',
              ],
              [
                'Digital Skills',
                'Build computer literacy and digital skills that enable participation in the modern economy.',
              ],
              [
                'Technology Exposure',
                'Introduce young people to technology, coding and emerging fields.',
              ],
              [
                'Youth Development',
                'Support young people transitioning into further education and employment.',
              ],
              [
                'Community Learning',
                'Deliver community-based learning initiatives shaped by local needs.',
              ],
              [
                'Partnerships',
                'Build meaningful partnerships that create sustainable opportunities.',
              ],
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
              <h2>Registered office bearers.</h2>
              <p className="lede">
                Skills for Change Foundation is a membership-based nonprofit organisation
                governed by its registered office bearers as listed with the Department of Social
                Development.
              </p>

              <div className="notice" style={{ marginTop: '1.8rem' }}>
                <Users size={19} />
                <div>
                  <strong>Governing structure.</strong> Office bearers serve a three-year term
                  and may stand for re-election at the Annual General Meeting, in line with the
                  registered constitution.
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.08 }}>
              <ul className="rule-list">
                {board.map((b, i) => (
                  <li key={b.name}>
                    <span className="k">0{i + 1}</span>
                    <span className="v">
                      <strong>
                        {b.name} — {b.role}
                      </strong>
                      <span>{b.focus}</span>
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
              <h2>Our verified organisational details.</h2>
              <p className="lede">
                Registered with the Department of Social Development in terms of the Nonprofit
                Organisations Act, 1997 (Act 71 of 1997).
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
                    <strong>Nonprofit Organisation (Membership Organisation)</strong>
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
                  <span className="k">Registered</span>
                  <span className="v">
                    <strong>15 December 2026</strong>
                    <span>Date entered into the NPO register</span>
                  </span>
                </li>
                <li>
                  <span className="k">Address</span>
                  <span className="v">
                    <strong>33 Maud Mfusi Street, Durban Central, Durban, South Africa</strong>
                    <span>Registered correspondence address</span>
                  </span>
                </li>
                <li>
                  <span className="k">Sector</span>
                  <span className="v">
                    <strong>Education and Research</strong>
                    <span>
                      Objective: Other Education · Service: Vocational and Technical Schools
                    </span>
                  </span>
                </li>
                <li>
                  <span className="k">Year-End</span>
                  <span className="v">
                    <strong>June</strong>
                    <span>Annual reports due within 9 months after year-end</span>
                  </span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              className="split__media"
              {...fadeUp}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              {!certError ? (
                <div
                  style={{
                    position: 'relative',
                    aspectRatio: '4 / 5',
                    borderRadius: 8,
                    overflow: 'hidden',
                    border: '1px solid var(--color-line)',
                    background: '#fff',
                    boxShadow: '0 24px 60px -30px rgba(12,31,51,.45)',
                    cursor: 'zoom-in',
                  }}
                  onClick={() => setShowCert(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setShowCert(true)
                  }}
                  aria-label="View NPO Registration Certificate"
                >
                  <img
                    src="/certificate.png"
                    alt="NPO Registration Certificate — Skills for Change Foundation (339-713-NPO)"
                    onError={() => setCertError(true)}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block',
                      background: '#fff',
                      padding: '.75rem',
                    }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      left: '1rem',
                      right: '1rem',
                      bottom: '1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '.6rem',
                      padding: '.65rem .85rem',
                      borderRadius: 6,
                      background: 'rgba(12, 31, 51, 0.86)',
                      color: '#fff',
                      fontSize: '.74rem',
                      fontWeight: 600,
                      backdropFilter: 'blur(6px)',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '.45rem' }}>
                      <ZoomIn size={14} style={{ color: 'var(--color-gold-400)' }} />
                      NPO 339-713-NPO · Official Certificate
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '.35rem',
                        color: 'var(--color-gold-400)',
                      }}
                    >
                      Click to enlarge
                    </span>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                  <div
                    style={{
                      position: 'relative',
                      aspectRatio: '4 / 5',
                      borderRadius: 8,
                      border: '2px solid var(--color-gold-500)',
                      background:
                        'linear-gradient(145deg, #ffffff 0%, #f7f5ef 55%, #efe9dc 100%)',
                      padding: '1.6rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: '0 24px 60px -30px rgba(12,31,51,.45)',
                    }}
                  >
                    <div
                      style={{
                        border: '1px solid var(--color-line)',
                        borderRadius: 6,
                        padding: '1.4rem',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        textAlign: 'center',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: '.68rem',
                            fontWeight: 700,
                            letterSpacing: '.16em',
                            textTransform: 'uppercase',
                            color: 'var(--color-gold-600)',
                          }}
                        >
                          Republic of South Africa
                        </div>
                        <div
                          style={{
                            fontSize: '.78rem',
                            color: 'var(--color-muted)',
                            marginTop: '.2rem',
                          }}
                        >
                          Department of Social Development
                        </div>
                      </div>

                      <div>
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.15rem',
                            fontWeight: 700,
                            color: 'var(--color-navy-900)',
                            lineHeight: 1.25,
                          }}
                        >
                          Certificate of Registration of Nonprofit Organisation
                        </div>
                        <p
                          style={{
                            fontSize: '.8rem',
                            color: 'var(--color-muted)',
                            marginTop: '.7rem',
                            marginBottom: '.7rem',
                          }}
                        >
                          In terms of the Nonprofit Organisation Act, 1997
                        </p>
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.25rem',
                            fontWeight: 700,
                            color: 'var(--color-navy-900)',
                          }}
                        >
                          Skills for Change Foundation
                        </div>
                        <div
                          style={{
                            marginTop: '.6rem',
                            display: 'inline-block',
                            padding: '.35rem .8rem',
                            borderRadius: 999,
                            background: 'var(--color-navy-900)',
                            color: '#fff',
                            fontSize: '.75rem',
                            fontWeight: 700,
                            letterSpacing: '.08em',
                          }}
                        >
                          NPO 339-713-NPO
                        </div>
                      </div>

                      <div style={{ fontSize: '.74rem', color: 'var(--color-muted)' }}>
                        Entered into register: <strong>15 December 2026</strong>
                        <br />
                        Directorate: Nonprofit Organisations
                      </div>
                    </div>
                  </div>

                  <div className="notice">
                    <FileCheck size={19} />
                    <div>
                      <strong>Add certificate image:</strong> save the official certificate image
                      from your PDF as <code>public/certificate.png</code> and refresh this page.
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          <div className="grid grid-2" style={{ marginTop: '2.5rem' }}>
            <motion.article
              className="card"
              {...fadeUp}
              transition={{ duration: 0.42 }}
            >
              <div className="card__icon">
                <FileCheck size={21} />
              </div>
              <h3>Annual reporting obligations</h3>
              <p>
                In terms of the NPO Act, the organisation must submit annual financial statements
                (compiled by a registered accounting officer or firm of auditors/accountants) and
                a narrative report within nine months after the end of its financial year.
              </p>
            </motion.article>

            <motion.article
              className="card"
              {...fadeUp}
              transition={{ duration: 0.42, delay: 0.07 }}
            >
              <div className="card__icon">
                <Calendar size={21} />
              </div>
              <h3>Official NPO channels</h3>
              <p>
                Annual reports and NPO-related submissions are managed through the official
                Department of Social Development platforms: www.npo.gov.za and
                npoenquiry@dsd.gov.za.
              </p>
            </motion.article>
          </div>

          <motion.div
            className="notice"
            style={{ marginTop: '2.5rem' }}
            {...fadeUp}
            transition={{ duration: 0.45 }}
          >
            <ShieldCheck size={19} />
            <div>
              <strong>Important clarification.</strong> NPO registration does not automatically
              imply PBO approval, Section 18A approval, SARS tax exemption, SETA or QCTO
              accreditation, or accredited training provider status. Skills for Change Foundation
              makes no such claims unless supporting documentation has been verified and
              published.
            </div>
          </motion.div>

          <div className="btn-row">
            <a
              href="/certificate.png"
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary"
            >
              <ExternalLink size={15} /> Open Certificate
            </a>
            <a
              href="/registration-certificate.pdf"
              download
              className="btn btn--outline"
            >
              <Download size={15} /> Download PDF
            </a>
            <a
              href="https://www.npo.gov.za"
              target="_blank"
              rel="noreferrer"
              className="btn btn--outline"
            >
              <MapPin size={15} /> Verify on NPO.gov.za
            </a>
          </div>
        </div>
      </section>

      <CtaBand />

      {showCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Registration Certificate Preview"
          onClick={() => setShowCert(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background: 'rgba(8, 19, 32, 0.86)',
            backdropFilter: 'blur(6px)',
            display: 'grid',
            placeItems: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '920px',
              width: '100%',
              maxHeight: '92vh',
              background: '#fff',
              borderRadius: 8,
              overflow: 'hidden',
              boxShadow: '0 30px 90px rgba(0,0,0,.55)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '.9rem 1.2rem',
                borderBottom: '1px solid var(--color-line)',
                background: 'var(--color-navy-950)',
                color: '#fff',
              }}
            >
              <span style={{ fontSize: '.8rem', fontWeight: 700, letterSpacing: '.08em' }}>
                NPO Registration Certificate · 339-713-NPO
              </span>
              <button
                type="button"
                onClick={() => setShowCert(false)}
                aria-label="Close certificate preview"
                style={{
                  background: 'rgba(255,255,255,.12)',
                  border: 0,
                  color: '#fff',
                  width: 34,
                  height: 34,
                  borderRadius: 4,
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div
              style={{
                padding: '1rem',
                background: '#f4f2ec',
                overflow: 'auto',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <img
                src="/certificate.png"
                alt="Official NPO Registration Certificate for Skills for Change Foundation"
                style={{
                  maxWidth: '100%',
                  maxHeight: '74vh',
                  objectFit: 'contain',
                  borderRadius: 4,
                  background: '#fff',
                  boxShadow: '0 12px 30px -14px rgba(12,31,51,.4)',
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}