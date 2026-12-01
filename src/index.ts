import app from "./app";
import { logger } from './lib/logger';

function bootstrap() {
  const server = Bun.serve({
    fetch: app.fetch,
    port: 8080
  });
  logger.info({ port: server.port }, 'HTTP server started');
}
bootstrap();
