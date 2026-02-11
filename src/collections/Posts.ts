import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', 'category', 'status'],
  },
  access: {
    read: () => true,
  },
  hooks: {
    beforeChange: [
      async ({ data, req, operation: _operation }) => {
        // [ENG-004] Hero Story Rotation Logic
        // Guard against recursive calls from this hook [Rule 56]
        if (req.context.internalRotation) return data

        // If the post being saved is marked as hero
        if (data.isHero === true) {
          const { payload } = req
          // Find any other post that is currently marked as hero
          const otherHeroes = await payload.find({
            collection: 'posts',
            where: {
              and: [
                {
                  isHero: {
                    equals: true,
                  },
                },
                {
                  id: {
                    not_equals: data.id || '', // Exclude current post if it's an update
                  },
                },
              ],
            },
          })

          // Unset 'isHero' for all other posts
          if (otherHeroes.docs.length > 0) {
            await Promise.all(
              otherHeroes.docs.map((post) =>
                payload.update({
                  collection: 'posts',
                  id: post.id,
                  data: {
                    isHero: false,
                  },
                  req,
                  context: {
                    internalRotation: true,
                  },
                }),
              ),
            )
          }
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'isHero',
      type: 'checkbox',
      label: 'Feature as Hero Story',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'Only one post can be the Hero at a time. Checking this will uncheck the previous hero.',
      },
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'authors',
      required: true,
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'publishedDate',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'seo',
      type: 'group',
      admin: {
        description: 'Optional SEO overrides for search and social sharing',
      },
      fields: [
        {
          name: 'metaTitle',
          type: 'text',
          maxLength: 60,
          admin: {
            description: 'Recommended: up to 60 characters. Falls back to post title.',
          },
        },
        {
          name: 'metaDescription',
          type: 'textarea',
          maxLength: 160,
          admin: {
            description: 'Recommended: up to 160 characters. Falls back to content excerpt.',
          },
        },
        {
          name: 'keywords',
          type: 'array',
          fields: [
            {
              name: 'keyword',
              type: 'text',
              required: true,
            },
          ],
          admin: {
            description: 'Optional keywords for internal SEO workflows.',
          },
        },
        {
          name: 'ogImage',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Social sharing image. Falls back to post hero image.',
          },
        },
        {
          name: 'canonicalUrl',
          type: 'text',
          admin: {
            description: 'Optional canonical URL override.',
          },
        },
        {
          name: 'noIndex',
          type: 'checkbox',
          defaultValue: false,
          admin: {
            description: 'Prevent this page from being indexed by search engines.',
          },
        },
      ],
    },
  ],
}
