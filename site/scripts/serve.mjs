#!/usr/bin/env node
/**
 * Zero-dependency local static HTTP server for Hikoo site preview & verification.
 * Usage:
 *   node site/scripts/serve.mjs --port <PORT> [--host 127.0.0.1] [--root <dir>] [--platform-origin <url>]
 */

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(__dirname, '..');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/rss+xml; charset=utf-8',
};

function sanitizeOrigin(raw) {
  if (!raw || typeof raw !== 'string') return '';
  try {
    const u = new URL(raw.trim());
    if (u.username || u.password || u.search || u.hash) return '';
    if (u.pathname && u.pathname !== '/') return '';
    if (u.protocol === 'https:' && (u.hostname === 'asai.ink' || u.hostname === 'hikoohq.com')) {
      return u.origin;
    }
    if (u.protocol === 'http:' && (u.hostname === '127.0.0.1' || u.hostname === 'localhost') && u.port) {
      return u.origin;
    }
  } catch {
    return '';
  }
  return '';
}

function parseArgs(argv) {
  const opts = {
    host: '127.0.0.1',
    port: 4173,
    root: DEFAULT_ROOT,
    platformOrigin: sanitizeOrigin(process.env.HIKOO_PLATFORM_ORIGIN || ''),
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--port' && argv[i + 1]) {
      opts.port = Number.parseInt(argv[++i], 10);
    } else if (arg === '--host' && argv[i + 1]) {
      opts.host = argv[++i];
    } else if (arg === '--root' && argv[i + 1]) {
      opts.root = path.resolve(process.cwd(), argv[++i]);
    } else if (arg === '--platform-origin' && argv[i + 1]) {
      opts.platformOrigin = sanitizeOrigin(argv[++i]);
    }
  }
  return opts;
}

const { host, port, root, platformOrigin } = parseArgs(process.argv.slice(2));

function sendHtml(res, statusCode, filePath) {
  if (!platformOrigin) {
    res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    fs.createReadStream(filePath).pipe(res);
    return;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  const inject = `<script>window.__HIKOO_PLATFORM_ORIGIN__=${JSON.stringify(platformOrigin)};</script>`;
  const injected = html.includes('</head>')
    ? html.replace('<head>', `<head>\n  ${inject}`)
    : `${inject}\n${html}`;
  res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(injected);
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${host}:${port}`);
  let pathname;
  try {
    pathname = decodeURIComponent(reqUrl.pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  // Block hidden internal folders from static serving
  if (/^\/(scripts|tests|content)(\/|$)/.test(pathname)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const normalized = path.posix.normalize(pathname);
  const resolved = path.resolve(root, `.${normalized}`);
  if (resolved !== root && !resolved.startsWith(`${root}${path.sep}`)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  let filePath = resolved;
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    if (!pathname.endsWith('/')) {
      res.writeHead(302, { Location: `${pathname}/${reqUrl.search}` });
      res.end();
      return;
    }
    filePath = path.join(filePath, 'index.html');
  }

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    const notFoundPage = path.join(root, '404.html');
    if (fs.existsSync(notFoundPage)) {
      sendHtml(res, 404, notFoundPage);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
    }
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.html') {
    sendHtml(res, 200, filePath);
    return;
  }

  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const fileSize = fs.statSync(filePath).size;
  const rangeHeader = req.headers.range;
  if (rangeHeader && /^bytes=\d*-\d*$/.test(rangeHeader)) {
    const [startStr, endStr] = rangeHeader.replace(/^bytes=/, '').split('-');
    const start = startStr ? Number.parseInt(startStr, 10) : 0;
    const end = endStr ? Math.min(Number.parseInt(endStr, 10), fileSize - 1) : fileSize - 1;
    if (start >= 0 && start <= end && end < fileSize) {
      res.writeHead(206, {
        'Content-Type': contentType,
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': String(end - start + 1),
        'Cache-Control': 'no-store',
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }
  }
  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': String(fileSize),
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(port, host, () => {
  const suffix = platformOrigin ? ` (platformOrigin -> ${platformOrigin})` : '';
  console.log(`[hikoo-site] Serving ${root} at http://${host}:${port}/${suffix}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
