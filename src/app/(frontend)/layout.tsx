import React from 'react'
import { getPayload } from 'payload'
import type { Metadata } from 'next'
import config from '@/payload.config'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME, SITE_URL } from './seo'
import './styles.css'
import './components/header.css'
import './components/footer.css'

export const metadata: Metadata = {
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    siteName: SITE_NAME,
    type: 'website',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  // Fetch categories for the header navigation
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const { docs: categories } = await payload.find({
    collection: 'categories',
    limit: 20,
    sort: 'name',
  })

  return (
    <html lang="en">
      <body>
        <React.Suspense
          fallback={
            <div className="navbar">
              <div className="container nav-content">
                <div className="logo">
                  NEWS<span className="gradient-text">BLOG</span>
                </div>
              </div>
            </div>
          }
        >
          <Header categories={JSON.parse(JSON.stringify(categories))} />
        </React.Suspense>
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

