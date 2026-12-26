// @ts-nocheck
/**
 * Exercices générés de la leçon « Évolution spontanée d’un système chimique » (`evolution-spontanee`, V3).
 * Format : voir `modele.js`. Chaque réponse est calculée par le code depuis `evolution-spontanee-outils.js`.
 *
 * Règles du plan (§8) :
 *   - constantes : K des sujets seulement (5·10³⁶ en 2012, 10¹⁸ en 2011, 10²⁰⁰ en 2017) ou K = 10^(pK_A2 − pK_A1)
 *     calculé depuis les pK_A des sujets ; aucune constante sans source ;
 *   - garde-fou : |log Q_r,i − log K| ≥ 0,29 décade hors du cas d’égalité construit ; toutes les espèces dissoutes
 *     présentes ; acide benzoïque ≤ 1,5 × 10⁻² mol·L⁻¹ à l’état initial et à l’équilibre ;
 *   - tolérance relative seulement (`rel 0.03`) ; la réponse se calcule depuis les données AFFICHÉES ; tout tirage où
 *     un piège tombe à moins de 10 % de la réponse ou d’un autre piège est rejeté ;
 *   - aucune question ne redonne la valeur qu’une question précédente fait trouver ; options du sens nues
 *     (« le sens direct (1) », « le sens inverse (2) », « aucun des deux ») ;
 *   - capacités : 2.3.1.1 et 2.3.1.2 (SVT 2.3.6.1 et 2.3.6.2) ; un prérequis réinvesti (K de deux couples,
 *     équilibre dynamique, durée) ne se déclare pas sous la capacité du chapitre, et `erreurs` ne contient que des
 *     étiquettes réellement émises par un tirage (une note de prérequis va en commentaire) ;
 *   - les trois sujets (2011 R, 2012 N, 2017 N) sont de la filière PC : la mention est à l’écran ; 2020 N (Ag⁺/Cr)
 *     donne une équation déduite, utilisée seulement pour écrire Q_r.
 */
import { frTex, sciTex } from "./nombre.js";
import {
  PKA, K, K_SUJET, BAC17, SEUIL_DECADE, kDeuxCouples, qrDe, etatDe, xiEq, qAff,
} from "../evolution-spontanee-outils.js";

const CAP = (...ids) => ids.flatMap((id) => {
  const r = id.split(".")[3];
  return [`pc-pc ${id}`, `pc-sm ${id}`, `pc-svt 2.3.6.${r}`];
});
const C1 = CAP("2.3.1.1"), C2 = CAP("2.3.1.2"), C12 = CAP("2.3.1.1", "2.3.1.2");

/** une formule en plusieurs lignes alignées à gauche : chaque ligne tient dans la largeur d’un téléphone */
const LG = (...lignes) => "\\begin{aligned}" + lignes.map((x) => "&" + x).join("\\\\") + "\\end{aligned}";
const m = (s) => `\\mathrm{${s}}`;
const aq = (s) => `{${s}}_{(aq)}`;
const FL = "\\underset{2}{\\overset{1}{\\rightleftarrows}}";
const sci = (x, c = 2) => sciTex(x, c);
const num = (x, n = 2) => {
  x = Number(x.toPrecision(10));   // 9999,999999 pour 10⁴ : arrondir avant de choisir la notation
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e4 || a < 1e-2)) return sci(x, n);
  const e = Math.floor(Math.log10(a || 1));
  return frTex(x, Math.max(0, n - 1 - e));
};
const sig = (x, c = 2) => Number(x.toPrecision(c));
const lg = (x) => Math.log10(x);
const pas1 = (x) => x.toLocaleString("fr-FR").replace(/\s/g, "\\,");

/** la réaction écrite sur deux rangées coupées à la double flèche, 1 sur la flèche vers la droite, 2 vers la gauche */
const eqD = (g, d) => `$$${LG(m(g), `${FL}\\ ${m(d)}`)}$$`;

function pieges(rep, tol, liste) {
  const seuil = tol.abs != null ? tol.abs : Math.abs(rep) * tol.rel;
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v)) continue;
    if (Math.abs(p.v - rep) <= Math.max(3 * seuil, 0.1 * Math.abs(rep))) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= 0.1 * Math.max(Math.abs(q.v), Math.abs(p.v)))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) {
  let t = f();
  for (let i = 0; i < 200 && !ok(t); i++) t = f();
  return t;
}
const TOL = { rel: 0.03 };
const ecart = (q, k) => Math.abs(lg(q) - lg(k));

/* ---------- les couples acide/base (pK_A des sujets) ---------- */
const COUPLES = [
  { id: "metha", AH: "HCOOH", A: "HCOO^-", pka: PKA.metha, benzo: false },
  { id: "benzo", AH: "C_6H_5COOH", A: "C_6H_5COO^-", pka: PKA.benzo, benzo: true },
  { id: "ethan", AH: "CH_3COOH", A: "CH_3COO^-", pka: PKA.ethan, benzo: false },
  { id: "propan", AH: "C_2H_5COOH", A: "C_2H_5COO^-", pka: PKA.propan, benzo: false },
  { id: "nh4", AH: "NH_4^+", A: "NH_3", pka: PKA.nh4, benzo: false },
];
/** L’acide du couple c1 réagit avec la base du couple c2 : A1 + B2 ⇄ B1 + A2, K = 10^(pK_A2 − pK_A1) */
function reaction(h, { sansBenzo = false, deuxLeçon = false } = {}) {
  const lot = COUPLES.filter((c) => !(sansBenzo && c.benzo));
  const c1 = h.pick(lot);
  const c2 = h.pick(lot.filter((c) => c.id !== c1.id && Math.abs(c.pka - c1.pka) > 0.05));
  return { c1, c2, g: `${aq(c1.AH)}+${aq(c2.A)}`, d: `${aq(c1.A)}+${aq(c2.AH)}`, K: kDeuxCouples(c1.pka, c2.pka) };
}
/** les quatre espèces [A1, B2, B1, A2] ; l’acide benzoïque est parmi elles si l’un des couples est C₆H₅COOH/C₆H₅COO⁻ */
const nomsAcide = (r) => [r.c1.AH, r.c2.A, r.c1.A, r.c2.AH];
const indiceBenzo = (r) => { const t = [r.c1.AH, r.c2.A, r.c1.A, r.c2.AH]; return t.indexOf("C_6H_5COOH"); };
/** garde-fou de solubilité : l’acide benzoïque reste sous 1,5 × 10⁻² mol·L⁻¹ à l’état initial et à l’équilibre */
function benzoOK(r, conc) {
  const i = indiceBenzo(r);
  if (i < 0) return true;
  const fin = etatDe(conc, 1, r.K);
  return conc[i] <= 1.5e-2 && fin[i] <= 1.5e-2;
}
const CONC = [1, 2, 5].flatMap((a) => [-3, -2, -1].map((e) => a * 10 ** e));
const exTex = (c) => num(c, 2);

/** l’oxydoréduction des sujets : espèces dissoutes (ν) et solides ; K et sujet */
const REDOX = {
  z12: { id: "z12", sujet: "2012 N", K: K_SUJET.s2012, kTex: "5\\cdot10^{36}", g: "Zn_{(s)}+Cu^{2+}_{(aq)}", d: "Zn^{2+}_{(aq)}+Cu_{(s)}", R: "Cu^{2+}", nR: 1, P: "Zn^{2+}", nP: 1, sol: ["Zn", "Cu"], metal: "Zn", cede: 2, solG: "Zn", solD: "Cu", nSG: 1, nSD: 1 },
  z11: { id: "z11", sujet: "2011 R", K: K_SUJET.s2011, kTex: "10^{18}", g: "Zn_{(s)}+Ni^{2+}_{(aq)}", d: "Zn^{2+}_{(aq)}+Ni_{(s)}", R: "Ni^{2+}", nR: 1, P: "Zn^{2+}", nP: 1, sol: ["Zn", "Ni"], metal: "Zn", cede: 2, solG: "Zn", solD: "Ni", nSG: 1, nSD: 1 },
  a17: { id: "a17", sujet: "2017 N", K: K_SUJET.s2017, kTex: "10^{200}", g: "3Cu^{2+}_{(aq)}+2Al_{(s)}", d: "3Cu_{(s)}+2Al^{3+}_{(aq)}", R: "Cu^{2+}", nR: BAC17.nCu, P: "Al^{3+}", nP: BAC17.nAl, sol: ["Cu", "Al"], metal: "Al", cede: 3, solG: "Al", solD: "Cu", nSG: 2, nSD: BAC17.nCu },
  g20: { id: "g20", sujet: "2020 N", K: null, kTex: null, g: "3Ag^+_{(aq)}+Cr_{(s)}", d: "3Ag_{(s)}+Cr^{3+}_{(aq)}", R: "Ag^+", nR: 3, P: "Cr^{3+}", nP: 1, sol: ["Ag", "Cr"], metal: "Cr", cede: 3, solG: "Cr", solD: "Ag", nSG: 1, nSD: 3 },
};
const exp = (s, n) => (n === 1 ? s : `${s}^{${n}}`);
const br = (ion) => `[${m(ion)}]`;
const QR = (R, { inv = false, sol = false, sansExp = false, facteur = false, indice = "" } = {}) => {
  const i = indice;
  const p = (ion, n) => (sansExp ? `${br(ion)}${i}` : facteur && n !== 1 ? `${n}\\,${br(ion)}${i}` : exp(`${br(ion)}${i}`, n));
  const hautNum = `${p(R.P, R.nP)}`, basNum = `${p(R.R, R.nR)}`;
  const solN = sol ? exp(`[${m(R.solD)}]${i}`, R.nSD) : "", solD = sol ? exp(`[${m(R.solG)}]${i}`, R.nSG) : "";   // les solides, élevés à leur coefficient : seule leur présence est fausse
  const haut = `${hautNum}${solN}`, bas = `${basNum}${solD}`;
  return inv ? `\\dfrac{${bas}}{${haut}}` : `\\dfrac{${haut}}{${bas}}`;
};
const QRi = "Q_{r,i}";

/** l’expression numérique de Q_r,i d’une oxydoréduction (concentrations en mol·L⁻¹) */
const qRedox = (R, cR, cP) => cP ** R.nP / cR ** R.nR;

/* ---------- Q_r,i d’un mélange : [CH₃COOH, C₆H₅COO⁻, CH₃COO⁻, C₆H₅COOH] ---------- */

export const EXERCICES = [
  /* 1 : écrire et calculer Q_r */
  {
    id: "es-qr",
    titre: "Écrire et calculer le quotient de réaction",
    niveau: 1,
    capacites: C1,
    erreurs: ["quotient renversé", "solide écrit dans $Q_r$", "coefficients oubliés en exposants", "coefficient mis en facteur", "bases au numérateur et acides au dénominateur"],
    gen(h) {
      const cas = h.int(0, 2);
      if (cas === 0) {
        /* acido-basique : deux couples */
        const t = tire(() => {
          const r = reaction(h);
          const conc = [0, 0, 0, 0].map(() => h.pick(CONC));
          return { r, conc };
        }, (u) => benzoOK(u.r, u.conc) && u.conc.every((c) => !(c > 1e-1)) && ecart(qrDe(u.conc), u.r.K) >= SEUIL_DECADE && new Set(u.conc).size >= 3
          && [1 / qrDe(u.conc), (u.conc[1] * u.conc[2]) / (u.conc[0] * u.conc[3])].every((v) => Math.abs(v - qrDe(u.conc)) > 0.1 * qrDe(u.conc)));
        const { r, conc } = t, [a1, b2, b1, a2] = nomsAcide(r);
        const q = qrDe(conc);
        const [cA1, cB2, cB1, cA2] = conc;
        const bonne = `${QRi}=\\dfrac{${br(b1)}${"_i"}${br(a2)}_i}{${br(a1)}_i${br(b2)}_i}`;
        const opts = [
          { t: `$${bonne}$`, ok: true },
          { t: `$${QRi}=\\dfrac{${br(a1)}_i${br(b2)}_i}{${br(b1)}_i${br(a2)}_i}$`, fb: "Quotient renversé : les produits, à droite de l’équation, vont au numérateur.", erreur: "quotient renversé" },
          { t: `$${QRi}=\\dfrac{${br(b1)}_i${br(b2)}_i}{${br(a1)}_i${br(a2)}_i}$`, fb: "Les bases au numérateur, les acides au dénominateur : $Q_r$ met les produits en haut et les réactifs en bas, quelles que soient leurs fonctions.", erreur: "bases au numérateur et acides au dénominateur" },
        ];
        const pg = pieges(q, TOL, [
          { v: 1 / q, fb: "Quotient renversé : les produits sont au numérateur.", erreur: "quotient renversé" },
          { v: (cB1 * cB2) / (cA1 * cA2), fb: "Les bases au numérateur, les acides au dénominateur : ce n’est pas la définition de $Q_r$.", erreur: "bases au numérateur et acides au dénominateur" },
        ]);
        return {
          enonce: `<p>Un mélange est préparé avec la réaction d’équation :</p>${eqD(r.g, r.d)}<p>Le sens direct (1) est celui de gauche à droite. Les concentrations de l’état initial sont : $${br(a1)}_i = ${exTex(cA1)}$, $${br(b2)}_i = ${exTex(cB2)}$, $${br(b1)}_i = ${exTex(cB1)}$ et $${br(a2)}_i = ${exTex(cA2)}\\ \\text{mol}\\cdot\\text{L}^{-1}$.</p>`,
          questions: [
            { type: "qcm", sujet: "l’expression littérale de Q_r,i", q: "Quelle est l’expression littérale de $Q_{r,i}$ ?", options: h.melange(opts) },
            { type: "nombre", sujet: "calculer Q_r,i depuis les concentrations initiales", q: "Calcule $Q_{r,i}$ (sans unité).", reponse: q, tol: TOL, indice: "Remplace chaque concentration dans l’expression que tu viens de choisir.", pieges: pg },
          ],
          correction: [
            { tex: bonne, r: "Produits dissous au numérateur, réactifs dissous au dénominateur." },
            { tex: `${QRi}=\\dfrac{${exTex(cB1)}\\times ${exTex(cA2)}}{${exTex(cA1)}\\times ${exTex(cB2)}}=${num(q, 3)}`, r: "On remplace par les concentrations initiales." },
          ],
        };
      }
      /* oxydoréduction */
      const R = REDOX[h.pick(["z12", "z11", "a17", "g20"])];
      const avecExp = R.nR !== 1 || R.nP !== 1;
      const t = tire(() => {
        const cR = h.pick(CONC), cP = h.pick(CONC);
        return { cR, cP, q: qRedox(R, cR, cP) };
      }, (u) => {
        const f = [1 / u.q, qRedox({ nR: 1, nP: 1 }, u.cR, u.cP), (R.nR !== 1 ? R.nR : 1) * u.cR];
        const un = !avecExp;   // 1:1 : cP/cR est la bonne valeur, seul le quotient renversé est un leurre
        const fi = un ? [1 / u.q] : [1 / u.q, u.cP / u.cR, (u.cP ** R.nP) / (R.nR * u.cR) ** R.nR];
        return fi.every((v) => Math.abs(v - u.q) > 0.1 * u.q) && Math.abs(u.q - 1) > 0.15 && Math.abs(lg(u.q)) < 8 && u.cR !== u.cP;
      });
      const { cR, cP, q } = t;
      const bonne = `${QRi}=${QR(R, { indice: "_i" })}`;
      const faux = [
        { t: `$${QRi}=${QR(R, { indice: "_i", inv: true })}$`, fb: "Quotient renversé : les produits dissous sont au numérateur.", erreur: "quotient renversé" },
        { t: `$${QRi}=${QR(R, { indice: "_i", sol: true })}$`, fb: "Solides écrits dans $Q_r$ : un métal n’a pas de concentration, seules les espèces dissoutes y figurent.", erreur: "solide écrit dans $Q_r$" },
      ];
      if (avecExp) {
        faux.push({ t: `$${QRi}=${QR(R, { indice: "_i", sansExp: true })}$`, fb: "Coefficients oubliés : les nombres stœchiométriques passent en exposants des concentrations.", erreur: "coefficients oubliés en exposants" });
        faux.push({ t: `$${QRi}=${QR(R, { indice: "_i", facteur: true })}$`, fb: "Coefficient mis en facteur : un nombre stœchiométrique devient l’exposant de la concentration, pas un facteur.", erreur: "coefficient mis en facteur" });
      }
      const qcm = [{ t: `$${bonne}$`, ok: true }, ...h.melange(faux).slice(0, 3)];
      const pg = pieges(q, TOL, [
        { v: 1 / q, fb: "Quotient renversé : les produits dissous sont au numérateur.", erreur: "quotient renversé" },
        ...(avecExp ? [
          { v: cP / cR, fb: "Coefficients oubliés : les nombres stœchiométriques passent en exposants.", erreur: "coefficients oubliés en exposants" },
          { v: (R.nP * cP) / (R.nR * cR), fb: "Coefficient mis en facteur : le nombre stœchiométrique devient un exposant.", erreur: "coefficient mis en facteur" },
        ] : []),
      ]);
      const sujetTxt = R.id === "g20" ? "Équation de la réaction entre les couples $\\mathrm{Ag^+/Ag}$ et $\\mathrm{Cr^{3+}/Cr}$ (sujet 2020 N, filière PC)." : `Équation du sujet ${R.sujet} (filière PC).`;
      return {
        enonce: `<p>${sujetTxt}</p>${eqD(R.g, R.d)}<p>Les concentrations de l’état initial sont : $${br(R.R)}_i = ${exTex(cR)}\\ \\text{mol}\\cdot\\text{L}^{-1}$ et $${br(R.P)}_i = ${exTex(cP)}\\ \\text{mol}\\cdot\\text{L}^{-1}$.</p>`,
        questions: [
          { type: "qcm", sujet: "écrire Q_r,i sans les solides et avec les exposants", q: "Quelle est l’expression de $Q_{r,i}$ ?", options: h.melange(qcm) },
          { type: "nombre", sujet: "calculer Q_r,i depuis les concentrations", q: "Calcule $Q_{r,i}$ (sans unité).", reponse: q, tol: TOL, indice: "Les solides n’y figurent pas : remplace seulement les deux concentrations.", pieges: pg },
        ],
        correction: [
          { tex: bonne, r: "Seules les espèces dissoutes figurent dans $Q_r$ ; les coefficients passent en exposants." },
          { tex: `${QRi}=${num(q, 3)}`, r: "On remplace par les concentrations initiales." },
        ],
      };
    },
  },

  /* 2 : Q_r,i d’un mélange de solutions */
  {
    id: "es-melange",
    titre: "Mélanger des solutions avant de calculer le quotient",
    niveau: 2,
    capacites: C1,
    erreurs: ["concentrations des flacons prises pour celles du mélange", "volume total oublié : quantités à la place des concentrations", "quotient renversé", "concentration prise pour une quantité de matière"],
    gen(h) {
      if (h.int(0, 1) === 0) {
        /* quatre flacons : la réaction de la leçon (CH₃COOH + C₆H₅COO⁻ ⇄ CH₃COO⁻ + C₆H₅COOH) */
        const VOL = [4, 5, 10, 20, 50];
        const t = tire(() => {
          const v = [0, 0, 0, 0].map(() => h.pick(VOL)), C = [0, 0, 0, 0].map(() => h.pick(CONC));
          const n = v.map((x, i) => C[i] * x);
          return { v, C, n };
        }, (u) => {
          const q = qrDe(u.n), qC = (u.C[2] * u.C[3]) / (u.C[0] * u.C[1]), vt = u.v.reduce((a, b) => a + b, 0);
          const fin = etatDe(u.n, 1);
          return new Set(u.v).size >= 2 && ecart(q, K) >= SEUIL_DECADE && Math.abs(qC - q) > 0.15 * q && Math.abs(1 / q - q) > 0.15 * q
            && Math.max(u.n[3], fin[3]) / vt <= 1.5e-2 && u.C[3] <= 1.5e-2;   // le flacon d’acide benzoïque existe : sous sa solubilité
        });
        const { v, C, n } = t, q = qrDe(n), vt = v.reduce((a, b) => a + b, 0);
        const noms = ["d’acide éthanoïque", "de benzoate de sodium", "d’éthanoate de sodium", "d’acide benzoïque"];
        const ligne = v.map((x, i) => `$${x}\\ \\text{mL}$ de solution ${noms[i]} à $${exTex(C[i])}\\ \\text{mol}\\cdot\\text{L}^{-1}$`);
        const qC = (C[2] * C[3]) / (C[0] * C[1]);
        const nC = v[2] * C[2];
        return {
          enonce: `<p>On verse dans un même bécher ${ligne[0]}, ${ligne[1]}, ${ligne[2]} et ${ligne[3]}. La réaction étudiée est :</p>${eqD("CH_3COOH_{(aq)}+C_6H_5COO^-_{(aq)}", "CH_3COO^-_{(aq)}+C_6H_5COOH_{(aq)}")}<p>Le sens direct (1) est celui de gauche à droite.</p>`,
          questions: [
            { type: "nombre", sujet: "n = C·V : la quantité de matière de chaque espèce", q: "Quelle quantité de matière d’éthanoate de sodium le bécher contient-il, en millimoles ?", reponse: nC, tol: TOL, unite: "mmol", indice: "Une concentration en mol·L⁻¹ multipliée par un volume en mL donne des millimoles.", pieges: pieges(nC, TOL, [{ v: C[2], fb: "Concentration prise pour une quantité de matière : il manque le volume, $n = C\\,V$.", erreur: "concentration prise pour une quantité de matière" }]) },
            { type: "nombre", sujet: "Q_r,i d’un mélange : les quantités, pas les concentrations des flacons", q: "Calcule $Q_{r,i}$ du mélange, avant toute évolution (sans unité).", reponse: q, tol: TOL, indice: "Chaque espèce est maintenant dans le volume total : sa concentration n’est plus celle du flacon.",
              pieges: pieges(q, TOL, [
                { v: qC, fb: "Concentrations des flacons prises pour celles du mélange : après le mélange, chaque espèce est diluée dans le volume total.", erreur: "concentrations des flacons prises pour celles du mélange" },
                { v: 1 / q, fb: "Quotient renversé : les produits sont au numérateur.", erreur: "quotient renversé" },
              ]) },
          ],
          correction: [
            { tex: `n_i=C_i\\,V_i`, r: "Quantité de matière de chaque espèce, en millimoles." },
            { tex: LG(`n_1=${num(n[0], 2)}\\ \\text{mmol}\\ ;\\ n_2=${num(n[1], 2)}\\ \\text{mmol}`, `n_3=${num(nC, 2)}\\ \\text{mmol}\\ ;\\ n_4=${num(n[3], 2)}\\ \\text{mmol}`), r: "Le troisième nombre est la réponse à la première question." },
            { tex: `V_{tot}=${v.join("+")}=${vt}\\ \\text{mL}`, r: "Le volume total se simplifie dans $Q_r$ : deux concentrations en haut, deux en bas." },
            { tex: `${QRi}=\\dfrac{n_3\\,n_4}{n_1\\,n_2}=\\dfrac{${num(n[2], 2)}\\times ${num(n[3], 2)}}{${num(n[0], 2)}\\times ${num(n[1], 2)}}=${num(q, 3)}`, r: "On calcule avec les quantités de matière." },
          ],
        };
      }
      /* forme 2017 dans un seul bécher : lame d’aluminium, Cu²⁺ et Al³⁺ mélangés */
      const R = REDOX.a17;
      const t = tire(() => {
        const V1 = h.pick([10, 20, 50]), V2 = h.pick([10, 20, 50, 100]), C1v = h.pick(CONC), C2v = h.pick(CONC);
        const n1 = C1v * V1, n2 = C2v * V2, vt = V1 + V2;
        return { V1, V2, C1v, C2v, n1, n2, vt, q: (n2 / vt) ** R.nP / (n1 / vt) ** R.nR };
      }, (u) => {
        const f = [u.C2v ** 2 / u.C1v ** 3, u.n2 ** 2 / u.n1 ** 3, 1 / u.q];
        return f.every((x) => Math.abs(x - u.q) > 0.15 * u.q) && Math.abs(lg(u.q)) < 9 && u.V1 !== u.V2;
      });
      const { V1, V2, C1v, C2v, n1, n2, vt, q } = t;
      return {
        enonce: `<p>Une lame d’aluminium plonge dans un bécher où l’on verse $${V1}\\ \\text{mL}$ de solution d’ions cuivre II à $${exTex(C1v)}\\ \\text{mol}\\cdot\\text{L}^{-1}$ et $${V2}\\ \\text{mL}$ de solution d’ions aluminium à $${exTex(C2v)}\\ \\text{mol}\\cdot\\text{L}^{-1}$. L’équation est celle du sujet 2017 N (filière PC) :</p>${eqD(R.g, R.d)}<p>Le sens direct (1) est celui de gauche à droite.</p>`,
        questions: [
          { type: "nombre", sujet: "n = C·V : la quantité de matière d’ions cuivre", q: "Quelle quantité d’ions $\\mathrm{Cu^{2+}}$ le bécher contient-il, en millimoles ?", reponse: n1, tol: TOL, unite: "mmol", indice: "Une concentration en mol·L⁻¹ multipliée par un volume en mL donne des millimoles.", pieges: pieges(n1, TOL, [{ v: C1v, fb: "Concentration prise pour une quantité de matière : il manque le volume, $n = C\\,V$.", erreur: "concentration prise pour une quantité de matière" }]) },
          { type: "nombre", sujet: "Q_r,i d’un mélange : les concentrations après mélange", q: "Calcule $Q_{r,i}$ du mélange, avant toute évolution (sans unité).", reponse: q, tol: TOL, indice: `Les deux solutions sont maintenant dans $${vt}\\ \\text{mL}$ : calcule les concentrations de cet état avant d’appliquer les exposants.`,
            pieges: pieges(q, TOL, [
              { v: C2v ** 2 / C1v ** 3, fb: "Concentrations des flacons prises pour celles du mélange : chaque ion est dilué dans le volume total.", erreur: "concentrations des flacons prises pour celles du mélange" },
              { v: n2 ** 2 / n1 ** 3, fb: "Volume total oublié : les quantités de matière ne sont pas des concentrations, il faut diviser chacune par le volume total.", erreur: "volume total oublié : quantités à la place des concentrations" },
              { v: 1 / q, fb: "Quotient renversé : les ions aluminium (produit) sont au numérateur.", erreur: "quotient renversé" },
            ]) },
        ],
        correction: [
          { tex: `\\begin{aligned}{[\\mathrm{Cu^{2+}}]_i}&=\\dfrac{${num(n1, 3)}}{${vt}}\\\\{[\\mathrm{Al^{3+}}]_i}&=\\dfrac{${num(n2, 3)}}{${vt}}\\end{aligned}`, r: "Les concentrations après mélange : quantité divisée par le volume total." },
          { tex: `${QRi}=\\dfrac{[\\mathrm{Al^{3+}}]_i^{2}}{[\\mathrm{Cu^{2+}}]_i^{3}}=${num(q, 3)}`, r: "Les coefficients 2 et 3 passent en exposants." },
        ],
      };
    },
  },

  /* 3 : le sens d’évolution d’après K */
  {
    id: "es-sens",
    titre: "Prévoir le sens d’évolution d’un système",
    niveau: 1,
    capacites: C2,
    erreurs: ["le seuil pris égal à 1", "critère lu à l’envers", "$Q_r$ pris égal à $K$ à tout instant", "évolution prévue alors que $Q_{r,i}=K$", "$Q_r$ censé tendre vers 1", "quotient renversé"],
    gen(h) {
      // couples acide/base 7 fois sur 10 (sens direct, inverse et équilibre y sortent) ; les trois sujets d’oxydoréduction (K énorme : toujours le sens direct) le reste du temps
      const type = h.pick([3, 3, 3, 3, 3, 3, 3, 0, 1, 2]);
      let K0, eq, kTex, calcul = null, suj = "";
      if (type === 3) {
        const r = reaction(h, { sansBenzo: false });
        K0 = r.K; kTex = num(sig(K0, 2), 2); eq = eqD(r.g, r.d); suj = "";
      } else {
        const R = REDOX[["z12", "z11", "a17"][type]];
        K0 = R.K; kTex = R.kTex; eq = eqD(R.g, R.d); suj = `Équation du sujet ${R.sujet} (filière PC). `;
        if (R.nR === 1 && R.nP === 1 && h.r() < 0.5) calcul = R;
      }
      const Kaff = type === 3 ? sig(K0, 2) : K0;
      const egal = type === 3 && h.r() < 1 / 4;   // un état d’équilibre construit : seulement pour les couples acide/base
      const lK = lg(Kaff);
      /* Q_r,i : une fois sur deux entre 1 et K ; un côté ou l’autre sinon */
      const q = tire(() => {
        if (egal) return Kaff;
        /* oxydoréduction : K est énorme, un Q_r,i préparable reste entre 10⁻⁸ et 10⁸ (donc sous K : sens direct) */
        if (type !== 3) return 10 ** (Math.round((h.r() * 16 - 8) * 2) / 2);
        const milieu = h.r() < 0.5;
        const a = milieu ? 0 : (h.r() < 0.5 ? Math.min(0, lK) - 0.5 - h.r() * 3 : Math.max(0, lK) + 0.5 + h.r() * 3);
        const x = milieu ? (0.2 + 0.6 * h.r()) * lK : a;
        return 10 ** (Math.round(x * 2) / 2 + (milieu ? 0.25 : 0));
      }, (v) => egal || (ecart(v, Kaff) >= SEUIL_DECADE && Math.abs(lg(v)) >= 0.2 && isFinite(v) && v > 1e-12));
      const qA = sig(q, 2);
      const sens = egal ? 0 : qA < Kaff ? 1 : 2;
      const dQ = (v) => num(v, 2);
      const questions = [];
      let enonceQ = `<p>${suj}Le système a pour équation :</p>${eq}<p>Le sens direct (1) est celui de gauche à droite. La constante d’équilibre vaut $K = ${kTex}$.</p>`;
      if (calcul) {
        const cR = h.pick(CONC), cP = tire(() => h.pick(CONC), (c) => Math.abs(c / cR - 1) > 0.15);
        const qq = qRedox(calcul, cR, cP);
        enonceQ += `<p>À l’état initial, $${br(calcul.R)}_i = ${exTex(cR)}\\ \\text{mol}\\cdot\\text{L}^{-1}$ et $${br(calcul.P)}_i = ${exTex(cP)}\\ \\text{mol}\\cdot\\text{L}^{-1}$.</p>`;
        questions.push({ type: "nombre", sujet: "calculer Q_r,i depuis les concentrations", q: "Calcule $Q_{r,i}$ (sans unité).", reponse: qq, tol: TOL, indice: "Les solides n’y figurent pas.", pieges: pieges(qq, TOL, [{ v: 1 / qq, fb: "Quotient renversé : les produits dissous sont au numérateur.", erreur: "quotient renversé" }]) });
        const s2 = qq < Kaff ? 1 : 2;
        questions.push(sensQ(h, s2, qq, Kaff, false));
        return { enonce: enonceQ, questions, correction: [{ tex: `${QRi}=\\dfrac{${br(calcul.P)}_i}{${br(calcul.R)}_i}=${num(qq, 3)}\\ ${s2 === 1 ? "<" : ">"}\\ K`, r: "On compare $Q_{r,i}$ à $K$, pas à 1." }, { t: s2 === 1 ? "$Q_{r,i} < K$ : $Q_r$ monte jusqu’à $K$, sens direct (1)." : "$Q_{r,i} > K$ : $Q_r$ descend jusqu’à $K$, sens inverse (2)." }] };
      }
      enonceQ += `<p>À l’état initial, $${QRi} = ${dQ(qA)}$.</p>`;
      questions.push(sensQ(h, sens, qA, Kaff, true));
      questions.push(tempsQ(h, sens, egal));
      return {
        enonce: enonceQ,
        questions,
        correction: [
          { tex: egal ? `${QRi}=K` : `${QRi}${sens === 1 ? "<" : ">"}K`, r: "On compare $Q_{r,i}$ à $K$, jamais à 1." },
          { t: egal ? "$Q_{r,i} = K$ : le système est déjà à l’équilibre, il n’évolue dans aucun des deux sens." : sens === 1 ? "$Q_r$ monte jusqu’à $K$ : sens direct (1)." : "$Q_r$ descend jusqu’à $K$ : sens inverse (2)." },
        ],
      };
    },
  },

  /* 4 : K entre deux couples, puis le sens */
  {
    id: "es-couples",
    titre: "Deux couples face à face : la constante, puis le sens",
    niveau: 2,
    capacites: C12,
    erreurs: ["$K$ renversé", "écart des $pK_A$ pris pour $K$", "volume mal placé", "$Q_r$ pris égal à $K$ à tout instant", "espèces formées échangées", "quotient renversé", "critère lu à l’envers"],   // prérequis réinvesti : K = 10^(pK_A2 − pK_A1), constante entre deux couples (ne se déclare pas ici)
    gen(h) {
      const t = tire(() => {
        const r = reaction(h);
        const V = h.pick([50, 100, 200]);
        const n = [0, 0, 0, 0].map(() => h.pick([0.5, 1, 2, 4]));
        const conc = n.map((x) => x / V);
        return { r, V, n, conc };
      }, (u) => {
        const q = qrDe(u.n), K0 = u.r.K;
        const pgK = [1 / K0, Math.abs(u.r.c2.pka - u.r.c1.pka)];
        return ecart(q, K0) >= SEUIL_DECADE && Math.abs(lg(q)) >= 0.25 && benzoOK(u.r, u.conc)
          && pgK.every((x) => Math.abs(x - K0) > 0.15 * K0) && (K0 > 1.05 || K0 < 0.95) && new Set(u.n).size >= 2;
      });
      const { r, V, n } = t, q = qrDe(n), K0 = r.K, sens = q < K0 ? 1 : 2;
      const [a1, b2, b1, a2] = nomsAcide(r);
      const aff = (x) => "$" + num(x, 2) + "$";
      const pgSens = {
        1: "le sens direct (1)", 2: "le sens inverse (2)",
      };
      const optsSens = [
        { t: pgSens[1], ok: sens === 1, fb: sens === 1 ? "" : "Critère lu à l’envers : si $Q_{r,i} > K$, $Q_r$ doit descendre, donc le sens inverse (2).", erreur: sens === 1 ? undefined : "critère lu à l’envers" },
        { t: pgSens[2], ok: sens === 2, fb: sens === 2 ? "" : "Critère lu à l’envers : si $Q_{r,i} < K$, $Q_r$ doit monter, donc le sens direct (1).", erreur: sens === 2 ? undefined : "critère lu à l’envers" },
        { t: "aucun des deux", fb: "$Q_{r,i} \\neq K$ : le système évolue.", erreur: "$Q_r$ pris égal à $K$ à tout instant" },
      ];
      const formee = h.pick(sens === 1 ? [b1, a2] : [a1, b2]), consommees = sens === 1 ? [a1, b2] : [b1, a2];
      const kd = K0;
      const posSeuil = (K0 > 1 && q > 1 && q < K0) || (K0 < 1 && q < 1 && q > K0);
      void posSeuil;
      return {
        enonce: `<p>Dans $${V}\\ \\text{mL}$ d’eau, on met ${aff(n[0])} mmol de $${m(a1)}$, ${aff(n[1])} mmol de $${m(b2)}$, ${aff(n[2])} mmol de $${m(b1)}$ et ${aff(n[3])} mmol de $${m(a2)}$. Les couples sont $${m(r.c1.AH + "/" + r.c1.A)}$ ($pK_A = ${frTex(r.c1.pka, r.c1.pka === 3.75 ? 2 : 1)}$) et $${m(r.c2.AH + "/" + r.c2.A)}$ ($pK_A = ${frTex(r.c2.pka, r.c2.pka === 3.75 ? 2 : 1)}$). La réaction étudiée est :</p>${eqD(r.g, r.d)}<p>Le sens direct (1) est celui de gauche à droite.</p>`,
        questions: [
          { type: "nombre", sujet: "K entre deux couples : K = 10^(pK_A2 − pK_A1)", q: "Calcule la constante d’équilibre $K$ de cette réaction (sans unité).", reponse: K0, tol: TOL, indice: "L’acide qui réagit est celui du premier couple : son $K_A$ est au numérateur dans $K = K_{A1}/K_{A2}$.",
            pieges: pieges(K0, TOL, [
              { v: 1 / K0, fb: "$K$ renversé : l’acide qui réagit, à gauche de l’équation, place son $K_A$ au numérateur.", erreur: "$K$ renversé" },
              { v: Math.abs(r.c2.pka - r.c1.pka), fb: "Écart des $pK_A$ pris pour $K$ : cet écart est $\\log K$ en valeur absolue, pas $K$.", erreur: "écart des $pK_A$ pris pour $K$" },
            ]) },
          { type: "nombre", sujet: "calculer Q_r,i d’un mélange à quantités tirées", q: "Calcule $Q_{r,i}$ du mélange (sans unité).", reponse: q, tol: TOL, indice: "Le volume est le même pour toutes les espèces : il se simplifie.",
            pieges: pieges(q, TOL, [
              { v: 1 / q, fb: "Quotient renversé : les produits sont au numérateur.", erreur: "quotient renversé" },
              { v: (n[2] * n[3]) / (n[0] * n[1]) * V, fb: "Quantités prises pour des concentrations avec un volume mal placé : les volumes se simplifient dans $Q_r$.", erreur: "volume mal placé" },
            ]) },
          { type: "qcm", sujet: "le sens d’évolution : Q_r,i face à K", q: "Dans quel sens le système évolue-t-il ?", options: h.melange(optsSens.map((o) => (o.ok ? { t: o.t, ok: true } : { t: o.t, fb: o.fb, erreur: o.erreur }))) },
          { type: "qcm", sujet: "l’espèce qui se forme dans le sens d’évolution", q: "Laquelle de ces espèces se forme ?", options: h.melange([
            { t: `$${m(formee)}$`, ok: true },
            ...consommees.map((c) => ({ t: `$${m(c)}$`, fb: "Espèces formées échangées : dans le sens retenu, cette espèce est du côté des réactifs : elle est consommée, pas formée.", erreur: "espèces formées échangées" })),
          ]) },
        ],
        correction: [
          { tex: `K=\\dfrac{K_{A1}}{K_{A2}}=10^{pK_{A2}-pK_{A1}}=10^{${frTex(r.c2.pka, r.c2.pka === 3.75 ? 2 : 1)}-${frTex(r.c1.pka, r.c1.pka === 3.75 ? 2 : 1)}}=${num(K0, 3)}`, r: "Constante entre deux couples : l’acide qui réagit place son $K_A$ au numérateur." },
          { tex: LG(`${QRi}=\\dfrac{n(${m(b1)})\\,n(${m(a2)})}{n(${m(a1)})\\,n(${m(b2)})}`, `=\\dfrac{${num(n[2], 2)}\\times${num(n[3], 2)}}{${num(n[0], 2)}\\times${num(n[1], 2)}}=${num(q, 3)}\\ ${sens === 1 ? "<" : ">"}\\ K`), r: "Le volume se simplifie : on compare à $K$." },
          { t: sens === 1 ? `$Q_{r,i} < K$ : sens direct (1) ; il se forme $${m(b1)}$ et $${m(a2)}$.` : `$Q_{r,i} > K$ : sens inverse (2) ; il se forme $${m(a1)}$ et $${m(b2)}$.` },
        ],
      };
    },
  },

  /* 5 : l’effet d’un ajout ou d’une dilution */
  {
    id: "es-ajout",
    titre: "Ajouter un réactif, diluer : le quotient et le sens",
    niveau: 2,
    capacites: C12,
    erreurs: ["l’espèce ajoutée imposerait le sens", "critère lu à l’envers", "l’ajout « compense »", "$K$ censé suivre le mélange", "$Q_r$ non recalculé après l’opération", "$Q_r$ pris égal à $K$ à tout instant", "le seuil pris égal à 1"],
    gen(h) {
      const choix = h.int(0, 3);
      if (choix === 3) {
        /* dilution ×10 : 2/2 (Q inchangé) ou forme 2017 en un bécher (Q × 10) */
        const dilu = h.pick([10]);
        if (h.int(0, 1) === 0) {
          const n0 = tire(() => [0, 0, 0, 0].map(() => h.pick([0.5, 1, 2, 4])), (n) => ecart(qrDe(n), K) >= SEUIL_DECADE && etatDe(n, 1)[3] <= 1.5 && n[3] <= 1.5);
          const q0 = qrDe(n0);
          const rep = q0;
          return {
            enonce: `<p>Dans $100\\ \\text{mL}$, la réaction étudiée est :</p>${eqD("CH_3COOH_{(aq)}+C_6H_5COO^-_{(aq)}", "CH_3COO^-_{(aq)}+C_6H_5COOH_{(aq)}")}<p>Le sens direct (1) est celui de gauche à droite. Le mélange contient $${num(n0[0], 2)}$ mmol de $\\mathrm{CH_3COOH}$, $${num(n0[1], 2)}$ mmol de $\\mathrm{C_6H_5COO^-}$, $${num(n0[2], 2)}$ mmol de $\\mathrm{CH_3COO^-}$ et $${num(n0[3], 2)}$ mmol de $\\mathrm{C_6H_5COOH}$. Avant toute évolution, on ajoute de l’eau pour porter le volume à $${100 * dilu}\\ \\text{mL}$ ($K = ${num(sig(K, 2), 2)}$).</p>`,
            questions: [
              { type: "nombre", sujet: "la dilution d’une réaction à 2 espèces dissoutes de chaque côté laisse Q_r inchangé", q: "Que vaut $Q_r$ juste après l’ajout d’eau (sans unité) ?", reponse: rep, tol: TOL, indice: "Les quatre concentrations sont divisées par le même facteur : que devient le rapport ?",
                pieges: pieges(rep, TOL, [
                  { v: q0 / dilu, fb: "Quotient supposé divisé par le facteur de dilution : deux concentrations en haut, deux en bas, le facteur se simplifie.", erreur: "$Q_r$ non recalculé après l’opération" },
                  { v: q0 * dilu, fb: "Quotient supposé multiplié par le facteur de dilution : le facteur se simplifie, deux fois en haut et deux fois en bas.", erreur: "$Q_r$ non recalculé après l’opération" },
                  { v: K, fb: "$Q_r$ pris pour $K$ : $Q_r$ ne vaut $K$ qu’à l’équilibre, et ce mélange n’y est pas.", erreur: "$Q_r$ non recalculé après l’opération" },
                ]) },
              sensQ(h, q0 < K ? 1 : 2, q0, K, false, "Après l’ajout d’eau, le système évolue dans…"),
            ],
            correction: [
              { tex: `${QRi}=\\dfrac{n_3\\,n_4}{n_1\\,n_2}=${num(q0, 3)}`, r: "Deux concentrations en haut, deux en bas : la dilution ne change pas $Q_r$." },
              { t: q0 < K ? "$Q_r < K$ : sens direct (1)." : "$Q_r > K$ : sens inverse (2)." },
            ],
          };
        }
        const R = REDOX.a17;
        const t = tire(() => ({ cR: h.pick(CONC), cP: h.pick(CONC) }), (u) => Math.abs(lg(qRedox(R, u.cR, u.cP))) < 8 && Math.abs(qRedox(R, u.cR, u.cP) - 1) > 0.15);
        const q0 = qRedox(R, t.cR, t.cP), rep = q0 * dilu;
        // une seule notation pour Q_r et Q_r' : 1000 puis 1,00 × 10⁴ mêlait deux écritures
        const enSci = [q0, rep].some((x) => x >= 1e3 || x < 1e-2);
        const fq = (x) => (enSci ? sci(x, 3) : num(x, 3));
        return {
          enonce: `<p>Dans un même bécher, une lame d’aluminium plonge dans une solution contenant $${br(R.R)}_i = ${exTex(t.cR)}\\ \\text{mol}\\cdot\\text{L}^{-1}$ et $${br(R.P)}_i = ${exTex(t.cP)}\\ \\text{mol}\\cdot\\text{L}^{-1}$ (équation du sujet 2017 N, filière PC) :</p>${eqD(R.g, R.d)}<p>On dilue la solution ${dilu} fois, avant toute évolution.</p>`,
          questions: [
            { type: "nombre", sujet: "la dilution d’un mélange où les exposants diffèrent change Q_r", q: "Que vaut $Q_r$ juste après la dilution (sans unité) ?", reponse: rep, tol: TOL, indice: "Les deux concentrations sont divisées par le même facteur, mais elles sont élevées à des puissances différentes.",
              pieges: pieges(rep, TOL, [
                { v: q0, fb: "$Q_r$ supposé inchangé : les exposants 2 et 3 sont différents, le facteur de dilution ne se simplifie pas.", erreur: "$Q_r$ non recalculé après l’opération" },
                { v: q0 / dilu, fb: "Facteur de dilution appliqué dans le mauvais sens : $Q_r$ est multiplié, pas divisé : l’exposant du dénominateur est le plus grand.", erreur: "$Q_r$ non recalculé après l’opération" },
              ]) },
          ],
          correction: [
            { tex: LG(`${QRi}=\\dfrac{[\\mathrm{Al^{3+}}]^{2}}{[\\mathrm{Cu^{2+}}]^{3}}`, `=\\dfrac{(${exTex(t.cP)})^{2}}{(${exTex(t.cR)})^{3}}=${fq(q0)}`), r: "Avant la dilution, avec les concentrations de l’énoncé." },
            { tex: LG(`Q_r'=\\dfrac{(c_P/f)^2}{(c_R/f)^3}=f\\,Q_r`, `=${dilu}\\times ${fq(q0)}=${fq(rep)}`), r: `Chaque concentration est divisée par $f=${dilu}$ ; l’exposant du dénominateur est plus grand d’une unité : $Q_r$ est multiplié par $f$.` },
          ],
        };
      }
      /* ajout d’une espèce de la réaction de la leçon : un mélange initial, ou à l’équilibre */
      const NOMS = ["CH_3COOH", "C_6H_5COO^-", "CH_3COO^-", "C_6H_5COOH"];
      const t = tire(() => {
        const depart = choix === 0 ? "initial" : "equilibre";
        const n0 = [0, 0, 0, 0].map(() => h.pick([0.5, 1, 2]));
        const base = depart === "equilibre" ? etatDe(n0, 1) : n0;
        const i = h.int(0, 3), ajoute = h.pick([0.5, 1, 2, 4, 8]);
        const apres = base.map((v, j) => (j === i ? v + ajoute : v));
        return { depart, n0, base, i, ajoute, apres };
      }, (u) => {
        const q0 = qrDe(u.base), q1 = qrDe(u.apres), fin = etatDe(u.apres, 1);
        const change = (q0 < K) !== (q1 < K);
        if (u.depart === "initial" && ecart(q0, K) < SEUIL_DECADE) return false;
        if (ecart(q1, K) < SEUIL_DECADE) return false;
        if (Math.abs(q1 - q0) < 0.15 * q0 || Math.abs(q1 - K) < 0.15 * K) return false;
        return Math.max(u.apres[3], fin[3]) / 1 / 100 <= 1.5e-2 && (u.depart === "equilibre" ? true : change === (h.r() < 0.5));
      });
      const { depart, base, i, ajoute, apres, n0 } = t;
      const q0 = qrDe(base), q1 = qrDe(apres), sens = q1 < K ? 1 : 2;
      const reactifAjoute = i < 2;
      const avant = depart === "equilibre"
        ? `Un mélange, dans $100\\ \\text{mL}$, a atteint l’équilibre : $Q_r = K = ${num(sig(K, 2), 2)}$. Il contient alors $${num(base[0], 3)}$ mmol de $\\mathrm{CH_3COOH}$, $${num(base[1], 3)}$ mmol de $\\mathrm{C_6H_5COO^-}$, $${num(base[2], 3)}$ mmol de $\\mathrm{CH_3COO^-}$ et $${num(base[3], 3)}$ mmol de $\\mathrm{C_6H_5COOH}$.`
        : `Le mélange contient $${num(base[0], 2)}$ mmol de $\\mathrm{CH_3COOH}$, $${num(base[1], 2)}$ mmol de $\\mathrm{C_6H_5COO^-}$, $${num(base[2], 2)}$ mmol de $\\mathrm{CH_3COO^-}$ et $${num(base[3], 2)}$ mmol de $\\mathrm{C_6H_5COOH}$, dans $100\\ \\text{mL}$ ($K = ${num(sig(K, 2), 2)}$).`;
      const piegesQ = [
        { v: q0, fb: "$Q_r$ non recalculé après l’ajout : $Q_r$ dépend de la composition du mélange, il change dès qu’une quantité change.", erreur: "$Q_r$ non recalculé après l’opération" },
        { v: K, fb: "$Q_r$ pris pour $K$ : $K$ ne change pas, $Q_r$ si.", erreur: "$K$ censé suivre le mélange" },
      ];
      const optsSens = ["direct", "inverse", "aucun"].map((k) => {
        const nom = depart === "initial"
          ? (k === "direct" ? "le sens direct (1)" : k === "inverse" ? "le sens inverse (2)" : "aucun des deux")
          : k === "direct" ? "le sens direct (1) : $Q_r$ passe sous $K$" : k === "inverse" ? "le sens inverse (2) : $Q_r$ passe au-dessus de $K$" : "aucun sens : $Q_r$ reste égal à $K$";
        const ok = (k === "direct" && sens === 1) || (k === "inverse" && sens === 2);
        if (ok) return { t: nom, ok: true };
        if (k === "aucun") return { t: nom, fb: depart === "initial" ? "Après l’ajout, $Q_r$ n’est pas égal à $K$ : le système évolue." : "L’ajout a changé la composition donc $Q_r$ : il n’est plus égal à $K$, le système évolue.", erreur: "l’ajout « compense »" };
        return { t: nom, fb: reactifAjoute === (k === "direct") ? "Tu as peut-être pensé « l’espèce ajoutée est consommée » : ce n’est pas elle qui décide, compare $Q_r$ à $K$." : "Critère lu à l’envers : compare le nouveau $Q_r$ à $K$ pour trouver le sens.", erreur: reactifAjoute === (k === "direct") ? "l’espèce ajoutée imposerait le sens" : "critère lu à l’envers" };
      });
      return {
        enonce: `<p>La réaction étudiée est :</p>${eqD("CH_3COOH_{(aq)}+C_6H_5COO^-_{(aq)}", "CH_3COO^-_{(aq)}+C_6H_5COOH_{(aq)}")}<p>Le sens direct (1) est celui de gauche à droite. ${avant} On ajoute $${num(ajoute, 2)}$ mmol de $${m(NOMS[i])}$, ${reactifAjoute ? "un réactif" : "un produit"}, sans changer le volume.</p>`,
        questions: [
          { type: "nombre", sujet: "recalculer Q_r après un ajout", q: "Que vaut $Q_r$ juste après l’ajout (sans unité) ?", reponse: q1, tol: TOL, indice: "Remplace la quantité de l’espèce ajoutée dans l’expression de $Q_r$ et laisse les trois autres.", pieges: pieges(q1, TOL, piegesQ) },
          { type: "qcm", sujet: "le sens après l’ajout : le nouveau Q_r face à K", q: "Après l’ajout, le système évolue dans…", options: h.melange(optsSens) },
        ],
        correction: [
          { tex: LG(`${QRi}=\\dfrac{n(${m(NOMS[2])})\\,n(${m(NOMS[3])})}{n(${m(NOMS[0])})\\,n(${m(NOMS[1])})}`, `=\\dfrac{${num(apres[2], depart === "equilibre" ? 3 : 2)}\\times${num(apres[3], depart === "equilibre" ? 3 : 2)}}{${num(apres[0], depart === "equilibre" ? 3 : 2)}\\times${num(apres[1], depart === "equilibre" ? 3 : 2)}}=${num(q1, 3)}\\ ${sens === 1 ? "<" : ">"}\\ K`), r: "On recalcule avec les quantités après l’ajout, puis on compare à $K$." },
          { t: sens === 1 ? "Le sens direct (1) : $Q_r$ monte jusqu’à $K$." : "Le sens inverse (2) : $Q_r$ descend jusqu’à $K$." },
        ],
      };
    },
  },

  /* 6 : l’échelle des quotients */
  {
    id: "es-echelle",
    titre: "Lire un axe de quotients de réaction",
    niveau: 1,
    capacites: C2,
    erreurs: ["critère lu à l’envers", "le seuil pris égal à 1", "$Q_r$ censé ne pas s’arrêter", "à l’équilibre, plus rien ne réagit", "une seule des deux réactions continue", "« spontané » pris pour « rapide »", "le sens se prédit seulement en observant", "le sens fixé par l’écriture"],   // prérequis réinvestis, non déclarés : l’équilibre est dynamique ; le critère ne dit rien de la durée
    gen(h) {
      const t = tire(() => {
        const lK = h.pick([-3, -2, -1, 1, 2, 3]) + h.pick([0, 0.5]) * (h.r() < 0.5 ? 1 : -1);
        const lq = h.pick([-3, -2, -1, 0, 1, 2, 3]) + h.pick([0, 0.5, -0.5]);
        return { lK, lq };
      }, (u) => Math.abs(u.lK - u.lq) >= 0.7 && u.lq !== 0 && Math.abs(u.lK) <= 3.5 && Math.abs(u.lq) <= 3.5 && (h.r() < 0.5 || (u.lK > 0 && u.lq > 0 && u.lq < u.lK) || (u.lK < 0 && u.lq < 0 && u.lq > u.lK)));
      const { lK, lq } = t;
      const vers = lq < lK ? "la droite" : "la gauche";
      const contre = lq < lK ? "la gauche" : "la droite";
      const x = (v) => 60 + ((v + 4) / 8) * 420, W = 540, H = 150, yA = 92;
      const ticks = Array.from({ length: 9 }, (_, i) => i - 4).map((v) => `<line x1="${x(v).toFixed(1)}" y1="${yA - 6}" x2="${x(v).toFixed(1)}" y2="${yA + 7}" stroke="var(--color-text-secondary)" stroke-width="1.6"/>${v % 2 === 0 ? `<text x="${x(v).toFixed(1)}" y="${yA + 30}" text-anchor="middle" font-size="20" fill="var(--color-text-secondary)">${v === 0 ? "1" : `10<tspan dy="-7" font-size="14">${v < 0 ? "−" : ""}${Math.abs(v)}</tspan>`}</text>` : ""}`).join("");
      const figure = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Axe des quotients de réaction, une graduation par puissance de 10, avec la marque K et le point de Qr,i"><line x1="52" y1="${yA}" x2="${W - 36}" y2="${yA}" stroke="var(--color-text-primary)" stroke-width="2.4"/>${ticks}<line x1="${x(lK).toFixed(1)}" y1="${yA - 52}" x2="${x(lK).toFixed(1)}" y2="${yA + 4}" stroke="var(--color-text-primary)" stroke-width="2.6" stroke-dasharray="6 4"/><text x="${x(lK).toFixed(1)}" y="${yA - 60}" text-anchor="middle" font-size="22" font-weight="700" fill="var(--color-text-primary)">K</text><circle cx="${x(lq).toFixed(1)}" cy="${yA}" r="8" fill="var(--color-signal)"/><text x="${x(lq).toFixed(1)}" y="${yA - 20}" text-anchor="middle" font-size="22" font-weight="700" fill="var(--color-signal)">Q<tspan dy="5" font-size="15">r,i</tspan></text></svg>`;
      const Q = [
        { type: "qcm", sujet: "le point de Q_r se déplace vers K", q: "Au cours du temps, le point de $Q_r$ se déplace…", options: h.melange([
          { t: `vers ${vers}`, ok: true },
          { t: `vers ${contre}`, fb: "Critère lu à l’envers : $Q_r$ va toujours vers $K$, d’où qu’il parte.", erreur: "critère lu à l’envers" },
          { t: "vers la graduation 1, puis il s’y arrête", fb: "Seuil pris égal à 1 : $Q_r$ s’arrête sur $K$, pas sur 1.", erreur: "le seuil pris égal à 1" },
        ]) },
        { type: "qcm", sujet: "Q_r s’arrête sur K", q: "Où le point de $Q_r$ finit-il par s’arrêter ?", options: h.melange([
          { t: "sur la marque $K$", ok: true },
          { t: "sur la graduation 1", fb: "Seuil pris égal à 1 : à l’équilibre, $Q_r$ vaut $K$, pas 1.", erreur: "le seuil pris égal à 1" },
          { t: `au bout de l’axe, du côté ${vers === "la droite" ? "droit" : "gauche"}`, fb: "$Q_r$ ne part pas à l’infini : il s’arrête là où il vaut $K$.", erreur: "$Q_r$ censé ne pas s’arrêter" },
        ]) },
        { type: "qcm", sujet: "à Q_r = K, l’équilibre est dynamique", q: "Une fois l’équilibre chimique atteint, à l’échelle des molécules…", options: h.melange([
          { t: "les deux sens continuent, à la même vitesse", ok: true },
          { t: "plus aucune molécule ne réagit", fb: "À l’équilibre, des molécules réagissent encore, dans les deux sens : les quantités ne varient plus parce que les deux vitesses sont égales.", erreur: "à l’équilibre, plus rien ne réagit" },
          { t: "seul le sens direct (1) continue, plus lentement", fb: "Une seule des deux réactions supposée continuer : à l’équilibre, les deux ont lieu, à la même vitesse.", erreur: "une seule des deux réactions continue" },
        ]) },
        { type: "qcm", sujet: "le critère ne dit rien de la durée", q: "On applique le critère d’évolution spontanée. Que sait-on alors de la durée de la transformation ?", options: h.melange([
          { t: "elle reste inconnue : le critère donne seulement le sens", ok: true },
          { t: "elle dépend de $K$ : grand $K$, transformation rapide", fb: "$K$ ne parle pas de temps : une constante sans unité de temps ne fixe pas une durée.", erreur: "« spontané » pris pour « rapide »" },
          { t: "elle est presque nulle : l’évolution est spontanée", fb: "« Spontanée » dit un sens d’évolution, pas « tout de suite ».", erreur: "« spontané » pris pour « rapide »" },
        ]) },
        { type: "qcm", sujet: "le sens se prévoit avant de mélanger", q: "Comment prévoir le sens d’évolution d’un mélange ?", options: h.melange([
          { t: "en comparant $Q_{r,i}$ à $K$", ok: true },
          { t: "en laissant évoluer le mélange, puis en mesurant $Q_r$", fb: "Le critère permet de prévoir le sens sans rien observer : la comparaison de $Q_{r,i}$ à $K$ suffit.", erreur: "le sens se prédit seulement en observant" },
          { t: "en suivant l’écriture : de gauche à droite", fb: "Le sens direct (1) n’est qu’une convention d’écriture : le sens réel dépend de $Q_{r,i}$ face à $K$, il peut être le sens inverse (2).", erreur: "le sens fixé par l’écriture" },
        ]) },
      ];
      const pick = h.melange([0, 1, 2, 3, 4]).slice(0, 3);
      return {
        enonce: `<p>Une réaction a pour constante d’équilibre $K$. Pour un mélange donné, la figure place $K$ et la valeur $Q_{r,i}$ du quotient de réaction à l’état initial sur un axe où chaque graduation vaut dix fois la précédente.</p>`,
        figure,
        questions: pick.map((k) => Q[k]),
        correction: [
          { t: "Au cours du temps, $Q_r$ tend vers $K$ : le point se déplace vers la marque $K$ et s’y arrête, jamais sur la graduation 1 par défaut." },
          { t: "À $Q_r = K$, les deux sens continuent à la même vitesse (équilibre dynamique) ; le critère donne un sens, jamais une durée, et il permet de le prévoir avant d’observer." },
        ],
      };
    },
  },

  /* 7 : un sujet du bac */
  {
    id: "es-bac",
    titre: "Un sujet du bac : le sens d’évolution spontanée",
    niveau: 3,
    capacites: C12,
    erreurs: ["le sens lu sur $K$ seul", "le métal le plus réactif décide", "coefficients oubliés en exposants", "puissances mal simplifiées", "le seuil pris égal à 1", "critère lu à l’envers", "solide écrit dans $Q_r$", "$Q_r$ pris égal à $K$ à tout instant", "deux concentrations égales prises pour l’équilibre", "oxydé et réduit inversés", "quotient renversé"],
    gen(h) {
      const R = REDOX[h.pick(["z12", "z11", "a17"])];
      const imprime = h.int(0, 2) === 0;
      const cs = tire(() => {
        if (imprime) return R.id === "a17" ? { cR: 0.65, cP: 0.65 } : { cR: 1e-2, cP: 1e-2 };
        return { cR: h.pick([1e-3, 1e-2, 1e-1, 0.65, 1]), cP: h.pick([1e-3, 1e-2, 1e-1, 0.65, 1]) };
      }, (u) => {
        const q = qRedox(R, u.cR, u.cP);
        const un = R.nR === 1 && R.nP === 1;
        const fi = un ? [1 / q] : [1 / q, u.cP / u.cR, u.cP ** R.nP / u.cR ** R.nP, (u.cP / u.cR) ** 2];
        return q > 1e-12 && q < 1e12 && (imprime || ((un ? u.cR !== u.cP : true) && fi.every((v) => Math.abs(v - q) > 0.1 * q)));
      });
      const { cR, cP } = cs;
      const q = qRedox(R, cR, cP);
      // Les trois sujets ont K ≥ 10¹⁸ et les concentrations préparables donnent Q_r,i au plus vers 10⁹ : le sens est toujours
      // le sens direct (1). L’exercice reste borné à ces trois sujets (aucune donnée inventée) : pas de branche « sens inverse ».
      const sens = 1;
      const cTex = (c) => (c === 0.65 ? "6{,}5\\cdot10^{-1}" : sci(c, 1).replace("1{,}0\\times", "").replace(/^10/, "10"));
      const cAff = (c) => (c === 0.65 ? "6{,}5\\cdot10^{-1}" : c === 1 ? "1" : `10^{${Math.round(lg(c))}}`);
      const fautes = [];
      const pg = [];
      if (R.nR !== 1 || R.nP !== 1) {
        pg.push({ v: cP / cR, fb: "Coefficients oubliés : les nombres stœchiométriques passent en exposants.", erreur: "coefficients oubliés en exposants" });
        pg.push({ v: cP ** R.nP / cR ** R.nP, fb: `Puissances mal simplifiées : $(${cAff(cP)})^{${R.nP}}/(${cAff(cR)})^{${R.nR}}$ ne vaut pas $(${cAff(cP)})^{${R.nP}}/(${cAff(cR)})^{${R.nP}}$ : les exposants ne sont pas égaux.`, erreur: "puissances mal simplifiées" });
      }
      pg.push({ v: 1 / q, fb: "Quotient renversé : les produits dissous sont au numérateur.", erreur: "quotient renversé" });
      void fautes;
      const bonne = `${QRi}=${QR(R, { indice: "_i" })}`;
      const opts = [{ t: `$${bonne}$`, ok: true }, { t: `$${QRi}=${QR(R, { indice: "_i", inv: true })}$`, fb: "Quotient renversé : les produits dissous sont au numérateur.", erreur: "quotient renversé" }];
      if (R.nR !== 1 || R.nP !== 1) opts.push({ t: `$${QRi}=${QR(R, { indice: "_i", sansExp: true })}$`, fb: "Coefficients oubliés : ils passent en exposants.", erreur: "coefficients oubliés en exposants" });
      else opts.push({ t: `$${QRi}=${QR(R, { indice: "_i", sol: true })}$`, fb: "Solides écrits dans $Q_r$ : un métal n’a pas de concentration.", erreur: "solide écrit dans $Q_r$" });
      const kOK = q === 1 || Math.abs(q - 1) < 1e-9;
      const optsSens = [
        { t: "le sens direct (1)", ok: true },
        { t: "le sens inverse (2)", ok: false, fb: q > 1 ? "Seuil pris égal à 1 : $Q_{r,i}$ est au-dessus de 1, mais le seuil est $K$." : "Critère lu à l’envers : compare $Q_{r,i}$ à $K$.", erreur: q > 1 ? "le seuil pris égal à 1" : "critère lu à l’envers" },
        { t: "aucun des deux", fb: kOK ? "$Q_{r,i} = 1$ n’est pas l’équilibre : l’équilibre, c’est $Q_{r,i} = K$." : (cR === cP ? "Deux concentrations égales ne font pas un équilibre : compare $Q_{r,i}$ à $K$." : "Compare $Q_{r,i}$ à $K$ : ils sont très différents, le système évolue."), erreur: kOK ? "le seuil pris égal à 1" : cR === cP ? "deux concentrations égales prises pour l’équilibre" : "$Q_r$ pris égal à $K$ à tout instant" },
      ].map((o) => (o.ok ? { t: o.t, ok: true } : { t: o.t, fb: o.fb, erreur: o.erreur }));
      const kTex = R.kTex;
      return {
        enonce: `<p>${imprime ? "Bac PC" : "D’après le bac PC"} ${R.sujet.replace(" N", ", session normale").replace(" R", ", session de rattrapage")} (sujet de la filière PC)${imprime ? "" : " : concentrations modifiées"}. La transformation étudiée dans la pile a pour équation :</p>${eqD(R.g, R.d)}<p>Le sens direct (1) est celui de gauche à droite. La constante d’équilibre est $K = ${kTex}$. À l’état initial, $${br(R.R)}_i = ${cAff(cR)}\\ \\text{mol}\\cdot\\text{L}^{-1}$ et $${br(R.P)}_i = ${cAff(cP)}\\ \\text{mol}\\cdot\\text{L}^{-1}$. Seule la question du sens d’évolution est posée ici ; la suite du sujet relève du chapitre des piles.</p>`,
        questions: [
          { type: "qcm", sujet: "le premier geste : écrire Q_r,i", q: "Pour préciser le sens d’évolution spontanée, quel est le premier geste ?", options: h.melange([
            { t: "écrire $Q_{r,i}$ à l’état initial", ok: true },
            { t: "comparer directement $K$ à 1", fb: "$K$ seul ne dit pas le sens : il faut le comparer à $Q_{r,i}$.", erreur: "le sens lu sur $K$ seul" },
            { t: "chercher le métal le plus réactif", fb: "Un métal « plus réactif » ne décide pas seul : le sens se calcule avec $Q_{r,i}$ et $K$.", erreur: "le métal le plus réactif décide" },
          ]) },
          { type: "qcm", sujet: "écrire Q_r,i avec les exposants et sans les solides", q: "Quelle est l’expression de $Q_{r,i}$ ?", options: h.melange(opts) },
          { type: "nombre", sujet: "calculer Q_r,i avec des puissances", q: "Calcule la valeur de $Q_{r,i}$ (sans unité).", reponse: q, tol: TOL, indice: "Écris les puissances avant de simplifier.", pieges: pieges(q, TOL, pg) },
          { type: "qcm", sujet: "le sens : Q_r,i face à K", q: "Quel est le sens d’évolution spontanée ?", options: h.melange(optsSens) },
          { type: "qcm", sujet: "oxydé, réduit : qui cède des électrons", q: `Dans ce sens, que devient le métal $\\mathrm{${R.metal}}$ ?`, options: h.melange([
            { t: `il cède ${R.cede} électrons : il est oxydé`, ok: true },
            { t: `il cède ${R.cede} électrons : il est réduit`, fb: "Oxydé et réduit inversés : l’espèce qui cède des électrons est oxydée.", erreur: "oxydé et réduit inversés" },
            { t: `il capte ${R.cede} électrons : il est réduit`, fb: "Sens du transfert inversé : le métal devient un ion positif, il a perdu des électrons.", erreur: "oxydé et réduit inversés" },
          ]) },
        ],
        correction: [
          { tex: bonne, r: "On écrit $Q_{r,i}$ à l’état initial : les solides n’y figurent pas et les coefficients passent en exposants." },
          { tex: `${QRi}=${num(q, 3)}\\ <\\ K=${kTex}`, r: "On compare à $K$, jamais à 1, et on conclut." },
          { t: `Sens direct (1) : le métal $\\mathrm{${R.metal}}$ est consommé, il cède ses électrons.` },
          { t: "Les trois sujets ont une constante $K$ énorme ($K \\geq 10^{18}$) : avec des concentrations préparables, $Q_{r,i}$ reste très au-dessous de $K$, et le sens est ici toujours le sens direct (1)." },
        ],
      };
    },
  },
];

/* ---------- questions partagées (sens et temps) ---------- */
function sensQ(h, sens, q, Kk, redonne, tige = "Dans quel sens le système évolue-t-il ?") {
  const ET = {
    1: "le sens direct (1)", 2: "le sens inverse (2)", 0: "aucun des deux",
  };
  const autre = sens === 1 ? 2 : 1;
  const lecture = q > 1 ? "Seuil pris égal à 1 : $Q_{r,i}$ est au-dessus de 1, mais le seuil est $K$." : "Seuil pris égal à 1 : $Q_{r,i}$ est au-dessous de 1, mais le seuil est $K$.";
  const faux = [];
  const fautSeuil = (q > 1) === (sens === 1);
  void redonne;
  [1, 2, 0].forEach((s) => {
    if (s === sens) return;
    if (s === 0) { faux.push({ t: ET[0], fb: "Quand $Q_{r,i} \\neq K$, le système évolue : $Q_r$ ne peut pas rester où il est.", erreur: "$Q_r$ pris égal à $K$ à tout instant" }); return; }
    const seuil = (s === 1 && q < 1) || (s === 2 && q > 1);
    faux.push({ t: ET[s], fb: sens === 0 ? "$Q_{r,i} = K$ : le système est déjà à l’équilibre, il n’évolue dans aucun sens." : seuil ? lecture : "Critère lu à l’envers : $Q_r$ va vers $K$, compare $Q_{r,i}$ à $K$.", erreur: sens === 0 ? "évolution prévue alors que $Q_{r,i}=K$" : seuil ? "le seuil pris égal à 1" : "critère lu à l’envers" });
  });
  void autre; void fautSeuil;
  return {
    type: "qcm", sujet: "le sens d’évolution : Q_r,i face à K", q: tige,
    options: h.melange([{ t: ET[sens], ok: true }, ...faux]),
  };
}
function tempsQ(h, sens, egal) {
  const ok = egal ? "reste égal à $K$" : sens === 1 ? "augmente jusqu’à $K$" : "diminue jusqu’à $K$";
  const o = [
    { t: ok, ok: true },
  ];
  if (!egal) {
    o.push({ t: sens === 1 ? "diminue jusqu’à $K$" : "augmente jusqu’à $K$", fb: "Critère lu à l’envers : $Q_r$ va toujours vers $K$, d’où qu’il parte.", erreur: "critère lu à l’envers" });
    o.push({ t: "reste égal à $K$ tout du long", fb: "$Q_r$ pris égal à $K$ à tout instant : $Q_r$ ne vaut $K$ qu’à l’équilibre.", erreur: "$Q_r$ pris égal à $K$ à tout instant" });
  } else {
    o.push({ t: "augmente jusqu’à $K$", fb: "Il vaut déjà $K$ : le système est à l’équilibre, $Q_r$ ne bouge plus.", erreur: "évolution prévue alors que $Q_{r,i}=K$" });
    o.push({ t: "diminue jusqu’à $K$", fb: "Il vaut déjà $K$ : le système est à l’équilibre, $Q_r$ ne bouge plus.", erreur: "évolution prévue alors que $Q_{r,i}=K$" });
  }
  o.push({ t: "tend vers 1", fb: "Seuil pris égal à 1 : $Q_r$ tend vers $K$, pas vers 1.", erreur: "$Q_r$ censé tendre vers 1" });
  return { type: "qcm", sujet: "Q_r tend vers K au cours du temps", q: "Au cours du temps, $Q_r$…", options: h.melange(o) };
}
