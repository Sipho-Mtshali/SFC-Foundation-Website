import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Clock,
  Info,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { motion } from 'framer-motion'
import PageHead from '../components/PageHead'
import ContactForm from '../components/ContactForm'
import { FacebookIcon, InstagramIcon, LinkedInIcon } from '../components/SocialIcons'

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: 'skillsforchangefoundation@gmail.com',
    note: 'Official email placeholder',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+27 76 362 7488',
    note: 'Telephone placeholder',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'South Africa',
    note: 'Physical address placeholder',
  },
  {
    icon: ShieldCheck,
    label: 'NPO',
    value: '339-713-NPO',
    note: 'Department of Social Development',
  },
]

const socials = [
  { icon: FacebookIcon, label: 'Facebook', href: 'https://facebook.com' },
  { icon: LinkedInIcon, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: InstagramIcon, label: 'Instagram', href: 'https://instagram.com' },
]

const mapEmbedUrl = 'https://www.google.com/maps?q=South+Africa&output=embed'

export default function Contact() {
  return (
    <>
      <PageHead
        eyebrow="Contact Us"
        title="Let’s talk about how we can work together."
        lede="Whether you are an organisation exploring partnership, a potential volunteer, or someone who wants to support our mission, we would like to hear from you."
      />

      <section className="section">
        <div className="container">
          <div className="split">
            <motion.div {...fadeUp} transition={{ duration: 0.45 }}>
              <span className="eyebrow">Get In Touch</span>
              <h2>Contact the foundation.</h2>
              <p className="lede">
                Use the form to send us a message. For partnership enquiries, please select the
                partnership option so we can route your message appropriately.
              </p>

              <ul className="rule-list">
                {contactDetails.map((c) => {
                  const Icon = c.icon
                  return (
                    <li key={c.label}>
                      <span className="k">
                        <Icon size={16} style={{ marginTop: '2px' }} />
                      </span>
                      <span className="v">
                        <strong>{c.value}</strong>
                        <span>
                          {c.label} — {c.note}
                        </span>
                      </span>
                    </li>
                  )
                })}
              </ul>

              <div style={{ marginTop: '1.5rem' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '.5rem',
                    fontSize: '.78rem',
                    fontWeight: 700,
                    letterSpacing: '.13em',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold-600)',
                    marginBottom: '.7rem',
                  }}
                >
                  <Clock size={14} /> Follow us
                </span>

                <div className="socials" style={{ marginTop: 0 }}>
                  {socials.map((s) => {
                    const Icon = s.icon
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        style={{
                          borderColor: 'var(--color-line)',
                          color: 'var(--color-navy-800)',
                        }}
                      >
                        <Icon width={16} height={16} />
                      </a>
                    )
                  })}
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp} transition={{ duration: 0.45, delay: 0.08 }}>
              <ContactForm variant="contact" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '2.5rem' }}>
            <span className="eyebrow">Find Us</span>
            <h2>Physical address &amp; map.</h2>
            <p className="lede">
              Our physical address is being confirmed. The map below is a placeholder for the
              foundation’s location and will be updated once confirmed.
            </p>
          </div>

          <motion.div
            style={{
              position: 'relative',
              borderRadius: 8,
              overflow: 'hidden',
              boxShadow: '0 24px 60px -30px rgba(12,31,51,.55)',
              aspectRatio: '16 / 8',
              background: 'var(--color-navy-900)',
            }}
            {...fadeUp}
            transition={{ duration: 0.45 }}
          >
            <iframe
              title="Skills for Change Foundation location placeholder"
              src={mapEmbedUrl}
              style={{
                width: '100%',
                height: '100%',
                border: 0,
                display: 'block',
                filter: 'saturate(.9) contrast(1.02)',
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '1.2rem',
                bottom: '1.2rem',
                background: 'rgba(255,255,255,.92)',
                color: 'var(--color-navy-900)',
                padding: '.6rem .9rem',
                borderRadius: 6,
                fontSize: '.78rem',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '.5rem',
                boxShadow: '0 8px 20px -10px rgba(12,31,51,.5)',
              }}
            >
              <MapPin size={14} style={{ color: 'var(--color-gold-600)' }} />
              South Africa — exact address to be confirmed
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            <motion.article className="card" {...fadeUp} transition={{ duration: 0.42 }}>
              <div className="card__icon">
                <ArrowRight size={21} />
              </div>
              <h3>Partnerships</h3>
              <p>
                Corporate, institutional and funding partnerships — including CSI, sponsorship
                and skills development.
              </p>
              <Link to="/partnerships" className="card__more">
                Partnership Page <ArrowRight size={14} />
              </Link>
            </motion.article>

            <motion.article
              className="card"
              {...fadeUp}
              transition={{ duration: 0.42, delay: 0.06 }}
            >
              <div className="card__icon">
                <Info size={21} />
              </div>
              <h3>Volunteering</h3>
              <p>
                Offer your time and skills to support our programmes and community initiatives.
              </p>
              <Link to="/get-involved" className="card__more">
                Get Involved <ArrowRight size={14} />
              </Link>
            </motion.article>

            <motion.article
              className="card"
              {...fadeUp}
              transition={{ duration: 0.42, delay: 0.12 }}
            >
              <div className="card__icon">
                <ShieldCheck size={21} />
              </div>
              <h3>Support Our Mission</h3>
              <p>
                Contribute to our work and help us create opportunities in underserved
                communities.
              </p>
              <Link to="/get-involved" className="card__more">
                Ways to Support <ArrowRight size={14} />
              </Link>
            </motion.article>
          </div>
        </div>
      </section>
    </>
  )
}