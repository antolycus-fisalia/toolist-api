# toolist-api

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run dev
```

To type check:

```bash
bun run typecheck
```

Run `bun fmt` to format the code.

## Logging

Pino writes JSON logs to the terminal. Each request records its generated
`requestId`, HTTP method, route pattern, status and duration in milliseconds.
The response includes `X-Request-ID` for matching a client error to its log.
Successful requests use `info`, 4xx responses use `warn`, and 5xx use `error`.

Set `LOG_LEVEL=debug` (or `info`, `warn`, `error`, `silent`) in your environment;
the default is `info`. Logs are not written to a file automatically.

For application events, import `logger` from `src/lib/logger.ts` and use
`logger.info({ event: 'example_event' }, 'Example message')`.
Do not log request/response bodies, raw headers, credentials or complete user objects.
Request logging excludes these fields and query strings. Common credential fields
are also redacted as a second layer; this is not a substitute for choosing safe fields.
Server errors include their type and stack frames, but omit raw error messages
and causes because they may contain private data.

Run logger checks with `bun test`.

## API routes and authentication

### Input and request limits

- Registration name: trimmed, 3–100 characters.
- Username: trimmed, lowercase, 1–50 characters.
- Registration password: 8–128 characters, not whitespace-only. Login accepts
  1–128 characters for existing accounts. Password values are never trimmed.
- Request bodies: maximum 16 KiB; larger bodies return JSON `413 PAYLOAD_TOO_LARGE`.
- Per socket IP, per 15-minute fixed window: 20 login attempts and 5 registration
  attempts, including successful and invalid requests. Excess attempts return
  JSON `429 TOO_MANY_REQUESTS` with a `Retry-After` header in seconds.
- Rate limits are held in bounded process memory and reset on restart. They are
  intended for this single Bun server. Multiple instances need a shared store;
  behind a reverse proxy, clients share the proxy IP until trusted proxy handling
  is configured. Client-supplied forwarding headers are not used.
- `src/lib/config.ts` validates `DATABASE_URL` (PostgreSQL URL) and nonblank
  `JWT_SECRET` at startup, reporting only invalid field names, never secret values.

All application endpoints are mounted under `/api` in `src/app.ts`.
Route registration is kept in `src/routes/api.route.ts`:

| Method | Endpoint | Authentication |
| --- | --- | --- |
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/register` | Public |
| GET | `/api` | Bearer JWT required |

The auth router is registered before `authMiddleware`, so login and register
respond without running JWT verification. Add protected routes below
`apiRoute.use('*', authMiddleware)`. Keep only public endpoints in `authRoute`.
This does not exempt every `/api/auth/*` path from authentication: unmatched
paths continue to the JWT middleware. The old `/auth/login` and `/auth/register`
URLs are no longer registered.

JWT verification lives in `src/middleware/auth.ts`, uses `HS256`, and requires
`JWT_SECRET`. Missing, invalid, or expired tokens on protected routes return
the shared `401 UNAUTHORIZED` JSON response.

## JSON responses

Shared helpers in `src/lib/response.ts` define the response format:

- Success: `{ success: true, message, data }`.
- Error: `{ success: false, message, error: { code, details? } }`.
- `details`, when present, contains `{ field, message }` validation issues.

Routes use `successResponse`. Register returns `201` with `data.user`;
login returns `200` with `data.token` and `data.user`.

Use `validateJson(schema)` from `src/lib/validator.ts` for JSON input.
Validation failures throw `HTTPException(400)` with the Zod error in `cause`.
The global error handler in `src/lib/error-handler.ts`, registered through
`app.onError` in `src/app.ts`, turns these into `VALIDATION_ERROR` responses,
including field details. Malformed JSON returns `BAD_REQUEST`.

Services can throw `HTTPException` with a status and message. For example,
`HTTPException(401)` becomes `UNAUTHORIZED`, and `HTTPException(409)` becomes
`CONFLICT`. JWT errors use the same handler and retain `WWW-Authenticate`.
Unexpected errors and server errors hide internal details and are logged.
Unwrapped internal Zod errors return `500`, not input-validation errors.
Unknown endpoints use `app.notFound` with the same error helper.

This project was created using `bun init` in bun v1.4.5. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
