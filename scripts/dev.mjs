import http from 'node:http';
import { readFile } from 'node:fs/promises';
const port = Number(process.env.PORT || 5173);
const source = new URL('../index.html', import.meta.url);
const server = http.createServer(async (request, response) => {
  const path = new URL(request.url || '/', 'http://localhost').pathname;
  if (path !== '/' && path !== '/index.html') {
    response.writeHead(404); response.end('Not found'); return;
  }
  try {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    response.end(await readFile(source));
  } catch {
    response.writeHead(500); response.end('Unable to load article');
  }
});
server.listen(port, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:${port}`));
