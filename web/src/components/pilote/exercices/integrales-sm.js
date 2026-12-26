// @ts-nocheck
/**
 * Les exercices de la leçon « Fonctions définies par une intégrale » (V3), huit gabarits, programme SM.
 * Format : voir modele.js. Chaque réponse est calculée ici ; le vérificateur (scripts/pilotes-exercices.mjs) rejoue des
 * centaines de tirages. Chaque leurre mène à un résultat faux et porte le nom de son erreur.
 *
 * Plan d'auteur : docs/refonte/specs/integrales-sm.md, §7. Capacités du cadre 2025 : SM 1.4.1, 1.4.5, 1.4.7.
 * La fonction du sujet 2017 N (rédigée dans la leçon) n'est tirée nulle part, ni les nombres des étapes de la leçon.
 * Rejets : deux options égales, un piège trop proche de la réponse, une valeur au-dessus de 100.
 */
import { frTex } from "./nombre.js";

const C1 = ["maths-sm 1.4.1"], C5 = ["maths-sm 1.4.5"], C7 = ["maths-sm 1.4.7"];
const SM = ["SM"];
const ESSAIS = 300;
/** les noms des erreurs, une fois pour toutes (repris dans le catalogue d'apprentissage) */
const ER = {
  derivee: "F′ prise pour f′",
  moinsA: "F′(x) = f(x) − f(a)",
  signe: "signe de la borne du bas oublié",
  signeHaut: "signe moins ajouté sans raison",
  facteur: "dérivée de la borne oubliée",
  hauteur: "hauteur lue en x, pas à la borne",
  trou: "un trou du domaine traversé",
  bord: "domaine arrêté à la borne fixe",
  valeurs: "F confondue avec f",
  aire: "aire toujours comptée en plus",
  formule: "une formule jugée nécessaire",
  terme: "terme effacé à la limite",
  definie: "F définie en 0, donc égale à sa limite",
  monotone: "monotone, donc égale à sa limite",
  infini: "croissante, donc tend vers +∞",
  zero: "limite de f prise pour celle de F",
  bornes: "bornes non changées",
  dt: "dx remplacé par dt tel quel",
  sens: "signe de dt ou ordre des bornes",
  hypothese: "hypothèse posée sur F",
  plafond: "plafond supposé pour toute aire",
  primExp: "primitive de l’exponentielle mal calculée",
  echange: "bornes échangées",
  depart: "intégrale supposée partir de 0",
  largeur: "largeur vue, hauteur oubliée",
  inverse: "variations inversées",
  ajout: "limite ajoutée au lieu d’être retranchée",
  xt: "x remplacé par t tel quel",
  bas: "borne du bas oubliée",
};
const n = (x) => String(x);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const num = (reponse, extra) => ({ type: "nombre", reponse, tol: { abs: 0.006 }, ...extra });
/** une fraction simplifiée, puis son écriture décimale : « = » si elle tombe juste, « ≈ » sinon */
const valeur = (a, b, d = 2) => {
  const g = pgcd(a, b), A = a / g, B = b / g, v = A / B;
  if (B === 1) return n(A);
  const juste = Math.abs(v * 10 ** d - Math.round(v * 10 ** d)) < 1e-9;
  return `\\dfrac{${A}}{${B}}${juste ? "=" : "\\approx "}${juste ? frTex(v, d).replace(/0+$/, "") : frTex(v, d)}`;
};
/** les pièges trop proches de la réponse, ou l'un de l'autre, s'en vont */
const pieges = (rep, L, tol = 0.006) => { const vus = [rep]; return L.filter((p) => Number.isFinite(p.v) && !vus.some((v) => Math.abs(v - p.v) <= 2.5 * tol) && (vus.push(p.v), true)); };
const R2 = (k) => (Number.isInteger(Math.sqrt(k)) ? n(Math.sqrt(k)) : `\\sqrt{${k}}`);
const ent = (a, b, f) => `\\displaystyle\\int_{${a}}^{${b}} ${f}`;
const kx = (k) => (k === 1 ? "x" : `${k}x`);
const k2 = (k, v = "x") => (k === 1 ? `${v}^2` : `${k * k}${v}^2`);

/* des fonctions strictement positives et continues sur ℝ : f en t, f en x, f′, −f′, f(a) */
const POS = [
  (h) => { const k = h.pick([2, 3, 5, 7]); return { t: `\\sqrt{${k}+t^2}`, x: `\\sqrt{${k}+x^2}`, d: `\\dfrac{x}{\\sqrt{${k}+x^2}}`, md: `-\\dfrac{x}{\\sqrt{${k}+x^2}}`, a: (a) => R2(k + a * a) }; },
  () => ({ t: "e^{-t^2}", x: "e^{-x^2}", d: "-2xe^{-x^2}", md: "2xe^{-x^2}", a: (a) => `e^{-${a * a}}` }),
  (h) => { const k = h.pick([1, 2, 3]); return { t: `\\dfrac{1}{${k}+t^4}`, x: `\\dfrac{1}{${k}+x^4}`, d: `\\dfrac{-4x^3}{(${k}+x^4)^2}`, md: `\\dfrac{4x^3}{(${k}+x^4)^2}`, a: (a) => `\\dfrac{1}{${k + a ** 4}}` }; },
  (h) => { const k = h.pick([2, 3, 4, 5]); return { t: `\\ln(${k}+t^2)`, x: `\\ln(${k}+x^2)`, d: `\\dfrac{2x}{${k}+x^2}`, md: `-\\dfrac{2x}{${k}+x^2}`, a: (a) => `\\ln ${k + a * a}` }; },
];

export const EXERCICES = [
  /* 1 — une seule borne variable */
  {
    id: "isf-borne-seule", titre: "Dériver une fonction définie par une intégrale", niveau: 1, filieres: SM, capacites: C7,
    erreurs: [ER.derivee, ER.moinsA, ER.signe, ER.signeHaut, ER.depart],
    gen(h) {
      const f = h.pick(POS)(h), a = h.pick([1, 2, 3, -1]), bas = h.pick([false, true]);
      const F = bas ? ent("x", a, `${f.t}\\,dt`) : ent(a, "x", `${f.t}\\,dt`);
      const opts = bas
        ? [{ t: `$-${f.x}$`, ok: true, fb: "Oui : la borne $x$ est en bas : quand elle avance, l’intégrale diminue." },
          { t: `$${f.x}$`, fb: "Tu as la bonne hauteur. Mais $x$ est la borne du bas : quand elle avance, l’intégrale diminue.", erreur: ER.signe },
          { t: `$${f.a(a)}-${f.x}$`, fb: `La borne $${a}$ ne bouge pas : elle n’apporte rien à la dérivée.`, erreur: ER.moinsA },
          { t: `$${f.md}$`, fb: "Tu as dérivé la fonction qui est dans l’intégrale. C’est l’intégrale qu’on dérive.", erreur: ER.derivee }]
        : [{ t: `$${f.x}$`, ok: true, fb: "Oui : la pente de l’aire est la hauteur de la courbe au bord." },
          { t: `$-${f.x}$`, fb: "La borne $x$ est en haut : quand elle avance, l’intégrale gagne une bande. Pas de signe moins.", erreur: ER.signeHaut },
          { t: `$${f.x}-${f.a(a)}$`, fb: `La borne $${a}$ ne bouge pas : elle n’apporte rien à la dérivée.`, erreur: ER.moinsA },
          { t: `$${f.d}$`, fb: "Tu as dérivé la fonction qui est dans l’intégrale. C’est l’intégrale qu’on dérive.", erreur: ER.derivee }];
      return {
        enonce: `<p>On considère la fonction $F$ définie sur $\\mathbb{R}$ par :</p>$$F(x)=${F}$$`,
        questions: [
          { type: "qcm", q: "Que vaut $F'(x)$ ?", options: h.melange(opts) },
          num(a, { q: "Pour quelle valeur de $x$ a-t-on ${F(x)=0}$ ?", indice: "Quand les deux bornes sont égales, que vaut l’intégrale ?",
            pieges: pieges(a, [{ v: 0, fb: `En $x=0$, l’intégrale va de $${bas ? 0 : a}$ à $${bas ? a : 0}$ : la région n’est pas vide.`, erreur: ER.depart }]) }),
        ],
        correction: [
          { t: "La fonction dans l’intégrale est continue sur $\\mathbb{R}$ : $F$ est dérivable sur $\\mathbb{R}$." },
          ...(bas ? [{ tex: `F(x)=-${ent(a, "x", `${f.t}\\,dt`)}`, r: "on échange les bornes, le signe change" }] : []),
          { tex: `F'(x)=${bas ? "-" : ""}${f.x}`, r: "on remplace $t$ par $x$ dans la fonction" },
          { tex: `F(${a})=0`, r: "les deux bornes sont égales. La fonction est strictement positive, donc $F$ est strictement monotone : elle ne s’annule qu’une fois" },
        ],
      };
    },
  },

  /* 2 — une borne u(x), et le domaine */
  {
    id: "isf-borne-composee", titre: "Une borne qui dépend de x", niveau: 2, filieres: SM, capacites: C5,
    erreurs: [ER.trou, ER.bord, ER.facteur, ER.hauteur],
    gen(h) {
      for (let e = 0; e < ESSAIS; e++) {
        const c = h.int(1, 4), a = c + h.pick([1, 2, 3]), carre = h.pick([true, false]), k = h.int(2, 4), m = h.int(1, 5), p = h.int(1, 3);
        const u = carre ? p * p + m : k * p, du = carre ? 2 * p : k;
        if (u - c < 1 || p === c || u === p || (c === 1 && a === 2)) continue;   // la dernière paire est celle de la leçon
        if (!carre && k * p === a) continue;
        const rep = du / (u - c), haut = 1 / (u - c), enX = du / (p - c);
        const P = pieges(rep, [
          { v: haut, fb: "Tu as la hauteur à la borne. Il manque la dérivée de la borne.", erreur: ER.facteur },
          { v: enX, fb: `Tu as lu la hauteur en $x=${p}$. Il faut la lire à la borne, en $t=${u}$.`, erreur: ER.hauteur },
        ]);
        if (P.length < 2) continue;
        const U = carre ? `x^2+${m}` : `${k}x`, dU = carre ? "2x" : n(k), den = carre ? (m === c ? "x^2" : m > c ? `x^2+${m - c}` : `x^2-${c - m}`) : `${k}x-${c}`;
        const J = carre ? "\\mathbb{R}" : `\\left]${c % k ? `\\tfrac{${c / pgcd(c, k)}}{${k / pgcd(c, k)}}` : c / k},+\\infty\\right[`;
        if (carre && m <= c) continue;
        return {
          enonce: `<p>Pour $t\\neq ${c}$, on pose $f(t)=\\dfrac{1}{t-${c}}$.</p>`,
          questions: [
            { type: "qcm", q: `On pose $F(x)=${ent(a, "x", "f(t)\\,dt")}$. Quel est l’ensemble de définition de $F$ ?`, options: h.melange([
              { t: `$\\left]${c},+\\infty\\right[$`, ok: true, fb: `Oui : c’est l’intervalle où $f$ est continue, et qui contient $${a}$.` },
              { t: `$\\left[${a},+\\infty\\right[$`, fb: `La variable $x$ peut être plus petite que $${a}$, tant qu’on n’atteint pas $${c}$.`, erreur: ER.bord },
              { t: `$\\mathbb{R}\\setminus\\{${c}\\}$`, fb: `Pour aller de $${a}$ à un nombre plus petit que $${c}$, il faut traverser $${c}$, où $f$ n’existe pas.`, erreur: ER.trou },
            ]) },
            num(rep, { q: `On pose $H(x)=${ent(a, U, "f(t)\\,dt")}$. Calcule $H'(${p})$ (une fraction, ou au centième).`, indice: "La dérivée de la borne, fois la valeur de $f$ à la borne.", pieges: P }),
          ],
          correction: [
            { t: `$f$ est continue sur $\\left]${c},+\\infty\\right[$, qui contient $${a}$ : $F$ est définie et dérivable sur cet intervalle. Pour $x\\le ${c}$, il faudrait aller jusqu’à $${c}$, où $f$ n’existe pas.` },
            { t: `$H(x)=F(${U})$, et $${U}>${c}$ pour $x$ dans $${J}$ : on dérive une fonction composée.` },
            { tex: `H'(x)=${dU}\\times f(${U})=\\dfrac{${dU}}{${den}}`, r: "dérivée de la borne, fois hauteur à la borne" },
            { tex: `H'(${p})=${valeur(du, u - c)}`, r: `la borne vaut $${u}$ quand $x=${p}$` },
          ],
        };
      }
      throw new Error("tirage impossible");
    },
  },

  /* 3 — deux bornes variables */
  {
    id: "isf-deux-bornes", titre: "Deux bornes qui bougent", niveau: 2, filieres: SM, capacites: C5,
    erreurs: [ER.facteur, ER.signe, ER.hauteur, ER.largeur, ER.valeurs],
    gen(h) {
      const inv = h.int(1, 4) === 1;
      for (let e = 0; e < ESSAIS; e++) {
        const k = h.int(1, 4), m = h.int(2, 6);
        if (m <= k || (inv && k === 1 && m === 2)) continue;
        const B = (f) => ent(kx(k), kx(m), f);
        if (inv) {
          const rep = Math.log(m / k);
          return {
            enonce: `<p>On considère la fonction $L$ définie sur $\\left]0,+\\infty\\right[$ par :</p>$$L(x)=${B("\\dfrac{dt}{t}")}$$`,
            questions: [
              { type: "qcm", q: "Sur $\\left]0,+\\infty\\right[$, la fonction $L$ est :", options: h.melange([
                { t: "constante", ok: true, fb: "Oui : la région s’élargit et s’abaisse, les deux effets se compensent." },
                { t: "strictement croissante", fb: "La région s’élargit, mais elle devient moins haute. Calcule $L'(x)$.", erreur: ER.largeur },
                { t: "strictement décroissante", fb: "La fonction $1/t$ décroît, mais la région s’élargit. Calcule $L'(x)$.", erreur: ER.valeurs },
              ]) },
              num(rep, { q: "Calcule $L(1)$, au centième.", indice: "Une primitive de $1/t$ sur $\\left]0,+\\infty\\right[$ est $\\ln t$.", pieges: pieges(rep, [{ v: m - k, fb: "C’est la largeur de la région. La hauteur $1/t$ n’est pas égale à 1 partout.", erreur: ER.hauteur }, { v: Math.log(m * k), fb: "Tu as ajouté les logarithmes. On retranche celui de la borne du bas.", erreur: ER.signe }]) }),
            ],
            correction: [
              { t: "$t\\mapsto\\dfrac1t$ est continue sur $\\left]0,+\\infty\\right[$, et les deux bornes y restent : $L$ est dérivable." },
              { tex: `L'(x)=${m}\\times\\dfrac{1}{${kx(m)}}-${k === 1 ? "\\dfrac1x" : `${k}\\times\\dfrac{1}{${kx(k)}}`}=\\dfrac1x-\\dfrac1x=0`, r: "le bord droit ajoute, le bord gauche retire" },
              { tex: `L(x)=L(1)=${k === 1 ? `\\ln ${m}` : `\\ln ${m}-\\ln ${k}`}\\approx ${frTex(rep, 2)}`, r: "la dérivée est nulle sur un intervalle : la fonction est constante. Une primitive de $1/t$ est $\\ln t$" },
            ],
          };
        }
        const c = h.pick([1, 2, 3, 5]);
        const f = h.pick([
          { t: `\\sqrt{${c}+t^2}`, x: (j) => `\\sqrt{${c}+${k2(j)}}`, v: (t) => Math.sqrt(c + t * t) },
          { t: `\\dfrac{1}{${c}+t^2}`, x: (j) => `\\dfrac{1}{${c}+${k2(j)}}`, v: (t) => 1 / (c + t * t) },
          { t: `\\ln(${c}+t^2)`, x: (j) => `\\ln(${c}+${k2(j)})`, v: (t) => Math.log(c + t * t) },
        ]);
        const co = (j) => (j === 1 ? "" : n(j)), te = (j, i) => (j > 1 && f.x(i).startsWith("\\dfrac{1}") ? f.x(i).replace("{1}", `{${j}}`) : co(j) + f.x(i));
        const rep = m * f.v(m) - k * f.v(k);
        const P = pieges(rep, [
          { v: f.v(m) - f.v(k), fb: "Tu as oublié les dérivées des bornes.", erreur: ER.facteur },
          { v: m * f.v(m) + k * f.v(k), fb: "Tu as ajouté les deux termes. Le bord du bas retire de l’aire.", erreur: ER.signe },
          { v: (m - k) * f.v(1), fb: "Tu as lu les deux hauteurs en 1. Chacune se lit à sa borne.", erreur: ER.hauteur },
        ]);
        if (Math.abs(rep) > 100 || Math.abs(rep) < 0.05 || P.length < 3) continue;   // trois pièges : aucune erreur ne tombe sur la bonne valeur
        return {
          enonce: `<p>On considère la fonction $L$ définie sur $\\left]0,+\\infty\\right[$ par :</p>$$L(x)=${B(`${f.t}\\,dt`)}$$`,
          questions: [
            { type: "qcm", q: "Que vaut $L'(x)$ ?", options: h.melange([
              { t: `$${te(m, m)}-${te(k, k)}$`, ok: true, fb: "Oui : chaque bord compte, avec la dérivée de sa borne, et le bas est en moins." },
              { t: `$${f.x(m)}-${f.x(k)}$`, fb: `Tu as oublié les dérivées des bornes : quand $x$ avance de $h$, le bord droit avance de $${m}h$.`, erreur: ER.facteur },
              { t: `$${te(m, m)}+${te(k, k)}$`, fb: "Tu as ajouté les deux termes. Le bord du bas retire de l’aire quand il avance.", erreur: ER.signe },
              { t: `$${te(m, 1)}-${te(k, 1)}$`, fb: "Tu as lu les deux hauteurs en $x$. Chacune se lit à sa borne.", erreur: ER.hauteur },
            ]) },
            num(rep, { q: "Calcule $L'(1)$, au centième.", indice: "Remplace $x$ par 1 dans $L'(x)$.", pieges: P }),
          ],
          correction: [
            { t: "La fonction dans l’intégrale est continue sur $\\mathbb{R}$ : elle a une primitive $G$." },
            { tex: `L(x)=G(${kx(m)})-G(${kx(k)})`, r: "borne du haut moins borne du bas" },
            { tex: `L'(x)=${te(m, m)}-${te(k, k)}`, r: "on dérive deux fonctions composées" },
            { tex: `L'(1)${Math.abs(rep * 100 - Math.round(rep * 100)) < 1e-9 ? `=${frTex(rep, 2).replace(/(\{,\}|,)?0+$/, "")}` : `\\approx ${frTex(rep, 2)}`}`, r: "on remplace $x$ par 1" },
          ],
        };
      }
      throw new Error("tirage impossible");
    },
  },

  /* 4 — étudier F sans la calculer */
  {
    id: "isf-etudier", titre: "Étudier F sans la calculer", niveau: 2, filieres: SM, capacites: C7,
    erreurs: [ER.inverse, ER.aire, ER.formule],
    gen(h) {
      const a = h.pick([-1, 0, 1]), r = a + h.pick([1, 2, 3]), mont = h.pick([true, false]);
      const [g, gx] = h.pick([["e^{t^2}", "e^{x^2}"], ["e^{-t^2}", "e^{-x^2}"], ["\\sqrt{1+t^2}", "\\sqrt{1+x^2}"], ["\\ln(2+t^2)", "\\ln(2+x^2)"]]);
      if (g === "e^{t^2}" && a === 0 && r === 1 && mont) return this.gen(h);   // la fonction de la leçon
      const p = r === 0 ? (mont ? "t" : "-t") : mont ? `(t-${r})` : `(${r}-t)`, px = p.replace("t", "x");
      const D = `\\left[${a},+\\infty\\right[`, s1 = mont ? "décroît" : "croît", s2 = mont ? "croît" : "décroît", neg = mont;
      return {
        enonce: `<p>On considère la fonction $F$ définie sur $${D}$ par :</p>$$F(x)=${ent(a, "x", `${p}${g}\\,dt`)}$$`,
        questions: [
          { type: "qcm", q: `Quelles sont les variations de $F$ sur $${D}$ ?`, options: h.melange([
            { t: `$F$ ${s1} jusqu’à $${r}$, puis ${s2}`, ok: true, fb: "Oui : le signe de la fonction donne le sens de variation de $F$." },
            { t: `$F$ ${s2} jusqu’à $${r}$, puis ${s1}`, fb: `Tu as inversé. Entre $${a}$ et $${r}$, la fonction est ${neg ? "négative : $F$ descend" : "positive : $F$ monte"}.`, erreur: ER.inverse },
            { t: `$F$ croît sur tout l’intervalle`, fb: "Tu as compté toutes les aires en plus. Sous l’axe, l’intégrale diminue.", erreur: ER.aire },
          ]) },
          { type: "qcm", q: `Pour $${a}<x\\le ${r}$, le nombre $F(x)$ est :`, options: h.melange([
            { t: neg ? "strictement négatif" : "strictement positif", ok: true, fb: `Oui : $F$ part de $F(${a})=0$ et ${s1} strictement jusqu’à $${r}$.` },
            { t: neg ? "strictement positif" : "strictement négatif", fb: `$F(${a})=0$. Ensuite, jusqu’à $${r}$, $F$ ${neg ? "descend" : "monte"}.`, erreur: neg ? ER.aire : ER.inverse },
            { t: "impossible à prévoir", fb: `Pas besoin de formule : $F(${a})=0$, et tu connais le sens de variation de $F$.`, erreur: ER.formule },
          ]) },
        ],
        correction: [
          { tex: `F'(x)=${px}${gx}`, r: "la fonction dans l’intégrale est continue sur $\\mathbb{R}$" },
          { t: `$${gx}>0$ sur $\\mathbb{R}$ : $F'(x)$ a le signe de $${px.replace(/^\(|\)$/g, "")}$. Il est ${neg ? "négatif" : "positif"} avant $${r}$, ${neg ? "positif" : "négatif"} après. Donc $F$ ${s1} sur $[${a},${r}]$, puis ${s2} sur $\\left[${r},+\\infty\\right[$.` },
          { t: `$F(${a})=0$ et $F$ ${s1} strictement sur $[${a},${r}]$ : pour $${a}<x\\le ${r}$, $F(x)${neg ? "<" : ">"}0$.` },
        ],
      };
    },
  },

  /* 5 — au bout du domaine */
  {
    id: "isf-au-bout", titre: "L’intégrale jusqu’à 0, par une limite", niveau: 2, filieres: SM, capacites: C7,
    erreurs: [ER.terme, ER.ajout, ER.definie, ER.monotone],
    gen(h) {
      const fam = h.pick(["ln", "exp", "rac"]);
      let G, G1, g1t, L, lim;
      if (fam === "ln") { const k = h.int(1, 5); G = `\\dfrac{\\ln(1+${kx(k)})}{x}`; G1 = Math.log(1 + k); g1t = `\\ln ${1 + k}`; L = k; lim = `c’est la dérivée en 0 de $x\\mapsto\\ln(1+${kx(k)})$`; }
      else if (fam === "exp") { const k = h.pick([3, 4, -1, -2, -3]), K = k === -1 ? "-x" : `${k}x`; G = `\\dfrac{e^{${K}}-1}{x}`; G1 = Math.exp(k) - 1; g1t = `e^{${k}}-1`; L = k; lim = `c’est la dérivée en 0 de $x\\mapsto e^{${K}}$`; }
      else { const k = h.pick([3, 8, 15, 24]); G = `\\dfrac{\\sqrt{1+${k}x}-1}{x}`; G1 = Math.sqrt(1 + k) - 1; g1t = n(G1); L = k / 2; lim = `c’est la dérivée en 0 de $x\\mapsto\\sqrt{1+${k}x}$`; }
      const rep = G1 - L, Lt = Number.isInteger(L) ? n(L) : frTex(L, 1);
      const g1p = /-/.test(g1t) ? `\\left(${g1t}\\right)` : g1t;
      return {
        enonce: `<p>Une fonction $f$ est continue sur $[0,1]$. Pour $x\\in\\left]0,1\\right]$, on a trouvé :</p>$$F(x)=${ent("x", 1, "f(t)\\,dt")}=${g1p}-${G}$$`,
        questions: [
          { type: "qcm", q: `Quelle phrase permet d’écrire $${ent(0, 1, "f(t)\\,dt")}=\\displaystyle\\lim_{x\\to0^+}F(x)$ ?`, options: h.melange([
            { t: "$F$ est continue en 0", ok: true, fb: "Oui : alors la limite en 0 est égale à $F(0)$." },
            { t: "$F$ est définie en 0", fb: "Une fonction peut avoir une valeur en 0, et une autre limite.", erreur: ER.definie },
            { t: "$F$ est monotone", fb: "Une fonction monotone peut faire un saut en 0.", erreur: ER.monotone },
          ]) },
          num(rep, { q: `Calcule $${ent(0, 1, "f(t)\\,dt")}$, au centième.`, indice: "Le quotient a une limite connue en 0 : reconnais un nombre dérivé.", pieges: pieges(rep, [
            { v: G1, fb: "Tu as effacé le quotient. En 0, il ne tend pas vers 0.", erreur: ER.terme },
            { v: G1 + L, fb: "La bonne limite, mais il faut la retrancher.", erreur: ER.ajout },
          ]) }),
        ],
        correction: [
          { t: "$f$ est continue sur $[0,1]$, donc $F$ est dérivable, donc continue sur $[0,1]$ : $F(0)$ est la limite de $F(x)$ en 0." },
          { tex: `\\lim_{x\\to0^+}${G}=${Lt}`, r: lim },
          { tex: `${ent(0, 1, "f(t)\\,dt")}=${g1p}-${L < 0 ? `(${Lt})` : Lt}${fam === "rac" ? `=${Number.isInteger(rep) ? n(rep) : frTex(rep, 1)}` : `\\approx ${frTex(rep, 2)}`}`, r: "la formule s’arrête en 0, pas l’intégrale" },
        ],
      };
    },
  },

  /* 6 — à l'infini */
  {
    id: "isf-infini", titre: "Quand la borne tend vers +∞", niveau: 1, filieres: SM, capacites: C7,
    erreurs: [ER.infini, ER.zero, ER.plafond, ER.primExp, ER.echange, ER.bas],
    gen(h) {
      const cas = h.pick(["puiss", "puiss", "exp", "exp", "inv"]);
      const Q = (ok) => ({ type: "qcm", q: "Quand $x$ tend vers $+\\infty$, la limite de $A(x)$ est :", options: h.melange([
        { t: "un réel non nul", ok: ok === 0, fb: ok === 0 ? "Oui : l’aire augmente, mais elle reste sous un plafond." : "Calcule $A(x)$ : c’est un logarithme. A-t-il un plafond ?", ...(ok === 0 ? {} : { erreur: ER.plafond }) },
        { t: "l’infini, $+\\infty$", ok: ok === 1, fb: ok === 1 ? "Oui : le logarithme dépasse tous les nombres." : "Une fonction croissante peut rester sous un plafond. Écris $A(x)$ : que devient le terme en $x$ ?", ...(ok === 1 ? {} : { erreur: ER.infini }) },
        { t: "le réel 0", fb: "C’est la hauteur de la courbe qui tend vers 0. L’aire, elle, augmente.", erreur: ER.zero },
      ]) });
      if (cas === "inv") {
        const c = h.int(1, 5), p = h.int(6, 20), rep = Math.log(p / c);
        return {
          enonce: `<p>On considère la fonction $A$ définie sur $\\left[${c},+\\infty\\right[$ par :</p>$$A(x)=${ent(c, "x", "\\dfrac{dt}{t}")}$$`,
          questions: [num(rep, { q: `Calcule $A(${p})$, au centième.`, indice: "Une primitive de $1/t$ est $\\ln t$.", pieges: pieges(rep, [{ v: 1 / p, fb: "C’est la hauteur de la courbe à la borne, pas l’aire.", erreur: ER.zero }, ...(c > 1 ? [{ v: Math.log(p), fb: `Tu as oublié la borne du bas : il faut retrancher $\\ln ${c}$.`, erreur: ER.bas }] : [])]) }), Q(1)],
          correction: [{ tex: `A(x)=\\ln x${c === 1 ? "" : `-\\ln ${c}`}`, r: "une primitive de $1/t$ est $\\ln t$" }, { tex: `A(${p})\\approx ${frTex(rep, 2)}`, r: "on remplace $x$" }, { tex: "\\lim_{x\\to+\\infty}A(x)=+\\infty", r: "le logarithme tend vers $+\\infty$ : la hauteur tend vers 0, mais pas l’aire" }],
        };
      }
      if (cas === "exp") {
        const k = h.int(2, 5), rep = (1 - Math.exp(-k)) / k;
        return {
          enonce: `<p>On considère la fonction $A$ définie sur $\\left[0,+\\infty\\right[$ par :</p>$$A(x)=${ent(0, "x", `e^{-${k}t}\\,dt`)}$$`,
          questions: [num(rep, { q: "Calcule $A(1)$, au centième.", indice: `Une primitive de $e^{-${k}t}$ est $-\\dfrac{1}{${k}}e^{-${k}t}$.`, pieges: pieges(rep, [{ v: k * (1 - Math.exp(-k)), fb: `Tu as multiplié par $${k}$. En cherchant une primitive, on divise.`, erreur: ER.primExp }, { v: Math.exp(-k), fb: "C’est la hauteur de la courbe en 1, pas l’aire.", erreur: ER.zero }, { v: -rep, fb: "Le signe : l’aire est positive. Reprends la valeur en haut moins la valeur en bas.", erreur: ER.echange }]) }), Q(0)],
          correction: [{ tex: `A(x)=\\Big[-\\dfrac{e^{-${k}t}}{${k}}\\Big]_0^x=\\dfrac{1}{${k}}-\\dfrac{e^{-${k}x}}{${k}}`, r: "valeur en haut moins valeur en bas" }, { tex: `A(1)=\\dfrac{1}{${k}}-\\dfrac{e^{-${k}}}{${k}}\\approx ${frTex(rep, 2)}`, r: "on remplace $x$ par 1" }, { tex: `\\lim_{x\\to+\\infty}A(x)=\\dfrac{1}{${k}}`, r: `$e^{-${k}x}$ tend vers 0` }],
        };
      }
      const [r, c, p] = h.pick([[2, 2, 8], [2, 2, 5], [2, 4, 10], [2, 5, 20], [3, 1, 2], [3, 1, 5], [4, 1, 2]]), D = (r - 1) * c ** (r - 1), rep = 1 / D - 1 / ((r - 1) * p ** (r - 1));
      return {
        enonce: `<p>On considère la fonction $A$ définie sur $\\left[${c},+\\infty\\right[$ par :</p>$$A(x)=${ent(c, "x", `\\dfrac{dt}{t^${r}}`)}$$`,
        questions: [num(rep, { q: `Calcule $A(${p})$ (une fraction, ou au centième).`, indice: `Écris $1/t^${r}=t^{-${r}}$, puis cherche une primitive.`, pieges: pieges(rep, [{ v: p ** -r, fb: `C’est la hauteur de la courbe en $${p}$, pas l’aire.`, erreur: ER.zero }, { v: -rep, fb: "Le signe : l’aire est positive. Reprends la valeur en haut moins la valeur en bas.", erreur: ER.echange }]) }), Q(0)],
        correction: [{ tex: `A(x)=\\Big[-\\dfrac{1}{${r === 2 ? "t" : `${r - 1}t^${r - 1}`}}\\Big]_{${c}}^{x}=\\dfrac{1}{${D}}-\\dfrac{1}{${r === 2 ? "x" : `${r - 1}x^${r - 1}`}}`, r: "valeur en haut moins valeur en bas" }, { tex: `A(${p})=${valeur(p ** (r - 1) - c ** (r - 1), (r - 1) * (c * p) ** (r - 1))}`, r: `on remplace $x$ par $${p}$` }, { tex: `\\lim_{x\\to+\\infty}A(x)=\\dfrac{1}{${D}}`, r: "le terme en $x$ tend vers 0" }],
      };
    },
  },

  /* 7 — changer de variable */
  {
    id: "isf-changer", titre: "Changer de variable", niveau: 1, filieres: SM, capacites: C1,
    erreurs: [ER.bornes, ER.dt, ER.sens, ER.xt],
    gen(h) {
      const cas = h.pick(["exp", "carre", "moins"]);
      if (cas === "exp") {
        const m = h.pick([2, 4, 5, 6]), c = m === 2 ? h.pick([1, 3, 4]) : h.int(1, 4), g = pgcd(m + c, 1 + c), B = (1 + c) / g;
        const I = ent(0, `\\ln ${m}`, `\\dfrac{e^x}{e^x+${c}}\\,dx`), rep = Math.log((m + c) / (1 + c));
        return {
          enonce: `<p>On pose $t=e^x$ dans l’intégrale :</p>$$I=${I}$$`,
          questions: [
            { type: "qcm", q: "Que devient $I$ ?", options: h.melange([
              { t: `$${ent(1, m, `\\dfrac{dt}{t+${c}}`)}$`, ok: true, fb: "Oui : $e^x\\,dx$ devient $dt$ d’un bloc." },
              { t: `$${ent(1, m, `\\dfrac{t\\,dt}{t+${c}}`)}$`, fb: "Tu as compté $e^x$ deux fois : il est déjà dans $dt$.", erreur: ER.dt },
              { t: `$${ent(0, `\\ln ${m}`, `\\dfrac{dt}{t+${c}}`)}$`, fb: "Tu as gardé les bornes de $x$. En bas, $x=0$ donne $t=1$.", erreur: ER.bornes },
            ]) },
            num(rep, { q: "Calcule $I$, au centième.", indice: "Cherche une primitive de la nouvelle fonction de $t$, avec un logarithme.", pieges: pieges(rep, [
              { v: m - 1 - c * rep, fb: "Tu as compté $e^x$ deux fois : il est déjà dans $dt$.", erreur: ER.dt },
              { v: Math.log((Math.log(m) + c) / c), fb: "Tu as gardé les bornes de $x$ avec la lettre $t$.", erreur: ER.bornes },
            ]) }),
          ],
          correction: [
            { tex: "dt=e^x\\,dx", r: "on dérive $t=e^x$, de dérivée continue" },
            { tex: `x=0\\Rightarrow t=1\\ ;\\ x=\\ln ${m}\\Rightarrow t=${m}`, r: "les bornes changent" },
            { tex: `I=${ent(1, m, `\\dfrac{dt}{t+${c}}`)}`, r: `$e^x\\,dx$ devient $dt$ ; la nouvelle fonction est continue sur $[1,${m}]$` },
            { tex: `I=\\Big[\\ln(t+${c})\\Big]_1^{${m}}=\\ln ${m + c}-\\ln ${1 + c}${g > 1 ? `=\\ln ${B === 1 ? (m + c) / g : `\\dfrac{${(m + c) / g}}{${B}}`}` : ""}\\approx ${frTex(rep, 2)}`, r: "valeur en haut moins valeur en bas" },
          ],
        };
      }
      if (cas === "carre") {
        const k = h.int(1, 4), b = h.int(1, 2), T = k + b * b, D = T ** 3 - k ** 3, rep = D / 6;
        return {
          enonce: `<p>On pose $t=${k}+x^2$ dans l’intégrale :</p>$$I=${ent(0, b, `x\\left(${k}+x^2\\right)^2\\,dx`)}$$`,
          questions: [
            { type: "qcm", q: "Que devient $I$ ?", options: h.melange([
              { t: `$\\dfrac12${ent(k, T, "t^2\\,dt")}$`, ok: true, fb: "Oui : $dt=2x\\,dx$, donc $x\\,dx$ vaut la moitié de $dt$." },
              { t: `$${ent(k, T, "t^2\\,dt")}$`, fb: "Il manque un facteur : $dt=2x\\,dx$, donc $x\\,dx$ vaut la moitié de $dt$.", erreur: ER.dt },
              { t: `$\\dfrac12${ent(0, b, "t^2\\,dt")}$`, fb: `Tu as gardé les bornes de $x$. En bas, $x=0$ donne $t=${k}$.`, erreur: ER.bornes },
            ]) },
            num(rep, { q: "Calcule $I$ (une fraction, ou au centième).", indice: "Une primitive de $t^2$ est $\\dfrac{t^3}{3}$.", pieges: pieges(rep, [
              { v: D / 3, fb: "Il manque le facteur $\\dfrac12$ : $x\\,dx$ vaut la moitié de $dt$.", erreur: ER.dt },
              { v: b ** 3 / 6, fb: "Tu as gardé les bornes de $x$ avec la lettre $t$.", erreur: ER.bornes },
            ]) }),
          ],
          correction: [
            { tex: "dt=2x\\,dx", r: `on dérive $t=${k}+x^2$, de dérivée continue` },
            { tex: `x=0\\Rightarrow t=${k}\\ ;\\ x=${b}\\Rightarrow t=${T}`, r: "les bornes changent" },
            { tex: `I=\\dfrac12${ent(k, T, "t^2\\,dt")}`, r: "$x\\,dx$ devient $\\dfrac12\\,dt$ ; $t\\mapsto t^2$ est continue" },
            { tex: `I=\\dfrac12\\Big[\\dfrac{t^3}{3}\\Big]_{${k}}^{${T}}=${valeur(D, 6)}`, r: "valeur en haut moins valeur en bas" },
          ],
        };
      }
      const [a, p] = h.pick([[2, 2], [2, 3], [2, 4], [3, 2], [3, 3], [3, 4], [4, 2], [4, 3]]), num1 = a ** (p + 2), den1 = (p + 1) * (p + 2), rep = num1 / den1;
      return {
        enonce: `<p>On pose $t=${a}-x$ dans l’intégrale :</p>$$I=${ent(0, a, `x(${a}-x)^${p}\\,dx`)}$$`,
        questions: [
          { type: "qcm", q: "Que devient $I$ ?", options: h.melange([
            { t: `$${ent(0, a, `(${a}-t)t^${p}\\,dt`)}$`, ok: true, fb: "Oui : $dx=-dt$ et les bornes s’inversent. Les deux signes se compensent." },
            { t: `$${ent(a, 0, `(${a}-t)t^${p}\\,dt`)}$`, fb: "Tu as bien changé les bornes, mais oublié $dx=-dt$.", erreur: ER.sens },
            { t: `$${ent(0, a, `t\\times t^${p}\\,dt`)}$`, fb: `Tu as remplacé $x$ par $t$. Mais $x=${a}-t$.`, erreur: ER.xt },
          ]) },
          num(rep, { q: "Calcule $I$ (une fraction, ou au centième).", indice: "Développe la nouvelle fonction de $t$, puis intègre chaque terme.", pieges: pieges(rep, [
            { v: -rep, fb: "Le signe : la fonction de départ est positive sur l’intervalle.", erreur: ER.sens },
            { v: num1 / (p + 2), fb: `Tu as remplacé $x$ par $t$. Mais $x=${a}-t$.`, erreur: ER.xt },
          ]) }),
        ],
        correction: [
          { tex: "dt=-dx", r: `on dérive $t=${a}-x$, de dérivée continue` },
          { tex: `I=-${ent(a, 0, `(${a}-t)t^${p}\\,dt`)}=${ent(0, a, `(${a}-t)t^${p}\\,dt`)}`, r: `$x=0$ donne $t=${a}$, $x=${a}$ donne $t=0$ ; on remet les bornes dans l’ordre` },
          { tex: `I=\\Big[${a}\\dfrac{t^${p + 1}}{${p + 1}}-\\dfrac{t^${p + 2}}{${p + 2}}\\Big]_0^{${a}}=${valeur(num1, den1)}`, r: "on développe : ce sont deux puissances" },
        ],
      };
    },
  },

  /* 8 — rédiger comme au bac */
  {
    id: "isf-rediger", titre: "La copie du bac, ligne par ligne", niveau: 3, filieres: SM, capacites: C7,
    erreurs: [ER.hypothese, ER.derivee, ER.infini, ER.definie, ER.monotone, ER.terme],
    gen(h) {
      const LI = (l) => l.map((x, i) => `<p><b>${i + 1}.</b> ${x}</p>`).join("");
      if (h.pick([true, false])) {
        const a = h.pick([1, 2, 3]), trou = h.pick([1, 4]), k = h.int(1, 3), pw = h.pick([2, 3]);
        const A = a === 1 ? 2 : a, K = k === 1 ? "" : n(k), v = `${k * A ** pw}\\ln ${A}`, rep = k * A ** pw * Math.log(A);
        const lignes = [
          "$f$ est continue sur $\\left[0,+\\infty\\right[$.",
          `Donc $f$ a une primitive $G$, et $F(x)=G(${A})-G(x)$.`,
          "Donc $F$ est dérivable, et $F'(x)=-f(x)$.",
          "$F$ est continue en 0, donc $F(0)$ est la limite de $F(x)$ en 0.",
          `Donc $${ent(0, A, "f(t)\\,dt")}$ est la limite de $F(x)$ en 0.`,
        ];
        const copie = lignes.map((x, i) => (i === trou - 1 ? "<b>…</b>" : x));
        const opts = trou === 1
          ? [{ t: "$f$ est continue sur $\\left[0,+\\infty\\right[$", ok: true, fb: "Oui : l’hypothèse du théorème porte sur $f$." },
            { t: "$F$ est continue sur $\\left[0,+\\infty\\right[$", fb: "La continuité de $F$ est une conséquence. L’hypothèse porte sur $f$.", erreur: ER.hypothese },
            { t: "$F$ est dérivable sur $\\left[0,+\\infty\\right[$", fb: "C’est ce qu’on veut prouver. On ne part pas du résultat.", erreur: ER.hypothese }]
          : [{ t: "$F$ est continue en 0, donc $F(0)=\\displaystyle\\lim_{x\\to0^+}F(x)$", ok: true, fb: "Oui : c’est la continuité qui relie la valeur et la limite." },
            { t: "$F$ est définie en 0, donc $F(0)=\\displaystyle\\lim_{x\\to0^+}F(x)$", fb: "Une fonction peut avoir une valeur en 0, et une autre limite.", erreur: ER.definie },
            { t: "$F$ est monotone, donc $F(0)=\\displaystyle\\lim_{x\\to0^+}F(x)$", fb: "Une fonction monotone peut faire un saut en 0.", erreur: ER.monotone }];
        return {
          enonce: `<p>Une fonction $f$ est continue à droite en 0, et dérivable sur $\\left]0,+\\infty\\right[$. Pour $x\\ge 0$, on pose $F(x)=${ent("x", A, "f(t)\\,dt")}$. Pour $x>0$, un calcul a donné :</p>$$F(x)=${v}-${K}x^${pw}\\ln x$$<p>On cherche $${ent(0, A, "f(t)\\,dt")}$. Voici une copie, avec une ligne effacée :</p>${LI(copie)}`,
          questions: [{ type: "qcm", q: `Quelle est la ligne ${trou} ?`, options: h.melange(opts) },
            num(rep, { q: `Calcule $${ent(0, A, "f(t)\\,dt")}$, au centième.`, indice: `Que devient $x^${pw}\\ln x$ quand $x$ tend vers 0 ?`, pieges: pieges(rep, [{ v: 0, fb: `$x^${pw}\\ln x$ tend vers 0, mais le terme $${v}$ reste.`, erreur: ER.terme }]) })],
          correction: [...lignes.map((t, i) => ({ t: `<b>Ligne ${i + 1}.</b> ${t}${i === 0 ? " Elle est continue à droite en 0, et dérivable, donc continue, ailleurs." : ""}` })), { tex: `${ent(0, A, "f(t)\\,dt")}=${v}\\approx ${frTex(rep, 2)}`, r: `$x^${pw}\\ln x$ tend vers 0 quand $x$ tend vers 0` }],
        };
      }
      const g = h.pick([
        { t: "e^{t^2}", x: "e^{x^2}", d: "2xe^{x^2}", min: 1 },
        { t: "\\sqrt{1+t^2}", x: "\\sqrt{1+x^2}", d: "\\dfrac{x}{\\sqrt{1+x^2}}", min: 1 },
        { t: "\\ln(3+t^2)", x: "\\ln(3+x^2)", d: "\\dfrac{2x}{3+x^2}", min: 1 },
      ]), a = h.int(1, 3), faux = h.pick(g.t === "e^{t^2}" ? [1, 4] : [1, 2, 4]);   // e^{t²} avec la ligne 2 : la copie de la leçon
      const justes = [
        `$t\\mapsto ${g.t}$ est continue sur $\\left[${a},+\\infty\\right[$.`,
        `Donc $F$ est dérivable, et $F'(x)=${g.x}$.`,
        "$F'(x)>0$, donc $F$ est strictement croissante.",
        `$${g.t}\\ge 1$, donc $F(x)\\ge x-${a}$, et $F(x)$ tend vers $+\\infty$ quand $x$ tend vers $+\\infty$.`,
      ];
      const erreurs = {
        1: ["$F$ est continue, donc on peut dériver l’intégrale.", ER.hypothese, "la continuité doit porter sur la fonction dans l’intégrale, pas sur $F$"],
        2: [`Donc $F$ est dérivable, et $F'(x)=${g.d}$.`, ER.derivee, "c’est la dérivée de la fonction dans l’intégrale, pas celle de $F$"],
        4: ["$F$ est strictement croissante, donc $F(x)$ tend vers $+\\infty$ quand $x$ tend vers $+\\infty$.", ER.infini, "une fonction croissante peut tendre vers un nombre"],
      };
      const copie = justes.map((x, i) => (i === faux - 1 ? erreurs[faux][0] : x));
      const LIB = ["la continuité porte bien sur la fonction dans l’intégrale.", "on dérive en remplaçant $t$ par $x$.", "une dérivée strictement positive donne une fonction strictement croissante.", "comparer suffit pour la limite."];
      return {
        enonce: `<p>Pour $x\\ge ${a}$, on pose $F(x)=${ent(a, "x", `${g.t}\\,dt`)}$. Une copie étudie $F$. Une seule ligne ne va pas :</p>${LI(copie)}`,
        questions: [{ type: "qcm", q: "Quelle ligne ne va pas ?", options: [1, 2, 3, 4].map((i) => (i === faux ? { t: `la ligne ${i}`, ok: true, fb: `Oui : ${erreurs[faux][2]}.` } : { t: `la ligne ${i}`, fb: `La ligne ${i} est juste : ${LIB[i - 1]}`, erreur: erreurs[faux][1] })) }],
        correction: [{ t: `<b>Ligne ${faux}.</b> Elle ne va pas : ${erreurs[faux][2]}.` }, { t: `La bonne ligne : ${justes[faux - 1]}` }, ...(faux === 4 ? [{ t: `On compare les fonctions, puis les intégrales, de $${a}$ à $x$, dans le même ordre.` }] : [])],
      };
    },
  },
];
