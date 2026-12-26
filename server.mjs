import express from 'express';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.disable('x-powered-by');
const port = parseInt(process.env.PORT || '3000', 10);
const distDir = path.join(__dirname, 'dist');

app.use(compression());

// Security and Agentic Discovery Link headers
app.use((req, res, next) => {
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  res.setHeader(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: https:",
      "connect-src 'self' https:",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ')
  );
  res.setHeader(
    'Link',
    '</llms.txt>; rel="llms-txt"; type="text/markdown", </llms-full.txt>; rel="alternate"; type="text/markdown"; title="Full LLM Context", </.well-known/ard.json>; rel="ard"; type="application/json"'
  );
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// Explicit markdown MIME types for discovery files
app.get('/llms.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.sendFile(path.join(distDir, 'llms.txt'));
});

app.get('/llms-full.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.sendFile(path.join(distDir, 'llms-full.txt'));
});

// Healthcheck endpoint for Cloud Run
app.get('/healthz', (req, res) => {
  res.status(200).send('OK');
});

const IMMUTABLE_MAX_AGE_MS = 31536000 * 1000; // 1 year (365d)
const MEDIA_CACHE_CONTROL = 'public, max-age=604800'; // 7 days
const HTML_CACHE_CONTROL = 'public, max-age=0, must-revalidate';
const DEFAULT_STATIC_CACHE_CONTROL = 'public, max-age=3600'; // 1 hour
const MEDIA_EXTENSIONS = new Set([
  '.webp',
  '.svg',
  '.png',
  '.jpg',
  '.jpeg',
  '.ico',
  '.avif',
  '.woff2',
]);

// Serve .well-known discovery files explicitly (express.static ignores dotfiles by default)
app.use('/.well-known', express.static(path.join(distDir, '.well-known'), {
  maxAge: '1h',
  redirect: false,
}));

// Hashed Astro build assets: cache immutably for 1 year
app.use('/_astro', express.static(path.join(distDir, '_astro'), {
  maxAge: IMMUTABLE_MAX_AGE_MS,
  immutable: true,
  redirect: false,
}));

// Serve static assets from dist with differentiated cache headers
app.use(express.static(distDir, {
  extensions: ['html'],
  redirect: false,
  setHeaders(res, filePath) {
    const ext = path.extname(filePath).toLowerCase();
    if (ext === '.html') {
      res.setHeader('Cache-Control', HTML_CACHE_CONTROL);
    } else if (MEDIA_EXTENSIONS.has(ext)) {
      res.setHeader('Cache-Control', MEDIA_CACHE_CONTROL);
    } else {
      res.setHeader('Cache-Control', DEFAULT_STATIC_CACHE_CONTROL);
    }
  },
}));

// Clean URL routing and HTTP 404 handling
app.use((req, res) => {
  if (req.method === 'GET' || req.method === 'HEAD') {
    let decodedPath;
    try {
      decodedPath = decodeURIComponent(req.path);
    } catch {
      decodedPath = null;
    }

    if (decodedPath) {
      const relativePath = decodedPath.replace(/^\/+/, '');
      const possibleHtml = path.resolve(distDir, relativePath, 'index.html');
      if (possibleHtml.startsWith(distDir + path.sep) && fs.existsSync(possibleHtml)) {
        res.setHeader('Cache-Control', HTML_CACHE_CONTROL);
        return res.sendFile(possibleHtml);
      }
    }
  }

  res.setHeader('Cache-Control', 'no-cache');
  const notFoundCandidates = [
    path.join(distDir, '404.html'),
    path.join(distDir, '404', 'index.html'),
  ];
  for (const candidate of notFoundCandidates) {
    if (fs.existsSync(candidate)) {
      return res.status(404).sendFile(candidate);
    }
  }
  return res.status(404).type('text/plain; charset=utf-8').send('Not Found');
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Cloud Run server running on http://0.0.0.0:${port}`);
});
