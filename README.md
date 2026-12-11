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

## Notes

`url()` builds a route and ends it with a slash; `asset()` points at a file in `public/`
and does not. Using `url()` on the favicon or the CV produces `favicon.svg/`, which 404s.

The contact form posts to formsubmit.co with a honeypot field rather than a CAPTCHA.
