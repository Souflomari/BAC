/** Les gestes de la leçon « Le muscle » : ce que l'élève obtient avec son pouce, ce qu'il a dessiné, la tête de myosine qu'il fait marcher. */
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  tension, regime, regimeEntre, lirePaire, paquet, tremble, cadence, stimulations, formeDeux, DEUX, apporter, crans, BUT_CRANS, arretCycle, tensionDoc2, DOC2_PH, DUREE_TRI, sarcomere, REPOS,
} from "../src/components/pilote/muscle-outils.js";

test("deux appuis : séparés, qui se touchent, ou confondus", () => {
  for (const g of [1.3, 1.6, 2, 3]) assert.equal(lirePaire(g), "isolées", `${g} s`);
  for (const g of [0.35, 0.5, 0.6, 0.75]) assert.equal(lirePaire(g), "touche", `${g} s`);
  for (const g of [0.95, 1.05]) assert.equal(lirePaire(g), "loin", `${g} s`);
  for (const g of [0.05, 0.12, 0.2]) assert.equal(lirePaire(g), "une", `${g} s`);
});

test("le deuxième défi laisse au pouce plus d'une demi-seconde de marge", () => {
  const L = []; for (let g = 0.05; g < 2; g += 0.01) if (lirePaire(g) === "touche") L.push(g);
  assert.ok(L[L.length - 1] - L[0] > 0.5, `${L[0]} à ${L[L.length - 1]}`);
});

test("des appuis rapides tremblent, la machine finit lisse", () => {
  for (const f of [3, 4, 5, 6, 7]) assert.ok(tremble(stimulations(f, 3)), `${f} appuis par seconde`);
  assert.equal(tremble(stimulations(5, 1.5)), null, "trop court pour remplir la fenêtre");
  assert.equal(tremble(stimulations(0.6, 6)), null, "des secousses isolées");
  // un pouce n'est pas régulier
  const q = [0]; for (let k = 0; k < 16; k++) q.push(q[k] + 0.17 + 0.05 * Math.sin(k * 2.3)); assert.ok(tremble(q));
  const ts = []; for (let t = 0; t < 4; t += 1 / cadence(t)) ts.push(t);
  assert.equal(regimeEntre(ts, 3.2, 3.9), "parfait");
  assert.deepEqual([0.6, 3, 12].map(regime), ["isolées", "imparfait", "parfait"]);
});

test("le paquet : les appuis d'avant, retombés à zéro, ne comptent plus", () => { assert.deepEqual(paquet([0, 0.5, 4, 4.6]), [4, 4.6]); assert.deepEqual(paquet([2]), [2]); assert.deepEqual(paquet([]), []); });

const N = 48, trace = (f) => Array.from({ length: N + 1 }, (_, i) => Math.max(0, Math.min(1, f((i / N) * DEUX.T) / DEUX.v)));
const bosse = (c, h, l = 0.25) => (t) => h * Math.exp(-(((t - c) / l) ** 2));
const CAS = [
  ["la vraie", (t) => tension(t, DEUX.ts), "juste"],
  ["la vraie, tremblée", (t) => tension(t, DEUX.ts) + 0.03 * Math.sin(19 * t), "juste"],
  ["deux bosses pareilles, séparées", (t) => bosse(0.5, 1)(t) + bosse(1.6, 1)(t), "egales-zero"],
  ["deux bosses pareilles qui se touchent", (t) => Math.max(bosse(0.5, 1, 0.35)(t), bosse(1.2, 1, 0.35)(t)), "egales"],
  ["la seconde plus haute, mais séparée", (t) => bosse(0.5, 0.9)(t) + bosse(1.6, 1.5)(t), "haute-zero"],
  ["la seconde plus basse", (t) => bosse(0.5, 1)(t) + bosse(1.4, 0.5)(t), "basse"],
  ["une seule grosse bosse", bosse(0.8, 1.6, 0.5), "une"],
  ["monte et reste en haut", (t) => 1.4 * Math.min(1, t / 0.8), "une"],
  ["à plat", () => 0.05, "plate"],
  ["trois bosses", (t) => bosse(0.4, 1, 0.15)(t) + bosse(1.1, 1, 0.15)(t) + bosse(1.9, 1, 0.15)(t), "vagues"],
];
CAS.forEach(([nom, f, attendu]) => test(`tracé : ${nom}`, () => assert.equal(formeDeux(trace(f)), attendu)));

test("la machine : un ordre impossible ne fait rien, chaque ATP donne un cran, et l'arrêt est celui du cycle", () => {
  let m = { k: 0, ca: 0, n: 0 };
  assert.deepEqual(apporter(m, "atp").m, m); assert.equal(apporter(m, "atp").fait, "");
  m = apporter(m, "ca").m; assert.equal(crans(m), 1); assert.equal(m.k, arretCycle({ ca: 1, atp: 0, hyd: 1 }, 0));
  assert.deepEqual(apporter(m, "ca").m, m);
  while (crans(m) < BUT_CRANS) { const a = crans(m); m = apporter(m, "atp").m; assert.equal(crans(m), a + 1); assert.equal(m.k, 2); }
});

test("le document 2 de 2020 : palier en A et en B, zéro en C, puis remontée", () => {
  const { a, b, c } = DOC2_PH;
  assert.ok(tensionDoc2(0.01) < 0.05 && tensionDoc2(a) > 0.97 && Math.abs(tensionDoc2(b) - 1) < 0.02 && tensionDoc2(c - 0.02) < 0.02 && tensionDoc2(1) > 0.85);
});

test("un sarcomère étiré : la bande sombre garde sa longueur, la claire et H s'allongent autant que lui", () => {
  const e = sarcomere(-0.4); assert.equal(e.A, REPOS.A); assert.ok(e.L > REPOS.L); assert.equal(e.I - REPOS.I, e.L - REPOS.L); assert.equal(e.H - REPOS.H, e.L - REPOS.L);
  assert.ok(DUREE_TRI > 2);
});
