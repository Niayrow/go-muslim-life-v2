/* GoMuslimLife — service worker minimal (installabilité PWA) */
// v2 : purge l'ancien cache, qui contenait aussi les données de navigation
// Next.js (RSC) et renvoyait l'accueil à la place d'un chapitre hors ligne.
const CACHE = "gml-shell-v2";
const PRECACHE = ["/", "/logo.png", "/icons/icon-192.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

/** Requêtes de navigation client de Next.js (payload RSC, pas du HTML). */
function isNextDataRequest(request, url) {
  return (
    request.headers.get("RSC") === "1" ||
    request.headers.has("Next-Router-State-Tree") ||
    url.searchParams.has("_rsc")
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Autres domaines (PostHog, API externes…) et données RSC : le navigateur
  // gère seul. Si une requête RSC échoue, Next.js recharge la bonne page au
  // lieu de recevoir la page d'accueil en cache.
  if (url.origin !== self.location.origin) return;
  if (isNextDataRequest(request, url)) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        // Accueil hors ligne uniquement pour une page HTML jamais visitée,
        // jamais pour un script, une image ou des données.
        if (request.mode === "navigate") {
          const home = await caches.match("/");
          if (home) return home;
        }
        return Response.error();
      })
  );
});
