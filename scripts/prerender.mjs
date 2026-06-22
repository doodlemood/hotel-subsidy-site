#!/usr/bin/env node
/**
 * Post-build prerender — snapshots all routes as static HTML for crawlers.
 * Run automatically via `npm run build`.
 */
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { PRERENDER_ROUTES } from './routes.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');
const PORT = 4173;
const BASE = `http://127.0.0.1:${PORT}`;

/** Homepage last — preview serves dist/index.html for all SPA routes during prerender. */
const ROUTES = [...PRERENDER_ROUTES].sort((a, b) => {
  if (a === '/') return 1;
  if (b === '/') return -1;
  return 0;
});

async function waitForServer(maxAttempts = 40) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const res = await fetch(BASE);
      if (res.ok) return;
    } catch {
      // server not ready
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('Preview server did not become ready');
}

function startPreview() {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      'npx',
      ['vite', 'preview', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'],
      {
        cwd: ROOT,
        stdio: 'ignore',
        env: { ...process.env, BROWSER: 'none' },
      },
    );

    proc.on('error', reject);
    proc.on('exit', (code) => {
      if (code !== null && code !== 0) {
        reject(new Error(`Preview server exited with code ${code}`));
      }
    });

    waitForServer()
      .then(() => resolve(proc))
      .catch(reject);
  });
}

/** Keep the last injected tag per key — react-helmet-async appends after any shell tags. */
async function dedupeHead(page) {
  await page.evaluate(() => {
    const keepLast = (nodes) => {
      for (let i = 0; i < nodes.length - 1; i++) {
        nodes[i].remove();
      }
    };

    keepLast([...document.head.querySelectorAll('title')]);
    keepLast([...document.head.querySelectorAll('link[rel="canonical"]')]);
    keepLast([...document.head.querySelectorAll('link[rel="alternate"][type="application/rss+xml"]')]);

    const metaGroups = new Map();
    for (const meta of document.head.querySelectorAll('meta')) {
      const key = meta.getAttribute('name') || meta.getAttribute('property');
      if (!key) continue;
      if (!metaGroups.has(key)) metaGroups.set(key, []);
      metaGroups.get(key).push(meta);
    }
    for (const group of metaGroups.values()) {
      keepLast(group);
    }
  });
}

async function prerenderRoute(browser, route) {
  const page = await browser.newPage();
  await page.emulateMedia({ reducedMotion: 'reduce' });

  const url = route === '/' ? BASE : `${BASE}${route}`;
  await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 });
  await page.waitForSelector('main h1', { state: 'attached', timeout: 30000 });
  await page.waitForFunction(
    () => {
      const h1 = document.querySelector('main h1');
      return h1 && window.getComputedStyle(h1).opacity !== '0';
    },
    { timeout: 15000 },
  );
  await page.waitForSelector('title', { state: 'attached', timeout: 10000 });
  await page.waitForTimeout(500);
  await dedupeHead(page);

  const html = await page.content();
  await page.close();

  const outDir = route === '/' ? DIST : join(DIST, route);
  await mkdir(outDir, { recursive: true });
  const outFile = join(outDir, 'index.html');
  await writeFile(outFile, html, 'utf8');
  console.log(`  ✓ ${route}`);
}

async function main() {
  console.log(`Prerendering ${ROUTES.length} routes…`);
  const server = await startPreview();
  const browser = await chromium.launch({ headless: true });

  try {
    for (const route of ROUTES) {
      await prerenderRoute(browser, route);
    }
    console.log('Prerender complete.');
  } finally {
    await browser.close();
    server.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error('Prerender failed:', err.message);
  process.exit(1);
});
