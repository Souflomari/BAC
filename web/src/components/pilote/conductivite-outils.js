/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La conductivité d'une solution » : les données et les calculs. Rien n'est dessiné ici.
 * Plan : docs/refonte/specs/conductivite.md. Chaque nombre affiché vient d'ici ou est contrôlé ici au chargement.
 *
 * SOURCES — [V] lu sur le scan et dans la transcription du dépôt ; [T] table usuelle à 25 °C ; [C] choix d'auteur.
 *  1. [V] PC 2010 N, chimie, première partie : k, λ(Na⁺), λ(OH⁻), λ(HCO₂⁻), V, C_B, G = −0,72 x + 2,5·10⁻³.
 *  2. [V] PC 2013 R, chimie, deuxième partie, §1 : C, σ, λ(H₃O⁺), λ(HCOO⁻).
 *  3. [V] PC 2015 N, exercice 1, deuxième partie, §1 : C, σ, λ(C₆H₅COO⁻), λ(H₃O⁺), τ = 0,072.
 *  4. [V] PC 2019 N, exercice I, partie 2 : C, σ, λ₁, λ₂.
 *  5. [T] λ(Cl⁻) = 7,63 (aussi dans content/pc/transformations-lentes-rapides/exercises.yaml), λ(CH₃COO⁻) = 4,09.
 *  6. [C] Les concentrations des solutions de la leçon ; pour l'acide éthanoïque, σ est calculée avec pK_A = 4,75, puis arrondie.
 */
import { fr, ent, NB, sciF, sciH, TN, TS, outilsScene } from "./radioactivite-outils.js";
import { M } from "./derivation-outils.js";
export { fr, ent, NB, sciF, sciH, TN, TS, M };

const verif = (ok, msg) => { if (!ok) throw new Error("conductivite : " + msg); };
const pres = (a, b, t = 1e-6) => Math.abs(a - b) <= t * Math.max(Math.abs(a), Math.abs(b));
const arr = (x, n) => Number(x.toPrecision(n));

/** conductivités molaires ioniques, en S·m²·mol⁻¹ */
export const L = { h3o: 35.0e-3, ho: 19.9e-3, cl: 7.63e-3, hcoo: 5.46e-3, na: 5.01e-3, eth: 4.09e-3, benz: 3.23e-3 };
export const NOM = { h3o: "H_{3}O^{+}", ho: "HO^{−}", oh: "OH^{−}", cl: "Cl^{−}", hcoo: "HCO_{2}^{−}", na: "Na^{+}", eth: "CH_{3}COO^{−}", benz: "C_{6}H_{5}COO^{−}" };
/** σ d'une solution : [[λ, [X] en mol·m⁻³], …] */
export const sigma = (ions) => ions.reduce((s, [l, c]) => s + l * c, 0);
/** K_A à partir de τ, C en mol·L⁻¹ */
export const kaDe = (C, tau) => (C * tau * tau) / (1 - tau);
export const pk = (K) => -Math.log10(K);

/* ---------- eau salée ---------- */
export const SEL = { C: 10, v: sigma([[L.na, 10], [L.cl, 10]]) };
verif(arr(SEL.v, 3) === 0.126, "eau salée");
export const ACI = { v: sigma([[L.h3o, 10], [L.cl, 10]]) }, SOU = { v: sigma([[L.na, 10], [L.ho, 10]]) };
verif(arr(ACI.v, 3) === 0.426 && arr(SOU.v, 3) === 0.249 && arr(ACI.v / SEL.v, 2) === 3.4, "les trois solutions");
export const SEL2 = { C: 2, v: sigma([[L.na, 2], [L.cl, 2]]), k: 0.01 };
SEL2.G = SEL2.k * SEL2.v;
verif(arr(SEL2.v, 2) === 0.025 && arr(SEL2.G, 2) === 2.5e-4, "eau salée, C = 2 mol·m⁻³");
export const INV = { G: 6.3e-4, k: 0.01 };
INV.s = INV.G / INV.k; INV.C = INV.s / (L.na + L.cl);
verif(pres(INV.s, 0.063) && arr(INV.C, 2) === 5, "retrouver C");
verif(arr(sigma([[L.na, 4], [L.ho, 4]]), 2) === 0.1 && arr(L.ho * 4, 2) === 0.08, "rappel : soude");

/* ---------- acide éthanoïque ---------- */
export const ETH = { CL: 2.0e-2, C: 20, s: 2.3e-2 };
ETH.h = ETH.s / (L.h3o + L.eth); ETH.tau = ETH.h / ETH.C; ETH.pH = pk(ETH.h * 1e-3); ETH.K = kaDe(ETH.CL, ETH.tau); ETH.pk = pk(ETH.K);
verif(arr(ETH.h, 2) === 0.59 && arr(ETH.tau, 2) === 0.029 && fr(ETH.pH, 1) === "3,2" && fr(ETH.pk, 2) === "4,75" && fr(pk(kaDe(20, ETH.tau)), 2) === "1,75", "acide éthanoïque");
verif(arr(ETH.K, 2) === 1.8e-5 && arr(kaDe(20, 0.029), 2) === 0.017 && fr(pk(kaDe(20, 0.029)), 1) === "1,8", "copie 1");
verif(arr(sigma([[L.na, 5], [L.ho, 5]]), 3) === 0.125 && fr(L.ho * 5, 4) === "0,0995", "copie 2");

/* ---------- les sujets ---------- */
export const S10 = { k: 0.01, V: 2e-4, CB: 10 };
S10.nB = S10.CB * S10.V; S10.kV = S10.k / S10.V;
S10.a = S10.kV * (L.hcoo - L.ho); S10.b = S10.kV * S10.nB * (L.na + L.ho);
verif(pres(S10.kV, 50) && fr(S10.a, 2) === "−0,72" && arr(S10.b, 2) === 2.5e-3, "2010 N");
export const S13 = { C: 5, CL: 5e-3, s: 4e-2 };
S13.tau = S13.s / (S13.C * (L.h3o + L.hcoo)); S13.h = S13.CL * S13.tau; S13.pH = pk(S13.h); S13.K = kaDe(S13.CL, S13.tau); S13.pk = pk(S13.K);
verif(fr(S13.tau, 2) === "0,20" && fr(S13.pH, 1) === "3,0" && fr(S13.pk, 1) === "3,6" && arr(S13.h, 2) === 9.9e-4 && arr(S13.K, 2) === 2.4e-4, "2013 R");
export const S15 = { C: 10, CL: 1e-2, s: 2.76e-2, tau: 0.072 };
S15.h = S15.s / (L.h3o + L.benz); S15.K = kaDe(S15.CL, S15.tau); S15.pk = pk(S15.K);
verif(fr(S15.h / S15.C, 3) === "0,072" && fr(S15.h, 2) === "0,72" && fr(S15.pk, 2) === "4,25" && arr(S15.K, 2) === 5.6e-5, "2015 N");
export const S19 = { CL: 1e-3, C: 1, s: 8.6e-3 };
S19.tau = S19.s / (S19.C * (L.h3o + L.benz)); S19.K = kaDe(S19.CL, S19.tau); S19.pk = pk(S19.K);
verif(fr(S19.tau, 3) === "0,225" && fr(S19.pk, 1) === "4,2", "2019 N");

/* ---------- les outils de scène : un texte à la taille voulue ---------- */
export function outilsCd(ctx) {
  const O = outilsScene(ctx), { fx, setFx } = O;
  function lab(parent, x, y, str, cls, anchor, fs = 30) {
    const t = fx(parent, x, y, "", cls, anchor);
    t.__fs = fs; t.__s = null; t.style.fontSize = fs + "px"; setFx(t, str);
    return t;
  }
  function titre(g, t, s, x = 500) {
    const T = lab(g, x, 52, t || "", "cd-t s-ink", "middle", 32), S = lab(g, x, 94, s || "", "s-c", "middle", 29);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { ...O, lab, titre };
}
