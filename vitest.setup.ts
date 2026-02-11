import { TextEncoder, TextDecoder } from 'util'

// Load .env files
import 'dotenv/config'

if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder
}
if (typeof global.TextDecoder === 'undefined') {
  global.TextDecoder = TextDecoder as unknown as typeof global.TextDecoder
}

if (!process.env.PAYLOAD_SECRET) {
  process.env.PAYLOAD_SECRET = 'test-secret-at-least-24-chars-long-123'
}

// Use a random DB for each run to avoid locks if tests are retried or run in parallel
process.env.DATABASE_URL = `file:./test-${Math.random().toString(36).substring(7)}.db`
