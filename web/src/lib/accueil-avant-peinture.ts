/**
 * accueil-avant-peinture.ts — l'accueil sait AVANT la première peinture si l'élève est déjà venu.
 *
 * La page est la même pour tous (statique), et le JavaScript d'un petit Android en 3G met de neuf à vingt-quatre secondes à
 * prendre la main. Sans ces deux scripts, un élève de retour verrait l'énigme, puis la verrait disparaître. Le premier,
 * placé avant le contenu, pose `data-visite="retour"` sur <html> : la feuille `accueil.css` montre alors le bloc
 * « Continuer ». Le second, placé après ce bloc, y écrit la leçon et l'étape. React retrouve ensuite les mêmes textes.
 *
 * Les règles ne sont pas recopiées : ce sont `repriseLecon` et `aDejaRepondu` elles-mêmes, écrites dans la page. Elles
 * n'utilisent donc que leurs arguments (`scripts/test-accueil.mjs` les exécute isolées).
 */
import { CLE_JOURNAL } from "./journal";
import { repriseLecon } from "./reprise-lecon";
import { aDejaRepondu } from "./revision-legere";

export function scriptVisite(titres: Record<string, string>): string {
  const t = JSON.stringify(titres).replace(/</g, "\\u003c");
  return `(function(){try{var j=JSON.parse(localStorage.getItem("${CLE_JOURNAL}")||"[]");if(!Array.isArray(j))return;var T=${t};var r=(${repriseLecon.toString()})(j,function(c){return Object.prototype.hasOwnProperty.call(T,c)});if(!r)return;window.__bacRetour={r:r,titre:T[r.cle],ancien:(${aDejaRepondu.toString()})(j,Date.now())};document.documentElement.setAttribute("data-visite","retour")}catch(e){}})();`;
}

export const SCRIPT_RETOUR = `(function(){try{var v=window.__bacRetour;if(!v)return;var q=function(n){return document.querySelector("[data-retour-"+n+"]")};q("titre").textContent=v.titre;q("phrase").textContent=v.r.phrase;var a=q("action");a.textContent=v.r.action;a.setAttribute("href",v.r.href);if(v.r.autre||/exercices$/.test(v.r.href))q("suivante").hidden=false;if(!v.ancien)q("revoir").setAttribute("data-attente","non")}catch(e){}})();`;
