# Portfolio · Nesrine Hocini

Static portfolio site built with [Astro](https://astro.build).

**Live site:** https://hocininesrine08-max.github.io/Portfolio/

## Commands

| Command           | Action                                          |
| ----------------- | ----------------------------------------------- |
| `npm install`     | Install dependencies                            |
| `npm run dev`     | Dev server at `http://localhost:4321/Portfolio` |
| `npm run build`   | Build the static site into `dist/`              |
| `npm run preview` | Serve the production build locally              |
| `npm run format`  | Format the sources with Prettier                |

## Structure

```
src/
├── layouts/Layout.astro      # <head>, fonts, header + footer around every page
├── components/
│   ├── Header.astro          # logo + nav (highlights the current page)
│   ├── Footer.astro          # "cta" footer (default) or "compact" (case study)
│   └── Mentors.astro
├── lib/url.ts                # url(): prefixes internal links with the site's base path
├── pages/
│   ├── index.astro           # /             Accueil
│   ├── parcours.astro        # /parcours     Parcours
│   ├── competences.astro     # /competences  Compétences
│   ├── scleroprot.astro      # /scleroprot   Étude de cas SCLEROPROT
│   └── contact.astro         # /contact      Contact
└── styles/
    ├── global.css            # base styles, link colours, button hovers
    └── case-study.css        # tables and buttons of the case study
public/                       # favicon and lab / university logos, copied as-is
└── rapports/                 # M1 and M2 internship reports (PDF), linked from Parcours and SCLEROPROT
.github/workflows/deploy.yml  # builds and deploys to GitHub Pages
```

## Deployment

The site deploys to GitHub Pages automatically on every push to `main`
(see `.github/workflows/deploy.yml`). Progress is visible in the repo's **Actions** tab.

One-time setup: in the repo, **Settings → Pages → Build and deployment → Source**
must be set to **GitHub Actions**.

### Internal links

GitHub Pages serves this repo from the sub-path `/Portfolio/`, set as `base` in
`astro.config.mjs`. Internal links and files from `public/` must therefore go
through the `url()` helper instead of a bare `/path`:

```astro
---
import { url } from '../lib/url';
---

<a href={url('/parcours')}>Parcours</a>
<img src={url('/USTHB1.png')} alt="USTHB" />
```

If the repo is renamed, update `base` to match. If it is renamed to
`hocininesrine08-max.github.io`, remove `base` and the site is served from the root.
