import { Hono } from "hono"
import { loginSchema, registerSchema } from "./auth.schema"
import * as authService from './auth.service'
import { successResponse } from "../../lib/response"
import { validateJson } from "../../lib/validator"

export const authRoute = new Hono()
    .post('/register', validateJson(registerSchema), async (c) => {
        const input = c.req.valid('json')
        const result = await authService.register(input)

        return successResponse(c, { user: result.user }, result.message, 201)
    })
    .post('/login', validateJson(loginSchema), async (c) => {
        const input = c.req.valid('json')
        const result = await authService.login(input)

        return successResponse(
            c,
            {
                token: result.accessToken,
                user: result.user,
            },
            result.message,
        )
    })
