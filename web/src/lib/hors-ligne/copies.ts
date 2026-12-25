/** Efface de cet appareil les pages gardées pour le hors ligne. Ne touche ni aux réponses ni aux réglages. */
export async function effacerCopies(): Promise<void> {
  try {
    for (const nom of await caches.keys()) if (nom.startsWith("bac-hl-")) await caches.delete(nom);
  } catch {
    /* pas de cache, ou stockage refusé : rien à effacer */
  }
}
