import { z } from 'zod'

export const registerSchema = z.object({
    name: z.string().trim().min(3).max(100),
    username: z.string().trim().toLowerCase().min(1).max(50),
    password: z.string().min(8).max(128).refine(
        (value) => value.trim().length > 0,
        'Password cannot contain only whitespace',
    ),
})

export const loginSchema = z.object({
    username: z.string().trim().toLowerCase().min(1).max(50),
    password: z.string().min(1).max(128).refine(
        (value) => value.trim().length > 0,
        'Password cannot contain only whitespace',
    ),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
