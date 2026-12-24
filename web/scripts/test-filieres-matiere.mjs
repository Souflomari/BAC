/**
 * test-filieres-matiere.mjs — la page d'une matière annonce ce que la filière choisie étudie, ni plus ni moins.
 *   node --test scripts/test-filieres-matiere.mjs   (depuis web/)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import path from "node:path";
import jitiFactory from "jiti";

const WEB = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const jiti = jitiFactory(fileURLToPath(import.meta.url), { interopDefault: true, alias: { "@": path.join(WEB, "src") } });
const { FILIERES, getSubject, unitsForFiliere } = jiti(path.join(WEB, "src/lib/curriculum.ts"));

test("chaque description propre à une filière est celle d'une filière qui étudie la matière", () => {
  for (const id of ["maths", "pc", "svt"]) {
    const s = getSubject(id);
    for (const f of Object.keys(s.blurbFiliere ?? {})) {
      const filiere = FILIERES.find((x) => x.id === f);
      assert.ok(filiere?.subjects.some((x) => x.id === id), `${id} : ${f} n'étudie pas cette matière`);
    }
  }
});

test("un chapitre rangé dans aucune filière n'est compté dans aucune", () => {
  const svt = getSubject("svt");
  for (const f of FILIERES) {
    const slugs = unitsForFiliere(svt, f.id).flatMap((u) => u.chapters.map((c) => c.slug));
    assert.ok(!slugs.includes("role-enzymes"), f.id);
  }
});
