/**
 * Un tracé à l'encre est noir en thème clair et blanc en thème sombre. Une phrase de nous qui le désigne par sa
 * couleur (« la barre noire », « voie Y₁ en noir ») dit donc l'inverse de l'écran une fois sur deux.
 * Sept endroits l'ont fait jusqu'au 23 décembre 2026. On dit « la barre pleine », « la barre vide », ou on trace un
 * trait devant le mot. Les textes officiels (`stem`, `intro`, `corrige_officiel`) sont recopiés : pas contrôlés.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createRequire } from "node:module";

const WEB = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const yaml = createRequire(import.meta.url)("js-yaml");

const COULEUR = "(?:noire?s?|blanc(?:he)?s?)";
const TRACE = "(?:barre|bosse|courbe|trait|carré|rond|cercle|point|flèche|losange|segment|ligne|symbole|voie)s?";
const FAUTE = new RegExp(
  `\\b${TRACE} (?:pleine?s? |en )?${COULEUR}(?![\\p{L}])|\\(en ${COULEUR}\\)|\\ben noir,|["\`·] ?noir : |\\*\\*[^*]*\\(noir\\)`, "u");

const extrait = (s, i) => s.slice(Math.max(0, i - 40), i + 60).replace(/\s+/g, " ");

test("le motif reconnaît les fautes déjà faites, et laisse passer les tournures justes", () => {
  for (const s of ["la barre noire (après) dépasse", "La bosse noire est la courbe de f", "la voie Y (en noir) donne", "le carré noir repère",
    '"noir : reçu de la mère"', "rouge : venu du 14 · noir : venu du 21", "**Gardner (noir)**"])
    assert.match(s, FAUTE);
  for (const s of ["la barre pleine", "corps noir", "du papier noir épais", "souris blanches", "écrite noir sur blanc", "dans le noir"])
    assert.doesNotMatch(s, FAUTE);
});

test("nos corrections ne désignent pas un tracé par « noir » ou « blanc »", () => {
  const fautes = [], C = path.join(WEB, "..", "content");
  for (const m of readdirSync(C)) for (const n of existsSync(path.join(C, m)) && !m.includes(".") ? readdirSync(path.join(C, m)) : []) {
    const f = path.join(C, m, n, "bank.yaml");
    if (!existsSync(f)) continue;
    for (const e of yaml.load(readFileSync(f, "utf8"))?.entries ?? [])
      for (const [ou, t] of [["note_maison", e.note_maison], ...(e.questions ?? []).map((q) => [q.id, q.reasoning])]) {
        const k = FAUTE.exec(t ?? "");
        if (k) fautes.push(`${m}/${n} ${e.id}.${ou} : …${extrait(t, k.index)}…`);
      }
  }
  assert.deepEqual(fautes, []);
});

test("nos leçons ne désignent pas un tracé par « noir » ou « blanc »", () => {
  const fautes = [], P = path.join(WEB, "src/components/pilote");
  for (const f of readdirSync(P, { recursive: true }).filter((x) => x.endsWith(".js")))
    readFileSync(path.join(P, f), "utf8").split("\n").forEach((l, i) => {
      const k = /^\s*(\/\/|\*|\/\*)/.test(l) ? null : FAUTE.exec(l);
      if (k) fautes.push(`${f}:${i + 1} : …${extrait(l, k.index)}…`);
    });
  assert.deepEqual(fautes, []);
});
