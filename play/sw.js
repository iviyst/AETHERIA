// Aetheria web app service worker — v4.4.1
// The build fills in the version and the file list (see tools/build.mjs).
//
// The page itself is network first, so a new version is picked up on the next
// visit. The game files have a hash in their names, so once saved they never
// change and are served straight from the cache. Everything needed to play is
// saved on the first visit, so the game also starts with no internet. The songs are
// saved when they are first heard, and so are the files of the speech model (ears/) and the bots' voices (voices/),
// in a cache of their own: they are large, and a new version of the game seldom changes them.
const CACHE = 'aetheria-4.4.1';
const EARS = 'aetheria-ears';
const FILES = ['./', 'manifest.webmanifest', "assets/chunk-2XS766P4.js", "assets/game-JJAYXLWH.js", "assets/main-BFIBDF74.js", "assets/sounds-67BF4444.bin", "assets/style.css"];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  // One missing file must not stop the rest from being saved.
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {})))));
});

self.addEventListener('activate', (e) => {
  // Only Aetheria's own old caches: other games on this site keep theirs.
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('aetheria-') && k !== CACHE && k !== EARS).map((k) => caches.delete(k))))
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
  // Only ears.json and voices.json themselves are asked for anew each time: they say which files and which edition of them (?v=) belong to them.
  if (/\/(?:ears|voices)\/[^/]+$/.test(url.pathname) && !/\/(?:ears|voices)\.json$/.test(url.pathname)) {
    e.respondWith(caches.open(EARS).then(async (c) => {
      const hit = await c.match(e.request); if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok && r.type === 'basic') { const copy = r.clone(); e.waitUntil(c.delete(e.request, { ignoreSearch: true }).then(() => c.put(e.request, copy)).catch(() => {})); }
      return r;
    }));
    return;
  }
  e.respondWith(fetch(e.request).then((r) => save(e.request, r))
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then((hit) => hit ?? Response.error())));
});
