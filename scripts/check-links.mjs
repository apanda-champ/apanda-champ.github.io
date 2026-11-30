#!/usr/bin/env node
/**
 * Checks every internal href/src in the built site (dist/) resolves to a file,
 * and that every in-page #anchor exists. Run after `npm run build`:
 *
 *   npm run check:links
 *
 * Exits with code 1 and lists the broken links if any are found.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
if (!existsSync(dist)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

/** All .html files under dist/. */
function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

/** Map a site path ("/projects/ripple/") to the file that serves it, or null. */
function resolveTarget(sitePath) {
  const clean = decodeURIComponent(sitePath);
  const candidates = [
    join(dist, clean),
    join(dist, clean, 'index.html'),
    join(dist, `${clean.replace(/\/$/, '')}.html`),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

const idCache = new Map();
function idsIn(file) {
  if (!idCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
}

const broken = [];
let checked = 0;

for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, 'utf8');
  const page = `/${relative(dist, file)}`;
  const refs = [...html.matchAll(/\s(?:href|src|data)="([^"]+)"/g)].map((m) => m[1]);
  const srcsets = [...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) =>
    m[1].split(',').map((part) => part.trim().split(/\s+/)[0]),
  );

  for (const ref of new Set([...refs, ...srcsets])) {
    // External links, mail links and data URIs are out of scope.
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(ref)) continue;
    checked += 1;

    const [pathPart, hash] = ref.split('#');
    const sitePath = pathPart === '' ? page : pathPart.startsWith('/') ? pathPart : join(dirname(page), pathPart);
    const target = resolveTarget(sitePath.split('?')[0]);

    if (!target) {
      broken.push(`${page}: ${ref} (no such file)`);
    } else if (hash && target.endsWith('.html') && !idsIn(target).has(decodeURIComponent(hash))) {
      broken.push(`${page}: ${ref} (no element with id "${hash}")`);
    }
  }
}

if (broken.length > 0) {
  console.error(`${broken.length} broken internal link(s):`);
  for (const line of broken) console.error(`  ${line}`);
  process.exit(1);
}
console.log(`Checked ${checked} internal links across ${htmlFiles(dist).length} pages: all resolve.`);
