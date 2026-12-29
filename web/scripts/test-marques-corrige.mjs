/**
 * test-marques-corrige.mjs — les points du corrigé officiel que l'élève coche ligne par ligne.
 *   node --test scripts/test-marques-corrige.mjs   (depuis web/)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import path from "node:path";
import jitiFactory from "jiti";

const WEB = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const jiti = jitiFactory(fileURLToPath(import.meta.url), { interopDefault: true, alias: { "@": path.join(WEB, "src") } });
const { marquesDuCorrige, pointsGagnes, basculer, REPERE } = jiti(path.join(WEB, "src/lib/marques-corrige.ts"));
const { ptsQuestion } = jiti(path.join(WEB, "src/lib/bareme.ts"));
const { listEpreuves } = jiti(path.join(WEB, "src/lib/examens.ts"));

test("les marques se lisent dans l'ordre, sous toutes leurs graphies", () => {
  const c = marquesDuCorrige("- a **(0,25 pt)**\n- b **0.25pt**\n- c **0,5**\n**Relation : gène (1 pt)** d", 2);
  assert.deepEqual(c.valeurs, [0.25, 0.25, 0.5, 1]);
  assert.match(c.md, /\*\*⟦0⟧\(0,25 pt\)⟦\/⟧\*\*/);
  const m = "Relation : gène ⟦3⟧(1 pt)⟦/⟧ :".match(REPERE);
  assert.deepEqual(m.slice(1), ["Relation : gène ", "3", "(1 pt)", " :"]);
  assert.equal(c.md.replace(/⟦\/?\d*⟧/g, ""), "- a **(0,25 pt)**\n- b **0.25pt**\n- c **0,5**\n**Relation : gène (1 pt)** d");
});

test("pas de cases si la somme ne fait pas les points, s'il y a un produit, ou une seule marque", () => {
  assert.equal(marquesDuCorrige("a **(0,25 pt)** b **(0,25 pt)**", 1), null);
  assert.equal(marquesDuCorrige("a **(4 x 0,25 pt)** b **(0,5 pt)**", 0.75), null);
  assert.equal(marquesDuCorrige("a **(0.25pt×4)** b **(0,75 pt)**", 1), null);
  assert.equal(marquesDuCorrige("a **(1 pt)**", 1), null);
  assert.equal(marquesDuCorrige(undefined, 1), null);
});

test("cocher change le verdict et les points ; un verdict en bloc vaut comme avant", () => {
  let s = basculer(undefined, undefined, 1, 3);
  assert.deepEqual(s, { verdict: "partiel", coches: [1] });
  assert.equal(pointsGagnes(s.verdict, 1, s.coches, [0.25, 0.5, 0.25]), 0.5);
  s = basculer("juste", undefined, 0, 3);
  assert.deepEqual(s, { verdict: "partiel", coches: [1, 2] });
  assert.equal(basculer("partiel", [1, 2], 0, 3).verdict, "juste");
  assert.equal(basculer("partiel", [1], 1, 3).verdict, "faux");
  assert.equal(pointsGagnes("partiel", 1), 0.5);
  assert.equal(pointsGagnes("juste", 1), 1);
  assert.equal(pointsGagnes("faux", 1), 0);
});

test("sur les vraies épreuves : des corrigés se cochent, et leur texte n'est pas changé", () => {
  let n = 0;
  for (const ep of listEpreuves())
    for (const { entry } of ep.exercices)
      for (const q of entry.questions) {
        const md = q.corrigeOfficiel;
        const pts = ptsQuestion(q);
        if (!md || pts == null) continue;
        const c = marquesDuCorrige(md, pts);
        if (!c) continue;
        n++;
        assert.equal(c.md.replace(/⟦\/?\d*⟧/g, "").replace(/\s/g, ""), md.replace(/\s/g, ""));
      }
  assert.ok(n > 0, "aucun corrigé cochable : la forme des données a changé");
  console.log(`corrigés cochables : ${n}`);
});
