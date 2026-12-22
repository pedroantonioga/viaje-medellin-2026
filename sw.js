// Guarda la aplicación en el teléfono para que abra sin señal.
// Al publicar cambios, sube este número y también los "?v=" de index.html.
const VERSION = "viaje-v4";
const FOTOS = ["aeropuerto-aereo", "aeropuerto-cucuta", "aeropuerto-interior", "alumbrados", "arvi", "bandeja-paisa", "barco", "botanico", "conservacion", "desayuno", "deseos", "empanadas", "estadio", "explora", "guatape", "itagui", "laureles", "mayorca", "mercado", "metro", "metrocable", "oriente", "panoramica", "piedra", "pueblito-paisa", "rionegro", "san-antonio", "viejo-penol", "zocalos"];
const BASE = ["./", "index.html", "estilos.css", "datos.js", "app.js", "manifest.webmanifest", "fuentes/dm-sans.woff2", "img/icono-192.png", "img/mapa-casa.jpg",
  ...FOTOS.map(f => `img/mini/${f}.jpg`)];
const GRANDES = FOTOS.map(f => `img/${f}.jpg`);

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const viejas = (await caches.keys()).filter(k => k.startsWith("viaje-") && k !== VERSION);
    await Promise.all(viejas.map(k => caches.delete(k)));
    await self.clients.claim();
    // Si había una versión anterior abierta, la recarga con la nueva
    if (viejas.length) for (const p of await self.clients.matchAll({ type: "window" })) p.navigate(p.url).catch(() => {});
    // Las fotos grandes se bajan después, sin frenar la apertura
    const c = await caches.open(VERSION);
    Promise.allSettled(GRANDES.map(async u => (await c.match(u)) || c.add(u)));
  })());
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const guardada = await c.match(e.request, { ignoreSearch: true });
    if (guardada && /\.(jpg|png|woff2)$/.test(u.pathname)) return guardada;
    // Lo demás: primero la red (hasta 4 s), y si no hay señal, lo guardado
    const red = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!guardada) return red;
    return Promise.race([red, new Promise(ok => setTimeout(() => ok(guardada), 4000))]).catch(() => guardada);
  })());
});
