/**
 * Le rendu du texte des exercices (src/components/pilote/exercices/texte.js) : la ponctuation qui touche une
 * formule en ligne reste collée au bloc qu'elle touche, pour ne pas passer seule à la ligne au téléphone.
 *   node --test scripts/test-texte-exercices.mjs
 */
import test from "node:test";
import assert from "node:assert/strict";
import { rendre } from "../src/components/pilote/exercices/texte.js";

const COLLE = '<span style="white-space:nowrap">';
const equilibre = (h) => h.split("<span").length === h.split("</span>").length;
const blocs = (h) => h.split('class="katex-base"').length - 1;
/** Le contenu des éléments collés, dans l'ordre. */
function colles(h) {
  const out = [];
  let i = 0;
  while ((i = h.indexOf(COLLE, i)) >= 0) {
    let n = 1, j = i + COLLE.length;
    while (n) { const o = h.indexOf("<span", j), f = h.indexOf("</span>", j); if (o >= 0 && o < f) { n++; j = o + 5; } else { n--; j = f + 7; } }
    out.push(h.slice(i + COLLE.length, j - 7));
    i = j;
  }
  return out;
}

test("la virgule qui suit une formule d'un seul bloc est collée à elle", () => {
  const h = rendre("croissante sur $\\mathbb{R}$, et la suite");
  const c = colles(h);
  assert.equal(c.length, 1);
  assert.ok(c[0].endsWith("</span>,"), c[0].slice(-30));
  assert.ok(h.endsWith(" et la suite"));
  assert.ok(equilibre(h));
});

test("le point qui suit une formule de plusieurs blocs est collé au dernier, et les autres restent coupables", () => {
  const seul = rendre("$u_0 = 1$");
  const h = rendre("avec $u_0 = 1$.");
  assert.ok(blocs(seul) > 1, "la formule d'essai doit avoir plusieurs blocs");
  assert.equal(blocs(h), blocs(seul));
  const c = colles(h);
  assert.equal(c.length, 1);
  assert.equal(blocs(c[0]), 1);
  assert.ok(c[0].endsWith("</span>."));
  assert.ok(equilibre(h));
});

test("la parenthèse ouvrante et l'insécable de « ; » suivent la formule", () => {
  const h = rendre("on note ($x$) ; puis");
  const c = colles(h);
  assert.equal(c.length, 1);
  assert.ok(c[0].startsWith("("));
  assert.ok(c[0].endsWith(") ;"), JSON.stringify(c[0].slice(-6)));
});

test("une formule sans ponctuation voisine, une formule détachée et une formule refusée ne changent pas", () => {
  assert.equal(colles(rendre("soit $x$ un réel")).length, 0);
  assert.equal(colles(rendre("$$x^2$$.")).length, 0);
  const h = rendre("erreur $\\frac{1$, suite");
  assert.equal(colles(h).length, 0);
  assert.ok(h.includes("katex-error"));
});
