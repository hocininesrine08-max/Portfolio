/**
 * Prefixes a root-relative path with the site's `base` (set in astro.config.mjs),
 * so links and assets keep working when the site is served from a sub-path
 * such as GitHub Pages' `/<repo>/`.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string): string => `${base}${path}`;
