import { createMiddleware } from 'hono/factory'
import type { Logger } from 'pino'
import { logger } from '../lib/logger'
import { routePath } from 'hono/route'

export function requestLogger(log: Logger = logger) {
  return createMiddleware(async (c, next) => {
    // Generate locally instead of trusting arbitrary client-provided IDs.
    const requestId = crypto.randomUUID()
    const start = performance.now()
    c.header('X-Request-ID', requestId)

    await next()

    c.header('X-Request-ID', requestId)
    const status = c.res.status
    const fields = {
      requestId,
      method: c.req.method,
      // Route patterns avoid recording query strings and dynamic path values.
      route: routePath(c) || '(unmatched)',
      status,
      durationMs: Math.round((performance.now() - start) * 100) / 100,
      ...(status >= 500 && c.error ? { err: c.error } : {}),
    }

    if (status >= 500) {
      log.error(fields, 'HTTP request completed')
    } else if (status >= 400) {
      log.warn(fields, 'HTTP request completed')
    } else {
      log.info(fields, 'HTTP request completed')
    }
  })
}
