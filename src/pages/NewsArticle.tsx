import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Link2,
  Mail,
  Share2,
} from 'lucide-react'
import { motion } from 'framer-motion'
import CtaBand from '../components/CtaBand'
import { news } from '../data/news'

const images = [
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
]

export default function NewsArticle() {
  const { slug } = useParams()
  const [copied, setCopied] = useState(false)

  const index = news.findIndex((x) => x.slug === slug)
  const n = index >= 0 ? news[index] : undefined

  if (!n) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 620, textAlign: 'center' }}>
          <h1>Article not found.</h1>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <Link to="/news" className="btn btn--primary">
              Back to News
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const related =
    news.filter((x) => x.slug !== n.slug && x.category === n.category).slice(0, 3)

  const fallbackRelated =
    related.length > 0
      ? related
      : news.filter((x) => x.slug !== n.slug).slice(0, 3)

  const image = images[index % images.length]

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <section className="detail-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/news">News</Link>
            <span>/</span>
            {n.category}
          </div>

          <motion.h1
            style={{ maxWidth: '26ch' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {n.title}
          </motion.h1>

          <motion.div
            className="news-card__meta"
            style={{
              marginTop: '1.2rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '.6rem',
              color: 'var(--color-gold-400)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            <Calendar size={14} />
            {n.category} · {n.date}
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <motion.div
            style={{
              aspectRatio: '16 / 9',
              borderRadius: 8,
              overflow: 'hidden',
              boxShadow: '0 24px 60px -30px rgba(12,31,51,.55)',
              marginBottom: '2.5rem',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={image}
              alt={n.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </motion.div>

          {n.body.map((p, i) => (
            <motion.p
              key={p}
              style={{
                color: 'var(--color-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.8,
              }}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.42, delay: i * 0.05 }}
            >
              {p}
            </motion.p>
          ))}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '.75rem',
              alignItems: 'center',
              marginTop: '2.5rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--color-line)',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '.5rem',
                fontSize: '.78rem',
                fontWeight: 700,
                letterSpacing: '.13em',
                textTransform: 'uppercase',
                color: 'var(--color-muted)',
              }}
            >
              <Share2 size={14} /> Share
            </span>

            <button
              type="button"
              className="pill"
              onClick={copyLink}
              aria-label="Copy article link"
            >
              {copied ? <Check size={14} /> : <Link2 size={14} />}
              {copied ? 'Copied' : 'Copy link'}
            </button>

            <a
              className="pill"
              href={`mailto:?subject=${encodeURIComponent(n.title)}&body=${encodeURIComponent(
                window.location.href,
              )}`}
              aria-label="Share by email"
            >
              <Mail size={14} /> Email
            </a>

            <Link to="/news" className="pill" aria-label="Back to news">
              <ArrowLeft size={14} /> All news
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div style={{ maxWidth: '58ch', marginBottom: '2.5rem' }}>
            <span className="eyebrow">Related Updates</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)' }}>
              More from the foundation.
            </h2>
          </div>

          <div className="grid grid-3">
            {fallbackRelated.map((r, i) => {
              const rIndex = news.findIndex((x) => x.slug === r.slug)
              const rImage = images[(rIndex >= 0 ? rIndex : i) % images.length]

              return (
                <motion.article
                  key={r.slug}
                  className="news-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.42, delay: i * 0.06 }}
                >
                  <Link
                    to={`/news/${r.slug}`}
                    style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                  >
                    <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                      <img
                        src={rImage}
                        alt={r.title}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                        }}
                      />
                    </div>
                    <div className="news-card__body">
                      <div className="news-card__meta">
                        {r.category} · {r.date}
                      </div>
                      <h3>{r.title}</h3>
                      <p>{r.excerpt}</p>
                      <div className="news-card__more">
                        Read Article <ArrowRight size={13} />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}