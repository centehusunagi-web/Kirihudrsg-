/* Mis animes: copia sin conexión.
   Seguridad: solo guarda archivos propios que llegaron bien (nunca páginas de error,
   redirecciones ni contenido de otros sitios), así una falla no puede quedar guardada como la app. */
const CACHE = "mis-animes-v35";
const CORE = ["./", "./index.html", "./app.js?v=35", "./tema.js?v=24", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const good = (res) => res && res.status === 200 && res.type === "basic" && !res.redirected;

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !isFont) return;

  // Páginas: siempre se pide a internet la versión más nueva (sin usar la copia temporal del navegador,
  // que GitHub deja guardada hasta 10 minutos); sin conexión, la copia guardada.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req.url, { cache: "no-cache", credentials: "same-origin", redirect: "manual" }).then((res) => {
        const scope = new URL(self.registration.scope).pathname;
        const isApp = sameOrigin && (url.pathname === scope || url.pathname === scope + "index.html");
        if (isApp && good(res)) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("./index.html", copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match("./index.html").then((r) => r || caches.match("./")))
    );
    return;
  }

  // Íconos, fuentes y demás: copia guardada primero, luego internet.
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (sameOrigin ? good(res) : (res && (res.status === 200 || res.type === "opaque"))) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    }))
  );
});
