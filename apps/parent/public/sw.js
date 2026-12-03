// Club Coach service worker: app shell works offline.
// Navigations: network first, cached shell as fallback.
// Same-origin assets (hashed by Vite): stale-while-revalidate.
const CACHE = "club-coach-v1";
const SHELL = ["./", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const { request } = e;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    e.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("./", copy));
          return res;
        })
        .catch(() => caches.match("./")),
    );
    return;
  }

  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      const cached = await c.match(request);
      const fresh = fetch(request)
        .then((res) => { if (res.ok) c.put(request, res.clone()); return res; })
        .catch(() => cached);
      return cached || fresh;
    }),
  );
});
