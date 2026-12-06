import { HTTPException } from 'hono/http-exception'
import { Prisma } from '../../generated/prisma/client'
import * as taskListRepository from '../task-list/task-list.repository'
import * as repository from './task.repository'
import type { CreateTaskInput, TaskQuery, UpdateTaskInput } from './task.schema'

function handleWriteError(error: unknown): never {
    if (error instanceof Prisma.PrismaClientKnownRequestError && ['P2025', 'P2018', 'P2003'].includes(error.code)) {
        // Do not reveal whether a task or a destination list belongs to someone else.
        throw new HTTPException(404, { message: 'Task or task list not found' })
    }
    throw error
}

export async function showTasks(userId: string, query: TaskQuery) {
    if (query.taskListId && !await taskListRepository.findById(query.taskListId, userId)) {
        throw new HTTPException(404, { message: 'Task list not found' })
    }
    return repository.findAllByUserId(userId, query)
}

export async function showTask(id: string, userId: string) {
    const task = await repository.findById(id, userId)
    if (!task) throw new HTTPException(404, { message: 'Task not found' })
    return task
}

export async function createTask(input: CreateTaskInput, userId: string) {
    try {
        return await repository.create(input, userId)
    } catch (error) {
        handleWriteError(error)
    }
}

export async function updateTask(input: UpdateTaskInput, id: string, userId: string) {
    try {
        return await repository.update(id, userId, input)
    } catch (error) {
        handleWriteError(error)
    }
}

export async function deleteTask(id: string, userId: string) {
    try {
        return await repository.remove(id, userId)
    } catch (error) {
        handleWriteError(error)
    }
}
