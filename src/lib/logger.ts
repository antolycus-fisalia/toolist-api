import pino, { type DestinationStream } from 'pino'

export function createLogger(destination?: DestinationStream, level = Bun.env.LOG_LEVEL ?? 'info') {
  const options: pino.LoggerOptions = {
    level,
    base: { service: 'toolist-api' },
    timestamp: pino.stdTimeFunctions.isoTime,
    redact: {
      paths: [
        'password', 'token', 'accessToken', 'refreshToken', 'authorization', 'cookie',
        '*.password', '*.token', '*.accessToken', '*.refreshToken',
        'req.headers.authorization', 'req.headers.cookie', 'res.headers["set-cookie"]',
      ],
      censor: '[REDACTED]',
    },
    // Raw error messages/causes can contain SQL values, credentials or tokens.
    serializers: {
      err: (error: unknown) => error instanceof Error
        ? {
            type: error.name,
            stack: error.stack?.split('\n').filter((line) => /^\s+at /.test(line)).join('\n'),
          }
        : { type: 'UnknownError' },
    },
  }

  return destination ? pino(options, destination) : pino(options)
}

export const logger = createLogger()
