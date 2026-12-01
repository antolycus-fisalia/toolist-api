import 'dotenv/config'
import { z } from 'zod'

const schema = z.object({
  DATABASE_URL: z.string().trim().min(1).url().refine(
    (value) => URL.canParse(value) && ['postgres:', 'postgresql:'].includes(new URL(value).protocol),
  ),
  JWT_SECRET: z.string().refine((value) => value.trim().length > 0),
})

const result = schema.safeParse(process.env)
if (!result.success) {
  // Report configuration names only, never their values.
  const fields = [...new Set(result.error.issues.map((issue) => issue.path.join('.')))]
  throw new Error(`Missing or invalid configuration: ${fields.join(', ')}`)
}

export const config = Object.freeze(result.data)
