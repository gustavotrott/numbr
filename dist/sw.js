// Offline support. `npm run build:static` fills in the version and the file
// list; the worker is not registered in development.
const VERSION = '957baa5b5fba'
const FILES = ["app.js","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","icons/maskable-512.png","index.html","manifest.webmanifest","numbr.js","styles.css"]
const PREFIX = 'calclines-'
const CACHE = PREFIX + VERSION

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE)
    // `reload` skips the HTTP cache, so a release never mixes files of two builds.
    await cache.addAll(FILES.map((file) => new Request(file, {cache: 'reload'})))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      // Other apps may live on the same origin: only touch our own caches.
      if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const {request} = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  event.respondWith((async () => {
    const cache = await caches.open(CACHE)
    const cached = await cache.match(request.mode === 'navigate' ? 'index.html' : request, {ignoreSearch: true})
    return cached || fetch(request)
  })())
})
