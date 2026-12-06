import { afterEach, describe, expect, mock, spyOn, test } from 'bun:test'
import { Hono } from 'hono'
import { sign, verify } from 'hono/jwt'

// Synthetic configuration only. Every database operation in this suite is mocked.
process.env.JWT_SECRET = 'test-only-secret-not-used-outside-this-process'
process.env.DATABASE_URL = 'postgresql://test:test@127.0.0.1:1/test'
process.env.LOG_LEVEL = 'silent'

const noDatabase = () => { throw new Error('Unexpected database call in test') }
mock.module('../src/lib/prisma', () => ({
    prisma: {
        taskList: {
            findMany: noDatabase,
            findUnique: noDatabase,
            create: noDatabase,
            update: noDatabase,
            delete: noDatabase,
        },
        user: { findUnique: noDatabase, create: noDatabase },
        task: {
            findMany: noDatabase,
            findUnique: noDatabase,
            create: noDatabase,
            update: noDatabase,
            delete: noDatabase,
        },
    },
}))

const { default: app } = await import('../src/app')
const { prisma } = await import('../src/lib/prisma')
const { Prisma } = await import('../src/generated/prisma/client')
const { createLogger } = await import('../src/lib/logger')
const { errorHandler, notFoundHandler } = await import('../src/lib/error-handler')
const { requestLogger } = await import('../src/middleware/request-logger')
const { authRateLimit } = await import('../src/middleware/auth-rate-limit')
const { registerSchema, loginSchema } = await import('../src/modules/auth/auth.schema')
const owner = '00000000-0000-4000-8000-000000000001'
const other = '00000000-0000-4000-8000-000000000002'
const id = '00000000-0000-4000-8000-000000000003'
const record = { id, name: 'Work', userId: owner, createdAt: new Date(), updatedAt: new Date() }

afterEach(() => mock.restore())

async function errorBody(response: Response) {
    return await response.json() as { error: { code: string; details: { field: string }[] } }
}

function databaseError(code: string) {
    return new Prisma.PrismaClientKnownRequestError('Synthetic database error', {
        code, clientVersion: '7.10.1',
    })
}

async function request(path: string, method = 'GET', body?: unknown, userId = owner) {
    const token = await sign({ sub: userId, exp: Math.floor(Date.now() / 1000) + 60 }, process.env.JWT_SECRET!, 'HS256')
    return app.request(path, {
        method,
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    })
}

describe('authentication and input limits', () => {
    test('API root and task lists require authentication', async () => {
        for (const path of ['/api', '/api/task-list', `/api/task-list/${id}`]) {
            const response = await app.request(path)
            expect(response.status).toBe(401)
            expect((await errorBody(response)).error.code).toBe('UNAUTHORIZED')
            expect(response.headers.has('www-authenticate')).toBe(true)
        }
    })

    test('valid token can access API root', async () => {
        expect((await request('/api')).status).toBe(200)
    })

    test('invalid, expired, and subjectless tokens are rejected', async () => {
        const tokens = [
            'invalid',
            await sign({ sub: owner, exp: 1 }, process.env.JWT_SECRET!, 'HS256'),
            await sign({ exp: Math.floor(Date.now() / 1000) + 60 }, process.env.JWT_SECRET!, 'HS256'),
        ]
        for (const token of tokens) {
            expect((await app.request('/api', { headers: { authorization: `Bearer ${token}` } })).status).toBe(401)
        }
    })

    test('registration and login remain public with invalid input returning 400', async () => {
        for (const path of ['/api/auth/login', '/api/auth/register']) {
            const response = await app.request(path, {
                method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}',
            })
            expect(response.status).toBe(400)
            expect((await errorBody(response)).error.code).toBe('VALIDATION_ERROR')
        }
    })

    test('passwords and usernames are validated and normalized', () => {
        const input = registerSchema.parse({ name: ' Test User ', username: ' EXAMPLE ', password: ' password ' })
        expect(input).toEqual({ name: 'Test User', username: 'example', password: ' password ' })
        expect(registerSchema.safeParse({ name: 'Test', username: 'test', password: '        ' }).success).toBe(false)
        expect(loginSchema.safeParse({ username: 'test', password: 'x'.repeat(129) }).success).toBe(false)
    })

    test('registration hashes passwords and never returns the hash', async () => {
        const user = { id: owner, name: 'Test User', username: 'example' }
        const query = spyOn(prisma.user, 'create').mockResolvedValue({ ...user, passwordHash: 'not-returned', createdAt: new Date(), updatedAt: new Date() })
        // Match Prisma's select projection rather than returning a password field.
        query.mockResolvedValue(user as Awaited<ReturnType<typeof prisma.user.create>>)
        const response = await app.request('/api/auth/register', {
            method: 'POST', headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ name: 'Test User', username: ' EXAMPLE ', password: 'sample-password' }),
        })
        expect(response.status).toBe(201)
        expect(await response.json()).toMatchObject({ data: { user } })
        const data = query.mock.calls[0]![0]!.data
        expect(data.username).toBe('example')
        expect(data.passwordHash).not.toBe('sample-password')
        expect(await Bun.password.verify('sample-password', data.passwordHash!)).toBe(true)
    })

    test('duplicate registration returns 409', async () => {
        spyOn(prisma.user, 'create').mockRejectedValue(databaseError('P2002'))
        const response = await app.request('/api/auth/register', {
            method: 'POST', headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ name: 'Test User', username: 'example', password: 'sample-password' }),
        })
        expect(response.status).toBe(409)
    })

    test('login returns a signed expiring token without password hash', async () => {
        const passwordHash = await Bun.password.hash('sample-password')
        spyOn(prisma.user, 'findUnique').mockResolvedValue({
            id: owner, name: 'Test User', username: 'example', passwordHash,
            createdAt: new Date(), updatedAt: new Date(),
        })
        const response = await app.request('/api/auth/login', {
            method: 'POST', headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ username: ' EXAMPLE ', password: 'sample-password' }),
        })
        expect(response.status).toBe(200)
        const body = await response.json() as { data: { token: string; user: Record<string, unknown> } }
        expect(body.data.user).toEqual({ id: owner, name: 'Test User', username: 'example' })
        const payload = await verify(body.data.token, process.env.JWT_SECRET!, 'HS256')
        expect(payload.sub).toBe(owner)
        expect(payload.exp!).toBeGreaterThan(Math.floor(Date.now() / 1000))
    })

    test('unknown user and incorrect password return the same error', async () => {
        const query = spyOn(prisma.user, 'findUnique').mockResolvedValue(null)
        const login = () => app.request('/api/auth/login', {
            method: 'POST', headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ username: 'example', password: 'wrong-password' }),
        })
        const missing = await login()
        query.mockResolvedValue({
            id: owner, name: 'Test User', username: 'example',
            passwordHash: await Bun.password.hash('sample-password'),
            createdAt: new Date(), updatedAt: new Date(),
        })
        const incorrect = await login()
        expect(missing.status).toBe(401)
        expect(incorrect.status).toBe(401)
        expect(await missing.json()).toEqual(await incorrect.json())
    })

    test('malformed JSON returns the shared error format', async () => {
        const token = await sign({ sub: owner, exp: Math.floor(Date.now() / 1000) + 60 }, process.env.JWT_SECRET!, 'HS256')
        const response = await app.request('/api/task-list', {
            method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: '{',
        })
        expect(response.status).toBe(400)
        expect((await errorBody(response)).error.code).toBe('BAD_REQUEST')
    })

    test('bodies larger than 16 KiB are rejected', async () => {
        expect((await request('/api/task-list', 'POST', { name: 'x'.repeat(16384) })).status).toBe(413)
    })

    test('rate limiter includes Retry-After', async () => {
        const limited = new Hono()
        limited.use('*', authRateLimit(2))
        limited.post('/', c => c.text('ok'))
        expect((await limited.request('/', { method: 'POST' })).status).toBe(200)
        expect((await limited.request('/', { method: 'POST' })).status).toBe(200)
        const response = await limited.request('/', { method: 'POST' })
        expect(response.status).toBe(429)
        expect(Number(response.headers.get('retry-after'))).toBeGreaterThan(0)
    })
})

describe('task lists through real routes, services, and repositories', () => {
    test('lists only the authenticated user records with stable ordering', async () => {
        const query = spyOn(prisma.taskList, 'findMany').mockResolvedValue([record])
        const response = await request('/api/task-list')
        expect(response.status).toBe(200)
        expect(await response.json()).toMatchObject({ data: [{ id }] })
        expect(query).toHaveBeenCalledWith({ where: { userId: owner }, orderBy: [{ createdAt: 'asc' }, { id: 'asc' }] })
    })

    test('creates a trimmed list with status 201 and server-side owner', async () => {
        const query = spyOn(prisma.taskList, 'create').mockResolvedValue(record)
        const response = await request('/api/task-list', 'POST', { name: ' Work ' })
        expect(response.status).toBe(201)
        expect(query).toHaveBeenCalledWith({ data: { name: 'Work', userId: owner } })
    })

    test('rejects blank, oversized, and unknown fields before querying', async () => {
        const query = spyOn(prisma.taskList, 'create')
        for (const body of [{ name: ' ' }, { name: 'x'.repeat(101) }, { name: 'Work', userId: other }]) {
            expect((await request('/api/task-list', 'POST', body)).status).toBe(400)
        }
        expect(query).not.toHaveBeenCalled()
    })

    test('reads a list only with its owner predicate', async () => {
        const query = spyOn(prisma.taskList, 'findUnique').mockResolvedValue(record)
        expect((await request(`/api/task-list/${id}`)).status).toBe(200)
        expect(query).toHaveBeenCalledWith({ where: { id, userId: owner } })
    })

    test('hides missing and another user lists with 404', async () => {
        spyOn(prisma.taskList, 'findUnique').mockResolvedValue(null)
        const response = await request(`/api/task-list/${id}`, 'GET', undefined, other)
        expect(response.status).toBe(404)
        expect((await errorBody(response)).error.code).toBe('NOT_FOUND')
    })

    test('updates atomically with owner predicate', async () => {
        const query = spyOn(prisma.taskList, 'update').mockResolvedValue({ ...record, name: 'Home' })
        expect((await request(`/api/task-list/${id}`, 'PATCH', { name: ' Home ' })).status).toBe(200)
        expect(query).toHaveBeenCalledWith({ where: { id, userId: owner }, data: { name: 'Home' } })
    })

    test('missing or foreign-owner update is 404', async () => {
        const query = spyOn(prisma.taskList, 'update').mockRejectedValue(databaseError('P2025'))
        expect((await request(`/api/task-list/${id}`, 'PATCH', { name: 'Home' }, other)).status).toBe(404)
        expect(query).toHaveBeenCalledWith({ where: { id, userId: other }, data: { name: 'Home' } })
    })

    test('deletes only an owned empty list', async () => {
        const query = spyOn(prisma.taskList, 'delete').mockResolvedValue(record)
        const response = await request(`/api/task-list/${id}`, 'DELETE')
        expect(response.status).toBe(200)
        expect(await response.json()).toMatchObject({ data: null })
        expect(query).toHaveBeenCalledWith({ where: { id, userId: owner } })
    })

    test('missing or foreign-owner deletion is 404', async () => {
        const query = spyOn(prisma.taskList, 'delete').mockRejectedValue(databaseError('P2025'))
        expect((await request(`/api/task-list/${id}`, 'DELETE', undefined, other)).status).toBe(404)
        expect(query).toHaveBeenCalledWith({ where: { id, userId: other } })
    })

    test('nonempty list deletion is 409, not an internal error', async () => {
        spyOn(prisma.taskList, 'delete').mockRejectedValue(databaseError('P2003'))
        const response = await request(`/api/task-list/${id}`, 'DELETE')
        expect(response.status).toBe(409)
        expect((await errorBody(response)).error.code).toBe('CONFLICT')
    })

    test('invalid IDs fail validation for all item methods', async () => {
        for (const method of ['GET', 'PATCH', 'DELETE']) {
            const response = await request('/api/task-list/not-a-uuid', method, method === 'PATCH' ? { name: 'Home' } : undefined)
            expect(response.status).toBe(400)
            expect((await errorBody(response)).error.details[0]!.field).toBe('id')
        }
    })

    test('unexpected database errors are hidden', async () => {
        spyOn(prisma.taskList, 'update').mockRejectedValue(new Error('sensitive-query-value'))
        const response = await request(`/api/task-list/${id}`, 'PATCH', { name: 'Home' })
        expect(response.status).toBe(500)
        expect(await response.text()).not.toContain('sensitive-query-value')
    })
})

describe('tasks through real routes, services, and repositories', () => {
    const taskId = '00000000-0000-4000-8000-000000000004'
    const task = {
        id: taskId, taskListId: id, title: 'Buy milk', description: '',
        dueDate: null, dueHour: null, dueMinute: null, isDone: false, isPriority: false,
        createdAt: new Date(), updatedAt: new Date(),
    }

    test('every task method requires a token', async () => {
        for (const [method, path] of [['GET', '/api/task'], ['POST', '/api/task'], ['GET', `/api/task/${taskId}`], ['PATCH', `/api/task/${taskId}`], ['DELETE', `/api/task/${taskId}`]]) {
            expect((await app.request(path!, { method })).status).toBe(401)
        }
    })

    test('lists all tasks only from owned task lists', async () => {
        const query = spyOn(prisma.task, 'findMany').mockResolvedValue([task])
        const response = await request('/api/task')
        expect(response.status).toBe(200)
        expect(await response.json()).toMatchObject({ data: [{ id: taskId }] })
        expect(query).toHaveBeenCalledWith({
            where: { taskList: { userId: owner } },
            orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
        })
    })

    test('filters by list, done, priority and calendar date without coercing false to true', async () => {
        const listQuery = spyOn(prisma.taskList, 'findUnique').mockResolvedValue(record)
        const query = spyOn(prisma.task, 'findMany').mockResolvedValue([])
        expect((await request(`/api/task?taskListId=${id}&isDone=false&isPriority=true&dueDate=2026-12-01`)).status).toBe(200)
        expect(listQuery).toHaveBeenCalledWith({ where: { id, userId: owner } })
        expect(query).toHaveBeenCalledWith({
            where: {
                taskListId: id, isDone: false, isPriority: true, taskList: { userId: owner },
                dueDate: { gte: new Date('2026-12-01T00:00:00.000Z'), lt: new Date('2026-12-02T00:00:00.000Z') },
            },
            orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
        })
    })

    test('missing or foreign list filter returns 404 before querying tasks', async () => {
        spyOn(prisma.taskList, 'findUnique').mockResolvedValue(null)
        const query = spyOn(prisma.task, 'findMany')
        expect((await request(`/api/task?taskListId=${id}`, 'GET', undefined, other)).status).toBe(404)
        expect(query).not.toHaveBeenCalled()
    })

    test('invalid query fields, dates and boolean values return 400', async () => {
        const query = spyOn(prisma.task, 'findMany')
        for (const suffix of ['taskListId=bad', 'isDone=1', 'isPriority=FALSE', 'dueDate=2026-02-30', 'dueDate=garbage', 'unknown=yes']) {
            expect((await request(`/api/task?${suffix}`)).status).toBe(400)
        }
        expect(query).not.toHaveBeenCalled()
    })

    test('creates task with atomic owned-list connect and 201 status', async () => {
        const query = spyOn(prisma.task, 'create').mockResolvedValue(task)
        const response = await request('/api/task', 'POST', { title: ' Buy milk ', taskListId: id })
        expect(response.status).toBe(201)
        expect(query).toHaveBeenCalledWith({ data: { title: 'Buy milk', taskList: { connect: { id, userId: owner } } } })
    })

    test('stores date at UTC midnight and accepts midnight time and explicit flags', async () => {
        const query = spyOn(prisma.task, 'create').mockResolvedValue(task)
        const response = await request('/api/task', 'POST', {
            title: 'Buy milk', description: 'Note', taskListId: id,
            dueDate: '2026-12-01', dueHour: 0, dueMinute: 0, isDone: false, isPriority: true,
        })
        expect(response.status).toBe(201)
        expect(query).toHaveBeenCalledWith({ data: {
            title: 'Buy milk', description: 'Note', dueDate: new Date('2026-12-01T00:00:00.000Z'),
            dueHour: 0, dueMinute: 0, isDone: false, isPriority: true,
            taskList: { connect: { id, userId: owner } },
        } })
    })

    test('rejects invalid bodies and inconsistent schedules without database access', async () => {
        const query = spyOn(prisma.task, 'create')
        const bodies = [
            { title: ' ' }, { title: 'x'.repeat(201) }, { description: 'x'.repeat(5001) },
            { taskListId: 'bad' }, { userId: other }, { isDone: 'false' },
            { dueDate: '2026-02-30' }, { dueDate: 'not-a-date' }, { dueDate: '2026-12-01T10:00:00Z' },
            { dueHour: 24, dueMinute: 0, dueDate: '2026-12-01' },
            { dueHour: 0, dueMinute: 60, dueDate: '2026-12-01' },
            { dueHour: 1.5, dueMinute: 0, dueDate: '2026-12-01' },
            { dueHour: 10 }, { dueMinute: 10 }, { dueHour: 10, dueMinute: null },
            { dueHour: 10, dueMinute: 30 }, { dueDate: null, dueHour: 10, dueMinute: 30 },
        ]
        for (const body of bodies) {
            const response = await request('/api/task', 'POST', { title: 'Buy milk', taskListId: id, ...body })
            expect(response.status).toBe(400)
            expect((await errorBody(response)).error.code).toBe('VALIDATION_ERROR')
        }
        expect(query).not.toHaveBeenCalled()
    })

    test('create cannot connect another user list', async () => {
        const query = spyOn(prisma.task, 'create').mockRejectedValue(databaseError('P2025'))
        expect((await request('/api/task', 'POST', { title: 'Buy milk', taskListId: id }, other)).status).toBe(404)
        expect(query).toHaveBeenCalledWith({ data: { title: 'Buy milk', taskList: { connect: { id, userId: other } } } })
    })

    test('detail includes owner relation in lookup', async () => {
        const query = spyOn(prisma.task, 'findUnique').mockResolvedValue(task)
        expect((await request(`/api/task/${taskId}`)).status).toBe(200)
        expect(query).toHaveBeenCalledWith({ where: { id: taskId, taskList: { userId: owner } } })
    })

    test('missing and foreign task detail is 404', async () => {
        const query = spyOn(prisma.task, 'findUnique').mockResolvedValue(null)
        expect((await request(`/api/task/${taskId}`, 'GET', undefined, other)).status).toBe(404)
        expect(query).toHaveBeenCalledWith({ where: { id: taskId, taskList: { userId: other } } })
    })

    test('PATCH can independently toggle done and priority while preserving omitted fields', async () => {
        const query = spyOn(prisma.task, 'update').mockResolvedValue(task)
        expect((await request(`/api/task/${taskId}`, 'PATCH', { isDone: true, isPriority: false })).status).toBe(200)
        expect(query).toHaveBeenCalledWith({
            where: { id: taskId, taskList: { userId: owner } }, data: { isDone: true, isPriority: false },
        })
    })

    test('moving task checks both source ownership and destination list ownership atomically', async () => {
        const query = spyOn(prisma.task, 'update').mockResolvedValue(task)
        expect((await request(`/api/task/${taskId}`, 'PATCH', { taskListId: id })).status).toBe(200)
        expect(query).toHaveBeenCalledWith({
            where: { id: taskId, taskList: { userId: owner } },
            data: { taskList: { connect: { id, userId: owner } } },
        })
        query.mockRejectedValue(databaseError('P2025'))
        expect((await request(`/api/task/${taskId}`, 'PATCH', { taskListId: other })).status).toBe(404)
    })

    test('clearing dueDate clears time in the same update', async () => {
        const query = spyOn(prisma.task, 'update').mockResolvedValue(task)
        expect((await request(`/api/task/${taskId}`, 'PATCH', { dueDate: null })).status).toBe(200)
        expect(query).toHaveBeenCalledWith({
            where: { id: taskId, taskList: { userId: owner } }, data: { dueDate: null, dueHour: null, dueMinute: null },
        })
    })

    test('clearing time leaves date unchanged', async () => {
        const query = spyOn(prisma.task, 'update').mockResolvedValue(task)
        expect((await request(`/api/task/${taskId}`, 'PATCH', { dueHour: null, dueMinute: null })).status).toBe(200)
        expect(query).toHaveBeenCalledWith({
            where: { id: taskId, taskList: { userId: owner } }, data: { dueHour: null, dueMinute: null },
        })
    })

    test('PATCH rejects empty bodies, unknown fields, null title and partial times', async () => {
        const query = spyOn(prisma.task, 'update')
        for (const body of [{}, { title: null }, { userId: other }, { dueHour: 9 }, { dueMinute: null }, { dueHour: 9, dueMinute: 0 }]) {
            expect((await request(`/api/task/${taskId}`, 'PATCH', body)).status).toBe(400)
        }
        expect(query).not.toHaveBeenCalled()
    })

    test('foreign-owner update returns 404 with owner predicate', async () => {
        const query = spyOn(prisma.task, 'update').mockRejectedValue(databaseError('P2025'))
        expect((await request(`/api/task/${taskId}`, 'PATCH', { title: 'Changed' }, other)).status).toBe(404)
        expect(query).toHaveBeenCalledWith({
            where: { id: taskId, taskList: { userId: other } }, data: { title: 'Changed' },
        })
    })

    test('delete is owner scoped and returns data null', async () => {
        const query = spyOn(prisma.task, 'delete').mockResolvedValue(task)
        const response = await request(`/api/task/${taskId}`, 'DELETE')
        expect(response.status).toBe(200)
        expect(await response.json()).toMatchObject({ data: null })
        expect(query).toHaveBeenCalledWith({ where: { id: taskId, taskList: { userId: owner } } })
    })

    test('foreign-owner deletion returns 404', async () => {
        const query = spyOn(prisma.task, 'delete').mockRejectedValue(databaseError('P2025'))
        expect((await request(`/api/task/${taskId}`, 'DELETE', undefined, other)).status).toBe(404)
        expect(query).toHaveBeenCalledWith({ where: { id: taskId, taskList: { userId: other } } })
    })

    test('invalid item IDs are rejected for every item method', async () => {
        for (const method of ['GET', 'PATCH', 'DELETE']) {
            expect((await request('/api/task/invalid', method, method === 'PATCH' ? { isDone: true } : undefined)).status).toBe(400)
        }
    })

    test('database relation races become 404 and unexpected errors stay private', async () => {
        const query = spyOn(prisma.task, 'create')
        for (const code of ['P2003', 'P2018']) {
            query.mockRejectedValue(databaseError(code))
            expect((await request('/api/task', 'POST', { title: 'Buy milk', taskListId: id })).status).toBe(404)
        }
        query.mockRejectedValue(new Error('private-task-query'))
        const response = await request('/api/task', 'POST', { title: 'Buy milk', taskListId: id })
        expect(response.status).toBe(500)
        expect(await response.text()).not.toContain('private-task-query')
    })
})

describe('request logging', () => {
    function fixture() {
        const lines: string[] = []
        const log = createLogger({ write: line => { lines.push(line) } }, 'info')
        const instance = new Hono()
        instance.use('*', requestLogger(log))
        instance.onError(errorHandler)
        instance.notFound(notFoundHandler)
        instance.get('/users/:id', c => c.text('ok'))
        instance.get('/broken', () => { throw new Error('private-error') })
        return { instance, lines, log }
    }

    test('logs patterns rather than private URL values and generates request IDs', async () => {
        const { instance, lines } = fixture()
        const response = await instance.request('/users/private-id?token=private-query', { headers: { 'x-request-id': 'untrusted' } })
        const entry = JSON.parse(lines[0]!)
        expect(entry.route).toBe('/users/:id')
        expect(entry.requestId).toBe(response.headers.get('x-request-id'))
        expect(entry.requestId).not.toBe('untrusted')
        expect(lines.join('')).not.toContain('private-')
    })

    test('logs 404 and 500 once with safe error metadata', async () => {
        const { instance, lines } = fixture()
        expect((await instance.request('/missing')).status).toBe(404)
        const response = await instance.request('/broken')
        expect(response.status).toBe(500)
        expect(lines).toHaveLength(2)
        expect(lines.map(line => JSON.parse(line).level)).toEqual([40, 50])
        expect(lines.join('')).not.toContain('private-error')
        expect(await response.text()).not.toContain('private-error')
    })

    test('redacts credential fields', () => {
        const { log, lines } = fixture()
        log.info({ password: 'private-password', data: { token: 'private-token' } }, 'Example')
        expect(lines.join('')).not.toContain('private-')
        expect(JSON.parse(lines[0]!).password).toBe('[REDACTED]')
    })

    test('honors the configured log level', () => {
        const lines: string[] = []
        const log = createLogger({ write: line => { lines.push(line) } }, 'warn')
        log.info('Hidden')
        log.warn('Visible')
        expect(lines).toHaveLength(1)
    })
})
