import { zValidator } from '@hono/zod-validator'
import { HTTPException } from 'hono/http-exception'
import type { z } from 'zod'

export function validateJson<T extends z.ZodType>(schema: T) {
    return zValidator('json', schema, (result) => {
        if (!result.success) {
            throw new HTTPException(400, {
                message: 'Validation failed',
                cause: result.error,
            })
        }
    })
}
