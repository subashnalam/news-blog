import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import type { Post } from '@/payload-types'
import { getHeroImageUrl } from './utils'
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_URL } from './seo'
import './styles.css'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
}

export default async function HomePage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  // 1. Fetch the Hero Post (Explicitly marked)
  const heroQuery = await payload.find({
    collection: 'posts',
    where: {
      isHero: {
        equals: true,
      },
    },
    limit: 1,
    depth: 1,
  })

  // 2. Resolve the Hero Post (fallback to latest if none marked)
  let heroPost = heroQuery.docs[0]

  // 3. Fetch latest posts
  const { docs: allPosts } = await payload.find({
    collection: 'posts',
    limit: 15, // ExtraBuffer to handle exclusion
    sort: '-publishedDate',
    depth: 1,
  })

  // Fallback: If no hero is marked, use the latest post
  if (!heroPost && allPosts.length > 0) {
    heroPost = allPosts[0]
  }

  // Filter out the hero post from the "Latest Articles" list
  const posts = allPosts.filter((p) => p.id !== heroPost?.id).slice(0, 12)

  const heroImageUrl = heroPost ? getHeroImageUrl(heroPost.heroImage) : null
  const heroAltText =
    typeof heroPost?.heroImage === 'object' && heroPost.heroImage?.alt
      ? heroPost.heroImage.alt
      : 'Hero story image'

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      {/* Hero Section */}
      <section className="bento-grid" style={{ marginTop: '100px', marginBottom: '80px' }}>
        <div
          className="bento-item glass-box col-span-8 row-span-2"
          style={{
            minHeight: '450px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background Image Rendering */}
          {heroImageUrl && (
            <Image
              src={heroImageUrl}
              alt={heroAltText}
              fill
              style={{ objectFit: 'cover', zIndex: 0 }}
              priority
            />
          )}

          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(transparent, rgba(0,0,0,0.9))',
              zIndex: 1,
            }}
          />
          <div style={{ zIndex: 2 }}>
            <span
              className="glass-box"
              style={{
                padding: '6px 14px',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                marginBottom: '16px',
                display: 'inline-block',
                letterSpacing: '1px',
                fontWeight: 'bold',
              }}
            >
              Featured Story
            </span>
            <h1
              className="font-heading"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', lineHeight: 1, marginBottom: '20px' }}
            >
              {heroPost?.title || 'The Future of Agentic AI in 2026'}
            </h1>
            {heroPost?.seo?.metaDescription && (
              <p
                style={{
                  opacity: 0.9,
                  maxWidth: '650px',
                  fontSize: '1.1rem',
                  lineHeight: 1.6,
                  WebkitLineClamp: 3,
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {heroPost.seo.metaDescription}
              </p>
            )}
            {heroPost && (
              <Link
                href={`/posts/${heroPost.slug}`}
                className="gradient-text"
                style={{
                  marginTop: '20px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: 'bold',
                }}
              >
                Read Full Story
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            )}
          </div>
        </div>

        <div className="bento-item glass-box col-span-4">
          <h3 className="gradient-text" style={{ fontSize: '1.25rem', marginBottom: '15px' }}>
            Trending Now
          </h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {['Quantum Computing 101', 'Why Next.js still wins', 'The rise of Payload CMS'].map(
              (item, i) => (
                <li
                  key={i}
                  style={{
                    padding: '15px 0',
                    borderBottom: i < 2 ? '1px solid var(--glass-border)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <span style={{ fontSize: '1.2rem', opacity: 0.4, fontWeight: 'bold' }}>
                    0{i + 1}
                  </span>
                  <span style={{ fontWeight: '500' }}>{item}</span>
                </li>
              ),
            )}
          </ul>
        </div>

        <div
          className="bento-item glass-box col-span-4"
          style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
        >
          <h3 style={{ marginBottom: '10px' }}>Join the Journey</h3>
          <div style={{ fontSize: '0.95rem', opacity: 0.8, marginBottom: '20px' }}>
            Get the latest curated tech news delivered to your inbox weekly.
          </div>
          <div
            className="glass-box"
            style={{
              padding: '6px',
              display: 'flex',
              gap: '8px',
              background: 'rgba(255,255,255,0.03)',
            }}
          >
            <input
              type="email"
              placeholder="Your email address"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#ffffff',
                flex: 1,
                outline: 'none',
                padding: '0 10px',
                fontSize: '0.9rem',
              }}
            />
            <button
              className="gradient-text"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '0.85rem',
              }}
            >
              Join
            </button>
          </div>
        </div>
      </section>

      {/* Latest Articles Feed */}
      <section>
        <div
          className="section-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '40px',
          }}
        >
          <div>
            <h2 className="font-heading" style={{ margin: 0, fontSize: '2.5rem' }}>
              Latest <span className="gradient-text">Articles</span>
            </h2>
            <p style={{ opacity: 0.6, marginTop: '8px' }}>
              The newest stories from our global network
            </p>
          </div>
          <div
            style={{
              flex: 1,
              margin: '0 40px',
              height: '1px',
              background: 'linear-gradient(90deg, var(--glass-border), transparent)',
              marginBottom: '15px',
            }}
          ></div>
        </div>

        <div className="bento-grid">
          {posts.map((post: Post) => {
            const imageUrl = getHeroImageUrl(post.heroImage)
            const altText =
              typeof post.heroImage === 'object' && post.heroImage?.alt
                ? post.heroImage.alt
                : 'Article image'

            return (
              <div
                key={post.id}
                className="bento-item col-span-4"
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                <div
                  style={{
                    aspectRatio: '16/10',
                    borderRadius: '12px',
                    marginBottom: '20px',
                    overflow: 'hidden',
                    position: 'relative',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--glass-border)',
                  }}
                >
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={altText}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: 'cover' }}
                      loading="lazy"
                    />
                  ) : (
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'rgba(255,255,255,0.3)',
                      }}
                    >
                      No image
                    </div>
                  )}
                </div>

                <h3
                  style={{
                    marginBottom: '15px',
                    fontSize: '1.25rem',
                    lineHeight: 1.4,
                    flexGrow: 1,
                  }}
                >
                  {post.title}
                </h3>

                <Link
                  href={`/posts/${post.slug}`}
                  className="gradient-text"
                  style={{
                    fontSize: '0.9rem',
                    fontWeight: '700',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  Explore Now
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
