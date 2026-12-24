/**
 * test-parcours-lecons.mjs — ce que l'accueil propose après une leçon : où l'élève en était (`reprise-lecon.ts`) et la
 * leçon suivante de SA filière (`pilotes.ts`). Le 24 décembre, une leçon finie s'affichait « étape 45 sur 45,
 * reprendre » et rouvrait l'étape 1 ; et « ensuite » envoyait un élève de SVT de la respiration à la génétique, sans le muscle.
 *
 * Depuis `web/` :   node --test scripts/test-parcours-lecons.mjs
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import jitiFactory from "jiti";

const WEB = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const jiti = jitiFactory(fileURLToPath(import.meta.url), { interopDefault: true, alias: { "@": path.join(WEB, "src") } });
const { repriseLecon } = jiti(path.join(WEB, "src/lib/reprise-lecon.ts"));
const { leconSuivante, parcoursDesLecons, PILOTES_PROPOSES, suitLesChapitres } = jiti(path.join(WEB, "src/lib/pilotes.ts"));
const { FILIERES, SUBJECTS, chapterInFiliere } = jiti(path.join(WEB, "src/lib/curriculum.ts"));

const oui = () => true;
const etape = (notion, index, total) => ({ type: "lecon_etape", notion, index, total });

test("au milieu d'une leçon : on la reprend à son étape", () => {
  const r = repriseLecon([etape("limites", 4, 33)], oui);
  assert.equal(r.href, "/pilote/limites");
  assert.match(r.phrase, /étape 4 sur 33/);
});

test("au bilan, la leçon est finie : la suite est ses exercices", () => {
  const r = repriseLecon([etape("limites", 32, 33), etape("limites", 33, 33)], oui);
  assert.equal(r.href, "/pilote/limites/exercices");
  assert.match(r.phrase, /finie/);
});

test("« Recommencer » repart de l'étape 1, et l'accueil le dit", () => {
  const r = repriseLecon([etape("limites", 33, 33), { type: "lecon_fin", notion: "limites" }, etape("limites", 1, 33)], oui);
  assert.equal(r.href, "/pilote/limites");
});

test("un journal vide, abîmé ou d'une leçon disparue ne propose rien", () => {
  assert.equal(repriseLecon([], oui), null);
  assert.equal(repriseLecon([{}, { type: "lecon_etape" }, etape("x", 1, 2)], () => false), null);
});

test("chaque filière : le parcours s'enchaîne jusqu'au bout, sans une leçon hors de son programme", () => {
  const chapitres = Object.values(SUBJECTS).flatMap((s) => s.units.flatMap((u) => u.chapters.map((c) => [`${s.id}/${c.slug}`, c])));
  const parId = new Map(chapitres);
  for (const { id, subjects } of FILIERES) {
    const parcours = parcoursDesLecons(id);
    for (let i = 0; i < parcours.length; i++) {
      const p = parcours[i];
      assert.equal(leconSuivante(p.cle, id)?.cle, parcours[i + 1]?.cle);
      assert.ok(subjects.some((s) => s.id === p.matiere), `${id} : ${p.cle}`);
      if (p.chapitre) assert.ok(chapterInFiliere(parId.get(`${p.matiere}/${p.chapitre}`), id), `${id} : ${p.cle}, chapitre hors filière`);
    }
  }
  assert.equal(leconSuivante("respiration-fermentation", "svt").cle, "muscle");
  assert.equal(leconSuivante("limites", "sm-a").cle, "tvi");
  assert.ok(!parcoursDesLecons("sm-b").some((p) => p.matiere === "svt"));
  assert.equal(leconSuivante("inconnue", "pc"), null);
});

test("dans l'unité, le muscle suit la respiration ; la mitose ouvre la génétique", () => {
  const p = (cle) => PILOTES_PROPOSES.find((x) => x.cle === cle);
  assert.equal(suitLesChapitres(p("muscle"), ["liberation-energie-matiere-organique"]), true);
  assert.equal(suitLesChapitres(p("mitose-adn"), ["transmission-caracteres", "genetique-humaine"]), false);
});

test("le moteur de leçon garde la dernière étape en mémoire (bilan, erreurs à refaire)", () => {
  const src = fs.readFileSync(path.join(WEB, "src/components/pilote/noyau.js"), "utf8");
  assert.match(src, /!\(m\.cur>0\)\|\|m\.cur>=STEPS\.length\)return 0;/);
});
