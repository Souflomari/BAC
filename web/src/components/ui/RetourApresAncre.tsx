"use client";

/**
 * RetourApresAncre — le bouton « Retour » du navigateur après un lien d'ancre.
 *
 * Un lien `#…` crée une entrée d'historique que le routeur de Next n'a pas écrite (`history.state` nul). Quand on y
 * revient DEPUIS UNE AUTRE PAGE, Next ne fait rien (app-router.js, `if (!state) return`) : l'adresse change, l'écran
 * reste sur l'ancienne page. Vu le 24 décembre : bilan d'épreuve → « Exercice 1, question 2 » → « Refaire la leçon »
 * → Retour. On recharge alors l'adresse affichée ; un simple saut d'ancre dans la même page ne recharge rien.
 */
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function RetourApresAncre() {
  const rendu = useRef<string | null>(null);
  rendu.current = usePathname();
  useEffect(() => {
    const retour = (e: PopStateEvent) => {
      if (!e.state && rendu.current && rendu.current !== window.location.pathname) window.location.reload();
    };
    window.addEventListener("popstate", retour);
    return () => window.removeEventListener("popstate", retour);
  }, []);
  return null;
}
