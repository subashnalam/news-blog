import { getPayload, Payload } from 'payload'
import config from '@/payload.config'
import { describe, it, beforeAll, expect } from 'vitest'

let payload: Payload

describe('Categories Integration', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('should create a category', async () => {
    const category = await payload.create({
      collection: 'categories',
      data: {
        name: 'Technology',
        slug: 'tech',
      },
    })

    expect(category.id).toBeDefined()
    expect(category.name).toBe('Technology')
    expect(category.slug).toBe('tech')
  })

  it('should fail to create a category with a duplicate slug', async () => {
    await payload.create({
      collection: 'categories',
      data: {
        name: 'Tech 1',
        slug: 'duplicate',
      },
    })

    try {
      await payload.create({
        collection: 'categories',
        data: {
          name: 'Tech 2',
          slug: 'duplicate',
        },
      })
      // Should fail
      expect(true).toBe(false)
    } catch (err) {
      const error = err as { name: string }
      expect(error.name).toBe('ValidationError')
    }
  })

  it('should update a category', async () => {
    const category = await payload.create({
      collection: 'categories',
      data: {
        name: 'Boring Name',
        slug: 'boring',
      },
    })

    const updated = await payload.update({
      collection: 'categories',
      id: category.id,
      data: {
        name: 'Fun Name',
      },
    })

    expect(updated.name).toBe('Fun Name')
  })
})
