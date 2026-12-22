import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FICHIER, construireIndex } from "./index-recherche.mjs";

test("l'index de la recherche suit les leçons (sinon : node --no-warnings scripts/index-recherche.mjs)", async () => {
  assert.equal(readFileSync(FICHIER, "utf8"), await construireIndex());
});

test("un mot du cours mène à l'étape qui l'explique", () => {
  const index = JSON.parse(readFileSync(FICHIER, "utf8"));
  const lecon = (mot) => index.filter((x) => [...x.m, ...x.p].some(([, t]) => t === mot)).map((x) => x.l);
  assert.deepEqual(lecon("demi-vie"), ["radioactivite"]);
  assert.ok(lecon("condensateur").includes("dipole-rc"));
  assert.ok(index.every((x) => [...x.m, ...x.p].every(([etape, t]) => etape && t && !/[<>_\\]/.test(t))));
});
