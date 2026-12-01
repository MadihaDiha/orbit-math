/* ORBIT MATH — service worker (aplikasi PWA).
 * - Halaman: ambil dari internet dulu (selalu versi terbaru), simpan salinannya;
 *   saat offline tampilkan salinan terakhir atau halaman "sedang offline".
 * - File statis bernama hash (_next/static, ikon, font): ambil dari cache dulu.
 * - /api/ (BIMO AI) TIDAK pernah di-cache.
 */
const VERSION = "orbit-math-v1";
const PAGES = `${VERSION}-pages`;
const ASSETS = `${VERSION}-assets`;
const SCOPE = new URL(self.registration.scope).pathname; // "/" atau "/orbit-math/"

const OFFLINE_HTML = `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ORBIT MATH — Offline</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#07152F;color:#EAF2FF;font-family:system-ui,sans-serif;text-align:center;padding:24px}
h1{color:#62E5F5;font-size:1.4rem}p{opacity:.8;max-width:28rem;line-height:1.5}button{margin-top:16px;padding:12px 22px;border-radius:999px;border:0;background:#318BFF;color:#fff;font-weight:700;font-size:1rem}</style></head>
<body><div><div style="font-size:56px">🛰️</div><h1>Sinyal ke stasiun terputus</h1><p>Kamu sedang offline. Halaman yang sudah pernah dibuka tetap bisa dipakai. Sambungkan internet lalu coba lagi, ya, penjelajah!</p>
<button onclick="location.reload()">Coba lagi</button></div></body></html>`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((c) => c.add(new Request(SCOPE, { cache: "reload" })).catch(() => undefined))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const isAsset = (url) =>
  url.pathname.includes("/_next/static/") || /\.(?:png|svg|ico|woff2?|webp|jpg|jpeg)$/.test(url.pathname);

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes("/api/") || url.pathname.includes("/auth/")) return;

  if (isAsset(url)) {
    event.respondWith(
      caches.open(ASSETS).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      }),
    );
    return;
  }

  // Halaman & data RSC Next.js: jaringan dulu, cadangan dari cache.
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(PAGES).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(async () => {
        const hit = (await caches.match(req)) || (req.mode === "navigate" ? await caches.match(SCOPE) : undefined);
        if (hit) return hit;
        if (req.mode === "navigate") return new Response(OFFLINE_HTML, { headers: { "Content-Type": "text/html; charset=utf-8" } });
        return Response.error();
      }),
  );
});
