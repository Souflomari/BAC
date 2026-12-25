// @ts-nocheck
/**
 * Exercices générés de la leçon « Estérification et hydrolyse » (`esterification`).
 * Format : voir `modele.js`. Chaque réponse est calculée ici depuis `esterification-outils.js`. Plan : docs/refonte/specs/esterification.md §7.
 * Tolérance 2 % sur un calcul, 12 % sur une lecture ; un leurre à moins de 2 % de la réponse est rejeté.
 */
import { frTex, fr } from "./nombre.js";
import { K, xEq, xModele } from "../esterification-outils.js";

/* capacités : « reconnaître les groupes » (1) à « composition » (8) ; la SVT numérote autrement après la 5ᵉ */
const SVT = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 9 };
const CAP = (...n) => n.flatMap((k) => [`pc-pc 2.4.1.${k}`, `pc-sm 2.4.1.${k}`, `pc-svt 2.4.8.${SVT[k]}`]);
const KC = ["pc-pc 2.2.2.4", "pc-sm 2.2.2.4", "pc-svt 2.4.8.6"];
const RDT = ["pc-pc 2.4.2.6", "pc-sm 2.4.2.6", "pc-svt 2.4.9.6"];

const ACIDES = [["méthan", "H–CO–OH", "H–CO–O–"], ["éthan", "CH₃–CO–OH", "CH₃–CO–O–"], ["propan", "CH₃–CH₂–CO–OH", "CH₃–CH₂–CO–O–"], ["butan", "CH₃–CH₂–CH₂–CO–OH", "CH₃–CH₂–CH₂–CO–O–"]];
const ALCOOLS = [["méthanol", "méthyle", "CH₃–OH", "CH₃"], ["éthanol", "éthyle", "CH₃–CH₂–OH", "CH₂–CH₃"], ["propan-1-ol", "propyle", "CH₃–CH₂–CH₂–OH", "CH₂–CH₂–CH₃"], ["butan-1-ol", "butyle", "CH₃–CH₂–CH₂–CH₂–OH", "CH₂–CH₂–CH₂–CH₃"]];
const acide = (i) => ({ nom: `l’acide ${ACIDES[i - 1][0]}oïque`, f: ACIDES[i - 1][1] });
const alcool = (j) => ({ nom: `le ${ALCOOLS[j - 1][0]}`, f: ALCOOLS[j - 1][2] });
const ester = (i, j) => ({ nom: `${ACIDES[i - 1][0]}oate de ${ALCOOLS[j - 1][1]}`, f: ACIDES[i - 1][2] + ALCOOLS[j - 1][3] });
/** un couple (i carbones d'acide, j d'alcool), i + j ≤ 5 et i ≠ j pour que l'échange se voie */
function couple(h) {
  let i, j;
  do { i = h.int(1, 4); j = h.int(1, 4); } while (i + j > 5 || i === j);
  return [i, j];
}
const opt = (h, bonne, autres) => h.melange([{ t: bonne.t, ok: true, fb: bonne.fb }, ...autres]);
/** des pièges distincts de la réponse et entre eux */
function pieges(rep, tol, liste) {
  const seuil = Math.abs(rep) * tol.rel;
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v) || Math.abs(p.v - rep) <= Math.max(2 * seuil, 0.02 * Math.abs(rep))) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= 0.02 * Math.abs(q.v))) continue;
    garde.push(p);
  }
  return garde;
}
const T2 = { rel: 0.02 };
const tex = (x, d = 2) => frTex(x, d);

/** une courbe n(ester) en fonction du temps (modèle), quadrillée pour la lecture */
function courbe(a, k, tmax, ymax) {
  const W = 520, H = 320, x0 = 56, y0 = 270;
  const X = (t) => x0 + (t / tmax) * (W - x0 - 20), Y = (n) => y0 - (n / ymax) * (y0 - 30);
  let g = "";
  for (let t = 0; t <= tmax; t++) g += `<path d="M${X(t).toFixed(1)} ${y0}V30" stroke="currentColor" stroke-opacity="${t % 5 ? 0.12 : 0.35}" fill="none"/>`;
  for (let i = 0; i <= 12; i++) { const n = (ymax * i) / 12; g += `<path d="M${x0} ${Y(n).toFixed(1)}H${W - 20}" stroke="currentColor" stroke-opacity="${i % 2 ? 0.12 : 0.3}" fill="none"/>`; }
  for (let i = 0; i <= 6; i++) { const t = (tmax * i) / 6; g += `<text x="${X(t).toFixed(1)}" y="${y0 + 22}" font-size="17" text-anchor="middle" fill="currentColor">${fr(t, 0)}</text>`; }
  for (let i = 0; i <= 3; i++) { const n = (ymax * i) / 3; g += `<text x="${x0 - 6}" y="${(Y(n) + 6).toFixed(1)}" font-size="17" text-anchor="end" fill="currentColor">${fr(n, 1)}</text>`; }
  let d = "";
  for (let i = 0; i <= 160; i++) { const t = (tmax * i) / 160; d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(a(t)).toFixed(1); }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Quantité d’ester au cours du temps" style="max-width:100%;height:auto">${g}<path d="M${x0} 30V${y0}H${W - 20}" stroke="currentColor" stroke-width="2" fill="none"/><path d="${d}" stroke="currentColor" stroke-width="3.5" fill="none"/><text x="${x0 - 46}" y="20" font-size="17" fill="currentColor">ester (mol)</text><text x="${W - 20}" y="${y0 + 46}" font-size="17" text-anchor="end" fill="currentColor">t (jours)</text></svg>`;
}

export const EXERCICES = [
  {
    id: "est-groupes",
    titre: "Reconnaître les familles",
    niveau: 1,
    capacites: CAP(1),
    erreurs: ["acide pris pour un ester", "anhydride pris pour un ester", "alcool pris pour un acide", "ester pris pour un acide"],
    gen(h) {
      const n = h.int(1, 3);
      const ac = acide(n + 1), al = alcool(n + 1), es = ester(n, 1);
      const anhydride = n === 1 ? "CH₃–CO–O–CO–CH₃" : n === 2 ? "CH₃–CH₂–CO–O–CO–CH₂–CH₃" : "CH₃–CH₂–CH₂–CO–O–CO–CH₂–CH₂–CH₃";
      const especes = [
        { nom: "un ester", f: es.f }, { nom: "un acide carboxylique", f: ac.f }, { nom: "un alcool", f: al.f }, { nom: "un anhydride d’acide", f: anhydride },
      ];
      const cible = h.pick(especes);
      const fbs = {
        "un ester": ["Un ester a un groupe –CO–O– entre deux chaînes.", "ester pris pour un acide"],
        "un acide carboxylique": ["Un acide porte le groupe –CO–OH : l’oxygène a un H.", "acide pris pour un ester"],
        "un alcool": ["Un alcool porte –OH sans CO sur le même carbone.", "alcool pris pour un acide"],
        "un anhydride d’acide": ["Un anhydride a deux groupes CO autour d’un même O.", "anhydride pris pour un ester"],
      };
      return {
        enonce: `On considère la molécule <b>${cible.f}</b>.`,
        questions: [{ type: "qcm", q: "À quelle famille appartient-elle ?", options: h.melange(especes.map((e) => (e === cible ? { t: e.nom, ok: true } : { t: e.nom, fb: fbs[e.nom][0], erreur: fbs[e.nom][1] }))) }],
        correction: [{ t: `${cible.f} est ${cible.nom} : on regarde ce qui entoure l’oxygène et le groupe CO.` }],
      };
    },
  },
  {
    id: "est-nommer",
    titre: "Nommer un ester",
    niveau: 1,
    capacites: CAP(4),
    erreurs: ["les deux parties du nom échangées", "le carbone du CO oublié"],
    gen(h) {
      const [i, j] = couple(h);
      const e = ester(i, j), inv = ester(j, i);
      const autreNom = i >= 2 ? ester(i - 1, j).nom : ester(i + 1, j).nom;
      const sens = h.int(0, 1);
      if (sens === 0) {
        return {
          enonce: `Voici un ester : <b>${e.f}</b>.`,
          questions: [{ type: "qcm", q: "Quel est son nom ?", options: opt(h, { t: e.nom }, [
            { t: inv.nom, fb: "Les deux parties sont échangées : la partie qui porte CO vient de l’acide et se termine en -oate.", erreur: "les deux parties du nom échangées" },
            { t: autreNom, fb: "Compte tous les carbones du côté acide, celui du CO compris.", erreur: "le carbone du CO oublié" }]) }],
          correction: [{ t: `Côté CO : ${i} carbone${i > 1 ? "s" : ""}, donc ${ACIDES[i - 1][0]}oate. Côté O : ${j}, donc de ${ALCOOLS[j - 1][1]}.` }],
        };
      }
      return {
        enonce: `On cherche la formule du <b>${e.nom}</b>.`,
        questions: [{ type: "qcm", q: "Laquelle est la bonne ?", options: opt(h, { t: e.f }, [
          { t: inv.f, fb: "Les deux chaînes sont échangées : le mot en -oate désigne le côté du CO.", erreur: "les deux parties du nom échangées" },
          { t: ester(i >= 2 ? i - 1 : i + 1, j).f, fb: "Le carbone du CO fait partie de la chaîne de l’acide.", erreur: "le carbone du CO oublié" }]) }],
        correction: [{ t: `Le mot en -oate donne le côté CO (${i} carbone${i > 1 ? "s" : ""}), le mot en -yle le côté O (${j}).` }],
      };
    },
  },
  {
    id: "est-equation",
    titre: "Écrire l’équation",
    niveau: 2,
    capacites: CAP(2, 3),
    erreurs: ["les deux parties du nom échangées", "acide et alcool mal identifiés", "l’eau oubliée dans l’équation"],
    gen(h) {
      const [i, j] = couple(h);
      const e = ester(i, j), a = acide(i), b = alcool(j);
      if (h.int(0, 1) === 0) {
        return {
          enonce: `On fait réagir ${a.nom} (${a.f}) avec ${b.nom} (${b.f}).`,
          questions: [{ type: "qcm", q: "Que se forme-t-il ?", options: opt(h, { t: `${e.f} + H₂O` }, [
            { t: `${ester(j, i).f} + H₂O`, fb: "La chaîne de l’acide reste sur le CO ; celle de l’alcool reste sur le O.", erreur: "les deux parties du nom échangées" },
            { t: `${e.f} + H₂`, fb: "L’acide perd OH et l’alcool perd H : cela fait une molécule d’eau.", erreur: "l’eau oubliée dans l’équation" }]) }],
          correction: [{ t: `${a.f} + ${b.f} ⇄ ${e.f} + H₂O` }],
        };
      }
      return {
        enonce: `On hydrolyse l’ester <b>${e.f}</b>.`,
        questions: [{ type: "qcm", q: "Quels composés obtient-on ?", options: opt(h, { t: `${a.f} + ${b.f}` }, [
          { t: `${acide(j).f} + ${alcool(i).f}`, fb: "Le carbone du CO reste avec le côté acide : ne déplace aucun carbone.", erreur: "les deux parties du nom échangées" },
          { t: `${a.f} + H₂O`, fb: "L’hydrolyse redonne les deux composés de départ : un acide et un alcool.", erreur: "acide et alcool mal identifiés" }]) }],
        correction: [{ t: `On coupe entre CO et O, puis on rend OH au côté acide et H au côté alcool : ${a.f} et ${b.f}.` }],
      };
    },
  },
  {
    id: "est-k",
    titre: "Constante K et composition",
    niveau: 2,
    capacites: [...KC, ...CAP(8)],
    erreurs: ["racine carrée oubliée", "avancement final pris égal au maximal", "l’eau absente du quotient", "quotient renversé"],
    gen(h) {
      const cas = h.int(0, 2);
      if (cas === 0) {
        const n0 = h.dec(0.05, 1.0, 2), xf = Number((n0 * h.dec(0.6, 0.72, 3)).toFixed(3));
        const r = (xf * xf) / ((n0 - xf) * (n0 - xf));
        return {
          enonce: `On mélange ${fr(n0, 2)} mol d’acide éthanoïque et ${fr(n0, 2)} mol d’éthanol. À l’équilibre, il s’est formé ${fr(xf, 3)} mol d’ester.`,
          questions: [{ type: "nombre", q: "Calcule la constante d’équilibre K.", reponse: r, tol: T2, pieges: pieges(r, T2, [
            { v: xf / (n0 - xf), fb: "Il manque les carrés : deux produits en haut, deux réactifs en bas.", erreur: "racine carrée oubliée" },
            { v: xf / ((n0 - xf) * (n0 - xf)), fb: "L’eau est un produit : elle figure au numérateur, comme l’ester.", erreur: "l’eau absente du quotient" },
            { v: 1 / r, fb: "Les produits vont en haut du quotient.", erreur: "quotient renversé" }]) }],
          correction: [{ tex: `K=\\dfrac{x^2}{(n_0-x)^2}=\\left(\\dfrac{${tex(xf, 3)}}{${tex(n0 - xf, 3)}}\\right)^2\\approx ${tex(r, 2)}`, r: "Ester et eau : x chacun ; acide et alcool : n0 − x chacun." }],
        };
      }
      if (cas === 1) {
        const n0 = h.dec(0.1, 2.0, 2), xf = xEq(n0, n0);
        return {
          enonce: `On mélange ${fr(n0, 2)} mol d’acide et ${fr(n0, 2)} mol d’alcool. La constante d’équilibre vaut K = ${fr(K, 1)}.`,
          questions: [{ type: "nombre", q: "Combien de moles d’ester y a-t-il à l’équilibre ?", reponse: xf, tol: T2, unite: "mol", pieges: pieges(xf, T2, [
            { v: (n0 * K) / (1 + K), fb: "K est le carré de x/(n0 − x) : prends d’abord la racine carrée.", erreur: "racine carrée oubliée" },
            { v: n0, fb: "Toute la matière aurait réagi : la réaction est limitée.", erreur: "avancement final pris égal au maximal" }]) }],
          correction: [{ tex: `\\dfrac{x}{n_0-x}=\\sqrt{K}=2\\Rightarrow x=\\dfrac{2}{3}\\,n_0\\approx ${tex(xf, 2)}\\ \\text{mol}`, r: "La racine du quotient." }],
        };
      }
      const nE = h.dec(0.05, 0.2, 2), nW = Number((nE * h.int(10, 20)).toFixed(2)), ks = 0.26;
      const x = (() => { let lo = 0, hi = nE; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if ((m * m) / ((nE - m) * (nW - m)) < ks) lo = m; else hi = m; } return (lo + hi) / 2; })();
      const xf = Number(x.toFixed(3));
      const r = (xf * xf) / ((nE - xf) * (nW - xf));
      return {
        enonce: `On hydrolyse ${fr(nE, 2)} mol d’ester dans ${fr(nW, 2)} mol d’eau. À l’équilibre, ${fr(xf, 3)} mol d’ester ont réagi.`,
        questions: [{ type: "nombre", q: "Calcule la constante d’équilibre K de cette hydrolyse.", reponse: r, tol: { rel: 0.03 }, pieges: pieges(r, { rel: 0.03 }, [
          { v: (xf * xf) / ((nE - xf) * nW), fb: "L’eau restante vaut n(eau) moins x, pas la quantité de départ.", erreur: "avancement final pris égal au maximal" },
          { v: 1 / r, fb: "Ici les produits sont l’acide et l’alcool : ils vont en haut.", erreur: "quotient renversé" },
          { v: xf / ((nE - xf) * (nW - xf)), fb: "Il se forme deux produits : acide et alcool, x mol chacun.", erreur: "l’eau absente du quotient" }]) }],
        correction: [{ tex: `K=\\dfrac{x^2}{(n_{e}-x)(n_{w}-x)}\\approx ${tex(r, 3)}`, r: "L’eau, ici un réactif, figure dans le quotient." }],
      };
    },
  },
  {
    id: "est-exces",
    titre: "Un réactif en excès",
    niveau: 3,
    capacites: [...CAP(7, 8), ...KC],
    erreurs: ["excès sans effet", "quantité restante mal comptée", "racine impossible gardée"],
    gen(h) {
      const a = h.dec(0.1, 1.0, 2), r = h.pick([1.5, 2, 3, 4]), b = Number((a * r).toFixed(2)), x = xEq(a, b);
      const x2 = (() => { const A = 1 - 1 / K, B = -(a + b), C = a * b; return (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A); })();
      return {
        enonce: `On mélange ${fr(a, 2)} mol d’acide et ${fr(b, 2)} mol d’alcool. La constante d’équilibre vaut K = ${fr(K, 1)}.`,
        questions: [{ type: "nombre", q: "Calcule l’avancement à l’équilibre x (en mol).", reponse: x, tol: T2, unite: "mol", indice: "Écris K avec x, puis résous l’équation du second degré. Une des racines est impossible.", pieges: pieges(x, T2, [
          { v: (2 / 3) * a, fb: "Cette valeur ne tient pas compte de l’excès : avec plus d’alcool, l’équilibre avance davantage.", erreur: "excès sans effet" },
          { v: x2, fb: "Cette racine dépasse la quantité d’acide : elle est impossible.", erreur: "racine impossible gardée" },
          { v: a, fb: "La réaction reste limitée : tout l’acide ne disparaît pas.", erreur: "quantité restante mal comptée" }]) }],
        correction: [{ tex: `\\dfrac{x^2}{(${tex(a, 2)}-x)(${tex(b, 2)}-x)}=${tex(K, 1)}`, r: "Le quotient à l’équilibre." }, { tex: `x\\approx ${tex(x, 3)}\\ \\text{mol}`, r: "La racine inférieure à la quantité d’acide." }],
      };
    },
  },
  {
    id: "est-ajout",
    titre: "Ajouter un réactif à l’équilibre",
    niveau: 3,
    capacites: [...CAP(7, 8), ...KC],
    erreurs: ["quotient de réaction confondu avec K", "quantité restante mal comptée", "rendement sur le réactif en excès", "sens contraire"],
    gen(h) {
      const n0 = h.pick([0.3, 0.6, 0.9, 1.2, 1.5]), f = h.int(1, 10) / 10;
      const aj = Number((n0 * f).toFixed(3));
      const x0 = xEq(n0, n0), reste = n0 - x0;
      const q = (x0 * x0) / (reste * (reste + aj));
      const x1 = xEq(n0 + aj, n0);
      const r1 = (100 * x1) / n0;
      return {
        enonce: `Un mélange équimolaire d’acide et d’alcool (${fr(n0, 2)} mol de chaque) est à l’équilibre, avec K = ${fr(K, 1)}. On ajoute ${fr(aj, 2)} mol d’acide.`,
        questions: [
          { type: "nombre", q: "Que vaut le quotient de réaction juste après l’ajout ?", reponse: q, tol: T2, pieges: pieges(q, T2, [
            { v: K, fb: "K est la valeur à l’équilibre ; juste après l’ajout, le mélange n’y est plus.", erreur: "quotient de réaction confondu avec K" },
            { v: (x0 * x0) / (reste * aj), fb: "Tu as oublié l’acide déjà présent : ajoute-le à celui qu’on verse.", erreur: "quantité restante mal comptée" }]) },
          { type: "qcm", q: "Dans quel sens le système évolue-t-il ?", options: opt(h, { t: "le sens direct" }, [
            { t: "le sens inverse", fb: "Le quotient est passé sous K : il doit remonter, en formant de l’ester.", erreur: "sens contraire" },
            { t: "aucun des deux", fb: "Juste après l’ajout, le quotient n’est plus égal à K.", erreur: "quotient de réaction confondu avec K" }]) },
          { type: "nombre", q: "Calcule le nouveau rendement de la transformation, en %.", reponse: r1, tol: T2, unite: "%", pieges: pieges(r1, T2, [
            { v: (100 * x1) / (n0 + aj), fb: "Tu as divisé par la quantité d’acide, qui est maintenant en excès. Le limitant est l’alcool.", erreur: "rendement sur le réactif en excès" },
            { v: (100 * x0) / n0, fb: "Le rendement d’avant ne reste pas : la réaction a avancé.", erreur: "quotient de réaction confondu avec K" }]) },
        ],
        correction: [{ tex: `\\dfrac{x^2}{(${tex(n0 + aj, 2)}-x)(${tex(n0, 2)}-x)}=${tex(K, 1)}\\Rightarrow x\\approx ${tex(x1, 3)}`, r: "La nouvelle quantité d’ester." }, { tex: `r=\\dfrac{x}{${tex(n0, 2)}}\\approx ${tex(r1, 1)}\\ \\%`, r: "Le réactif limitant est l’alcool." }],
      };
    },
  },
  {
    id: "est-rendement",
    titre: "Calculer un rendement",
    niveau: 2,
    capacites: [...RDT, ...CAP(8)],
    erreurs: ["rendement sur le réactif en excès", "rapport de masses", "rendement sur le total"],
    gen(h) {
      const MA = 60, MB = 46, rho = 0.79, ME = 88;
      const mA = h.dec(6, 30, 1), VB = h.dec(8, 40, 1);
      const nA = mA / MA, nB = (rho * VB) / MB;
      const lim = Math.min(nA, nB), autre = Math.max(nA, nB);
      const r = h.dec(0.15, 0.9, 3);
      const mE = Number((lim * r * ME).toFixed(2));
      const R = (100 * mE) / ME / lim;
      return {
        enonce: `On fait réagir ${fr(mA, 1)} g d’acide éthanoïque avec ${fr(VB, 1)} mL d’éthanol (ρ = ${fr(rho, 2)} g·mL⁻¹). On obtient ${fr(mE, 2)} g d’éthanoate d’éthyle. M(acide) = ${MA} g·mol⁻¹, M(éthanol) = ${MB} g·mol⁻¹, M(ester) = ${ME} g·mol⁻¹.`,
        questions: [{ type: "nombre", q: "Calcule le rendement r de la synthèse, en %.", reponse: R, tol: T2, unite: "%", indice: "Calcule les deux quantités de départ, puis trouve le réactif limitant.", pieges: pieges(R, T2, [
          { v: (100 * mE) / ME / autre, fb: "Tu as divisé par le réactif en excès. Le limitant décide de la quantité maximale.", erreur: "rendement sur le réactif en excès" },
          { v: (100 * mE) / ME / (nA + nB), fb: "On ne divise pas par la somme des réactifs.", erreur: "rendement sur le total" },
          { v: (100 * mE) / mA, fb: "Un rendement compare des quantités de matière, pas des masses.", erreur: "rapport de masses" }]) }],
        correction: [{ tex: `n_A=${tex(nA, 3)}\\quad n_B=\\dfrac{\\rho V}{M}=${tex(nB, 3)}\\ \\text{mol}`, r: "Le limitant est le plus petit." }, { tex: `r=\\dfrac{${tex(mE / ME, 3)}}{${tex(lim, 3)}}\\approx ${tex(R, 1)}\\ \\%`, r: "Ester obtenu sur ester maximal." }],
      };
    },
  },
  {
    id: "est-dosage",
    titre: "Suivre par dosage",
    niveau: 2,
    capacites: CAP(8, 7),
    erreurs: ["acide restant pris pour l’avancement", "millilitres non convertis"],
    gen(h) {
      const n0 = h.dec(0.05, 0.1, 3), cb = h.pick([0.5, 1.0, 2.0]);
      const frac = h.dec(0.25, 0.75, 3);
      const nr = n0 * (1 - frac);
      const VE = Number(((nr / cb) * 1000).toFixed(1));
      const n = (cb * VE) / 1000, x = n0 - n;
      return {
        enonce: `On mélange ${fr(n0, 3)} mol d’acide et autant d’alcool, sans catalyseur. Quand l’équilibre est atteint, on dose tout l’acide restant par une solution de soude de concentration ${fr(cb, 1)} mol·L⁻¹ : il faut ${fr(VE, 1)} mL pour l’équivalence.`,
        questions: [
          { type: "nombre", q: "Quelle quantité d’acide reste-t-il, en mol ?", reponse: n, tol: T2, unite: "mol", pieges: pieges(n, T2, [{ v: cb * VE, fb: "Convertis le volume en litres.", erreur: "millilitres non convertis" }]) },
          { type: "nombre", q: "Quel est l’avancement à l’équilibre, en mol ?", reponse: x, tol: T2, unite: "mol", pieges: pieges(x, T2, [{ v: n, fb: "C’est l’acide qui reste ; l’avancement est ce qui a disparu.", erreur: "acide restant pris pour l’avancement" }]) },
        ],
        correction: [{ tex: `n_{restant}=C_B V_E=${tex(n, 4)}\\ \\text{mol}`, r: "À l’équivalence, soude et acide en quantités égales." }, { tex: `x_f=n_0-n=${tex(x, 4)}\\ \\text{mol}`, r: "L’avancement." }],
      };
    },
  },
  {
    id: "est-leviers",
    titre: "Choisir le bon geste",
    niveau: 1,
    capacites: CAP(5, 6, 7),
    erreurs: ["catalyseur qui donne plus d’ester", "chaleur qui donne plus d’ester", "vitesse et quantité finale confondues", "équilibre vu comme un arrêt"],
    gen(h) {
      const cas = h.int(0, 4);
      if (cas <= 3) {
        const gestes = [
          { txt: "On ajoute de l’acide sulfurique au mélange d’estérification.", duree: true, palier: false },
          { txt: "On chauffe le mélange d’estérification (K ne varie presque pas).", duree: true, palier: false },
          { txt: "On met un réactif en excès au départ.", duree: false, palier: true },
          { txt: "On enlève l’eau à mesure qu’elle se forme.", duree: false, palier: true },
        ];
        const g = gestes[cas];
        const tot = g.palier ? "La quantité finale d’ester augmente." : "La quantité finale d’ester ne change pas.";
        const nonTot = g.palier ? "La quantité finale d’ester ne change pas." : "La quantité finale d’ester augmente.";
        const errC = cas === 0 ? "catalyseur qui donne plus d’ester" : cas === 1 ? "chaleur qui donne plus d’ester" : "vitesse et quantité finale confondues";
        return {
          enonce: g.txt,
          questions: [{ type: "qcm", q: "Que devient la quantité d’ester obtenue à la fin ?", options: h.melange([
            { t: tot, ok: true },
            { t: nonTot, fb: g.palier ? "Ce geste fait reculer le quotient sous K : la réaction avance davantage." : "Ce geste change la durée, pas l’état d’équilibre.", erreur: errC },
            { t: "La réaction s’arrête tout de suite.", fb: "À l’équilibre, les deux sens continuent ; rien n’arrête la réaction.", erreur: "équilibre vu comme un arrêt" }]) }],
          correction: [{ t: g.duree ? "Ce geste fait seulement arriver plus tôt au même palier." : "Ce geste déplace l’équilibre dans le sens direct." }],
        };
      }
      const n0 = h.pick([0.5, 1, 2]), k = h.dec(0.1, 0.16, 3), tmax = 30;
      const fn = (t) => xModele(t, k / n0, n0, n0);
      const xf = xEq(n0, n0);
      // temps de demi-réaction : x(t½) = xf/2, par dichotomie
      let lo = 0, hi = tmax;
      for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (fn(m) < xf / 2) lo = m; else hi = m; }
      const td = (lo + hi) / 2;
      return {
        enonce: `La courbe suit la quantité d’ester formée dans un mélange de ${fr(n0, 1)} mol d’acide et ${fr(n0, 1)} mol d’alcool.`,
        figure: courbe(fn, k, tmax, Math.round(n0 * 10) / 10 || 1),
        questions: [{ type: "nombre", q: "Lis le temps de demi-réaction t½, en jours.", reponse: td, tol: { rel: 0.12 }, unite: "jours", pieges: [] }],
        correction: [{ t: `On repère le palier, on prend sa moitié, et on lit la date : t½ ≈ ${fr(td, 0)} jours.` }],
      };
    },
  },
];
