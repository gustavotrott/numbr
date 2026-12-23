#!/usr/bin/env node
// Development server: serves `public/`, rebuilds the runtime bundle with esbuild
// whenever a source file changes and tells open pages to reload (SSE).
const {context} = require('esbuild')
const {createServer} = require('http')
const {existsSync, readFileSync, statSync, watch} = require('fs')
const {extname, join, relative, resolve} = require('path')

const root = resolve(__dirname, '..')
const publicDir = join(root, 'public')
const host = process.env.HOST || '127.0.0.1'
const port = parseInt(process.env.PORT || '3000', 10)

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
}

const clients = new Set()

function broadcast(payload) {
  const data = `data: ${JSON.stringify(payload)}\n\n`
  for (const client of clients) {
    try {
      client.write(data)
    } catch {
      clients.delete(client)
    }
  }
}

async function main() {
  const bundler = await context({
    entryPoints: [join(root, 'web/runtime-client.ts')],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    sourcemap: true,
    outfile: join(publicDir, 'numbr.js'),
    loader: {'.json': 'json'},
    logLevel: 'silent',
  })

  async function rebuild(reason) {
    try {
      await bundler.rebuild()
      console.log(`[numbr] bundle rebuilt (${reason})`)
      broadcast({type: 'reload', path: reason})
    } catch (error) {
      console.error('[numbr] build failed:\n' + (error.message || error))
      broadcast({type: 'error', message: String(error.message || error)})
    }
  }

  await rebuild('startup')

  // Watch sources. A change to public/ only needs a reload, anything else a rebuild.
  const ignored = /(^|[\\/])(node_modules|dist|\.git)([\\/]|$)/
  let timer = null
  let pending = new Set()
  const flush = async () => {
    const changes = [...pending]
    pending = new Set()
    const needsRebuild = changes.some(p => !p.startsWith('public' + '/') && !p.startsWith('public\\'))
    if (needsRebuild) {
      await rebuild(changes.join(', '))
    } else {
      console.log(`[numbr] reload (${changes.join(', ')})`)
      broadcast({type: 'reload', path: changes.join(', ')})
    }
  }
  watch(root, {recursive: true}, (_event, filename) => {
    if (!filename) return
    const rel = filename.toString()
    if (ignored.test(rel)) return
    if (rel === join('public', 'numbr.js') || rel === join('public', 'numbr.js.map')) return
    if (!/\.(ts|js|json|html|css|svg|webmanifest)$/.test(rel)) return
    pending.add(rel)
    clearTimeout(timer)
    timer = setTimeout(flush, 120)
  })

  createServer((req, res) => {
    const url = new URL(req.url || '/', `http://${req.headers.host}`)

    if (url.pathname === '/events') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
      })
      res.write(`data: ${JSON.stringify({type: 'connected'})}\n\n`)
      const heartbeat = setInterval(() => res.write(':\n\n'), 15000)
      clients.add(res)
      req.on('close', () => {
        clearInterval(heartbeat)
        clients.delete(res)
      })
      return
    }

    let pathname = decodeURIComponent(url.pathname)
    if (pathname === '/') pathname = '/index.html'
    const file = resolve(publicDir, '.' + pathname)
    if (!file.startsWith(publicDir) || !existsSync(file) || !statSync(file).isFile()) {
      res.statusCode = 404
      res.end('Not Found')
      return
    }
    res.writeHead(200, {
      'Content-Type': contentTypes[extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    })
    res.end(readFileSync(file))
  }).listen(port, host, () => {
    console.log(`[numbr] playground running at http://${host}:${port} (watching ${relative(process.cwd(), root) || '.'})`)
  })
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
