import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@/payload.config'
import { SITE_URL } from './(frontend)/seo'

const toIsoDate = (value?: string | null) => {
  if (!value) return undefined
  return new Date(value).toISOString()
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const [postsResult, categoriesResult] = await Promise.all([
    payload.find({
      collection: 'posts',
      limit: 1000,
      sort: '-publishedDate',
      select: {
        slug: true,
        updatedAt: true,
      },
    }),
    payload.find({
      collection: 'categories',
      limit: 1000,
      sort: 'name',
      select: {
        slug: true,
        updatedAt: true,
      },
    }),
  ])

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]

  const postRoutes: MetadataRoute.Sitemap = postsResult.docs.map((post) => ({
    url: `${SITE_URL}/posts/${post.slug}`,
    lastModified: toIsoDate(post.updatedAt),
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  const categoryRoutes: MetadataRoute.Sitemap = categoriesResult.docs.map((category) => ({
    url: `${SITE_URL}/category/${category.slug}`,
    lastModified: toIsoDate(category.updatedAt),
    changeFrequency: 'daily',
    priority: 0.6,
  }))

  return [...staticRoutes, ...categoryRoutes, ...postRoutes]
}
