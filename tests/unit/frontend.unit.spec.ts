import { describe, it, expect } from 'vitest'
import { getHeroImageUrl, filterPostsByCategory } from '@/app/(frontend)/utils'
import { payloadImageLoader } from '@/app/(frontend)/PayloadImage'
import type { Post } from '@/payload-types'

describe('Frontend Utils', () => {
  describe('getHeroImageUrl', () => {
    it('returns url from populated media object', () => {
      const heroImage = { url: '/media/test.jpg' } as Post['heroImage']
      expect(getHeroImageUrl(heroImage)).toBe('/media/test.jpg')
    })

    it('returns null when heroImage is an ID (string)', () => {
      const heroImage = '6798e4d2a450700d8905307b'
      expect(getHeroImageUrl(heroImage as unknown as Post['heroImage'])).toBeNull()
    })

    it('returns null when heroImage is null', () => {
      expect(getHeroImageUrl(null as unknown as Post['heroImage'])).toBeNull()
    })
  })

  describe('filterPostsByCategory', () => {
    const mockPosts = [
      { id: '1', title: 'Post 1', category: { id: 'cat1' } },
      { id: '2', title: 'Post 2', category: 'cat2' },
      { id: '3', title: 'Post 3', category: { id: 'cat1' } },
    ] as unknown as Post[]

    it('returns all posts when categoryId is null', () => {
      expect(filterPostsByCategory(mockPosts as Post[], null)).toHaveLength(3)
    })

    it('filters posts by populated category object', () => {
      const filtered = filterPostsByCategory(mockPosts as Post[], 'cat1')
      expect(filtered).toHaveLength(2)
      expect(filtered[0].id).toBe('1')
      expect(filtered[1].id).toBe('3')
    })

    it('filters posts by category ID string', () => {
      const filtered = filterPostsByCategory(mockPosts as Post[], 'cat2')
      expect(filtered).toHaveLength(1)
      expect(filtered[0].id).toBe('2')
    })
  })

  describe('payloadImageLoader', () => {
    it('constructs correct URL with default quality', () => {
      const result = payloadImageLoader({ src: '/test.jpg', width: 200 })
      expect(result).toBe('/test.jpg?width=200&quality=75')
    })

    it('constructs correct URL with custom quality', () => {
      const result = payloadImageLoader({ src: '/test.jpg', width: 200, quality: 90 })
      expect(result).toBe('/test.jpg?width=200&quality=90')
    })
  })
})
