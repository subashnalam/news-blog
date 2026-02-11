import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import type { Media, Post } from '@/payload-types'
import { getHeroImageUrl } from '../../utils'
import { DEFAULT_DESCRIPTION, buildAbsoluteUrl, getImageFromMedia } from '../../seo'

// Enable dynamic rendering
export const dynamic = 'force-dynamic'

interface CategoryPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  // 1. Find the category by slug
  const { docs: categories } = await payload.find({
    collection: 'categories',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })

  const category = categories[0]

  // If category doesn't exist, show 404
  if (!category) {
    notFound()
  }

  // 2. Fetch posts for this category only
  const { docs: posts } = await payload.find({
    collection: 'posts',
    where: {
      category: {
        equals: category.id,
      },
    },
    limit: 30,
    sort: '-publishedDate',
    depth: 1, // Populate relationships
  })

  return (
    <div className="container" style={{ paddingTop: '100px' }}>
      {/* Category Hero Section */}
      <section
        className="glass-box"
        style={{
          padding: '80px 40px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '60px',
        }}
      >
        {/* Background gradient based on category color */}
        {category.color && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: `radial-gradient(circle at center, ${category.color}15, transparent)`,
              zIndex: 0,
            }}
          />
        )}

        <div style={{ position: 'relative', zIndex: 1 }}>
          <span
            className="glass-box"
            style={{
              padding: '4px 12px',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              marginBottom: '16px',
              display: 'inline-block',
              borderColor: category.color || 'var(--glass-border)',
            }}
          >
            Explore Category
          </span>
          <h1
            className="font-heading"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              marginBottom: '20px',
              lineHeight: 1.1,
            }}
          >
            <span className="gradient-text">{category.name}</span>
          </h1>

          {category.description && (
            <p
              style={{
                fontSize: '1.2rem',
                opacity: 0.8,
                maxWidth: '700px',
                margin: '0 auto 30px',
                lineHeight: 1.6,
              }}
            >
              {category.description}
            </p>
          )}

          <div style={{ fontSize: '0.9rem', opacity: 0.6, fontWeight: '500' }}>
            Found {posts.length} {posts.length === 1 ? 'article' : 'articles'}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section>
        <div
          className="section-title-wrapper"
          style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '20px' }}
        >
          <h2 className="font-heading" style={{ margin: 0 }}>
            Latest in <span className="gradient-text">{category.name}</span>
          </h2>
          <div
            style={{
              flex: 1,
              height: '1px',
              background: 'linear-gradient(90deg, var(--glass-border), transparent)',
            }}
          ></div>
        </div>

        <div className="bento-grid">
          {posts.length > 0 ? (
            posts.map((post: Post) => {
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
                  {/* Article Card */}
                  <div
                    style={{
                      aspectRatio: '16/9',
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
                        style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                        className="hover-scale"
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
                          fontSize: '0.9rem',
                        }}
                      >
                        No featured image
                      </div>
                    )}
                  </div>

                  <h3
                    style={{
                      marginBottom: '16px',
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
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    Read Full Story
                    <svg
                      width="16"
                      height="16"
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
            })
          ) : (
            <div
              className="bento-item glass-box col-span-12"
              style={{ textAlign: 'center', padding: '80px 40px' }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📭</div>
              <p style={{ fontSize: '1.2rem', opacity: 0.7, marginBottom: '30px' }}>
                No articles have been tagged with {category.name} yet.
              </p>
              <Link
                href="/"
                className="glass-box"
                style={{ padding: '12px 24px', textDecoration: 'none', color: 'inherit' }}
              >
                ← Back to Homepage
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

// Generate metadata for SEO
export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  try {
    const { docs: categories } = await payload.find({
      collection: 'categories',
      where: { slug: { equals: slug } },
      limit: 1,
    })

    const category = categories[0]

    if (!category) {
      return {
        title: 'Category Not Found',
        robots: {
          index: false,
          follow: false,
        },
      }
    }

    const title = `${category.name} | News Blog`
    const description =
      category.description || `Read the latest articles about ${category.name} on News Blog.`
    const ogImage = getImageFromMedia(category.heroImage as number | Media | null | undefined)

    return {
      title,
      description,
      alternates: {
        canonical: `/category/${category.slug}`,
      },
      openGraph: {
        title,
        description,
        type: 'website',
        url: buildAbsoluteUrl(`/category/${category.slug}`),
        images: ogImage ? [{ url: ogImage, alt: category.name }] : undefined,
      },
      twitter: {
        card: ogImage ? 'summary_large_image' : 'summary',
        title,
        description,
        images: ogImage ? [ogImage] : undefined,
      },
    }
  } catch (_error) {
    return {
      title: 'Category - News Blog',
      description: DEFAULT_DESCRIPTION,
    }
  }
}
