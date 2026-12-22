import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, ShieldCheck } from 'lucide-react'
import FormField from './FormField'
import { useFormValidation } from '../hooks/useFormValidation'

type Variant = 'contact' | 'volunteer' | 'partnership'

const CONFIG: Record<
  Variant,
  {
    fields: Record<string, { required?: boolean; email?: boolean }>
    messageLabel: string
    messagePlaceholder: string
  }
> = {
  contact: {
    fields: {
      name: { required: true },
      email: { required: true, email: true },
      message: { required: true },
    },
    messageLabel: 'Message',
    messagePlaceholder:
      'Tell us how we can help. If you are enquiring about a partnership, please include your organisation and area of interest.',
  },
  volunteer: {
    fields: {
      name: { required: true },
      email: { required: true, email: true },
      message: { required: true },
    },
    messageLabel: 'Tell us about yourself',
    messagePlaceholder:
      'Share your skills, availability, and the programme area you are most interested in supporting.',
  },
  partnership: {
    fields: {
      organisation: { required: true },
      name: { required: true },
      email: { required: true, email: true },
      message: { required: true },
    },
    messageLabel: 'Tell us about your interest',
    messagePlaceholder:
      'Share your organisation’s CSI/CSR priorities, the partnership type you are exploring, and any timelines.',
  },
}

export default function ContactForm({ variant }: { variant: Variant }) {
  const { success, handleSubmit, clearField } = useFormValidation(CONFIG[variant].fields)
  const [consent, setConsent] = useState(false)
  const [consentError, setConsentError] = useState(false)

  const config = CONFIG[variant]

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const honeypot = (
      e.currentTarget.elements.namedItem('website') as HTMLInputElement | null
    )?.value
    if (honeypot) {
      e.preventDefault()
      return
    }

    if (!consent) {
      e.preventDefault()
      setConsentError(true)
      return
    }
    setConsentError(false)

    const ok = handleSubmit(e)
    if (ok) {
      setConsent(false)
    }
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <div className={`form-success ${success ? 'show' : ''}`}>
        Thank you. Your enquiry has been received. We will respond within five working days.
      </div>

      <div className="form-grid">
        {variant === 'partnership' && (
          <FormField
            id="organisation"
            label="Organisation name"
            required
            full
            error="Please enter your organisation name."
          >
            <input
              id="organisation"
              name="organisation"
              type="text"
              autoComplete="organization"
              onChange={() => clearField('organisation')}
            />
          </FormField>
        )}

        <FormField id="name" label="Full name" required error="Please enter your name.">
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            onChange={() => clearField('name')}
          />
        </FormField>

        <FormField
          id="email"
          label="Email address"
          required
          error="Please enter a valid email address."
        >
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            onChange={() => clearField('email')}
          />
        </FormField>

        {variant === 'volunteer' && (
          <>
            <FormField id="area" label="Area of interest" full error="">
              <select id="area" name="area">
                <option>Digital Literacy</option>
                <option>ICT &amp; Technology Skills</option>
                <option>Coding &amp; Programming</option>
                <option>Youth Empowerment</option>
                <option>Community Education</option>
                <option>Digital Inclusion</option>
                <option>General Support</option>
              </select>
            </FormField>

            <FormField id="availability" label="Availability" full error="">
              <select id="availability" name="availability">
                <option>Weekday mornings</option>
                <option>Weekday afternoons</option>
                <option>Weekday evenings</option>
                <option>Weekends</option>
                <option>Flexible</option>
              </select>
            </FormField>
          </>
        )}

        {variant === 'partnership' && (
          <>
            <FormField id="type" label="Partnership type" full error="">
              <select id="type" name="type">
                <option>Corporate Social Investment (CSI)</option>
                <option>Programme Sponsorship</option>
                <option>Equipment / Technology Donation</option>
                <option>Skills Development Partnership</option>
                <option>Community Outreach Partnership</option>
                <option>Youth Empowerment Initiative</option>
                <option>Other</option>
              </select>
            </FormField>

            <FormField id="budget" label="Indicative budget (optional)" full error="">
              <select id="budget" name="budget">
                <option>Prefer not to say</option>
                <option>Under R25,000</option>
                <option>R25,000 – R50,000</option>
                <option>R50,000 – R100,000</option>
                <option>R100,000 – R250,000</option>
                <option>Over R250,000</option>
                <option>In-kind donation</option>
              </select>
            </FormField>
          </>
        )}

        {variant === 'contact' && (
          <FormField id="subject" label="Enquiry type" full error="">
            <select id="subject" name="subject">
              <option>General Enquiry</option>
              <option>Partnership Enquiry</option>
              <option>Volunteer Enquiry</option>
              <option>Donation / Support Enquiry</option>
              <option>Media Enquiry</option>
            </select>
          </FormField>
        )}

        <FormField
          id="message"
          label={config.messageLabel}
          required
          full
          error="Please add a short message."
        >
          <textarea
            id="message"
            name="message"
            placeholder={config.messagePlaceholder}
            onChange={() => clearField('message')}
          />
        </FormField>

        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          style={{
            position: 'absolute',
            left: '-9999px',
            width: 1,
            height: 1,
            opacity: 0,
          }}
          aria-hidden="true"
        />
      </div>

      <label
        style={{
          display: 'flex',
          gap: '.7rem',
          alignItems: 'flex-start',
          marginTop: '.3rem',
          marginBottom: '1rem',
          fontSize: '.85rem',
          color: 'var(--color-muted)',
          lineHeight: 1.55,
          cursor: 'pointer',
        }}
      >
        <span
          style={{
            width: 20,
            height: 20,
            borderRadius: 4,
            border: `1.5px solid ${
              consent ? 'var(--color-navy-800)' : 'var(--color-line)'
            }`,
            background: consent ? 'var(--color-navy-800)' : '#fff',
            display: 'grid',
            placeItems: 'center',
            flex: 'none',
            marginTop: 1,
            transition: 'all .2s ease',
          }}
        >
          {consent && <Check size={13} color="#fff" />}
        </span>
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked)
            if (e.target.checked) setConsentError(false)
          }}
          style={{
            position: 'absolute',
            opacity: 0,
            width: 1,
            height: 1,
            pointerEvents: 'none',
          }}
          aria-label="I consent to Skills for Change Foundation processing my personal information"
        />
        <span>
          I consent to Skills for Change Foundation processing my personal information to respond
          to this enquiry, in line with the{' '}
          <a
            href="/privacy"
            style={{
              color: 'var(--color-navy-800)',
              fontWeight: 600,
              textDecoration: 'underline',
            }}
          >
            privacy notice
          </a>
          .
        </span>
      </label>

      {consentError && (
        <p style={{ color: '#b4432f', fontSize: '.82rem', marginBottom: '1rem' }}>
          Please confirm consent before submitting.
        </p>
      )}

      <button type="submit" className="btn btn--primary" style={{ marginTop: '.6rem' }}>
        Submit Enquiry <ArrowRight size={15} />
      </button>
      <p
        className="form-note"
        style={{ display: 'flex', alignItems: 'center', gap: '.45rem' }}
      >
        <ShieldCheck size={13} style={{ color: 'var(--color-gold-600)', flex: 'none' }} />
        Fields marked * are required. We will only use your details to respond to your enquiry.
      </p>
    </form>
  )
}