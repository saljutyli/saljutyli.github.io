# Portfolio

A bilingual (Arabic / English) personal portfolio with dark and light themes,
hosted on GitHub Pages and managed from an admin dashboard.

موقع شخصي (Portfolio) باللغتين العربية والإنجليزية، بالوضع الداكن والفاتح،
مستضاف على GitHub Pages، ويُدار محتواه من لوحة تحكم بدون تعديل الكود.

**Live site:** <https://saljutyli.github.io/>

## Screenshots

![Home page in English](docs/screenshots/home-en.png)

| Home (Arabic)                                        | Projects (Arabic)                                            |
| ---------------------------------------------------- | ------------------------------------------------------------ |
| ![Home page in Arabic](docs/screenshots/home-ar.png) | ![Projects page in Arabic](docs/screenshots/projects-ar.png) |

## Features

- Arabic and English pages, with right-to-left layout for Arabic
- Dark and light themes
- Sections for about me, skills, projects, experience, certificates and contact
- Pages are pre-rendered, so they load fast and search engines can read them
- Admin dashboard with two-step sign-in: edit any text, upload images and CVs,
  preview, publish, and go back to an older version
- Publishing from the dashboard rebuilds and redeploys the site automatically

## Tech

React 19 · TypeScript · React Router 7 (pre-rendered) · Vite · Tailwind CSS 4 ·
Supabase · GitHub Pages · Vitest

## Run locally

Requires Node.js 22 or newer (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command           | What it does                                |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | Start the dev server                        |
| `npm run build`   | Build the static site into `build/client`   |
| `npm run preview` | Serve the built site locally                |
| `npm run check`   | Lint, typecheck, tests and formatting check |
| `npm test`        | Unit tests                                  |
| `npm run format`  | Format all files                            |

## Deploy

Every push to `main` runs the **CI / Deploy** workflow
(`.github/workflows/ci-cd.yml`): it checks the code, builds the site and
publishes it to GitHub Pages. Pull requests are checked but not deployed.

One-time setup on GitHub: **Settings → Pages → Source: GitHub Actions**.

## Project structure

```
app/
  root.tsx          HTML shell: language, direction, theme, fonts
  routes.ts         Route table
  routes/           Pages (/, /:lang, /admin, 404)
  components/       Reusable UI components
  i18n/             Languages and interface strings
  lib/              Helpers (theme, URLs)
docs/               Architecture and decisions
scripts/            Build helpers
.github/workflows/  CI and deployment
```

## Docs

- [Architecture](docs/ARCHITECTURE.md)
- [Setup guide (Arabic): dashboard and Supabase](docs/SETUP.md)
- [Decisions](docs/DECISIONS.md)

## Secrets

Never commit `.env` files or keys. Only the Supabase **anon** key may reach the
browser; secret keys belong in Supabase secrets or GitHub Actions secrets.
See `.env.example`.
