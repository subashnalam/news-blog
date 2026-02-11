
import { getPayload } from 'payload'
import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import config from '@/payload.config'
import type { Author, Media, Post } from '@/payload-types'
import { notFound } from 'next/navigation'
import { convertLexicalToHTML } from '@payloadcms/richtext-lexical/html'
import { PayloadImage } from '../../PayloadImage'
import { DEFAULT_DESCRIPTION, buildAbsoluteUrl, extractLexicalText, getImageFromMedia } from '../../seo'

// Custom image loader for Payload CMS media

interface PostPageProps {
  params: Promise<{ slug: string }>
}

const getPostBySlug = async (slug: string) => {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const { docs } = await payload.find({
    collection: 'posts',
    where: {
      slug: {
        equals: slug,
      },
    },
    depth: 1,
    limit: 1,
  })

  return docs[0] as Post | undefined
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const fallbackDescription = extractLexicalText(post.content, 160) || DEFAULT_DESCRIPTION
  const description = post.seo?.metaDescription || fallbackDescription
  const title = post.seo?.metaTitle || post.title
  const imageUrl = getImageFromMedia((post.seo?.ogImage as Media | number | null) || post.heroImage)
  const canonical = post.seo?.canonicalUrl || `/posts/${post.slug}`
  const keywords = post.seo?.keywords?.map((item) => item.keyword).filter(Boolean)

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: buildAbsoluteUrl(`/posts/${post.slug}`),
      type: 'article',
      publishedTime: post.publishedDate || undefined,
      images: imageUrl ? [{ url: imageUrl, alt: post.title }] : undefined,
    },
    twitter: {
      card: imageUrl ? 'summary_large_image' : 'summary',
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
    robots: post.seo?.noIndex
      ? {
          index: false,
          follow: false,
        }
      : undefined,
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) return notFound()

  return (
    <div className="container" style={{ maxWidth: '800px', padding: '60px 24px' }}>
      {/* Reading Progress Line */}
      <div style={{ position: 'fixed', top: 0, left: 0, height: '2px', background: 'var(--accent)', width: '30%', zIndex: 1000 }} />

      <Link href="/" style={{ opacity: 0.6, fontSize: '0.9rem', marginBottom: '40px', display: 'inline-block' }}>← Back to News</Link>
      
      <header style={{ marginBottom: '40px' }}>
        <h1 className="font-heading" style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', lineHeight: 1, marginBottom: '24px' }}>
          {post.title}
        </h1>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="glass-box" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
        <div>
          <p style={{ margin: 0, fontWeight: 'bold' }}>{(post.author as Author).name}</p>
          <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.6 }}>
            Published on {post.publishedDate ? new Date(post.publishedDate as string).toISOString().split('T')[0] : 'Unknown date'}
          </p>
        </div>
        </div>
      </header>

      {/* Hero Image - Render actual hero image from CMS with Next.js optimization */}
      {post.heroImage && (post.heroImage as Media).url && (
        <div style={{ marginBottom: '40px', borderRadius: '16px', overflow: 'hidden' }}>
          <PayloadImage
            src={(post.heroImage as Media).url!}
            alt={post.title}
            width={800}
            height={400}
            style={{ width: '100%', height: 'auto' }}
            priority
          />
        </div>
      )}

      {/* Content - Render actual rich text content from CMS */}
      <article style={{ fontSize: '1.2rem', lineHeight: 1.8 }}>
        {post.content ? (
          <div dangerouslySetInnerHTML={{ __html: convertLexicalToHTML({ data: post.content }) }} />
        ) : (
          <p>No content available for this post.</p>
        )}
      </article>
    </div>
  )
}
