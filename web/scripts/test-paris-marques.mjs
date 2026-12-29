// La preuve que le contrôle des paris (scripts/pilotes-paris.mjs) sait rougir, défaut par défaut.
import test from "node:test";
import assert from "node:assert/strict";
import { defautsAutrement, defautsDesParis, defautsDuBilan } from "./lib/paris-marques.mjs";

const o = (x = {}) => ({ t: "option", fb: "retour", ...x });
const etape = (opts, plus = {}) => [{ cle: "avant" }, { cle: "p", pari: { opts, ...plus } }, { cle: "apres" }];
const rouge = (steps, motif) => { const D = defautsDesParis(steps); assert.equal(D.length, 1, JSON.stringify(D)); assert.match(D[0].defaut, motif); };

test("un pari marqué, un pari avec sa raison et une question notée passent", () => {
  assert.deepEqual(defautsDesParis(etape([o(), o({ vrai: true })])), []);
  assert.deepEqual(defautsDesParis(etape([o(), o({ vrai: true })], { tranche: "apres" })), []);
  assert.deepEqual(defautsDesParis(etape([o(), o()], { sansMarque: "les deux options sont vraies à la fois" })), []);
  assert.deepEqual(defautsDesParis(etape([o(), o({ ok: true })])), []);
});
test("un pari sans marque ni raison rougit", () => rouge(etape([o(), o()]), /aucune option marquée/));
test("deux marques rougissent", () => rouge(etape([o({ vrai: true }), o({ vrai: true })]), /2 options marquées/));
test("une marque et une raison de ne pas marquer rougissent", () => rouge(etape([o({ vrai: true }), o()], { sansMarque: "les deux options sont vraies à la fois" }), /une raison de ne pas/));
test("une raison vide de sens rougit", () => rouge(etape([o(), o()], { sansMarque: "à voir" }), /trop courte/));
test("une marque sur une question notée rougit", () => {
  rouge(etape([o({ ok: true, vrai: true }), o()]), /question notée/);
  rouge([{ cle: "v", verifie: { opts: [o({ ok: true }), o({ vrai: true })] } }], /question notée/);
});
test("le bilan et la marque en désaccord rougissent", () => rouge(etape([o({ juste: true }), o({ vrai: true })]), /ne désignent pas/));
test("une marque différée vers une étape absente ou déjà passée rougit", () => {
  rouge(etape([o({ vrai: true }), o()], { tranche: "nulle-part" }), /absente/);
  rouge(etape([o({ vrai: true }), o()], { tranche: "avant" }), /ne vient pas après/);
});
test("un retour qui renvoie à l'expérience sans attendre la scène rougit", () => {
  const reveal = [{ p: { x: 1 }, d: 900 }];
  rouge(etape([o({ vrai: true }), o()], { reveal }), /doit attendre la scène/);
  assert.deepEqual(defautsDesParis(etape([o({ vrai: true }), o()], { reveal, apresScene: true })), []);
  assert.deepEqual(defautsDesParis(etape([o({ vrai: true }), o({ fb: "un autre retour" })], { reveal })), []);
  rouge(etape([o({ vrai: true }), o()], { apresScene: true }), /sans `reveal`/);
});
test("un bilan recompté dans la leçon rougit", () => {
  assert.deepEqual(defautsDuBilan("const { phrase } = ctx.bilan();"), []);
  assert.equal(defautsDuBilan("const V=STEPS.filter(s=>s.verifie);`« Vérifie » réussies du premier coup : ${n}`").length, 2);
  assert.equal(defautsDuBilan("ctx.bilan(); `Questions réussies du premier coup : ${n}`").length, 1);
});
test("une autre explication qui donne la réponse, vise une étape absente ou répète un retour rougit", () => {
  const steps = [{ cle: "a", pari: { opts: [o({ t: "1 sur 3", ok: true, fb: "Oui." }), o({ t: "1 sur 4", fb: "Tu as compté sur les quatre cases de l’échiquier." })] } }, { cle: "b", pari: { opts: [o({ vrai: true }), o()] } }];
  const D = (t) => defautsAutrement(steps, t).defauts.map((d) => d.defaut).join(" ");
  assert.equal(D({ a: "Jette les ridées : combien de cases restent, et combien n’ont aucun ℓ ?" }), "");
  assert.match(D({ a: "Jette les ridées : il reste trois cases, la part est donc 1 sur 3." }), /donne la réponse/);
  assert.equal(D({ a: "Jette les ridées : cherche ta case parmi celles qui restent, 11 sur 30." }), "");
  assert.match(D({ a: "Tu as compté sur les quatre cases de l’échiquier." }), /répète un retour/);
  assert.match(D({ b: "Un pari n’est jamais noté : il n’a pas besoin d’une autre explication." }), /sans question notée/);
  assert.match(D({ zzz: "Cette étape n’existe pas dans la leçon, le texte ne paraîtrait jamais." }), /absente/);
  assert.deepEqual(defautsAutrement(steps, null), { defauts: [], sans: ["a"] });
});
