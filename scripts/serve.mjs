// Serves build/client the way GitHub Pages does, for an accurate local preview:
// files as they are, "<dir>/" → "<dir>/index.html", "/dir" → redirect to "/dir/",
// and 404.html (with status 404) for anything else.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize, resolve, sep } from 'node:path'

const root = resolve('build/client')
const port = Number(process.env.PORT ?? 4173)
const base = `/${(process.env.BASE_PATH ?? '/').replace(/^\/+|\/+$/g, '')}`.replace(/\/$/, '')

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
}

async function statOrNull(path) {
  try {
    return await stat(path)
  } catch {
    return null
  }
}

async function send(res, status, file) {
  res.writeHead(status, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
  res.end(await readFile(file))
}

createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname)
    if (base) {
      if (path !== base && !path.startsWith(`${base}/`)) return send(res, 404, join(root, '404.html'))
      path = path.slice(base.length) || '/'
    }

    const target = join(root, normalize(path))
    if (target !== root && !target.startsWith(root + sep)) return send(res, 404, join(root, '404.html'))

    const info = await statOrNull(target)
    if (info?.isFile()) return send(res, 200, target)
    if (info?.isDirectory()) {
      if (!path.endsWith('/')) {
        res.writeHead(301, { location: `${base}${path}/` })
        return res.end()
      }
      const index = join(target, 'index.html')
      if ((await statOrNull(index))?.isFile()) return send(res, 200, index)
    }
    return send(res, 404, join(root, '404.html'))
  } catch (error) {
    res.writeHead(500)
    res.end(String(error))
  }
}).listen(port, () => {
  console.log(`Serving build/client like GitHub Pages at http://localhost:${port}${base}/`)
})
