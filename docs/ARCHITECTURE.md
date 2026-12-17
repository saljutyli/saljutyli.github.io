# Architecture

## Goal

A bilingual (Arabic / English) personal portfolio that:

- is hosted on the internet and does not depend on the owner's PC;
- is managed from an admin dashboard, without editing code;
- keeps all source code on the owner's PC and on GitHub.

## Overview

```
Admin dashboard ──save──▶ Supabase (Postgres + Storage + Auth)
       │ publish
       ▼
GitHub Actions ──build──▶ GitHub Pages (static site)
       ▲
GitHub repository ◀──push / pull──▶ local copy (D:\Projects\portfolio)
```

1. The owner edits content in the dashboard. Changes are saved as a **draft** in Supabase.
2. **Preview** renders the draft with the real site components.
3. **Publish** saves an immutable version and starts the deploy workflow.
4. The workflow builds the site: public pages are **pre-rendered to static HTML**
   with the published content and images baked in, then deployed to GitHub Pages.

Because public pages are static, the live site keeps working even if Supabase is
unavailable or paused. Only the dashboard and the contact form need Supabase.

## Stack

| Part                      | Choice                                                      |
| ------------------------- | ----------------------------------------------------------- |
| UI                        | React 19, TypeScript, Tailwind CSS 4                        |
| Routing and pre-rendering | React Router 7 (framework mode, `ssr: false` + `prerender`) |
| Build                     | Vite                                                        |
| Data, files, admin login  | Supabase (Postgres with row-level security, Storage, Auth)  |
| Hosting                   | GitHub Pages, deployed by GitHub Actions                    |
| Tests                     | Vitest (unit); Playwright (end-to-end, runs in CI only)     |

## Routes

| Path           | Rendering                                                      |
| -------------- | -------------------------------------------------------------- |
| `/`            | Pre-rendered; sends the visitor to `/ar/` or `/en/`            |
| `/ar/`, `/en/` | Pre-rendered, one HTML page per language                       |
| `/admin/*`     | Client-only (served by the SPA fallback `404.html`), `noindex` |
| anything else  | App 404 page                                                   |

## Languages and themes

- Interface strings live in `app/i18n/messages.ts`. Site content will be stored
  in both languages in the database and edited in the dashboard.
- `lang` and `dir` are set on `<html>` from the URL (`/ar` is RTL).
- Dark / light theme uses CSS variables (`app/app.css`). A small script in
  `<head>` applies the saved or system theme before the first paint.

## Security (planned for the Supabase step)

- Admin login: Supabase Auth (email + password) with TOTP two-factor; public sign-up disabled.
- Row-level security on every table: the public can read published content only;
  only the admin can write. Hiding the dashboard URL is **not** a security measure.
- Only the Supabase anon key reaches the browser. Secret keys live in Supabase
  secrets and GitHub Actions secrets, never in the frontend or the repository.
- The publish trigger uses a fine-grained GitHub token limited to this repository
  with Actions permission only, stored as a Supabase secret.
- Contact form: server-side validation, honeypot field and rate limiting.

## Backups and ownership

- Code: Git history (local and GitHub).
- Content: a scheduled workflow exports the published content and images into the
  repository; the dashboard also offers a full export download.

## Configuration

| Variable                                      | Where | Purpose                                                           |
| --------------------------------------------- | ----- | ----------------------------------------------------------------- |
| `BASE_PATH`                                   | build | `/` for `https://<user>.github.io`, `/<repo>/` for a project site |
| `VITE_SITE_URL`                               | build | Full public URL for canonical and `hreflang` tags                 |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | build | Optional: override the public Supabase settings                   |
| `SKIP_SUPABASE=1`                             | build | Build from `app/content/seed.ts` without contacting Supabase      |

The project's public Supabase URL and publishable key live in
`app/lib/supabase-config.ts`. They are safe in source code: the publishable key
only allows what the database rules allow. Secret keys never go in the repository.

See `.env.example`.
