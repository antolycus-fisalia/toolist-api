import { HTTPException } from 'hono/http-exception'
import { sign } from 'hono/jwt'
import type { RegisterInput, LoginInput } from './auth.schema'
import * as repository from './auth.repository'

import { config } from '../../lib/config'

export async function register(input: RegisterInput) {
    const username = input.username.trim().toLowerCase()

    const passwordHash = await Bun.password.hash(input.password)

    const user = await repository.createUser({
        name: input.name,
        username,
        password: passwordHash,
    })

    if (!user) {
        throw new HTTPException(409, {
            message: 'Username already registered',
        })
    }

    return {
        message: 'Registration successful',
        user,
    }
}

export async function login(input: LoginInput) {
    const username = input.username.trim().toLowerCase()

    const user = await repository.findByUsername(username)

    if (!user) {
        throw new HTTPException(401, {
            message: 'Invalid username or password',
        })
    }

    const isValid = await Bun.password.verify(
        input.password,
        user.password,
    )

    if (!isValid) {
        throw new HTTPException(401, {
            message: 'Invalid username or password',
        })
    }

    const accessToken = await sign(
        {
            sub: user.id.toString(),
            exp: Math.floor(Date.now() / 1000) + 3600,
        },
        config.JWT_SECRET,
        'HS256'
    )

    return {
        message: 'Login successful',
        accessToken,
        user: {
            id: user.id,
            name: user.name,
            username: user.username,
        },
    }
}
