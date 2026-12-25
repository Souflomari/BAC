// Ce que l'élève tape dans un exercice est lu comme il l'écrit (exercices/nombre.js).
import test from "node:test";
import assert from "node:assert/strict";
import { fr, lireAvecUnite, lireNombre } from "../src/components/pilote/exercices/nombre.js";

const presque = (a, b) => Math.abs(a - b) <= 1e-12 * Math.max(1, Math.abs(b));

test("tout nombre écrit avec une virgule, ou un point, se relit tel quel", () => {
  for (let i = -30000; i <= 30000; i++) {
    for (const d of [1, 2, 3, 4]) {
      const x = i / 10 ** d, t = fr(x, d);
      assert.ok(presque(lireNombre(t), x), `« ${t} » est lu ${lireNombre(t)}`);
      const p = t.replace(",", ".");
      assert.ok(presque(lireNombre(p), x), `« ${p} » est lu ${lireNombre(p)}`);
    }
  }
});

test("« ,10 » suivi de chiffres n'est pas une puissance de dix", () => {
  for (const [t, x] of [["0,105", 0.105], ["1,105", 1.105], ["-2,1035", -2.1035], ["0.1052", 0.1052], ["12,10", 12.1], [",105", 0.105]]) assert.equal(lireNombre(t), x, t);
});

test("les puissances de dix restent lues", () => {
  for (const [t, x] of [["8,0 × 10^6", 8e6], ["8.10^-3", 8e-3], ["8.10-3", 8e-3], ["2,5.10^3", 2500], ["2,5.10^(-3)", 2.5e-3], ["2,5.10(-3)", 2.5e-3], ["8×106", 8e6], ["8*10^2", 800],
    ["10^15", 1e15], ["-10^-2", -0.01], ["8e6", 8e6], ["3/4", 0.75], ["−1,5", -1.5], ["1 200", 1200]]) assert.ok(Math.abs(lireNombre(t) - x) <= 1e-12 * Math.abs(x), `« ${t} » est lu ${lireNombre(t)}`);
  for (const t of ["", "abc", "1,2,3", "3/0", "10^"]) assert.ok(Number.isNaN(lireNombre(t)), t);
});

test("un exposant tapé en petit, ou sans signe de multiplication, est lu", () => {
  for (const [t, x] of [["4,6 × 10¹⁵", 4.6e15], ["4,6.10⁻³", 4.6e-3], ["10⁶", 1e6], ["4,6 10^15", 4.6e15], ["4,6 10⁻²", 0.046], ["1 200", 1200], ["1 210", 1210]])
    assert.ok(Math.abs(lireNombre(t) - x) <= 1e-12 * Math.abs(x), `« ${t} » est lu ${lireNombre(t)}`);
});

test("l'unité demandée, tapée après le nombre, est lue quelle que soit son écriture", () => {
  for (const [t, u, x] of [["5000 km", "km", 5000], ["5 000km", "km", 5000], ["1,89 eV", "eV", 1.89], ["1,2 × 10^-3 mol/L", "mol·L⁻¹", 1.2e-3], ["1,2.10-3 mol.L-1", "mol·L⁻¹", 1.2e-3],
    ["1,2·10⁻³ mol·L⁻¹", "mol·L⁻¹", 1.2e-3], ["8,66 m/s²", "m·s⁻²", 8.66], ["8,66 m.s^-2", "m·s⁻²", 8.66], ["0,04 s-1", "s$^{-1}$", 0.04], ["12 %", "%", 12], ["4,7 uF", "µF", 4.7], ["4,7 μF", "µF", 4.7],
    ["33 ohms", "Ω", 33], ["33 Ω", "Ω", 33], ["8,5 MeV/nucleon", "MeV/nucléon", 8.5], ["-61 mg", "mg", -61], ["5000 km.", "km", 5000], ["3/4 V", "V", 0.75], ["8e6 m", "m", 8e6], ["36 atp", "ATP", 36], ["12", "km", 12], ["12", "", 12]]) {
    const r = lireAvecUnite(t, u);
    assert.ok(Math.abs(r.v - x) <= 1e-12 * Math.abs(x) && r.autre === "", `« ${t} » (${u}) est lu ${JSON.stringify(r)}`);
  }
});

test("une autre unité n'est ni convertie ni prise pour la bonne", () => {
  for (const [t, u, a] of [["5000 m", "km", "m"], ["12 MV", "mV", "MV"], ["3 mol", "mol·L⁻¹", "mol"], ["1 h 30", "h", "h 30"], ["5 V", "", "V"], ["0,5 g", "%", "g"]]) {
    const r = lireAvecUnite(t, u);
    assert.ok(Number.isNaN(r.v) && r.autre === a, `« ${t} » (${u}) est lu ${JSON.stringify(r)}`);
  }
  for (const t of ["", "abc", "1,2,3", "km", "5+3"]) assert.deepEqual(lireAvecUnite(t, "km"), { v: NaN, autre: "" }, t);
});
