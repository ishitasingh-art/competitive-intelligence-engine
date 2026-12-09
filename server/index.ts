import { loadConfig } from './config.ts';
import { AnalysisService } from './service.ts';
import { createApiServer } from './http.ts';
try {
  const service = new AnalysisService(loadConfig());
  const server = createApiServer(service);
  server.listen(3002, '127.0.0.1', () =>
    console.log(
      'MarketLens local API: http://127.0.0.1:3002 · live calls disabled unless explicitly configured and approved.',
    ),
  );
  const stop = () =>
    server.close(() => {
      service.ledger?.close();
      process.exit(0);
    });
  process.on('SIGTERM', stop);
  process.on('SIGINT', stop);
} catch {
  console.error(
    'Backend startup refused. Check server-only configuration and durable ledger; no secrets are shown.',
  );
  process.exitCode = 1;
}
