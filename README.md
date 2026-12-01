# Portfolio

Personal portfolio for Moiz Latif — a fully static Next.js site (App Router) with no backend.

**Stack:** Next.js 16 (Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Motion

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

| Script          | What it does                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Start the dev server                  |
| `npm run build` | Production build (all routes static)  |
| `npm start`     | Serve the production build            |
| `npm run lint`  | ESLint                                |

## Project layout

```
app/
  page.tsx                 Home (hero, about, capabilities, featured work, experience, contact)
  work/                    /work — full project case pages
  data/projects.ts         Single source of truth for all project content
  components/
    project-gallery.tsx    Image carousel + lightbox (client)
    motion.tsx             Motion helpers; LazyMotion provider
    use-focus-trap.ts      Focus management for dialogs
    tech-icons.ts          Tech name → icon map
  assets/                  Project screenshots and portrait (WebP)
  fonts.ts                 Self-hosted fonts (app/fonts-files)
  site.ts                  Site URL + profile links used by SEO metadata
public/resume.pdf          Résumé download
```

## Content

- **Add or edit a project:** edit `app/data/projects.ts`. Give a project a `featured` block to also show it
  (with shorter copy) on the homepage.
- **Images:** add WebP files to `app/assets` and import them in `projects.ts`.
  Keep screenshots ≤ 1920px wide; the hero portrait ≤ 1640px.
- **Fonts** are self-hosted (latin subset) so builds never depend on Google Fonts.

## SEO / deployment

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://example.com`) to pin the canonical origin used for Open Graph,
canonical URLs, `robots.txt` and `sitemap.xml`. On Vercel it falls back to the project's production domain
automatically; locally it is `http://localhost:3000`.
