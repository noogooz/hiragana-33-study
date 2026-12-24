import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const HOST = '127.0.0.1';
const BASE_PORT = 4173;
const MAX_TRIES = 10;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

function resolveFilePath(reqUrl) {
  const urlPath = decodeURIComponent((reqUrl || '/').split('?')[0]);
  const cleanPath = urlPath === '/' ? '/index.html' : urlPath;
  const resolved = path.resolve(ROOT_DIR, '.' + path.normalize('/' + cleanPath));
  if (!resolved.startsWith(ROOT_DIR + path.sep) && resolved !== ROOT_DIR) {
    return null;
  }
  return resolved;
}

const server = http.createServer((req, res) => {
  const filePath = resolveFilePath(req.url);
  if (!filePath) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

function tryListen(port, attempt) {
  server.once('error', (err) => {
    if (err && err.code === 'EADDRINUSE' && attempt < MAX_TRIES) {
      tryListen(port + 1, attempt + 1);
    } else {
      console.error('Failed to start server:', err);
      process.exit(1);
    }
  });

  server.listen(port, HOST, () => {
    console.log(`http://localhost:${port}`);
  });
}

tryListen(BASE_PORT, 0);
