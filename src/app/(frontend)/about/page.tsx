import React from 'react'
import type { Metadata } from 'next'
import { buildAbsoluteUrl } from '../seo'

export const metadata: Metadata = {
  description: 'Learn about NewsBlog and our editorial focus.',
  title: 'About | NewsBlog',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About | NewsBlog',
    description: 'Learn about NewsBlog and our editorial focus.',
    url: buildAbsoluteUrl('/about'),
    type: 'website',
  },
}

export default function AboutPage() {
  return (
    <div className="container" style={{ paddingTop: '100px', paddingBottom: '80px' }}>
      <section className="bento-grid" style={{ marginTop: 0 }}>
        <div className="bento-item glass-box col-span-8">
          <p
            className="gradient-text"
            style={{ textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}
          >
            About NewsBlog
          </p>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', lineHeight: 1.1, marginTop: '10px' }}>
            Building a focused tech news platform for modern teams
          </h1>
          <p style={{ marginTop: '16px', opacity: 0.9, maxWidth: '760px' }}>
            NewsBlog is an MVP publication inspired by modern tech journalism. We curate practical,
            high-signal stories around startups, software engineering, AI, and product development.
          </p>
        </div>

        <div className="bento-item glass-box col-span-4">
          <h2 style={{ marginBottom: '12px', fontSize: '1.2rem' }}>What we publish</h2>
          <ul style={{ listStyle: 'none', padding: 0, opacity: 0.9 }}>
            <li style={{ marginBottom: '10px' }}>Deep dives on fast-changing tech topics</li>
            <li style={{ marginBottom: '10px' }}>Practical breakdowns for builders</li>
            <li>Signals and trends that matter to decision-makers</li>
          </ul>
        </div>

        <div className="bento-item glass-box col-span-12">
          <h2 style={{ marginBottom: '12px', fontSize: '1.2rem' }}>Editorial approach</h2>
          <p style={{ opacity: 0.9 }}>
            We prioritize clarity over noise. Every story should help readers understand what changed,
            why it matters, and what to do next.
          </p>
        </div>

        <div className="bento-item glass-box col-span-12">
          <h2 style={{ marginBottom: '12px', fontSize: '1.2rem' }}>Current stage</h2>
          <p style={{ opacity: 0.9 }}>
            This product is in MVP stage. We are actively refining the experience, structure, and
            content operations based on real usage and feedback.
          </p>
        </div>
      </section>
    </div>
  )
}
