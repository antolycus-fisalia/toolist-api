import { Hono } from 'hono'
import { successResponse } from '../lib/response'
import { authRoute } from '../modules/auth/auth.route'
import { taskListRoute } from '../modules/task-list/task-list.route'
import { authMiddleware } from '../middleware/auth'
import { taskRoute } from '../modules/task/task.route'

export const apiRoute = new Hono()

// Public endpoints must respond before reaching the JWT middleware.
apiRoute.route('/auth', authRoute)

apiRoute.use('*', authMiddleware)
apiRoute.route('/task-list', taskListRoute)
apiRoute.route('/task', taskRoute)

// Register protected API routes below the middleware.
apiRoute.get('/', (c) => successResponse(c, null))
