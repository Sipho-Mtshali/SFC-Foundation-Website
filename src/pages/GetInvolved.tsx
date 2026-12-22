import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Banknote,
  Building2,
  Clock,
  CreditCard,
  Hand,
  Handshake,
  Heart,
  Home as HomeIcon,
  Info,
  MapPin,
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

const CARDS = [
  {
    icon: Hand,
    title: 'Become a Volunteer',
    desc: 'Share your time, skills and experience to support our programmes and community initiatives.',
  },
  {
    icon: Handshake,
    title: 'Become a Partner',
    desc: 'Collaborate with us on education, skills development and community projects.',
  },
  {
    icon: Heart,
    title: 'Sponsor a Programme',
    desc: 'Support the delivery of a specific programme area or community initiative.',
  },
  {
    icon: Heart,
    title: 'Donate to the Foundation',
    desc: 'Contribute to the foundation generally and help us respond where the need is greatest.',
  },
  {
    icon: HomeIcon,
    title: 'Support Community Initiatives',
    desc: 'Help us expand community-based educational initiatives in underserved areas.',
  },
  {
    icon: Building2,
    title: 'Corporate Social Investment',
    desc: 'Structured CSI and CSR partnerships aligned to your organisation’s priorities.',
  },
]

const volunteerRoles = [
  {
    role: 'Digital Literacy Facilitator',
    time: '2 hours per week, 6–8 weeks',
    skills: 'Comfortable using computers, patient communicator',
    location: 'Community venues — to be confirmed',
  },
  {
    role: 'Coding Mentor',
    time: '2 hours per week, 6–10 weeks',
    skills: 'Basic coding (block-based or text-based)',
    location: 'Partner venues — to be confirmed',
  },
  {
    role: 'ICT Workshop Assistant',
    time: '3 hours per session',
    skills: 'Hardware, networking or troubleshooting familiarity',
    location: 'Partner computer labs',
  },
  {
    role: 'Career Guidance Speaker',
    time: '1 session per quarter',
    skills: 'Professional experience, willingness to share a career story',
    location: 'Schools and community centres',
  },
  {
    role: 'Community Outreach Volunteer',
    time: 'Flexible, project-based',
    skills: 'Local community networks, event support',
    location: 'Community venues across South Africa',
  },
]

const donationTiers = [
  {
    amount: 'R100',
    impact: 'Learning materials for one workshop participant',
  },
  {
    amount: 'R500',
    impact: 'Data and printing support for a workshop series',
  },
  {
    amount: 'R2,500',
    impact: 'Sponsors one workshop seat for a learner',
  },
  {
    amount: 'R50,000',
    impact: 'Funds one 12-week digital literacy workshop for 20 learners',
  },
]

const bankDetails = [
  ['Account name', 'Skills for Change Foundation'],
  ['Bank', 'Bank name to be confirmed'],
  ['Account number', 'Account number to be confirmed'],
  ['Branch code', 'Branch code to be confirmed'],
  ['Reference', 'Your name or organisation'],
]

export default function GetInvolved() {
  return (
    <>
      <PageHead
        eyebrow="Get Involved"
        title="There are meaningful ways to contribute."
        lede="Whether you can offer time, expertise, funding or equipment, your contribution helps us create opportunities for people and communities."
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {CARDS.map(({ icon: Icon, title, desc }, i) => (
              <motion.article
                key={title}
                className="card"
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.05 }}
              >
                <div className="card__icon">
                  <Icon size={21} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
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
              <strong>Donation information.</strong> Donation details are currently being
              finalised. Please contact the foundation to discuss giving options. We do not make
              any claims regarding tax deductibility of donations.
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">What Your Contribution Can Do</span>
            <h2>Specific amounts, concrete outcomes.</h2>
            <p className="lede">
              Indicative tiers below. Figures are placeholders pending finalisation of programme
              budgets and will be confirmed in writing before any contribution is made.
            </p>
          </div>

          <div className="grid grid-4">
            {donationTiers.map((t, i) => (
              <motion.article
                key={t.amount}
                className="card"
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.06 }}
              >
                <div className="card__icon">
                  <Heart size={21} />
                </div>
                <div className="card__num">Donation tier</div>
                <h3 style={{ fontSize: '1.4rem' }}>{t.amount}</h3>
                <p style={{ marginTop: '.5rem' }}>{t.impact}</p>
              </motion.article>
            ))}
          </div>

          <div className="btn-row">
            <Link to="/partnerships" className="btn btn--primary">
              Sponsor a Programme <ArrowRight size={15} />
            </Link>
            <Link to="/contact" className="btn btn--outline">
              Discuss giving options <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <motion.div {...fadeUp} transition={{ duration: 0.45 }}>
              <span className="eyebrow">Bank Transfer / EFT</span>
              <h2>Direct giving.</h2>
              <p className="lede">
                Prefer a direct bank transfer? Use the details below and reference your name or
                organisation. Bank details are placeholders pending confirmation of the
                foundation’s banking account.
              </p>
              <ul className="rule-list">
                {bankDetails.map(([k, v]) => (
                  <li key={k}>
                    <span className="k">{k}</span>
                    <span className="v">
                      <strong>{v}</strong>
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.08 }}>
              <div className="card" style={{ padding: '2.2rem' }}>
                <div className="card__icon">
                  <CreditCard size={21} />
                </div>
                <h3>Online payment</h3>
                <p>
                  An online payment gateway (PayFast / Yoco / Ozow) will be added here once
                  confirmed. In the meantime, please use bank transfer or contact the foundation.
                </p>
                <div className="btn-row">
                  <Link to="/contact" className="btn btn--outline">
                    Contact the foundation <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              <div className="notice" style={{ marginTop: '1.5rem' }}>
                <Banknote size={19} />
                <div>
                  <strong>Tax deductibility.</strong> We do not claim Section 18A or PBO status.
                  Donations are not represented as tax-deductible unless supporting documentation
                  is verified and published.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Volunteer Roles</span>
            <h2>Where volunteers make the biggest difference.</h2>
            <p className="lede">
              Below are the roles we are currently seeking volunteers for. If you have a skill not
              listed here, tell us on the form and we will find a place for it.
            </p>
          </div>

          <div className="grid grid-2">
            {volunteerRoles.map((v, i) => (
              <motion.article
                key={v.role}
                className="card"
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.05 }}
              >
                <div className="card__icon">
                  <Users size={21} />
                </div>
                <h3>{v.role}</h3>
                <ul className="check-list" style={{ marginTop: '1rem' }}>
                  <li>
                    <Clock size={17} />
                    <span>{v.time}</span>
                  </li>
                  <li>
                    <Hand size={17} />
                    <span>{v.skills}</span>
                  </li>
                  <li>
                    <MapPin size={17} />
                    <span>{v.location}</span>
                  </li>
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <motion.div {...fadeUp} transition={{ duration: 0.45 }}>
              <span className="eyebrow">Volunteer Enquiry</span>
              <h2>Register your interest.</h2>
              <p className="lede">
                Tell us a little about yourself and how you would like to contribute. We will be
                in touch to discuss available opportunities.
              </p>
              <div className="notice" style={{ marginTop: '1.8rem' }}>
                <Info size={19} />
                <div>
                  <strong>Time commitment.</strong> Most volunteer roles require 2 hours per week
                  during a workshop series, or a single session for speaker roles. Flexibility is
                  available — let us know what works for you.
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.08 }}>
              <ContactForm variant="volunteer" />
            </motion.div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}