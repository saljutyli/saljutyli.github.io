# Decisions

Short record of decisions and why they were made. Newest last.

| #   | Date       | Decision                                                                 | Reason                                                                                                                |
| --- | ---------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| 1   | 2026-12-17 | Keep React + TypeScript + Vite + Tailwind from the existing project.     | Suitable stack; no reason to change.                                                                                  |
| 2   | 2026-12-17 | Move to React Router 7 framework mode with `ssr: false` and `prerender`. | Static HTML per page and language for SEO and speed, on a static host. Stay on 7.x for now; 8.x can be adopted later. |
| 3   | 2026-12-17 | Host on GitHub Pages.                                                    | Owner's choice: free, and code, CI and hosting stay in one place.                                                     |
| 4   | 2026-12-17 | Supabase for data, images and admin login.                               | Free tier without a card; Postgres row-level security. Firebase Storage now requires the paid Blaze plan.             |
| 5   | 2026-12-17 | Public pages are built from published content at build time.             | Site stays up if Supabase pauses (free tier pauses after a week of inactivity); no database load from visitors.       |
| 6   | 2026-12-17 | Draft → preview → publish, with every published version kept.            | Lets the owner preview changes and restore any earlier version.                                                       |
| 7   | 2026-12-17 | Project location `D:\Projects\portfolio` (outside OneDrive).             | OneDrive syncing `node_modules` slows the PC and can corrupt Git data; drive C: has little free space.                |
| 8   | 2026-12-17 | Default language Arabic (`/` picks the saved or browser language first). | Arabic-first audience; English fully supported. Can be changed later in settings.                                     |
