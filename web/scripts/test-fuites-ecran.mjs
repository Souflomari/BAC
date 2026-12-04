// Le tri de pilotes-fuites-ecran.mjs : la partie pure (normalisation, E1, E2, E3), sans navigateur.
import test from "node:test";
import assert from "node:assert/strict";
import { analyserQuestion, nombres, segmentsPropres } from "./lib/fuites-ecran-analyse.mjs";

const opts = (b, ...l) => [{ t: b, ok: true }, ...l.map((t) => ({ t, ok: false }))];
const codes = (r) => r.map((x) => x.code);

test("nombres : virgule décimale, indices, exposants, groupes de chiffres", () => {
  assert.deepEqual(nombres("1,602 18 × 10−13 J"), ["1.60218e-13"]);
  assert.deepEqual(nombres("2,5×10⁻³ s, I₀ = 12 mA, u₁, R2"), ["2.5e-3", "12"]);
  assert.deepEqual(nombres("10 ; 100 ; 7"), []);
});

test("E1 : le nombre distinctif de la bonne option est écrit dans la scène", () => {
  const r = analyserQuestion({ zones: [{ nom: "scène", texte: "I = 80 mA ; r = 25 Ω" }, { nom: "panneau", texte: "Que vaut r ?" }], options: opts("25 Ω", "75 Ω", "0,04 Ω") });
  assert.deepEqual(codes(r), ["E1"]);
  assert.equal(r[0].niveau, "porte");
});

test("E1 : un nombre commun à plusieurs options n'est pas distinctif", () => {
  const r = analyserQuestion({ zones: [{ nom: "panneau", texte: "uL = 11 V" }], options: opts("2 + 11i", "6 + 11i", "10 + 11i") });
  assert.deepEqual(r, []);
});

test("E1 : une graduation d'axe seule ne compte pas dans la porte", () => {
  const r = analyserQuestion({ zones: [{ nom: "graduations", texte: "0 · 25 · 50" }], options: opts("25 Ω", "75 Ω", "0,04 Ω") });
  assert.deepEqual(r.map((x) => [x.code, x.niveau]), [["E1", "info"]]);
});

test("E2 : la bonne option entière est écrite à l'écran", () => {
  const r = analyserQuestion({ zones: [{ nom: "scène", texte: "Une bobine réelle, de résistance r" }], options: opts("de résistance r", "un fil", "un interrupteur ouvert") });
  assert.deepEqual(codes(r), ["E2"]);
});

test("E2 : un segment propre de 12 caractères ou plus, par mots entiers", () => {
  assert.deepEqual(segmentsPropres("un conducteur ohmique de résistance r", "bobine de résistance r réelle", ["un fil sans résistance"]), ["de résistance r"]);
  assert.deepEqual(segmentsPropres("pointe vers le haut", "il pointe vers le bas", ["suit le sens de i"], 12), ["pointe vers le"]);
  assert.deepEqual(segmentsPropres("a b c", "a b c", [], 12), []);
});

test("E3 : un leurre éliminé par l'écran est une information, pas une fuite", () => {
  const r = analyserQuestion({
    zones: [{ nom: "scène", texte: "A = 12 ; B = 34" }],
    options: [{ t: "12", ok: false }, { t: "34", ok: true }, { t: "56", ok: false }],
  });
  assert.ok(codes(r).includes("E1"));
  assert.ok(r.some((x) => x.code === "E3" && x.niveau === "info"));
});

test("une question sans bonne réponse unique n'est pas analysée", () => {
  assert.deepEqual(analyserQuestion({ zones: [{ nom: "scène", texte: "25" }], options: [{ t: "25 Ω", ok: false }, { t: "26 Ω", ok: false }] }), []);
});
