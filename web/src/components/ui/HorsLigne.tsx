"use client";

/**
 * HorsLigne — installe le service worker et lui dit quelle page garder (ADR 0056 ; lib/hors-ligne/service.js).
 *
 * Ne rend rien. Après le chargement, et quand le navigateur est au calme : une page OUVERTE est signalée, avec les
 * fichiers qu'elle a chargés. Rien n'est demandé pour une page que l'élève n'a pas ouverte.
 *
 * Inactif en développement et sur localhost, pour qu'aucun contrôle de la CI ne mesure une copie ; un essai
 * l'allume avec `window.__bacHorsLigne = true` avant le chargement (scripts/hors-ligne.mjs).
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { HORS_LIGNE } from "@/lib/site";
import { effacerCopies } from "@/lib/hors-ligne/copies";

type Fenetre = Window & { __bacHorsLigne?: boolean };

function permis(): boolean {
  if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return false;
  return (window as Fenetre).__bacHorsLigne === true || !/^(localhost|127\.|\[::1\])/.test(location.hostname);
}

/**
 * L'identifiant de la construction affichée, lu dans les scripts de la page : le tableau `__next_f` ne reçoit plus rien
 * dès que Next démarre, avant la fin d'une longue page. Next coupe ses données n'importe où : on recolle avant de lire.
 */
let construction = "";
function lireConstruction(): string {
  if (!construction) {
    const morceaux = Array.from(document.scripts, (s) => /^self\.__next_f\.push\(\[1,"([\s\S]*)"\]\)$/.exec(s.text)?.[1] ?? "");
    construction = morceaux.join("").match(/\\"P\\":(?:null|\\"[^"\\]*\\"),\\"b\\":\\"([^"\\]+)/)?.[1] ?? "";
  }
  return construction;
}

/** L'adresse de la page au moment où le navigateur l'a demandée : le site change ensuite la partie « ?chapitre=… ». */
function adresseDemandee(): string | undefined {
  return performance.getEntriesByType?.("navigation")[0]?.name.split("#")[0];
}

/** Tout ce que l'onglet a chargé depuis son ouverture : une police déjà en mémoire ne se redemande pas à la page suivante. */
const charges = new Set<string>();

export function HorsLigne() {
  const chemin = usePathname();

  useEffect(() => {
    if (!permis()) return;
    if (!HORS_LIGNE) {
      navigator.serviceWorker.getRegistrations().then((l) => l.forEach((r) => r.unregister())).catch(() => {});
      effacerCopies();
      return;
    }
    // Une page de chapitre pèse 200 à 300 ko : la redemander coûte trop à qui économise ses données.
    const economie = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const interne = chemin !== premierChemin;
    if (economie && interne && chemin.startsWith("/notions/")) return;

    let fini = false;
    let minuteur: ReturnType<typeof setTimeout> | undefined;
    const signaler = async () => {
      if (fini) return;
      try {
        await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
        const actif = (await navigator.serviceWorker.ready).active;
        if (!fini) actif?.postMessage({ type: "garder", chemin, construction: lireConstruction(), fichiers: [...charges], economie, adresse: interne ? undefined : adresseDemandee() });
      } catch {
        /* navigation privée, stockage refusé : le site marche comme avant, avec du réseau */
      }
    };
    const plusTard = () => {
      clearTimeout(minuteur);
      minuteur = setTimeout(signaler, 1500);
    };
    // Chaque fichier demandé plus tard (une étape, un exercice) relance le signal : il rejoint le lot de la page.
    let veille: PerformanceObserver | undefined;
    try {
      veille = new PerformanceObserver((l) => {
        const avant = charges.size;
        for (const e of l.getEntries()) if (e.name.startsWith(`${location.origin}/_next/static/`)) charges.add(e.name);
        if (charges.size > avant && document.readyState === "complete") plusTard();
      });
      veille.observe({ type: "resource", buffered: true });
    } catch {
      /* vieux moteur : le HTML seul dira les fichiers */
    }
    if (document.readyState === "complete") plusTard();
    else window.addEventListener("load", plusTard, { once: true });
    window.addEventListener("online", plusTard);
    return () => {
      fini = true;
      clearTimeout(minuteur);
      veille?.disconnect();
      window.removeEventListener("load", plusTard);
      window.removeEventListener("online", plusTard);
    };
  }, [chemin]);

  return null;
}

const premierChemin = typeof window === "undefined" ? "" : window.location.pathname;
