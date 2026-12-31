// Service worker for the Daasoham catalogue.
// Strategy: NETWORK-FIRST for same-origin GETs, so an online visitor always
// gets the freshest page and processed.csv; the cache is only the offline
// fallback. This avoids serving stale data after a monthly refresh. Bump
// CACHE to force every client to drop the old cache on next activate.
const CACHE = "daasoham-v3";
const SHELL = ["./", "./index.html", "./data/processed.csv",
               "./manifest.webmanifest", "./assets/m16-settings.js", "./assets/icon-192.png", "./assets/icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== location.origin) return;  // thumbnails etc. go straight to network
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});
