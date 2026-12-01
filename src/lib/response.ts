import type { Context } from 'hono'
import type {
    ClientErrorStatusCode,
    ServerErrorStatusCode,
    SuccessStatusCode,
} from 'hono/utils/http-status'

type JsonSuccessStatus = Exclude<SuccessStatusCode, 204 | 205>
type ErrorStatus = ClientErrorStatusCode | ServerErrorStatusCode
type ErrorDetail = {
    field: string
    message: string
}


export function successResponse<T>(
    c: Context,
    data: T,
    message = 'Success',
    status: JsonSuccessStatus = 200,
) {
    return c.json(
        {
            success: true as const,
            message,
            data,
        },
        status,
    )
}

export function errorResponse(
    c: Context,
    message: string,
    code: string,
    status: ErrorStatus = 400,
    details?: ErrorDetail[]
) {
    return c.json(
        {
            success: false as const,
            message,
            error: {
                code,
                ...(details !== undefined ? { details } : {})
            },
        },
        status,
    )
}