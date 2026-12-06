import { Prisma } from "../../generated/prisma/client"
import { prisma } from "../../lib/prisma"


export function findByUsername(username: string) {
    return prisma.user.findUnique({
        where: { username },
    })
}

export async function createUser(data: {
    name: string
    username: string
    passwordHash: string
}) {
    try {
        return await prisma.user.create({
            data,
            select: {
                id: true,
                name: true,
                username: true,
            },
        })
    } catch (error) {
        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === 'P2002'
        ) {
            return null
        }

        throw error
    }
}