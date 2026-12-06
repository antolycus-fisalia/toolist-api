import { z } from 'zod'

const dateSchema = z.iso.date().refine(
    value => {
        const date = new Date(`${value}T00:00:00.000Z`)
        return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
    },
    'Invalid calendar date',
)

const fields = {
    title: z.string().trim().min(1).max(200),
    description: z.string().max(5000),
    taskListId: z.uuid(),
    dueDate: dateSchema.nullable(),
    dueHour: z.number().int().min(0).max(23).nullable(),
    dueMinute: z.number().int().min(0).max(59).nullable(),
    isPriority: z.boolean(),
    isDone: z.boolean(),
}

type ScheduleInput = {
    dueDate?: string | null
    dueHour?: number | null
    dueMinute?: number | null
}

function validateSchedule(input: ScheduleInput, ctx: z.RefinementCtx) {
    const hourSet = input.dueHour !== undefined
    const minuteSet = input.dueMinute !== undefined
    if (hourSet !== minuteSet || (input.dueHour == null) !== (input.dueMinute == null)) {
        ctx.addIssue({ code: 'custom', path: ['dueHour'], message: 'Provide dueHour and dueMinute together, both numbers or both null' })
    }
    // Requiring the date in a time edit makes PATCH independent of stale state.
    if ((input.dueHour != null || input.dueMinute != null) && !input.dueDate) {
        ctx.addIssue({ code: 'custom', path: ['dueDate'], message: 'Include dueDate when setting a due time' })
    }
}

export const createTaskSchema = z.strictObject({
    ...fields,
    description: fields.description.optional(),
    dueDate: fields.dueDate.optional(),
    dueHour: fields.dueHour.optional(),
    dueMinute: fields.dueMinute.optional(),
    isPriority: fields.isPriority.optional(),
    isDone: fields.isDone.optional(),
}).superRefine(validateSchedule)

export const updateTaskSchema = z.strictObject(fields).partial()
    .refine(input => Object.keys(input).length > 0, 'Provide at least one field to update')
    .superRefine(validateSchedule)

export const taskParamsSchema = z.strictObject({ id: z.uuid() })

const booleanQuery = z.enum(['true', 'false']).transform(value => value === 'true')

export const taskQuerySchema = z.strictObject({
    taskListId: z.uuid().optional(),
    isDone: booleanQuery.optional(),
    isPriority: booleanQuery.optional(),
    dueDate: dateSchema.optional(),
})

export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>
export type TaskQuery = z.infer<typeof taskQuerySchema>
