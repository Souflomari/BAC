import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import jitiFactory from "jiti";
import { FICHIER, construireIndex } from "./index-recherche.mjs";

const WEB = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const jiti = jitiFactory(fileURLToPath(import.meta.url), { interopDefault: true, alias: { "@": path.join(WEB, "src") } });
const { corrige, filtreNet, motsDe } = jiti(path.join(WEB, "src/lib/recherche.ts"));

test("l'index de la recherche suit les leçons (sinon : node --no-warnings scripts/index-recherche.mjs)", async () => {
  assert.equal(readFileSync(FICHIER, "utf8"), await construireIndex());
});

test("un mot du cours mène à l'étape qui l'explique", () => {
  const index = JSON.parse(readFileSync(FICHIER, "utf8"));
  const lecon = (mot) => index.filter((x) => [...x.m, ...x.p].some(([, t]) => t === mot)).map((x) => x.l);
  assert.deepEqual(lecon("demi-vie"), ["radioactivite", "climat"]);
  assert.ok(lecon("condensateur").includes("dipole-rc"));
  assert.ok(index.every((x) => [...x.m, ...x.p].every(([etape, t]) => etape && t && !/[<>_\\]/.test(t))));
});

const mots = motsDe([
  "Le logarithme népérien", "Dérivation", "Dérivée", "Les suites", "Le dipôle RC", "Examens blancs", "Atelier",
  ...JSON.parse(readFileSync(FICHIER, "utf8")).flatMap((x) => [...x.m, ...x.p].map(([, t]) => t)),
]);

test("une faute de frappe est rattrapée", () => {
  assert.equal(corrige("logarythme", mots), "logarithme");
  assert.equal(corrige("dipole RX", mots), "dipole rx");
  assert.ok(filtreNet("Le logarithme népérien", corrige("logaritme", mots)) > 0);
  assert.ok(filtreNet("La dérivée", corrige("derivé", mots)) > 0);
  assert.ok(filtreNet("Le condensateur", corrige("condansateur", mots)) > 0);
  assert.ok(filtreNet("Le condensateur", corrige("condansat", mots)) > 0, "mot en cours de frappe");
});

test("un mot juste, court ou inconnu n'est jamais changé", () => {
  for (const m of ["examens", "atelier", "suites", "loga", "rc", "xyzabc", "2022"]) assert.equal(corrige(m, mots), m);
  assert.equal(filtreNet("Les suites", "atelier"), 0);
});
