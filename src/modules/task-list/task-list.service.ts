import { HTTPException } from "hono/http-exception"
import { Prisma } from "../../generated/prisma/client"
import * as taskListRepository from "./task-list.repository"
import type { CreateTaskListInput, UpdateTaskListInput } from "./task-list.schema"

export async function showTaskLists(userId: string) {
    const taskLists = await taskListRepository.findAllByUserId(userId)
    return taskLists
}

export async function createTaskList(input: CreateTaskListInput, userId: string) {
    return taskListRepository.create(input, userId)
}

export async function showTaskList(id: string, userId: string) {
    const taskList = await taskListRepository.findById(id, userId)
    if (!taskList) {
        throw new HTTPException(404, { message: "Task list not found" })
    }
    return taskList
}

export async function updateTaskList(input: UpdateTaskListInput, id: string, userId: string) {
    try {
        return await taskListRepository.update(id, userId, input)
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            throw new HTTPException(404, { message: "Task list not found" })
        }
        throw error
    }
}

export async function deleteTaskList(id: string, userId: string) {
    try {
        return await taskListRepository.remove(id, userId)
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === "P2025") {
                throw new HTTPException(404, { message: "Task list not found" })
            }
            if (error.code === "P2003") {
                throw new HTTPException(409, { message: "Cannot delete a task list that still contains tasks" })
            }
        }
        throw error
    }
}
