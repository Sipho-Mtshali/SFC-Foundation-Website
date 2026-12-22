import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  Download,
  FileCheck,
  FileText,
  Info,
  Lock,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { motion } from 'framer-motion'
import PageHead from '../components/PageHead'
import CtaBand from '../components/CtaBand'

const documents = [
  {
    icon: FileText,
    title: 'Annual Impact Report',
    status: 'In production — expected 2027 Q1',
    detail: 'Verified beneficiary numbers, programme outcomes, and financial summary.',
    action: 'Notify me when published',
    to: '/contact',
  },
  {
    icon: Download,
    title: '2025 / 2026 Financial Summary',
    status: 'Baseline year — to be published',
    detail: 'Income, expenditure, and programme spend breakdown once the financial year closes.',
    action: 'Request summary',
    to: '/contact',
  },
  {
    icon: FileCheck,
    title: 'NPO Registration Certificate',
    status: 'Available on request',
    detail: 'Department of Social Development certificate — NPO 339-713-NPO.',
    action: 'Request certificate',
    to: '/contact',
  },
  {
    icon: ShieldCheck,
    title: 'Constitution & Governance Charter',
    status: 'Available on request',
    detail: 'Founding constitution, board charter, and governance procedures.',
    action: 'Request constitution',
    to: '/contact',
  },
]

const policies = [
  {
    icon: Lock,
    title: 'Privacy & POPIA Notice',
    detail: 'How we collect, use, store and protect personal information.',
    to: '/privacy',
    label: 'Read notice',
  },
  {
    icon: ShieldCheck,
    title: 'Safeguarding Policy',
    detail: 'Child protection and vulnerable-person safeguarding commitments.',
    to: '/contact',
    label: 'Request policy',
  },
  {
    icon: Scale,
    title: 'Complaints Procedure',
    detail: 'How community members, partners and beneficiaries can raise concerns.',
    to: '/contact',
    label: 'Request procedure',
  },
  {
    icon: FileCheck,
    title: 'Conflict of Interest Policy',
    detail: 'Board and staff declaration and management of conflicts.',
    to: '/contact',
    label: 'Request policy',
  },
]

const boardPlaceholders = [
  {
    role: 'Chairperson',
    profile: 'Board member profile to be published',
    focus: 'Governance & strategic oversight',
  },
  {
    role: 'Treasurer',
    profile: 'Board member profile to be published',
    focus: 'Financial oversight & reporting',
  },
  {
    role: 'Executive Director',
    profile: 'Leadership profile to be published',
    focus: 'Programme delivery & operations',
  },
  {
    role: 'Independent Non-Executive',
    profile: 'Board member profile to be published',
    focus: 'Community & education expertise',
  },
]

export default function Reports() {
  return (
    <>
      <PageHead
        eyebrow="Reports & Governance"
        title="Accountability, in writing."
        lede="Skills for Change Foundation is a registered nonprofit organisation. This page holds our registration details, governance structure, policies and reports — published as they become verified."
      />

      <section className="section">
        <div className="container">
          <div className="notice" style={{ marginBottom: '3rem' }}>
            <Info size={19} />
            <div>
              <strong>Our compliance position.</strong> NPO registration does not automatically
              imply PBO approval, Section 18A approval, SARS tax exemption, SETA or QCTO
              accreditation, or accredited training provider status. SFC Foundation makes no such
              claims unless supporting documentation has been verified and published here.
            </div>
          </div>

          <div className="grid grid-4">
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="card__num">01 — Registration</div>
              <h3>339-713-NPO</h3>
              <p>Registered with the Department of Social Development (DSD), South Africa.</p>
            </motion.div>
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.06 }}
            >
              <div className="card__num">02 — Sector</div>
              <h3>Education &amp; Research</h3>
              <p>Service category: Vocational and Technical Schools.</p>
            </motion.div>
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.12 }}
            >
              <div className="card__num">03 — Financial Year</div>
              <h3>Ends June</h3>
              <p>Annual financial reporting cycle aligned to June year-end.</p>
            </motion.div>
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.18 }}
            >
              <div className="card__num">04 — PBO / 18A</div>
              <h3>Not claimed</h3>
              <p>We do not claim PBO or Section 18A status. Donations are not represented as tax-deductible.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Reports & Documents</span>
            <h2>Published as they are verified.</h2>
            <p className="lede">
              We are building our reporting framework. Rather than publish unverified figures, each
              document below shows its current status and how to request it.
            </p>
          </div>

          <div className="grid grid-2">
            {documents.map((doc, i) => {
              const Icon = doc.icon
              return (
                <motion.article
                  key={doc.title}
                  className="card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.42, delay: i * 0.06 }}
                >
                  <div className="card__icon">
                    <Icon size={21} />
                  </div>
                  <div className="card__num">{doc.status}</div>
                  <h3>{doc.title}</h3>
                  <p>{doc.detail}</p>
                  <Link to={doc.to} className="card__more">
                    {doc.action} <ArrowRight size={14} />
                  </Link>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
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
                  below.
                </div>
              </div>
            </div>

            <div>
              <ul className="rule-list">
                {boardPlaceholders.map((b, i) => (
                  <li key={b.role}>
                    <span className="k">0{i + 1}</span>
                    <span className="v">
                      <strong>{b.role}</strong>
                      <span>
                        {b.profile} — {b.focus}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Policies &amp; Safeguards</span>
            <h2>Clear rules for how we operate.</h2>
          </div>

          <div className="grid grid-2">
            {policies.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.article
                  key={p.title}
                  className="card"
                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.14)' }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.42, delay: i * 0.06 }}
                >
                  <div
                    className="card__icon"
                    style={{ background: 'rgba(212,168,67,0.16)', color: 'var(--color-gold-400)' }}
                  >
                    <Icon size={21} />
                  </div>
                  <h3 style={{ color: '#fff' }}>{p.title}</h3>
                  <p style={{ color: '#a9bacb' }}>{p.detail}</p>
                  <Link
                    to={p.to}
                    className="card__more"
                    style={{ color: 'var(--color-gold-400)', borderColor: 'rgba(255,255,255,0.14)' }}
                  >
                    {p.label} <ArrowRight size={14} />
                  </Link>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">Reporting Timeline</span>
              <h2>When our reports become public.</h2>
              <ul className="rule-list">
                <li>
                  <span className="k">2026 Q1–Q2</span>
                  <span className="v">
                    <strong>Baseline data collection</strong>
                    <span>Enrolment, attendance and reach baseline in progress.</span>
                  </span>
                </li>
                <li>
                  <span className="k">2026 Q4</span>
                  <span className="v">
                    <strong>Mid-term internal review</strong>
                    <span>Programme delivery and learner outcomes reviewed internally.</span>
                  </span>
                </li>
                <li>
                  <span className="k">2027 Q1</span>
                  <span className="v">
                    <strong>First annual impact report</strong>
                    <span>Public report with verified numbers, outcomes and financials.</span>
                  </span>
                </li>
              </ul>
            </div>
            <div className="split__media">
              <div className="card" style={{ padding: '2.2rem' }}>
                <div className="card__icon">
                  <Calendar size={21} />
                </div>
                <h3>Annual reporting cycle</h3>
                <p>
                  Our financial year ends in June. Reports are prepared after year-end audit or
                  independent financial review, then published on this page.
                </p>
                <Link to="/contact" className="card__more">
                  Ask a reporting question <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}