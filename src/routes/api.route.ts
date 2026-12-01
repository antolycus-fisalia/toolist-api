import { Hono } from 'hono'
import { successResponse } from '../lib/response'
import { authMiddleware } from '../middleware/auth'
import { authRoute } from '../modules/auth/auth.route'

export const apiRoute = new Hono()

// Public endpoints must respond before reaching the JWT middleware.
apiRoute.route('/auth', authRoute)

apiRoute.use('*', authMiddleware)

// Register protected API routes below the middleware.
apiRoute.get('/', (c) => successResponse(c, null))
