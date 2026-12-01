import type { ErrorHandler, NotFoundHandler } from 'hono'
import { HTTPException } from 'hono/http-exception'
import type { ClientErrorStatusCode, ServerErrorStatusCode } from 'hono/utils/http-status'
import { ZodError } from 'zod'
import { errorResponse } from './response'

type ErrorStatus = ClientErrorStatusCode | ServerErrorStatusCode

const errorCodes: Partial<Record<ErrorStatus, string>> = {
  400: 'BAD_REQUEST',
  401: 'UNAUTHORIZED',
  403: 'FORBIDDEN',
  404: 'NOT_FOUND',
  409: 'CONFLICT',
  413: 'PAYLOAD_TOO_LARGE',
  422: 'UNPROCESSABLE_ENTITY',
  429: 'TOO_MANY_REQUESTS',
  500: 'INTERNAL_ERROR',
}

export const errorHandler: ErrorHandler = (err, c) => {
  if (err instanceof HTTPException && err.status >= 400 && err.status <= 599) {
    const status = err.status as ErrorStatus

    // The body is rebuilt as JSON; retain HTTP metadata, not old body headers.
    err.getResponse().headers.forEach((value, name) => {
      if (!['content-type', 'content-length', 'content-encoding'].includes(name.toLowerCase())) {
        c.header(name, value)
      }
    })

    if (status === 400 && err.cause instanceof ZodError) {
      return errorResponse(
        c,
        err.message,
        'VALIDATION_ERROR',
        400,
        err.cause.issues.map((issue) => ({
          field: issue.path.map(String).join('.'),
          message: issue.message,
        })),
      )
    }

    return errorResponse(
      c,
      status >= 500 ? 'Internal server error' : err.message,
      errorCodes[status] ?? 'HTTP_ERROR',
      status,
    )
  }

  return errorResponse(c, 'Internal server error', 'INTERNAL_ERROR', 500)
}

export const notFoundHandler: NotFoundHandler = (c) => {
  return errorResponse(
    c,
    'Endpoint not found',
    'NOT_FOUND',
    404,
  )
}
