import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { ServiceError, MAX_BODY_BYTES } from './config.ts';
import type { AnalysisService } from './service.ts';
const allowed = new Set(['http://localhost:3000', 'http://127.0.0.1:3000']);
function send(res: ServerResponse, status: number, value: unknown) {
  if (res.destroyed) return;
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
  });
  res.end(JSON.stringify(value));
}
async function body(req: IncomingMessage) {
  if (req.headers['content-type']?.split(';')[0] !== 'application/json')
    throw new ServiceError('CONTENT_TYPE', 'Send application/json.', 415);
  if (req.headers['content-encoding'])
    throw new ServiceError('ENCODING', 'Compressed requests are not accepted.', 415);
  if (Number(req.headers['content-length']) > MAX_BODY_BYTES)
    throw new ServiceError('SIZE', 'Request body is too large.', 413);
  let size = 0;
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new ServiceError('SIZE', 'Request body is too large.', 413);
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new ServiceError('JSON', 'Request JSON is invalid.');
  }
}
export function createApiServer(service: AnalysisService) {
  const server = createServer(async (req, res) => {
    const controller = new AbortController();
    res.on('close', () => {
      if (!res.writableEnded) controller.abort();
    });
    try {
      const host = req.headers.host?.split(':')[0];
      if (!host || !['localhost', '127.0.0.1'].includes(host))
        throw new ServiceError('HOST', 'This backend accepts local host requests only.', 403);
      const origin = req.headers.origin;
      // No wildcard CORS. The local Vite development origin is the sole browser client.
      if (origin && !allowed.has(origin))
        throw new ServiceError(
          'ORIGIN',
          'This backend is restricted to the local application.',
          403,
        );
      if (req.url === '/api/ai/status' && req.method === 'GET')
        return send(res, 200, service.status());
      if (req.url === '/api/ai/analyze' && req.method === 'POST') {
        if (!origin)
          throw new ServiceError('ORIGIN', 'A local application origin is required.', 403);
        service.assertReady();
        const input = await body(req);
        const result = await service.analyze(input, controller.signal);
        return send(res, 200, result);
      }
      throw new ServiceError('NOT_FOUND', 'API route not found.', 404);
    } catch (error) {
      const safe =
        error instanceof ServiceError
          ? error
          : new ServiceError(
              'INVALID',
              'Request validation or backend processing failed. No automatic retry was made.',
              400,
            );
      send(res, safe.status, { error: { code: safe.code, message: safe.message } });
    }
  });
  server.headersTimeout = 10000;
  server.requestTimeout = 15000;
  server.keepAliveTimeout = 5000;
  return server;
}
