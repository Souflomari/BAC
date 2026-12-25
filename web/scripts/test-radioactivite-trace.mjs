/** Le retour donné sur la courbe que l'élève trace (leçon radioactivité) : chaque forme trahit une idée, la bonne. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { formeTrace, TMAX, T14 } from "../src/components/pilote/radioactivite-outils.js";

const N = 48, trace = (f) => Array.from({ length: N + 1 }, (_, i) => Math.max(0, Math.min(1, f(i / N))));
const CAS = [
  ["la loi", (u) => 2 ** ((-u * TMAX) / T14), ["juste"]],
  ["la loi, tremblée", (u) => 2 ** ((-u * TMAX) / T14) + 0.03 * Math.sin(40 * u) * (u > 0), ["juste"]],
  ["forme prête : droite", (u) => 1 - 0.96 * u, ["droite"]],
  ["droite, zéro à 24 000 ans", (u) => 1 - 1.25 * u, ["droite"]],
  ["droite, zéro à 20 000 ans", (u) => 1 - 1.5 * u, ["droite"]],
  ["droite, zéro à 10 000 ans", (u) => 1 - 3 * u, ["droite-rapide"]],
  ["droite, arrêtée à 40 %", (u) => 1 - 0.6 * u, ["droite"]],
  ["forme prête : plateau puis chute", (u) => 1 / (1 + Math.exp((u - 0.6) * 16)), ["plateau"]],
  ["ampoules : chute à la fin", (u) => 1 - u ** 4, ["plateau"]],
  ["forme prête : vite puis lentement", (u) => Math.exp(-3 * u), ["juste"]],
  ["exponentielle trop lente, 1,5", (u) => Math.exp(-1.5 * u), ["lente", "droite"]],
  ["exponentielle trop lente, 2", (u) => Math.exp(-2 * u), ["lente"]],
  ["exponentielle trop rapide, 6", (u) => Math.exp(-6 * u), ["rapide"]],
  ["exponentielle trop rapide, 12", (u) => Math.exp(-12 * u), ["rapide"]],
  ["chute puis palier à 30 %", (u) => 0.3 + 0.7 * Math.exp(-12 * u), ["palier"]],
  ["chute puis palier à 50 %", (u) => 0.5 + 0.5 * Math.exp(-12 * u), ["palier"]],
  ["aucun départ", () => 1, ["aucun"]],
  ["elle remonte", (u) => 1 - 2 * u + 1.6 * u * u, ["remonte"]],
  ["droite de pente 1,4, arrêtée à 2 % du bas", (u) => Math.max(0.02, 1 - 1.4 * u), ["droite"]],
  ["droite de pente 1,4, arrêtée à 3 % du bas", (u) => Math.max(0.03, 1 - 1.4 * u), ["droite"]],
  ["droite de pente 1,4, arrêtée à 5 % du bas", (u) => Math.max(0.05, 1 - 1.4 * u), ["droite"]],
  ["droite de pente 1,8, arrêtée à 2 % du bas", (u) => Math.max(0.02, 1 - 1.8 * u), ["droite"]],
  ["droite de pente 1,8, arrêtée à 3 % du bas", (u) => Math.max(0.03, 1 - 1.8 * u), ["droite"]],
  ["droite de pente 1,8, arrêtée à 5 % du bas", (u) => Math.max(0.05, 1 - 1.8 * u), ["droite"]],
  ["droite de pente 2, arrêtée à 2 % du bas", (u) => Math.max(0.02, 1 - 2 * u), ["droite"]],
  ["droite de pente 2, arrêtée à 3 % du bas", (u) => Math.max(0.03, 1 - 2 * u), ["droite"]],
  ["droite de pente 2, arrêtée à 5 % du bas", (u) => Math.max(0.05, 1 - 2 * u), ["droite"]],
  ["droite de pente 2,4, arrêtée à 2 % du bas", (u) => Math.max(0.02, 1 - 2.4 * u), ["droite-rapide"]],
  ["droite de pente 2,4, arrêtée à 3 % du bas", (u) => Math.max(0.03, 1 - 2.4 * u), ["droite-rapide"]],
  ["droite de pente 2,4, arrêtée à 5 % du bas", (u) => Math.max(0.05, 1 - 2.4 * u), ["droite-rapide"]],
  ["un escalier de quatre marches", (u) => 1 - 0.22 * Math.floor(u * 4.4), ["escalier"]],
  ["un escalier de six marches", (u) => 1 - 0.15 * Math.floor(u * 6), ["escalier"]],
  ["nulle dès le premier point", (u) => (u === 0 ? 1 : 0), ["rapide"]],
];
for (const [nom, f, attendu] of CAS)
  test(`forme tracée : ${nom}`, () => assert.ok(attendu.includes(formeTrace(trace(f))), `${nom} → ${formeTrace(trace(f))}, attendu ${attendu.join(" ou ")}`));
