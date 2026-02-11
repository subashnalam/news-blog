import { getPayload, Payload } from 'payload'
import config from '@/payload.config'
import { describe, it, beforeAll, expect } from 'vitest'

let payload: Payload

describe('Authentication Integration', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('should create an admin user', async () => {
    const user = await payload.create({
      collection: 'users',
      data: {
        email: 'admin@test.com',
        password: 'password123',
      },
    })

    expect(user.id).toBeDefined()
    expect(user.email).toBe('admin@test.com')
  })

  it('should login a user', async () => {
    // Ensure user exists
    try {
      await payload.create({
        collection: 'users',
        data: {
          email: 'login@test.com',
          password: 'password123',
        },
      })
    } catch (_e) {
      // Ignore if user already exists
    }

    const { token, user } = await payload.login({
      collection: 'users',
      data: {
        email: 'login@test.com',
        password: 'password123',
      },
    })

    expect(token).toBeDefined()
    expect(user.email).toBe('login@test.com')
  })
})
