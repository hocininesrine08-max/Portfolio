// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Deployed URL, used for canonical URLs and sitemaps.
  site: 'https://hocininesrine08-max.github.io',
  // GitHub Pages serves a project repo from /<repo>/. Internal links go through
  // src/lib/url.ts, so this is the only line to change if the repo is renamed
  // (remove it if the repo becomes hocininesrine08-max.github.io).
  base: '/Portfolio',
});
