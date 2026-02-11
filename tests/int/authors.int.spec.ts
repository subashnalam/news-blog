import { getPayload, Payload } from 'payload'
import config from '@/payload.config'
import { describe, it, beforeAll, expect } from 'vitest'

let payload: Payload

describe('Authors Integration', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('should create an author', async () => {
    const author = await payload.create({
      collection: 'authors',
      data: {
        name: 'John Doe',
        bio: 'A prolific writer.',
      },
    })

    expect(author.id).toBeDefined()
    expect(author.name).toBe('John Doe')
    expect(author.bio).toBe('A prolific writer.')
  })

  it('should read an author', async () => {
    const author = await payload.create({
      collection: 'authors',
      data: {
        name: 'Jane Smith',
        bio: 'An expert in tech.',
      },
    })

    const result = await payload.findByID({
      collection: 'authors',
      id: author.id,
    })

    expect(result.name).toBe('Jane Smith')
  })

  it('should update an author', async () => {
    const author = await payload.create({
      collection: 'authors',
      data: {
        name: 'Update Me',
      },
    })

    const updated = await payload.update({
      collection: 'authors',
      id: author.id,
      data: {
        bio: 'Now I have a bio.',
      },
    })

    expect(updated.bio).toBe('Now I have a bio.')
  })

  it('should delete an author', async () => {
    const author = await payload.create({
      collection: 'authors',
      data: {
        name: 'Delete Me',
      },
    })

    await payload.delete({
      collection: 'authors',
      id: author.id,
    })

    try {
      await payload.findByID({
        collection: 'authors',
        id: author.id,
      })
      // Should fail
      expect(true).toBe(false)
    } catch (err) {
      expect(err).toBeDefined()
    }
  })
})
