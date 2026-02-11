import React from 'react'
import type { Metadata } from 'next'
import { buildAbsoluteUrl } from '../seo'

export const metadata: Metadata = {
  description: 'Contact the NewsBlog team.',
  title: 'Contact | NewsBlog',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact | NewsBlog',
    description: 'Contact the NewsBlog team.',
    url: buildAbsoluteUrl('/contact'),
    type: 'website',
  },
}

export default function ContactPage() {
  return (
    <div className="container" style={{ paddingTop: '100px', paddingBottom: '80px' }}>
      <section className="bento-grid" style={{ marginTop: 0 }}>
        <div className="bento-item glass-box col-span-8">
          <p
            className="gradient-text"
            style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}
          >
            Contact
          </p>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.1, marginTop: '10px' }}>
            Reach the NewsBlog team
          </h1>
          <p style={{ marginTop: '16px', opacity: 0.9, maxWidth: '680px' }}>
            For editorial queries, partnerships, and product feedback, use the form. We review all
            requests and respond based on priority.
          </p>

          <form style={{ marginTop: '24px', display: 'grid', gap: '14px' }}>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--glass-border)',
                borderRadius: '10px',
                color: 'var(--fg)',
                padding: '12px 14px',
                outline: 'none',
              }}
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--glass-border)',
                borderRadius: '10px',
                color: 'var(--fg)',
                padding: '12px 14px',
                outline: 'none',
              }}
            />
            <textarea
              name="message"
              rows={6}
              placeholder="How can we help?"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--glass-border)',
                borderRadius: '10px',
                color: 'var(--fg)',
                padding: '12px 14px',
                outline: 'none',
                resize: 'vertical',
              }}
            />
            <button
              type="button"
              style={{
                width: 'fit-content',
                padding: '10px 16px',
                borderRadius: '10px',
                border: '1px solid var(--accent)',
                background: 'rgba(99, 102, 241, 0.16)',
                color: 'var(--fg)',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="bento-item glass-box col-span-4">
          <h2 style={{ marginBottom: '12px', fontSize: '1.2rem' }}>Contact info</h2>
          <div style={{ display: 'grid', gap: '10px', opacity: 0.9 }}>
            <p><strong>Email:</strong> hello@newsblog.local</p>
            <p><strong>Partnerships:</strong> partners@newsblog.local</p>
            <p><strong>Location:</strong> Remote-first editorial team</p>
            <p><strong>Response window:</strong> 2-3 business days</p>
          </div>
        </div>
      </section>
    </div>
  )
}
