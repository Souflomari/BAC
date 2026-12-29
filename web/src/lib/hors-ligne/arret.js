/**
 * L'arrêt : ce que /sw.js sert quand HORS_LIGNE est éteint (lib/site.ts). Le navigateur relit /sw.js à chaque visite ;
 * ce script remplace alors le service, efface ses copies et se retire. Il n'intercepte aucune requête.
 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (evenement) => {
  evenement.waitUntil((async () => {
    for (const nom of await caches.keys()) if (nom.startsWith("bac-hl-")) await caches.delete(nom);
    await self.registration.unregister();
  })());
});
