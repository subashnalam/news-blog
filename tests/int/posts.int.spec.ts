import { getPayload, Payload } from 'payload'
import config from '@/payload.config'
import { describe, it, beforeAll, expect } from 'vitest'

let payload: Payload

describe('Posts Integration', () => {
  beforeAll(async () => {
    const payloadConfig = await config
    payload = await getPayload({ config: payloadConfig })
  })

  it('should create a post with relationships', async () => {
    // 1. Create Media (required for Post)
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
        name: 'post-hero.png',
        mimetype: 'image/png',
        size: 68,
      },
    })

    // 2. Create Author
    const author = await payload.create({
      collection: 'authors',
      data: {
        name: 'Post Author',
      },
    })

    // 3. Create Category
    const category = await payload.create({
      collection: 'categories',
      data: {
        name: 'Post Category',
        slug: 'post-cat',
      },
    })

    // 4. Create Post
    const post = await payload.create({
      collection: 'posts',
      data: {
        title: 'New Post',
        slug: 'new-post',
        heroImage: media.id,
        author: author.id,
        category: category.id,
        content: {
          root: {
            children: [
              {
                children: [
                  {
                    detail: 0,
                    format: 0,
                    mode: 'normal',
                    style: '',
                    text: 'Hello World',
                    type: 'text',
                    version: 1,
                  },
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                type: 'paragraph',
                version: 1,
              },
            ],
            direction: 'ltr',
            format: '',
            indent: 0,
            type: 'root',
            version: 1,
          },
        },
      },
      depth: 0,
    })

    expect(post.id).toBeDefined()
    expect(post.author).toBe(author.id)
    expect(post.category).toBe(category.id)
  })
})
