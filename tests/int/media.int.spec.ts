import { getPayload, Payload } from 'payload'
import config from '@/payload.config'
import { describe, it, beforeAll, expect } from 'vitest'

let payload: Payload

describe('Media Integration', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('should create media with simulated upload', async () => {
    const media = await payload.create({
      collection: 'media',
      data: {
        alt: 'Test Image',
      },
      file: {
        data: Buffer.from(
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
          'base64',
        ),
        name: 'test.png',
        mimetype: 'image/png',
        size: 68,
      },
    })

    expect(media.id).toBeDefined()
    expect(media.alt).toBe('Test Image')
    expect(media.filename).toContain('test')
  })
})
