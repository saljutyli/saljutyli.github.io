// Prepares build/client for GitHub Pages.
import { access, copyFile, cp, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const out = 'build/client'
const base = (process.env.BASE_PATH ?? '/').replace(/^\/+|\/+$/g, '')

async function exists(path) {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

// For a project site (BASE_PATH "/<repo>/"), React Router writes pre-rendered pages
// under build/client/<repo>/. GitHub Pages already serves the artifact at /<repo>/,
// so those pages move up to the artifact root.
if (base && (await exists(join(out, base)))) {
  await cp(join(out, base), out, { recursive: true })
  await rm(join(out, base), { recursive: true })
}

// GitHub Pages answers unknown paths with 404.html. Using the SPA fallback there
// lets client-only pages such as /admin load, and shows the app's own 404 page otherwise.
const fallback = (await exists(join(out, '__spa-fallback.html')))
  ? join(out, '__spa-fallback.html')
  : join(out, 'index.html')
await copyFile(fallback, join(out, '404.html'))

// Serve files as they are (no Jekyll processing).
await writeFile(join(out, '.nojekyll'), '')

console.log(`postbuild: 404.html from ${fallback}, .nojekyll written`)
