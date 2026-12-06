import { prisma } from "../../lib/prisma";
import type { CreateTaskListInput, UpdateTaskListInput } from "./task-list.schema";

export function findAllByUserId(userId: string) {
    return prisma.taskList.findMany({
        where: {
            userId,
        },
        orderBy: [{ createdAt: "asc" }, { id: "asc" }],
    });
}

export function findById(id: string, userId: string) {
    return prisma.taskList.findUnique({
        where: {
            id,
            userId,
        }
    })
}

export function create(input: CreateTaskListInput, userId: string) {
    return prisma.taskList.create({ data: { name: input.name, userId } });
}

export function update(id: string, userId: string, input: UpdateTaskListInput) {
    return prisma.taskList.update({
        where: { id, userId },
        data: { name: input.name },
    });
}

export function remove(id: string, userId: string) {
    // The database's RESTRICT foreign key prevents deleting a nonempty list.
    return prisma.taskList.delete({ where: { id, userId } });
}
