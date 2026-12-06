import { prisma } from '../../lib/prisma'
import type { CreateTaskInput, TaskQuery, UpdateTaskInput } from './task.schema'

function taskData(input: Omit<UpdateTaskInput, 'taskListId'>) {
    const { dueDate, ...rest } = input
    return {
        ...rest,
        ...(dueDate !== undefined ? {
            dueDate: dueDate === null ? null : new Date(`${dueDate}T00:00:00.000Z`),
        } : {}),
        // Removing a date also removes its time in the same write.
        ...(dueDate === null ? { dueHour: null, dueMinute: null } : {}),
    }
}

export function findAllByUserId(userId: string, query: TaskQuery) {
    const { dueDate, ...filters } = query
    const start = dueDate ? new Date(`${dueDate}T00:00:00.000Z`) : undefined
    return prisma.task.findMany({
        where: {
            ...filters,
            taskList: { userId },
            ...(start ? { dueDate: { gte: start, lt: new Date(start.getTime() + 86_400_000) } } : {}),
        },
        orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    })
}

export function findById(id: string, userId: string) {
    return prisma.task.findUnique({ where: { id, taskList: { userId } } })
}

export function create(input: CreateTaskInput, userId: string) {
    const { taskListId, ...fields } = input
    return prisma.task.create({
        data: {
            ...taskData(fields),
            title: input.title,
            // Nested connect checks the list owner within the database operation.
            taskList: { connect: { id: taskListId, userId } },
        },
    })
}

export function update(id: string, userId: string, input: UpdateTaskInput) {
    const { taskListId, ...fields } = input
    return prisma.task.update({
        where: { id, taskList: { userId } },
        data: {
            ...taskData(fields),
            ...(taskListId !== undefined ? { taskList: { connect: { id: taskListId, userId } } } : {}),
        },
    })
}

export function remove(id: string, userId: string) {
    return prisma.task.delete({ where: { id, taskList: { userId } } })
}
