import { Hono } from 'hono'
import { errorHandler, notFoundHandler } from './lib/error-handler'
import { apiRoute } from './routes/api.route'
import { requestLogger } from './middleware/request-logger'
import { authRateLimit } from './middleware/auth-rate-limit'
import { bodyLimit } from 'hono/body-limit'
import { errorResponse } from './lib/response'

const app = new Hono()

app.use('*', requestLogger())
app.use('/api/auth/login', authRateLimit(20))
app.use('/api/auth/register', authRateLimit(5))
app.use('*', bodyLimit({
  maxSize: 16 * 1024,
  onError: (c) => errorResponse(c, 'Request body exceeds 16 KiB', 'PAYLOAD_TOO_LARGE', 413),
}))
app.onError(errorHandler)
app.notFound(notFoundHandler)
app.route('/api', apiRoute)

export default app
