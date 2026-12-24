/**
 * test-corrections-completes.mjs — la correction de ces exercices répond à chaque question, sur 200 tirages.
 *   node --test scripts/test-corrections-completes.mjs   (depuis web/)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOGUE } from "../src/components/pilote/exercices/catalogue.js";
import { hasard } from "../src/components/pilote/exercices/hasard.js";

const trouver = (id) => Object.values(CATALOGUE).flatMap((x) => (Array.isArray(x) ? x : (x.exercices ?? x.EXERCICES ?? []))).find((x) => x.id === id);
const tirages = (id, f) => {
  const ex = trouver(id);
  assert.ok(ex, id);
  for (let g = 1; g <= 200; g++) {
    const r = ex.gen(hasard(g));
    f(r, r.correction.map((l) => `${l.t ?? ""}${l.tex ?? ""} ${l.r ?? ""}`).join("\n"));
  }
};
const juste = (q) => q.options.find((o) => o.ok).t;

test("dipôle RC, régimes : la correction conclut sur i et u_C en régime permanent", () =>
  tirages("rc-regimes", (r, c) => assert.match(c, /i = C[^\n]*= 0[\s\S]*u_C = (E - u_R = E|-u_R = 0)/)));

test("projectile, questions courtes : une explication par question, dans l'ordre", () =>
  tirages("tir-idees", (r, c) => {
    r.questions.forEach((_, i) => assert.ok(c.includes(`\n${"abcd"[i]}) `), c));
    assert.ok(!c.includes("undefined"));
  }));

test("projectile, composantes : la correction donne chaque réponse", () =>
  tirages("tir-composantes", (r, c) => {
    assert.match(c, /rectiligne uniforme/);
    assert.match(c, /verticale, vers le bas/);
    assert.ok(c.includes(juste(r.questions[3])));
  }));

test("dipôle RL, influence de R, L, E : le calcul est posé avec ses nombres", () =>
  tirages("rl-influence", (r, c) => assert.match(c, /\\dfrac\{[\d,{}]+\}\{[\d,{}]+\} = /)));
