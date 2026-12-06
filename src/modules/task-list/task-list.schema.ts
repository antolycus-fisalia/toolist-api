import { z } from 'zod'

const taskListNameSchema = z.string().trim().min(1).max(100)

export const createTaskListSchema = z.strictObject({
    name: taskListNameSchema,
})

export const updateTaskListSchema = z.strictObject({
    name: taskListNameSchema,
})

export const taskListParamsSchema = z.strictObject({
    id: z.uuid(),
})

export type CreateTaskListInput = z.infer<typeof createTaskListSchema>
export type UpdateTaskListInput = z.infer<typeof updateTaskListSchema>
export type TaskListParams = z.infer<typeof taskListParamsSchema>
