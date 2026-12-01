import { describe, expect, test } from 'bun:test'
import { Hono } from 'hono'
import { HTTPException } from 'hono/http-exception'
import { createLogger } from '../lib/logger'
import { errorHandler, notFoundHandler } from '../lib/error-handler'
import { requestLogger } from './request-logger'

function fixture() {
  const lines: string[] = []
  const log = createLogger({ write: (line) => { lines.push(line) } }, 'info')
  const app = new Hono()
  app.use('*', requestLogger(log))
  app.onError(errorHandler)
  app.notFound(notFoundHandler)
  app.post('/users/:id', (c) => c.json({ token: 'private-response' }))
  app.get('/unauthorized', () => { throw new HTTPException(401, { message: 'Unauthorized' }) })
  app.get('/broken', () => { throw new Error('private-error-password') })
  return { app, log, lines }
}

describe('request logging', () => {
  test('records timing, status and a generated request ID without sensitive request data', async () => {
    const { app, lines } = fixture()
    const response = await app.request('/users/private-id?token=private-query', {
      method: 'POST',
      headers: {
        authorization: 'Bearer private-header',
        'content-type': 'application/json',
        'x-request-id': 'untrusted-id',
      },
      body: JSON.stringify({ password: 'private-body' }),
    })
    expect(lines).toHaveLength(1)
    const entry = JSON.parse(lines[0]!)
    expect(entry.level).toBe(30)
    expect(entry.method).toBe('POST')
    expect(entry.route).toBe('/users/:id')
    expect(entry.status).toBe(200)
    expect(entry.durationMs).toBeGreaterThanOrEqual(0)
    expect(entry.requestId).toBe(response.headers.get('x-request-id'))
    expect(entry.requestId).not.toBe('untrusted-id')
    expect(lines.join('')).not.toContain('private-')
  })

  test('logs unauthorized and missing routes once at warning level', async () => {
    const { app, lines } = fixture()
    for (const [path, status] of [['/unauthorized', 401], ['/missing', 404]] as const) {
      const response = await app.request(path)
      expect(response.status).toBe(status)
    }
    expect(lines).toHaveLength(2)
    expect(lines.map((line) => JSON.parse(line).level)).toEqual([40, 40])
  })

  test('logs a handled server error once without leaking its message', async () => {
    const { app, lines } = fixture()
    const response = await app.request('/broken')
    expect(response.status).toBe(500)
    expect(lines).toHaveLength(1)
    const entry = JSON.parse(lines[0]!)
    expect(entry.level).toBe(50)
    expect(entry.err.type).toBe('Error')
    expect(entry.err.stack).toContain('at ')
    expect(entry.requestId).toBe(response.headers.get('x-request-id'))
    expect(lines.join('')).not.toContain('private-error-password')
    expect(await response.text()).not.toContain('private-error-password')
  })

  test('redacts known credential fields in application logs', () => {
    const { log, lines } = fixture()
    log.info({ password: 'private-password', data: { token: 'private-token' } }, 'Example')
    const entry = JSON.parse(lines[0]!)
    expect(entry.password).toBe('[REDACTED]')
    expect(entry.data.token).toBe('[REDACTED]')
  })

  test('honors the configured log level', () => {
    const lines: string[] = []
    const log = createLogger({ write: (line) => { lines.push(line) } }, 'warn')
    log.info('Hidden')
    log.warn('Visible')
    expect(lines).toHaveLength(1)
    expect(JSON.parse(lines[0]!).msg).toBe('Visible')
  })
})
