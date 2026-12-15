# bizuunas.github.io

My portfolio site. Bilingual (Lithuanian / English), built with Astro, no UI or CSS
framework. Deploys to GitHub Pages on every push to `main`.

**Live:** https://bizuunas.github.io

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

## How the bilingual routing works

No i18n library. Every route exists twice as a real file:

| | Lithuanian | English |
|---|---|---|
| Home | `/` | `/en/` |
| Case study | `/projektai/<slug>/` | `/en/projects/<slug>/` |
| Thank you | `/aciu/` | `/en/thank-you/` |

Each page passes `selfPath` and `altPath` to `Base.astro`, which turns them into the
`canonical`, `hreflang` and `x-default` tags and into the header language switch — so
every page links to its own translation, not just to the home page.

## Where to change things

| To change | Edit |
|---|---|
| Name, contact details, CV filename | `src/data/site.js` → `person` |
| Any visible text, either language | `src/data/site.js` → `ui` |
| Projects (add, edit, reorder) | `src/data/site.js` → `projects` |
| Colours, type scale, spacing | `src/styles/site.css` → `:root` |
| Home page structure | `src/components/Home.astro` |
| Case study structure | `src/components/CaseStudy.astro` |
| `<head>`, header, footer, SEO | `src/layouts/Base.astro` |

Adding a project means appending one object to `projects`. The home page grid and both
case study pages are generated from it.

## Security and privacy

GitHub Pages serves static files and cannot send HTTP response headers, so the
Content-Security-Policy is declared as a `<meta http-equiv>` in `Base.astro`.
That covers most of what matters here — only same-origin scripts, styles, fonts
and images load, and the contact form may only post to formsubmit.co.

Two limits worth knowing:

- `frame-ancestors` is ignored in a meta CSP, and `X-Frame-Options` needs a real
  header. The site can therefore be framed by another page. Fixing that means
  moving to a host that sets headers (Netlify, Cloudflare Pages), not more markup.
- `style-src` allows `'unsafe-inline'` because a few elements use `style=` attributes.
  Scripts do not: `nav.js` lives in `public/` precisely so `script-src` can stay `'self'`.

Fonts are self-hosted via `@fontsource-variable/inter`. No request leaves the
origin, so no visitor IP reaches Google — which also keeps the site GDPR-clean
without a cookie banner, since nothing is tracked and nothing is stored.

## Notes

`url()` builds a route and ends it with a slash; `asset()` points at a file in `public/`
and does not. Using `url()` on the favicon or the CV produces `favicon.svg/`, which 404s.

The contact form posts to formsubmit.co with a honeypot field rather than a CAPTCHA.
