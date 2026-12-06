import { Hono } from 'hono'
import type { AuthVariables } from '../../middleware/auth'
import { successResponse } from '../../lib/response'
import { validateJson, validateParams, validateQuery } from '../../lib/validator'
import { createTaskSchema, taskParamsSchema, taskQuerySchema, updateTaskSchema } from './task.schema'
import * as taskService from './task.service'

export const taskRoute = new Hono<{ Variables: AuthVariables }>()
    .get('', validateQuery(taskQuerySchema), async c => {
        const result = await taskService.showTasks(c.get('userId'), c.req.valid('query'))
        return successResponse(c, result, 'Successfully retrieved tasks')
    })
    .post('', validateJson(createTaskSchema), async c => {
        const result = await taskService.createTask(c.req.valid('json'), c.get('userId'))
        return successResponse(c, result, 'Successfully created task', 201)
    })
    .get('/:id', validateParams(taskParamsSchema), async c => {
        const result = await taskService.showTask(c.req.valid('param').id, c.get('userId'))
        return successResponse(c, result, 'Successfully retrieved task')
    })
    .patch('/:id', validateParams(taskParamsSchema), validateJson(updateTaskSchema), async c => {
        const result = await taskService.updateTask(c.req.valid('json'), c.req.valid('param').id, c.get('userId'))
        return successResponse(c, result, 'Successfully updated task')
    })
    .delete('/:id', validateParams(taskParamsSchema), async c => {
        await taskService.deleteTask(c.req.valid('param').id, c.get('userId'))
        return successResponse(c, null, 'Successfully deleted task')
    })
