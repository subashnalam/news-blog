import configPromise from '@payload-config'
import { getPayload } from 'payload'

export const GET = async (_request: Request) => {
  const payload = await getPayload({
    config: configPromise,
  })

  // Example: Get some data to demonstrate payload usage
  const { docs: posts } = await payload.find({
    collection: 'posts',
    limit: 5,
  })

  return Response.json({
    message: 'This is an example of a custom route.',
    postCount: posts.length,
  })
}
