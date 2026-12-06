import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { catalogResponse } from './backend/catalog.js';
import { databaseConfigured } from './backend/database.js';

const assets = {
  '/': ['index.html', 'text/html'],
  '/index.html': ['index.html', 'text/html'],
  '/app.js': ['app.js', 'text/javascript'],
  '/public-catalog.js': ['public-catalog.js', 'text/javascript'],
  '/store.js': ['store.js', 'text/javascript'],
  '/schema.js': ['schema.js', 'text/javascript'],
  '/style.css': ['style.css', 'text/css'],
};

const port = Number(process.env.PORT || 5173);

http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/api/catalog') {
    if (req.method === 'GET' && !databaseConfigured()) {
      res.writeHead(204, { 'Cache-Control': 'no-store' }).end();
      return;
    }
    const reply = await catalogResponse(req.method);
    res.writeHead(reply.status, Object.fromEntries(reply.headers));
    res.end(await reply.text());
    return;
  }

  const asset = Object.hasOwn(assets, pathname) ? assets[pathname] : null;
  if (!asset || !['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(404).end('Not found');
    return;
  }

  try {
    const [file, contentType] = asset;
    const data = await readFile(new URL(file, import.meta.url));
    res.writeHead(200, { 'Content-Type': contentType }).end(req.method === 'HEAD' ? undefined : data);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(port, '0.0.0.0', () => console.log('The Reading Room is running on port ' + port));
