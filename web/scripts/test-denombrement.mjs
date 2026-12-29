/**
 * test-denombrement — les comptes de la leçon « Compter un tirage » : la formule et l'énumération s'accordent, et les
 * nombres des sujets du bac cités sont ceux que le sujet donne.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { V, arr, comb, puis, tirages, deux } from "../src/components/pilote/denombrement-outils.js";

test("les trois modèles : la formule et la liste des tirages donnent le même nombre", () => {
  for (let n = 1; n <= 7; n++)
    for (let p = 1; p <= Math.min(n, 4); p++) {
      assert.equal(tirages(n, p, "remise").length, puis(n, p));
      assert.equal(tirages(n, p, "successif").length, arr(n, p));
      assert.equal(tirages(n, p, "simultane").length, comb(n, p));
    }
});

test("deux comptes qui ne s'accordent pas arrêtent tout", () => {
  assert.equal(deux(10, 10), 10);
  assert.throws(() => deux(10, 20));
});

test("les résultats que les sujets donnent", () => {
  assert.equal(V.b19 / V.pompons, 7 / 40); // 2019 normale, p(B)
  assert.equal(V.t24r, 336); // 2024 rattrapage, question 1
  assert.equal(V.b24r / V.t24r, 5 / 56); // 2024 rattrapage, question 3
});
