import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  Clock,
  Info,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { motion } from 'framer-motion'
import PageHead from '../components/PageHead'
import CtaBand from '../components/CtaBand'
import { events, gallery, news } from '../data/news'

const CATEGORIES = ['All', 'Announcement', 'Programme Update', 'Partnership', 'Reporting']

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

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

export default function News() {
  const [filter, setFilter] = useState('All')
  const items = filter === 'All' ? news : news.filter((n) => n.category === filter)

  const upcoming = events.filter((e) => e.status === 'Upcoming')
  const past = events.filter((e) => e.status === 'Past')

  return (
    <>
      <PageHead
        eyebrow="News &amp; Updates"
        title="Announcements, projects and events."
        lede="Updates from the foundation, including programme news, community projects, upcoming events and photo galleries."
      />

      <section className="section">
        <div className="container">
          <motion.div
            className="notice"
            style={{ marginBottom: '3rem' }}
            {...fadeUp}
            transition={{ duration: 0.42 }}
          >
            <Info size={19} />
            <div>
              <strong>Dated updates.</strong> All news items below are dated and reflect current
              foundation activity. Verified photography and detailed outcomes will be added as
              they become available.
            </div>
          </motion.div>

          <div className="pills">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`pill ${filter === c ? 'active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-3">
            {items.map((n, i) => (
              <motion.article
                key={n.slug}
                className="news-card"
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.05 }}
              >
                <Link
                  to={`/news/${n.slug}`}
                  style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                >
                  <div
                    style={{
                      aspectRatio: '16 / 10',
                      overflow: 'hidden',
                      background: 'var(--color-navy-900)',
                    }}
                  >
                    <img
                      src={
                        [
                          'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
                          'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
                          'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
                          'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
                        ][i % 4]
                      }
                      alt={n.title}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>
                  <div className="news-card__body">
                    <div className="news-card__meta">
                      {n.category} · {n.date}
                    </div>
                    <h3>{n.title}</h3>
                    <p>{n.excerpt}</p>
                    <div className="news-card__more">
                      Read Article <ArrowRight size={13} />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Upcoming Events</span>
            <h2>Meet us, join us, participate.</h2>
            <p className="lede">
              Our events bring together learners, partners and community members. Dates, venues
              and times are confirmed per event.
            </p>
          </div>

          <div className="grid grid-2">
            {upcoming.map((e, i) => (
              <motion.article
                key={e.slug}
                className="card"
                {...fadeUp}
                transition={{ duration: 0.42, delay: i * 0.06 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '.4rem',
                      padding: '.3rem .7rem',
                      borderRadius: 999,
                      background: 'var(--color-gold-100)',
                      color: 'var(--color-gold-600)',
                      fontSize: '.68rem',
                      fontWeight: 700,
                      letterSpacing: '.13em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <Sparkles size={12} /> {e.type}
                  </span>
                  <span
                    style={{
                      fontSize: '.72rem',
                      fontWeight: 600,
                      letterSpacing: '.1em',
                      textTransform: 'uppercase',
                      color: 'var(--color-muted)',
                    }}
                  >
                    {e.status}
                  </span>
                </div>

                <h3 style={{ marginTop: '1rem' }}>{e.title}</h3>
                <p>{e.description}</p>

                <ul className="check-list" style={{ marginTop: '1.2rem' }}>
                  <li>
                    <Calendar size={17} />
                    <span>{e.date}</span>
                  </li>
                  <li>
                    <Clock size={17} />
                    <span>{e.time}</span>
                  </li>
                  <li>
                    <MapPin size={17} />
                    <span>{e.venue}</span>
                  </li>
                </ul>

                <div className="btn-row" style={{ marginTop: '1.4rem' }}>
                  <Link to="/contact" className="btn btn--primary">
                    Register interest <ArrowRight size={15} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {past.length > 0 && (
            <div style={{ marginTop: '3rem' }}>
              <div style={{ maxWidth: '58ch', marginBottom: '1.5rem' }}>
                <span className="eyebrow">Past Events</span>
                <h2 style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2rem)' }}>
                  Recent activity.
                </h2>
              </div>
              <div className="grid grid-2">
                {past.map((e, i) => (
                  <motion.article
                    key={e.slug}
                    className="card"
                    {...fadeUp}
                    transition={{ duration: 0.42, delay: i * 0.06 }}
                  >
                    <div className="card__num">
                      {e.type} · {e.date}
                    </div>
                    <h3>{e.title}</h3>
                    <p>{e.description}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '3rem' }}>
            <span className="eyebrow">Photo Gallery</span>
            <h2>Moments from our work.</h2>
            <p className="lede">
              Photographs will be published with consent. Placeholder imagery is shown and will
              be replaced with real programme photos.
            </p>
          </div>

          <div className="grid grid-3">
            {gallery.slice(0, 6).map((item, i) => (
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
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <figcaption
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: 0,
                      padding: '.85rem 1rem',
                      background:
                        'linear-gradient(180deg, rgba(12,31,51,0) 0%, rgba(12,31,51,0.85) 100%)',
                      color: '#fff',
                      fontSize: '.78rem',
                      fontWeight: 600,
                    }}
                  >
                    {item.caption}
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </div>

          <div className="btn-row">
            <Link to="/impact" className="btn btn--outline">
              Full gallery <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}