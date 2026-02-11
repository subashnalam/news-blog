import type { Post } from '@/payload-types'

/**
 * Safely extracts image URL from post's heroImage field
 * Handles both populated Media objects and ID references
 */
export function getHeroImageUrl(heroImage: Post['heroImage']): string | null {
  // Case 1: heroImage is a populated Media object
  if (typeof heroImage === 'object' && heroImage !== null && 'url' in heroImage) {
    return heroImage.url || null
  }
  // Case 2: heroImage is an ID (fallback - would need additional fetch)
  return null
}

export function filterPostsByCategory(posts: Post[], categoryId: string | null): Post[] {
  if (!categoryId) return posts

  return posts.filter((post) => {
    if (!post.category) return false

    // Handle if category is populated object
    if (typeof post.category === 'object' && 'id' in post.category) {
      return String(post.category.id) === categoryId
    }

    // Handle if category is just an ID string
    if (typeof post.category === 'string') {
      return post.category === categoryId
    }

    return false
  })
}
