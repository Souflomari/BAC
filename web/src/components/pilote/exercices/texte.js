// @ts-nocheck
/**
 * Le texte des exercices : du HTML simple où $…$ est une formule en ligne et
 * $$…$$ une formule détachée, rendues par KaTeX en chaîne (le même rendu côté
 * serveur, navigateur et vérificateur).
 */
import katex from "katex";

/** L'insécable fine du français devant ; : ? ! et dans les guillemets (hors formules). */
export const typo = (s) => String(s ?? "").replace(/[  ]([;:?!»])/g, " $1").replace(/«[  ]/g, "« ");

/**
 * Une formule en ligne est faite de blocs insécables (« base ») que le navigateur peut séparer de leurs
 * voisins : à 390 px, le point ou la virgule qui suit la formule passait seul au début de la ligne
 * suivante, et la parenthèse qui la précède restait seule en fin de ligne. La ponctuation voisine est donc
 * collée au bloc qu'elle touche : le dernier pour ce qui suit, le premier pour ce qui précède. Les coupures
 * que KaTeX permet entre les blocs d'une longue formule restent possibles.
 */
const APRES = /^(?:[  ]?[.,;:!?…»]|[)\]’”])+/;
const AVANT = /(?:[(\[]|«[  ]?)+$/;
const BASE = '<span class="katex-base">';
const OUVRE = '<span class="katex"><span class="katex-html" aria-hidden="true">';
const FERME = "</span></span>";
const colle = (x) => `<span style="white-space:nowrap">${x}</span>`;
const equilibre = (x) => x.split("<span").length === x.split("</span>").length;

function coller(k, avant, apres) {
  const a = k.indexOf(BASE), z = k.lastIndexOf(BASE);
  // rendu inattendu (formule refusée par KaTeX, forme inconnue) : on ne touche à rien
  if (a < 0 || !k.endsWith(FERME)) return avant + k + apres;
  if (a === z) return colle(avant + k + apres);
  const b = k.indexOf(BASE, a + BASE.length);
  const premier = k.slice(0, b) + FERME, milieu = k.slice(b, z), dernier = OUVRE + k.slice(z);
  if (!equilibre(premier) || !equilibre(dernier) || !equilibre(milieu)) return avant + k + apres;
  const debut = avant ? colle(avant + premier) : premier;
  const fin = apres ? colle(dernier + apres) : dernier;
  return debut + (milieu ? OUVRE + milieu + FERME : "") + fin;
}

export function rendre(s, strict = false) {
  const p = String(s ?? "").split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);
  // les morceaux pairs sont du texte, les impairs des formules
  const t = p.map((x, i) => (i % 2 ? x : typo(x)));
  let h = "";
  for (let i = 0; i < p.length; i++) {
    if (i % 2 === 0) { h += t[i]; continue; }
    const x = p[i];
    if (x.startsWith("$$") && x.length > 4) { h += katex.renderToString(x.slice(2, -2), { displayMode: true, throwOnError: strict }); continue; }
    if (!(x.length > 2)) { h += typo(x); continue; }
    const k = katex.renderToString(x.slice(1, -1), { throwOnError: strict });
    const apres = (t[i + 1] || "").match(APRES)?.[0] || "";
    // un exposant écrit seul (« s$^{-1}$ ») ne se sépare pas de son unité
    const avant = h.match(x.startsWith("$^") ? /[^\s<>&;]+$/ : AVANT)?.[0] || "";
    if (!apres && !avant) { h += k; continue; }
    const r = coller(k, avant, apres);
    if (r === avant + k + apres) { h += k; continue; }
    if (avant) h = h.slice(0, h.length - avant.length);
    if (apres) t[i + 1] = t[i + 1].slice(apres.length);
    h += r;
  }
  return h;
}

/** Une formule seule (ligne de correction). */
export const formule = (tex, strict = false) =>
  katex.renderToString(tex, { displayMode: true, throwOnError: strict });

/** Le texte brut d'un énoncé (formules comprises), pour comparer deux options. */
export const brut = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
