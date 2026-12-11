import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * ─────────────────────────────────────────────────────────────────────
 *  THE TWO LINES YOU MUST GET RIGHT BEFORE DEPLOYING
 * ─────────────────────────────────────────────────────────────────────
 *
 *  GitHub Pages serves a repository in one of two shapes, and `site` and
 *  `base` have to match the one you choose. Getting this wrong is the single
 *  most common reason a GitHub Pages deploy loads with no CSS.
 *
 *  A) Project site — repo named anything, e.g. "portfolio"
 *     URL:   https://Bizuunas.github.io/portfolio/
 *     site:  'https://Bizuunas.github.io'
 *     base:  '/portfolio'
 *
 *  B) User site — repo named exactly "Bizuunas.github.io"
 *     URL:   https://Bizuunas.github.io/
 *     site:  'https://Bizuunas.github.io'
 *     base:  '/'
 *
 *  Option B gives you the cleaner URL and is what I'd pick.
 *  It is currently set to A because that is the safer default if you
 *  have not created the repo yet.
 *
 *  Later, on your own domain (e.g. kostasb.lt):
 *     site: 'https://kostasb.lt'
 *     base: '/'
 */
export default defineConfig({
  // Repo is named Bizuunas.github.io, so the site is served at the root.
  site: 'https://bizuunas.github.io',
  base: '/',

  // Generates sitemap-index.xml at build time from the pages above.
  integrations: [sitemap()],

  // Every route ends in a trailing slash, which keeps the canonical
  // and hreflang URLs in Base.astro consistent with what GitHub serves.
  trailingSlash: 'always',

  build: {
    format: 'directory',
  },
});
