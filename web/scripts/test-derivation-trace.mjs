/** Le retour donné sur la vitesse que l'élève trace (leçon dérivation) : chaque forme trahit une idée, et le chiffre cité dit la même chose que la phrase. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { formeTrace, vit, pos, acc, LASER, TF, TM, VM, XM, VMAX } from "../src/components/pilote/derivation-outils.js";

const N = 48, trace = (f) => Array.from({ length: N + 1 }, (_, i) => Math.max(0, Math.min(1, f((i / N) * TF) / VMAX)));
const plateau = (v, k) => (t) => v * (1 - Math.exp(-t / k)), pic = (v, fin, s) => (t) => (t < s ? (v * t) / s : v + ((fin - v) * (t - s)) / (TF - s));
const CAS = [
  ["la vraie", vit, ["juste"]],
  ["la vraie, tremblée", (t) => vit(t) + 0.4 * Math.sin(6 * t), ["juste"]],
  ["forme prête : monte jusqu'au bout", (t) => (0.88 * VMAX * t) / TF, ["droite"]],
  ["forme prête : monte puis plate", (t) => 0.8 * VMAX * Math.min(1, t / TF / 0.3), ["forme"]],
  ["culmine puis redescend un peu", (t) => (t < 5 ? 12.8 * Math.min(1, t / 3.4) : 12.8 - (t - 5) * 0.25), ["forme"]],
  ["forme prête : monte puis redescend", (t) => 0.9 * VMAX * Math.sin(Math.PI * Math.min(1, (t / TF) * 0.95)), ["arret"]],
  ["au pas", () => 0.3, ["immobile"]],
  ["trois accélérations", (t) => 8 + 3 * Math.sin(2 * t), ["vagues"]],
  ["ralentit puis repart", (t) => (t < 3 ? 4 * t : t < 5 ? 12 - (t - 3) * 1.2 : Math.min(12, 9.6 + (t - 5) * 1.2)), ["repart"]],
  ["trop haut, puis presque juste à l'arrivée", (t) => (t < 3 ? (14 * t) / 3 : t < 6 ? 14 : 14 - ((t - 6) * 2.6) / 3.58), ["haut"]],
  ["de plus en plus fort", (t) => 13 * (t / TF) ** 3, ["tard"]],
  ["lancé d'un coup", (t) => (t < 0.2 ? 60 * t : 12), ["lance"]],
];
for (const v of [8, 10, 12, 14]) CAS.push([`droite jusqu'à ${v} m/s`, (t) => (v * t) / TF, ["droite"]]);
for (const v of [10, 12, 14]) for (const s of [2, 4, 5, 7]) {
  CAS.push([`monte à ${v}, s'arrête`, pic(v, 0, s), ["arret"]]);
  CAS.push([`monte à ${v}, freine jusqu'à 5`, pic(v, 5, s), ["freine"]]);
  // une descente en ligne droite, arrêtée au-dessus de zéro
  CAS.push([`monte à ${v}, descend droit jusqu'à 2`, pic(v, 2, s), ["arret"]]);
}
CAS.forEach(([nom, f, attendu]) => test(`tracé : ${nom}`, () => assert.ok(attendu.includes(formeTrace(trace(f)).f), `${formeTrace(trace(f)).f}, attendu ${attendu.join(" ou ")}`)));

test("tracé : le chiffre cité va toujours dans le sens de la phrase", () => {
  const L = CAS.map((c) => c[1]);
  for (const v of [5, 6, 7, 8, 9, 10, 11, 12, 13, 14]) for (const k of [0.3, 0.6, 1, 1.5, 2, 3]) L.push(plateau(v, k));
  for (const q of [0.5, 0.7, 0.8, 0.9, 1.1, 1.2]) L.push((t) => q * vit(t));
  L.forEach((f) => {
    const v = trace(f), r = formeTrace(v), cite = (t) => VMAX * v[Math.round((N * t) / TF)];
    if (r.t == null) return;
    assert.ok(Math.abs(r.a - cite(r.t)) < 1.8, `${r.f} : ${r.a} n'est pas sur le tracé`);
    if (["haut", "lance"].includes(r.f)) assert.ok(r.a - r.b > 0.8, `${r.f} : ${r.a} contre ${r.b}`);
    if (["bas", "freine", "arret"].includes(r.f)) assert.ok(r.b - r.a > 0.8, `${r.f} : ${r.a} contre ${r.b}`);
  });
});

test("la courbe ajustée passe à moins de 11 cm des dix chronos, et culmine où le laser l'a vu", () => {
  LASER.forEach((t, i) => assert.ok(Math.abs(pos(t) - 10 * (i + 1)) < 0.11, `${10 * (i + 1)} m : ${pos(t)}`));
  assert.ok(Math.abs(acc(TM)) < 1e-9 && acc(TM - 0.5) > 0 && acc(TM + 0.5) < 0);
  assert.ok(Math.abs(XM - 65) < 1 && Math.abs(VM - 12.27) < 0.05);
});
