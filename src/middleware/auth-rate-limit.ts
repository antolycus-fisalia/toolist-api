import { getConnInfo } from '@hono/bun'
import { createMiddleware } from 'hono/factory'
import { errorResponse } from '../lib/response'

const windowMs = 15 * 60 * 1000
const maxEntries = 10_000

// Single-process limiter. Proxy forwarding headers are deliberately not trusted.
export function authRateLimit(limit: number) {
  const buckets = new Map<string, { count: number; resetAt: number }>()
  let nextCleanup = 0

  return createMiddleware(async (c, next) => {
    if (c.req.method !== 'POST') return next()

    const now = Date.now()
    if (now >= nextCleanup) {
      for (const [key, bucket] of buckets) {
        if (bucket.resetAt <= now) buckets.delete(key)
      }
      nextCleanup = now + 60_000
    }

    let address = 'unknown'
    try {
      address = getConnInfo(c).remote.address ?? 'unknown'
    } catch {
      // In-process requests have no socket; keep a shared limit instead of bypassing it.
    }
    let bucket = buckets.get(address)
    if (!bucket || bucket.resetAt <= now) {
      if (!bucket && buckets.size >= maxEntries) {
        c.header('Retry-After', '60')
        return errorResponse(c, 'Too many requests. Try again later', 'TOO_MANY_REQUESTS', 429)
      }
      bucket = { count: 0, resetAt: now + windowMs }
      buckets.set(address, bucket)
    }

    if (bucket.count >= limit) {
      c.header('Retry-After', String(Math.max(1, Math.ceil((bucket.resetAt - now) / 1000))))
      return errorResponse(c, 'Too many attempts. Try again later', 'TOO_MANY_REQUESTS', 429)
    }
    bucket.count++
    await next()
  })
}
