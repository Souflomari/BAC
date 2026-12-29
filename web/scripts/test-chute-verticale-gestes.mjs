/** Les gestes de « La chute verticale » : ce que la bille montre quand l'élève la fait tomber, et la solution du défi des curseurs. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { G, BILLE, VL, TAU, T_COURBE, V_ENTREE, RHO_Q, limite, tau, vF, zF } from "../src/components/pilote/chute-verticale-outils.js";

const dates = Array.from({ length: 121 }, (_, i) => (i * T_COURBE) / 120);

test("la bille lâchée : v part de 0, monte toujours, et son palier est visible avant la fin du geste", () => {
  assert.equal(vF(0, BILLE), 0);
  for (let i = 1; i < dates.length; i++) assert.ok(vF(dates[i], BILLE) > vF(dates[i - 1], BILLE));
  assert.ok(vF(T_COURBE, BILLE) < VL && vF(T_COURBE, BILLE) > 0.99 * VL);
});

test("la hauteur de la bille est la primitive de la vitesse affichée à côté", () => {
  for (const o of [BILLE, { ...BILLE, v0: V_ENTREE }, { ...BILLE, q: RHO_Q }]) {
    assert.ok(Math.abs(zF(0, o)) < 1e-12);
    for (const t of dates.slice(1)) assert.ok(Math.abs((zF(t + 1e-5, o) - zF(t - 1e-5, o)) / 2e-5 - vF(t, o)) < 1e-6);
  }
});

test("la courbe vérifie la deuxième loi : m dv/dt = m g − F_A − k v", () => {
  for (const o of [BILLE, { ...BILLE, v0: V_ENTREE }, { ...BILLE, q: RHO_Q }]) for (const t of dates.slice(1)) {
    const a = (vF(t + 1e-5, o) - vF(t - 1e-5, o)) / 2e-5;
    assert.ok(Math.abs(o.m * a - (o.m * G * (1 - (o.q || 0)) - o.k * vF(t, o))) < 1e-6);
  }
});

test("entrée trop rapide : la bille ralentit vers la vitesse limite sans jamais passer dessous", () => {
  for (const t of dates) assert.ok(vF(t, { ...BILLE, v0: V_ENTREE }) > VL);
});

test("le défi : à masse gardée, diviser k par deux double la vitesse limite et τ", () => {
  const o = { ...BILLE, k: BILLE.k / 2 };
  assert.ok(Math.abs(limite(o) - 4) < 1e-9 && Math.abs(tau(o) - 2 * TAU) < 1e-9);
});
