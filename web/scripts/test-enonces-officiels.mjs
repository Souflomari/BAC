/**
 * test-enonces-officiels — la preuve que le contrôle des énoncés sait rougir.
 *
 *   node --test scripts/test-enonces-officiels.mjs   (depuis web/)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { defautsEnonce, ecartsPlafonds, examiner, fautesMarqueurs } from "./enonces-officiels.mjs";

test("une figure citée et absente est une faute ; présente, rien", () => {
  assert.equal(fautesMarqueurs("Texte.\n\n[[figure:courbe]]", () => false).length, 1);
  assert.equal(fautesMarqueurs("Texte.\n\n[[figure:courbe]]", () => true).length, 0);
  // La typographie française pose une espace fine avant « : » (ADR 0039).
  assert.equal(fautesMarqueurs("[[figure\u202f:courbe]]", () => true).length, 0);
});

test("un marqueur au milieu d'une phrase serait imprimé tel quel : faute", () => {
  assert.equal(fautesMarqueurs("Voir [[figure:courbe]] ci-contre.", () => true).length, 1);
});

test("une figure racontée et une note de la maison sont relevées", () => {
  const racontee = { intro: "*Figure 3 (courbe) :* un trait pointillé étiqueté « 7 ».", questions: [] };
  const note = { intro: "Une urne.", questions: [{ stem: "Comme au chapitre 6, calculer $p(A)$." }] };
  assert.ok(defautsEnonce(racontee).length > 0);
  assert.ok(defautsEnonce(note).length > 0);
});

test("une donnée officielle restée dans part reste à nettoyer", () => {
  const entree = { intro: "Soit $a$.", questions: [{ id: "q1", part: "On pose $b=2a$", part_officiel: true, stem: "Calculer $b$." }] };
  assert.equal(defautsEnonce(entree).length, 1);
});

test("un énoncé officiel qui renvoie à sa figure ne l'est pas", () => {
  const officiel = {
    intro: "On obtient la courbe représentant la tension $u_C(t)$ (figure 3).\n\n[[figure:f3]]",
    note_maison: "Au chapitre 6, la double flèche est étiquetée.",
    questions: [{ stem: "En exploitant la courbe de la figure 3, déterminer la pseudopériode." }],
  };
  assert.deepEqual(defautsEnonce(officiel), []);
});

test("le plafond refuse la hausse, la notion nouvelle et le gain non enregistré", () => {
  const { hausses, baisses } = ecartsPlafonds({ a: 3, neuve: 1, c: 1 }, { a: 2, c: 2 });
  assert.deepEqual(hausses.map((h) => h.cle).sort(), ["a", "neuve"]);
  assert.deepEqual(baisses.map((b) => b.cle), ["c"]);
});

test("sur un dossier de contenu, de bout en bout", () => {
  const racine = mkdtempSync(path.join(tmpdir(), "enonces-"));
  try {
    const dir = path.join(racine, "pc", "essai");
    mkdirSync(path.join(dir, "media"), { recursive: true });
    writeFileSync(path.join(dir, "bank.yaml"),
      "entries:\n  - id: bk-x\n    intro: |-\n      *Figure 1 (schéma) :* un circuit.\n\n      [[figure:absente]]\n    questions: []\n");
    const { fautes, aNettoyer } = examiner(racine);
    assert.equal(fautes.length, 1);
    assert.equal(aNettoyer["pc/essai"].length, 1);
  } finally {
    rmSync(racine, { recursive: true, force: true });
  }
});

test("« brin non transcrit » est du sujet, « énoncé transcrit » est de nous", () => {
  const defauts = (stem) => defautsEnonce({ intro: "", questions: [{ stem }] }).length;
  assert.equal(defauts("Le document 3 présente un fragment du brin non transcrit de l'allèle normal."), 0);
  assert.equal(defauts("La séquence du brin transcrit est donnée."), 0);
  assert.equal(defauts("Le document 3 présente deux fragments des brins non transcrits de deux allèles."), 0);
  assert.equal(defauts("La séquence d'un autre fragment non transcrit de l'allèle muté."), 0);
  assert.equal(defauts("Le document 2 présente un fragment du brin d'ADN non transcrit pour chacun des deux allèles."), 0);
  assert.equal(defauts("Le document 2 présente un fragment du brin d’ADN non transcrit pour chacun des deux allèles."), 0);
  assert.equal(defauts("La séquence d'un fragment d'ADN transcrit."), 0);
  assert.ok(defauts("Énoncé transcrit depuis le sujet.") > 0);
  assert.ok(defauts("Document sur l'ADN : énoncé transcrit.") > 0);
});
