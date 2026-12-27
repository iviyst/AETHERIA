// Aetheria web app service worker — v3.4.0
// The build fills in the version and the file list (see tools/build.mjs).
//
// The page itself is network first, so a new version is picked up on the next
// visit. The game files have a hash in their names, so once saved they never
// change and are served straight from the cache. Everything needed to play is
// saved on the first visit, so the game also starts with no internet. The songs are
// saved when they are first heard.
const CACHE = 'aetheria-3.4.0';
const FILES = ['./', 'manifest.webmanifest', "assets/chunk-ERHGZGHY.js", "assets/game-NRWRDLC3.js", "assets/main-CWHJEH3S.js", "assets/sounds-67BF4444.bin", "assets/style.css"];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  // One missing file must not stop the rest from being saved.
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {})))));
});

self.addEventListener('activate', (e) => {
  // Only Aetheria's own old caches: other games on this site keep theirs.
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('aetheria-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const save = (req, res) => {
  if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
  return res;
};

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (/\/assets\/.+-[A-Z0-9]{8}\.(js|bin)$/i.test(url.pathname)) {
    e.respondWith(caches.match(e.request).then((hit) => hit ?? fetch(e.request).then((r) => save(e.request, r))));
    return;
  }
  e.respondWith(fetch(e.request).then((r) => save(e.request, r))
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit ?? Response.error())));
});
