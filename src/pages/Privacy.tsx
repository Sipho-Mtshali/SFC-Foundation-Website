import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Database,
  FileCheck,
  Info,
  Lock,
  Mail,
  Scale,
  ShieldCheck,
  UserCheck,
} from 'lucide-react'
import { motion } from 'framer-motion'
import PageHead from '../components/PageHead'

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

const sections = [
  {
    icon: Database,
    title: '1. Who we are',
    paragraphs: [
      'Skills for Change Foundation (“SFC Foundation”, “we”, “us”) is a registered South African nonprofit organisation, NPO 339-713-NPO.',
      'This privacy notice explains how we collect, use, store and protect personal information submitted through this website, in line with the Protection of Personal Information Act 4 of 2013 (POPIA).',
    ],
  },
  {
    icon: UserCheck,
    title: '2. What information we collect',
    paragraphs: [
      'When you submit a contact, partnership or volunteer enquiry, we collect the information you provide: your name, email address, telephone number (if supplied), organisation name (for partnership enquiries), area of interest and your message.',
      'When you sign up for newsletter updates, we collect your email address.',
      'We may also collect basic technical information automatically, such as browser type and approximate region, if analytics are enabled in future.',
    ],
  },
  {
    icon: FileCheck,
    title: '3. Why we process your information',
    paragraphs: [
      'We process personal information to respond to your enquiry, route partnership or volunteer requests appropriately, send programme updates you have asked for, and maintain records required for the foundation’s nonprofit governance.',
      'We do not sell personal information. We do not use your information for unrelated marketing.',
    ],
  },
  {
    icon: Scale,
    title: '4. Lawful basis',
    paragraphs: [
      'We process your information on the basis of your consent (when you submit a form or subscribe to updates), our legitimate interest in responding to enquiries, and our legal obligations as a registered nonprofit organisation.',
    ],
  },
  {
    icon: Lock,
    title: '5. How long we keep information',
    paragraphs: [
      'Enquiry records are retained only for as long as needed to respond and, where relevant, to maintain nonprofit governance records. Newsletter subscriptions are retained until you unsubscribe or ask us to remove your details.',
      'Where records must be retained for legal or governance reasons, they are kept securely and access is restricted.',
    ],
  },
  {
    icon: ShieldCheck,
    title: '6. Sharing and security',
    paragraphs: [
      'We do not share personal information with third parties except where necessary to operate the website, respond to your enquiry, or comply with a legal obligation.',
      'We take reasonable technical and organisational measures to protect personal information. No website or transmission method is completely secure; please avoid sending sensitive information through website forms.',
    ],
  },
  {
    icon: UserCheck,
    title: '7. Your rights under POPIA',
    paragraphs: [
      'You have the right to be notified when your information is collected, to access the personal information we hold about you, to request correction or deletion, to object to processing, and to withdraw consent where processing is based on consent.',
      'To exercise any of these rights, contact us using the details on the Contact page.',
    ],
  },
  {
    icon: Info,
    title: '8. Children’s information',
    paragraphs: [
      'Our programmes may involve young people. Where we collect information about a child, we do so with appropriate consent from a parent or legal guardian and only as needed for programme participation or safeguarding.',
    ],
  },
  {
    icon: FileCheck,
    title: '9. Cookies and analytics',
    paragraphs: [
      'This website may use essential cookies required for basic functionality. If analytics are added in future, this notice will be updated to explain what is collected and how you can manage preferences.',
    ],
  },
  {
    icon: Mail,
    title: '10. Information Regulator',
    paragraphs: [
      'If you believe your personal information has been processed unlawfully, you may lodge a complaint with the Information Regulator (South Africa). Contact details for the Information Regulator are published on its official website.',
    ],
  },
]

export default function Privacy() {
  return (
    <>
      <PageHead
        eyebrow="Privacy &amp; POPIA"
        title="How we handle your information."
        lede="This notice explains how Skills for Change Foundation collects, uses and protects personal information submitted through this website, in line with POPIA."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <motion.div
            className="notice"
            style={{ marginBottom: '3rem' }}
            {...fadeUp}
            transition={{ duration: 0.42 }}
          >
            <Info size={19} />
            <div>
              <strong>Demo notice.</strong> This website is currently operating in demonstration
              mode. Forms on this site do not transmit data to a live backend. In production,
              form handling will be configured with appropriate security, validation and privacy
              controls.
            </div>
          </motion.div>

          <div style={{ display: 'grid', gap: '2.5rem' }}>
            {sections.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.section
                  key={s.title}
                  {...fadeUp}
                  transition={{ duration: 0.42, delay: i * 0.03 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '.85rem' }}>
                    <div
                      className="card__icon"
                      style={{ marginBottom: 0, flex: 'none' }}
                    >
                      <Icon size={21} />
                    </div>
                    <h2 style={{ marginBottom: 0, fontSize: 'clamp(1.35rem, 2vw, 1.7rem)' }}>
                      {s.title}
                    </h2>
                  </div>
                  <div style={{ marginTop: '1.1rem' }}>
                    {s.paragraphs.map((p) => (
                      <p
                        key={p}
                        style={{
                          color: 'var(--color-muted)',
                          fontSize: '.98rem',
                          lineHeight: 1.75,
                        }}
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </motion.section>
              )
            })}
          </div>

          <motion.div
            className="notice"
            style={{ marginTop: '3rem' }}
            {...fadeUp}
            transition={{ duration: 0.42 }}
          >
            <ShieldCheck size={19} />
            <div>
              <strong>Compliance note.</strong> Skills for Change Foundation is a registered
              nonprofit organisation (339-713-NPO). NPO registration does not automatically imply
              PBO approval, Section 18A approval, SARS tax exemption, SETA or QCTO accreditation,
              or accredited training provider status. No such claims are made on this website.
            </div>
          </motion.div>

          <motion.div
            style={{
              marginTop: '3rem',
              paddingTop: '1.8rem',
              borderTop: '1px solid var(--color-line)',
            }}
            {...fadeUp}
            transition={{ duration: 0.42 }}
          >
            <h2>Questions about your information?</h2>
            <p style={{ color: 'var(--color-muted)' }}>
              Contact the foundation to ask a question or exercise your rights under POPIA.
            </p>
            <div className="btn-row">
              <Link to="/contact" className="btn btn--primary">
                Contact Us <ArrowRight size={15} />
              </Link>
              <Link to="/reports" className="btn btn--outline">
                Reports &amp; Governance <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}