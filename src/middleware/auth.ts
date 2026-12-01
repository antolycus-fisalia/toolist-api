import { jwt } from 'hono/jwt'

import { config } from '../lib/config'

export const authMiddleware = jwt({
  secret: config.JWT_SECRET,
  alg: 'HS256',
})
