/**
 * Efface de cet appareil les pages gardées pour le hors ligne. Ne touche ni aux réponses ni aux réglages.
 * Le service efface lui-même, à son tour dans sa file : une page en train de se garder ne doit pas réapparaître après.
 */
export async function effacerCopies(): Promise<void> {
  try {
    const service = navigator.serviceWorker?.controller;
    if (service) {
      await new Promise<void>((ok) => {
        const canal = new MessageChannel();
        canal.port1.onmessage = () => ok();
        service.postMessage({ type: "effacer" }, [canal.port2]);
        setTimeout(ok, 3000);
      });
    }
    for (const nom of await caches.keys()) if (nom.startsWith("bac-hl-")) await caches.delete(nom);
  } catch {
    /* pas de cache, ou stockage refusé : rien à effacer */
  }
}
