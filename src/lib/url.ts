/**
 * Prefix an internal path with the configured `base` (see astro.config.mjs).
 * Always use this for internal links so the site keeps working if it is ever
 * moved from a user site (`/`) to a project site (`/repo-name`).
 */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/** True when `href` points at the current page or a child of it (used for nav highlighting). */
export function isActive(pathname: string, href: string): boolean {
  const strip = (p: string) => p.replace(/\/$/, '') || '/';
  const current = strip(pathname);
  const target = strip(url(href));
  if (target === strip(url('/'))) return current === target;
  return current === target || current.startsWith(`${target}/`);
}
