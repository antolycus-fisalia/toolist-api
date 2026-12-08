# toolist-api

To install dependencies:

```bash
bun install
bun run db:generate
```

Copy `.env.example` to `.env` and set your database URL and a strong random
`JWT_SECRET` before starting the server. Client generation does not need a live
database or `.env`. Generated Prisma files are kept in Git; include all changed
and newly generated models when committing schema changes.

To run:

```bash
bun run dev
```

To type check:

```bash
bun run typecheck
```

Run `bun fmt` to format the code.

Run `bun test` for authentication, task-list ownership/CRUD, validation, limits,
and logger checks. Tests use synthetic credentials and a mocked database boundary;
they never modify the configured database. They do not replace real PostgreSQL
integration tests.

Prisma commands use the project's custom configuration file:

```bash
bun run db:validate
bun run db:status
```

### Existing migration safety

For a populated auth-only database, use the transactional, data-preserving
upgrade in [docs/legacy-database-upgrade.md](docs/legacy-database-upgrade.md).
It covers both the `user` to `username` rename and the password/timestamp upgrade.
Do not run it on a database that already has task tables.

Do not edit migrations that have already been applied. The migration
`20261201065347_add_task_lists_tasks_and_update_user` is already applied in the
local database. Its original SQL drops `password` instead of renaming it and
adds required columns without backfilling. It must not be replayed directly on
another populated database still using the old schema.

For such a database, first back it up and prepare an approved, environment-specific
upgrade: verify whether `password` contains password hashes, preserve those values
by renaming the column to `passwordHash`, backfill timestamps, then reconcile the
migration history only after verifying that the resulting schema matches. Never
mark a migration applied without doing and verifying the actual changes. Plaintext
passwords require a separate secure conversion or password-reset plan. Existing
data lost by an earlier migration can only be recovered from a suitable backup.
No database upgrade is performed by the install, generation, validation, or test scripts.

### Dependency security

`effect` is overridden to a patched `3.x` release because Prisma's config package
pins a vulnerable version. Recheck this override when upgrading Prisma. Run
`bun audit` after updating dependencies.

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
| GET | `/api/task-list` | Bearer JWT required |
| POST | `/api/task-list` | Bearer JWT required |
| GET | `/api/task-list/:id` | Bearer JWT required |
| PATCH | `/api/task-list/:id` | Bearer JWT required |
| DELETE | `/api/task-list/:id` | Bearer JWT required |
| GET | `/api/task` | Bearer JWT required |
| POST | `/api/task` | Bearer JWT required |
| GET | `/api/task/:id` | Bearer JWT required |
| PATCH | `/api/task/:id` | Bearer JWT required |
| DELETE | `/api/task/:id` | Bearer JWT required |

Task-list create and update accept only `{ "name": "Work" }`; the name is
trimmed and must contain 1-100 characters. IDs must be UUIDs. Create returns
`201`; reads, updates, and deletes return `200` (delete has `data: null`).
All record operations include the authenticated owner's ID in the database
filter. Missing and other users' lists both return `404`. Deleting a list that
still contains tasks returns `409`; tasks are never deleted implicitly.

The auth router is registered before `authMiddleware`, so login and register
respond without running JWT verification. Add protected routes below
`apiRoute.use('*', authMiddleware)`. Keep only public endpoints in `authRoute`.
This does not exempt every `/api/auth/*` path from authentication: unmatched
paths continue to the JWT middleware. The old `/auth/login` and `/auth/register`
URLs are no longer registered.

JWT verification lives in `src/middleware/auth.ts`, uses `HS256`, and requires
`JWT_SECRET`. Missing, invalid, or expired tokens on protected routes return
the shared `401 UNAUTHORIZED` JSON response.

### Tasks

Create a task with `POST /api/task`. Example input (replace the example list UUID
with an existing list owned by the authenticated user):

```json
{
  "taskListId": "00000000-0000-4000-8000-000000000003",
  "title": "Buy milk",
  "description": "Two bottles",
  "dueDate": "2026-12-01",
  "dueHour": 9,
  "dueMinute": 30,
  "isPriority": true,
  "isDone": false
}
```

- Required on create: `taskListId` (UUID) and `title` (trimmed, 1-200 characters).
- Optional: `description` (up to 5000 characters, default empty), `isPriority`
  and `isDone` (booleans, default false), and nullable schedule fields.
- `dueDate` is a valid calendar date `YYYY-MM-DD`, stored at UTC midnight.
  It is a calendar marker, not the task's time-zone-adjusted due instant.
  JSON responses serialize it as an ISO timestamp; use its date part for display.
- `dueHour` (0-23) and `dueMinute` (0-59) must be supplied together, either both
  numbers or both null. Setting a time requires including a nonnull `dueDate`
  in the same request, including on PATCH. No device timezone is inferred.
- `PATCH /api/task/:id` accepts any nonempty subset of create fields. Omitted
  fields stay unchanged. Use `{ "isDone": true }` to complete a task and
  `{ "isPriority": false }` to remove priority. A `taskListId` change moves
  the task only if both the source task and destination list belong to the user.
- `{ "dueDate": null }` clears date and time atomically.
  `{ "dueHour": null, "dueMinute": null }` removes only the time.
- `GET /api/task` lists all owned tasks with stable creation/ID ordering. Optional
  query parameters: `taskListId`, `isDone=true|false`, `isPriority=true|false`,
  and `dueDate=YYYY-MM-DD`. Combine them as needed. For a Today screen, send the
  user's local calendar date explicitly; the server does not guess their timezone.
  This initial endpoint returns an array without pagination.
- Unknown input/query fields and invalid IDs return `400`. Missing and foreign
  tasks/lists return `404`. Create returns `201`; detail/update/delete return
  `200`, with `data: null` on delete. Deletion removes only the task, not its list.

Task tests run real route/service/repository code against a mocked Prisma boundary
and check owner predicates, moving tasks, dates, schedule clearing, and error handling.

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
