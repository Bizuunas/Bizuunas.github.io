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
See [CONTACT-FORM.md](CONTACT-FORM.md) — **it must be activated once by email
before any message is delivered**.

---

# Updating the site

## The one rule

**This repository is the site.** Edit here, commit, push to `main`, and about a
minute later it is live at https://bizuunas.github.io. Never edit files anywhere
else — a second copy on the Desktop will silently drift out of date.

## Every change follows the same five steps

```bash
cd "C:\\Users\\kbize\\Desktop\\PORTFOLIO\\bizuunas.github.io"

git pull                 # 1. get anything that changed since last time
npm run dev              # 2. edit, with the site live at localhost:4321
npm run build            # 3. check it still builds before committing
git add -A
git commit -m "Say what changed"
git push                 # 4. push
                         # 5. watch the Actions tab; green tick = live
```

If `npm run build` fails, do not push. The deploy runs the same build and will
fail too, leaving the old version live — annoying, not dangerous, but pointless.

## Common jobs

### Add a project

Open `src/data/site.js`, find the `projects` array, and copy an existing object.
Nothing else needs touching: the home page grid, both case study pages and the
sitemap are all generated from that array.

```js
{
  slug: 'my-project',                       // becomes /projektai/my-project/
  live: 'https://example.com',              // or null if nothing is deployed
  year: '2027',
  title:   { lt: 'Pavadinimas',  en: 'Title' },
  summary: { lt: '...',          en: '...' },
  stack:   ['Astro', 'TypeScript'],
  role:    { lt: '...',          en: '...' },
  brief:   { lt: '...',          en: '...' },
  decisions: { lt: ['...', '...'], en: ['...', '...'] },
  next:      { lt: ['...'],        en: ['...'] },
},
```

Order in the array is the order on the page. Strongest project first.

### Change any text on the site

All of it is in `src/data/site.js` under `ui`, as `{ lt, en }` pairs. There is no
text hidden in the components. Change both languages, or the English page quietly
falls back to Lithuanian.

### Update the CV

1. Edit `cv-source/cv.html` if the content changed.
2. Open it in a browser, print to PDF, A4, background graphics on.
3. Save over `public/files/Kostas-Bizevicius-CV.pdf`, keeping the exact filename.
4. Commit and push.

Keep it to one page. If it spills onto a second, cut content rather than shrink type.

### Change colours, spacing or type

`src/styles/site.css`, the `:root` block at the very top. Everything else reads
from those variables, so one value changes the whole site consistently.

### Add a project image

Put it in `public/img/`, reference it as `/img/name.webp`. **Convert to WebP and
resize to display dimensions first** — never commit a photo straight off a camera.
Once a large file is committed it stays in git history even after deletion.

## Checks worth running before a push that matters

```bash
npm run build && npm run preview     # serves the real build at localhost:4321
```

Then open it and check: both languages, the language switch on a case study page
(not just the home page), the mobile layout at 375px width, and the CV download.

## When something goes wrong

| Symptom | Cause | Fix |
|---|---|---|
| Site loads with no styling | `base` in `astro.config.mjs` doesn't match the repo | Must be `'/'` for this repo name |
| Deploy ran but nothing changed | Looking at a cached page | Hard refresh: Ctrl+F5 |
| Actions tab shows a red cross | Build failed | Open the run, read the error, fix, push again |
| A change is missing after push | Edited a different copy of the project | Check you are in `bizuunas.github.io` |
| `npm audit` reports problems | A dependency advisory | Read it. **Never** run `npm audit fix --force` without checking what it will install |

## Rolling back

Every version is in git history. To undo the most recent commit after it is pushed:

```bash
git revert HEAD
git push
```

That creates a new commit undoing the last one, and redeploys. It does not rewrite
history, so it is always safe.
