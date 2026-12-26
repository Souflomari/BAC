// @ts-nocheck
/**
 * Les exercices de la leçon « Équations différentielles » (V3), six gabarits.
 * Format : voir modele.js. Plan : docs/refonte/specs/equations-differentielles.md §8.
 */
import { frTex } from "./nombre.js";

const pgcd = (x, y) => (y ? pgcd(y, x % y) : Math.abs(x));
const nb = (x) => {
  if (Number.isInteger(x)) return String(x);
  for (const d of [2, 3, 4, 5, 6, 8, 9, 10, 12]) {
    const n = Math.round(x * d);
    if (Math.abs(x * d - n) < 1e-9) {
      const g = pgcd(Math.abs(n), d), N = n / g, D = d / g;
      return D === 1 ? String(N) : N < 0 ? `-\\dfrac{${-N}}{${D}}` : `\\dfrac{${N}}{${D}}`;
    }
  }
  return frTex(x, 3);
};
const expT = (a) => (a === 1 ? "e^{x}" : a === -1 ? "e^{-x}" : `e^{${a}x}`);
const sg = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
// coefficient : 1 ne s'écrit pas (« r », « y »), −1 se réduit au signe
const co = (n) => (n === 1 ? "" : String(n));
const sgc = (v) => (v < 0 ? `- ${co(-v)}` : `+ ${co(v)}`);
const sansDoublon = (opts) => {
  const vus = new Set(opts.filter((o) => o.ok).map((o) => String(o.t)));
  return opts.filter((o) => (o.ok ? true : vus.has(String(o.t)) ? false : (vus.add(String(o.t)), true)));
};
const distincts = (rep, pieges) => {
  const vus = [rep];
  return pieges.filter((p) => {
    if (!Number.isFinite(p.v) || vus.some((v) => Math.abs(v - p.v) <= 0.011)) return false;
    vus.push(p.v);
    return true;
  });
};

export const EXERCICES = [
  /* 1 — y' = ay et condition initiale */
  {
    id: "ed-ordre1-homogene",
    titre: "Résoudre y′ = ay",
    niveau: 1,
    capacites: ["maths-sexp 1.2.23", "maths-sm 1.3.18"],
    erreurs: [
      "signe de l’exposant inversé",
      "constante C oubliée",
      "équation traitée comme une primitive",
      "exposant mal décalé en x₀",
      "condition initiale traitée en x = 0",
      "décalage x₀ de signe faux",
    ],
    gen(h) {
      const mode = h.pick(["gen", "x0"]);
      const a = h.pick([-4, -3, -2, 2, 3, 4]);
      if (mode === "gen") {
        // trois leurres, deux tirés : l'oubli de C est écrit avec l'exposant de signe contraire, pour qu'il ne se combine pas
        // avec le seul changement de signe en un vote par morceaux qui désigne la bonne réponse
        const dist = h.melange([
          { t: `$y(x) = C${expT(-a)}\\ (C \\in \\mathbb{R})$`, fb: `Tu as inversé le signe de $a = ${a}$ dans l’exposant.`, erreur: "signe de l’exposant inversé" },
          { t: `$y(x) = ${expT(-a)}$`, fb: `Une équation différentielle admet une famille infinie de solutions, pour toute constante $C \\in \\mathbb{R}$ ; et l’exposant garde le signe de $a = ${a}$.`, erreur: "constante C oubliée" },
          { t: `$y(x) = ${a}x + C\\ (C \\in \\mathbb{R})$`, fb: `Tu as intégré la constante $${a}$ au lieu de résoudre $y' = ${a}y$.`, erreur: "équation traitée comme une primitive" },
        ]).slice(0, 2);
        const opts = sansDoublon([
          { t: `$y(x) = C${expT(a)}\\ (C \\in \\mathbb{R})$`, ok: true },
          ...dist,
        ]);
        return {
          enonce: `<p>On considère l’équation différentielle $(E) : y' = ${a}y$ sur $\\mathbb{R}$.</p>`,
          questions: [{ type: "qcm", q: "Déterminer l’ensemble des solutions de $(E)$ sur $\\mathbb{R}$.", sujet: "solutions de y′ = ay", indice: "Quelle est la formule du cours pour les solutions de $y' = ay$ ?", options: h.melange(opts) }],
          correction: [{ tex: `y(x) = C${expT(a)},\\quad C \\in \\mathbb{R}`, r: "Formule du cours pour y′ = ay." }],
        };
      }
      const x0 = h.pick([1, 2, 3]);
      const y0 = h.pick([2, 3, 5, 7]);
      // la condition posée en 0 est toujours là : les deux leurres qui ne changent que le signe ou la parenthèse de la bonne
      // réponse ne se combinent pas en un vote par morceaux qui la désigne
      const dist = [
        { t: `$y(x) = ${y0}${expT(a)}$`, fb: `Tu as posé $C = ${y0}$ comme si la condition était donnée en $x = 0$.`, erreur: "condition initiale traitée en x = 0" },
        ...h.melange([
          { t: `$y(x) = ${y0}e^{${a}(x + ${x0})}$`, fb: `Le décalage est $x - ${x0}$, pas $x + ${x0}$ : en $x = ${x0}$, ton exposant vaut $${2 * a * x0}$ au lieu de $0$.`, erreur: "décalage x₀ de signe faux" },
          { t: `$y(x) = ${y0}e^{${a}x - ${x0}}$`, fb: `En $x = ${x0}$, ton exposant ne vaut pas $0$ : le facteur $${a}$ multiplie toute la parenthèse $(x - ${x0})$.`, erreur: "exposant mal décalé en x₀" },
        ]).slice(0, 1),
      ];
      const opts = sansDoublon([
        { t: `$y(x) = ${y0}e^{${a}(x - ${x0})}$`, ok: true },
        ...dist,
      ]);
      return {
        enonce: `<p>On considère $(E) : y' = ${a}y$ avec la condition initiale $y(${x0}) = ${y0}$.</p>`,
        questions: [{ type: "qcm", q: "Déterminer l’unique solution de $(E)$ vérifiant cette condition.", sujet: "condition initiale en x₀", indice: "Écris $y(x) = Ce^{ax}$, remplace $x$ par $x_0$ dans la condition $y(x_0) = y_0$ et isole $C$. Que doit valoir l’exposant en $x = x_0$ ?", options: h.melange(opts) }],
        correction: [
          { tex: `y(${x0}) = Ce^{${a * x0}} = ${y0} \\implies C = ${y0}e^{${-a * x0}}`, r: "On remplace $x$ par $x_0$ dans $Ce^{ax}$." },
          { tex: `y(x) = ${y0}e^{${a}(x - ${x0})}`, r: "On regroupe les exponentielles." },
        ],
      };
    },
  },

  /* 2 — y' = ay + b : palier et condition initiale */
  {
    id: "ed-ordre1-palier",
    titre: "Résoudre y′ = ay + b avec condition initiale",
    niveau: 1,
    capacites: ["maths-sexp 1.2.23", "maths-sm 1.3.18"],
    erreurs: [
      "terme b recopié comme palier",
      "signe du palier inversé (+b/a)",
      "palier oublié dans la condition initiale",
      "signe faux en isolant C",
    ],
    gen(h) {
      let a, p, b, y0, c;
      do {
        a = h.pick([-4, -3, -2, 2, 3, 4]);
        p = h.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
        b = -a * p;
        y0 = h.int(-4, 9);
        c = y0 - p;
      } while (c === 0 || b === p || Math.abs(b) > 20 || y0 === 0 || y0 === p || y0 === -p);
      const mode = h.pick(["palier", "ci"]);
      if (mode === "palier") {
        const opts = sansDoublon([
          { t: `$y(x) = C${expT(a)} ${sg(p)}\\ (C \\in \\mathbb{R})$`, ok: true },
          { t: `$y(x) = C${expT(a)} ${sg(b)}\\ (C \\in \\mathbb{R})$`, fb: `Tu as recopié $b = ${b}$ au lieu de calculer le palier $-b/a = ${p}$.`, erreur: "terme b recopié comme palier" },
          { t: `$y(x) = C${expT(a)} ${sg(-p)}\\ (C \\in \\mathbb{R})$`, fb: `Tu as pris $+b/a = ${-p}$ au lieu de $-b/a = ${p}$.`, erreur: "signe du palier inversé (+b/a)" },
        ]);
        return {
          enonce: `<p>On considère l’équation différentielle $(E) : y' = ${a}y ${sg(b)}$ sur $\\mathbb{R}$.</p>`,
          questions: [{ type: "qcm", q: "Déterminer l’ensemble des solutions de $(E)$ sur $\\mathbb{R}$.", sujet: "solutions de y′ = ay + b", indice: "Une solution constante $y = k$ a une dérivée nulle : résous $0 = ak + b$.", options: h.melange(opts) }],
          correction: [
            { tex: `-\\dfrac{b}{a} = -\\dfrac{${b}}{${a}} = ${p}`, r: "On calcule le palier constant." },
            { tex: `y(x) = C${expT(a)} ${sg(p)},\\quad C \\in \\mathbb{R}`, r: "Formule générale." },
          ],
        };
      }
      return {
        enonce: `<p>Les solutions de $y' = ${a}y ${sg(b)}$ s’écrivent $y(x) = C${expT(a)} ${sg(p)}$. On impose $y(0) = ${y0}$.</p>`,
        questions: [{
          type: "nombre", q: "Calculer la valeur de la constante $C$.", sujet: "condition initiale avec palier", indice: "Remplace $x$ par $0$ dans l’expression de $y(x)$ : que vaut $e^0$ ?",
          reponse: c, unite: "", tol: { abs: 0.005 },
          pieges: distincts(c, [
            { v: y0, fb: `Tu as posé $C = y(0) = ${y0}$ en oubliant le palier $${p}$ dans $y(0) = C ${sg(p)}$.`, erreur: "palier oublié dans la condition initiale" },
            { v: y0 + p, fb: `Erreur de signe en isolant $C$ dans $C ${sg(p)} = ${y0}$.`, erreur: "signe faux en isolant C" },
          ]),
        }],
        correction: [
          { tex: `y(0) = C ${sg(p)} = ${y0} \\implies C = ${c}`, r: "On résout l’équation en C." },
        ],
      };
    },
  },

  /* 3 — oscillateur y'' + w^2 y = 0 */
  {
    id: "ed-oscillateur",
    titre: "Résoudre y″ + ω²y = 0",
    niveau: 2,
    capacites: ["maths-sexp 1.2.24", "maths-sm 1.3.19"],
    erreurs: [
      "ω² pris pour ω",
      "signe + et − confondus au second ordre",
      "division par ω oubliée pour B",
      "rôles de A et B échangés",
    ],
    gen(h) {
      const om = h.pick([2, 3, 4, 5]);
      const om2 = om * om;
      const mode = h.pick(["gen", "ci"]);
      if (mode === "gen") {
        const opts = sansDoublon([
          { t: `$A\\cos(${om}x) + B\\sin(${om}x)$`, ok: true },
          { t: `$A\\cos(${om2}x) + B\\sin(${om2}x)$`, fb: `$\\omega^2 = ${om2}$ donne $\\omega = \\sqrt{${om2}} = ${om}$, pas $${om2}$.`, erreur: "ω² pris pour ω" },
          { t: `$Ae^{${om2}x} + Be^{-${om2}x}$`, fb: `Tu as pris $\\omega^2 = ${om2}$ pour $\\omega$ et le signe $+$ pour un signe $-$ : ces fonctions résolvent $y'' - ${om2 * om2}y = 0$, pas $y'' + ${om2}y = 0$.`, erreur: "signe + et − confondus au second ordre" },
        ]);
        return {
          enonce: `<p>On considère l’équation différentielle $(E) : y'' + ${om2}y = 0$ sur $\\mathbb{R}$.</p>`,
          questions: [{ type: "qcm", q: "Déterminer la forme générale des solutions de $(E)$ ($A, B \\in \\mathbb{R}$).", sujet: "oscillateur harmonique", indice: "Dans $y'' + \\omega^2 y = 0$, que représente le coefficient de $y$ ?", options: h.melange(opts) }],
          correction: [{ tex: `\\omega = \\sqrt{${om2}} = ${om} \\implies y(x) = A\\cos(${om}x) + B\\sin(${om}x)`, r: "Formule de l’oscillateur." }],
        };
      }
      let A, B;
      do { A = h.pick([-3, -2, -1, 1, 2, 3, 4]); B = h.pick([-3, -2, -1, 1, 2, 3]); } while (A === B || A === om * B);
      const yp0 = om * B;
      return {
        enonce: `<p>Soit $y$ la solution de $y'' + ${om2}y = 0$ (de la forme $A\\cos(${om}x) + B\\sin(${om}x)$) vérifiant $y(0) = ${A}$ et $y'(0) = ${yp0}$.</p>`,
        questions: [{
          type: "nombre", q: "Calculer la valeur de la constante $B$.", sujet: "constante B de l’oscillateur", indice: "Dérive $y(x) = A\\cos(\\omega x) + B\\sin(\\omega x)$, puis remplace $x$ par $0$ dans $y'$.",
          reponse: B, unite: "", tol: { abs: 0.005 },
          pieges: distincts(B, [
            { v: yp0, fb: `Tu as oublié de diviser $y'(0) = ${yp0}$ par $\\omega = ${om}$ : $y'(0) = ${om}B$.`, erreur: "division par ω oubliée pour B" },
            { v: A, fb: `$y(0) = ${A}$ donne $A$, pas $B$.`, erreur: "rôles de A et B échangés" },
          ]),
        }],
        correction: [
          { tex: `y'(x) = -${om}A\\sin(${om}x) + ${om}B\\cos(${om}x) \\implies y'(0) = ${om}B = ${yp0}`, r: "On dérive puis on évalue en 0." },
          { tex: `B = \\dfrac{${yp0}}{${om}} = ${B}`, r: "On divise par ω." },
        ],
      };
    },
  },

  /* 4 — équation caractéristique y'' + ay' + by = 0 (3 cas) */
  {
    id: "ed-ordre2-carac",
    titre: "Équation caractéristique du second ordre",
    niveau: 2,
    capacites: ["maths-sexp 1.2.24", "maths-sm 1.3.19"],
    erreurs: [
      "facteur x oublié pour une racine double",
      "facteur e^{αx} oublié pour Δ < 0",
      "partie réelle et imaginaire inversées",
      "signe de la partie réelle inversé",
      "signe des racines inversé",
    ],
    gen(h) {
      const cas = h.pick(["pos", "nul", "neg"]);
      if (cas === "pos") {
        let r1, r2;
        do { r1 = h.pick([-3, -2, -1, 1, 2, 3]); r2 = h.pick([-3, -2, -1, 1, 2, 3]); } while (r1 >= r2 || r1 === -r2);
        const a = -(r1 + r2), b = r1 * r2;
        const eq = `y'' ${a === 0 ? "" : a === 1 ? "+ y'" : a === -1 ? "- y'" : `${sg(a)}y'`} ${sg(b)}y = 0`;
        const opts = sansDoublon([
          { t: `$A${expT(r1)} + B${expT(r2)}$`, ok: true },
          { t: `$A${expT(-r1)} + B${expT(-r2)}$`, fb: `Tu as inversé les signes des racines de $r^2 ${a === 0 ? "" : `${sgc(a)}r`} ${sg(b)} = 0$ : les racines sont $${r1}$ et $${r2}$.`, erreur: "signe des racines inversé" },
          { t: `$A${expT(-r1)} + B${expT(r2)}$`, fb: `Tu as inversé le signe de la première racine : $r_1 = ${r1}$, pas $${-r1}$.`, erreur: "signe des racines inversé" },
        ]);
        return {
          enonce: `<p>On considère l’équation différentielle $(E) : ${eq}$ sur $\\mathbb{R}$.</p>`,
          questions: [{ type: "qcm", q: "Déterminer la forme générale des solutions de $(E)$ ($A, B \\in \\mathbb{R}$).", sujet: "équation caractéristique Δ > 0", indice: "Remplace $y$ par $e^{rx}$ dans $(E)$ : tu obtiens une équation du second degré en $r$.", options: h.melange(opts) }],
          correction: [
            { tex: `r^2 ${a === 0 ? "" : `${sgc(a)}r`} ${sg(b)} = 0 \\implies r_1 = ${r1},\\ r_2 = ${r2}`, r: "Racines de l’équation caractéristique." },
            { tex: `y(x) = A${expT(r1)} + B${expT(r2)}`, r: "Cas Δ > 0." },
          ],
        };
      }
      if (cas === "nul") {
        const r0 = h.pick([-3, -2, -1, 1, 2, 3]);
        const a = -2 * r0, b = r0 * r0;
        const opts = sansDoublon([
          { t: `$(Ax + B)${expT(r0)}$`, ok: true },
          { t: `$C${expT(r0)}$`, fb: `Une équation du second ordre a deux constantes : pour une racine double $r_0 = ${r0}$, il faut le facteur $x$.`, erreur: "facteur x oublié pour une racine double" },
          { t: `$A${expT(r0)} + B${expT(r0)}$`, fb: `$A${expT(r0)} + B${expT(r0)} = (A + B)${expT(r0)}$ ne fait qu’une constante : pour une racine double $r_0 = ${r0}$, c’est le facteur $x$ qui apporte la seconde.`, erreur: "facteur x oublié pour une racine double" },
        ]);
        return {
          enonce: `<p>On considère $(E) : y'' ${sg(a)}y' + ${co(b)}y = 0$ sur $\\mathbb{R}$.</p>`,
          questions: [{ type: "qcm", q: "Déterminer la forme générale des solutions de $(E)$.", sujet: "racine double Δ = 0", indice: "Écris l’équation caractéristique et calcule son discriminant : que dit-il du nombre de racines ?", options: h.melange(opts) }],
          correction: [
            { tex: `r^2 ${sg(a)}r + ${b} = (r ${sg(-r0)})^2 = 0 \\implies r_0 = ${r0}`, r: "Discriminant nul : racine double." },
            { tex: `y(x) = (Ax + B)${expT(r0)},\\quad A,B \\in \\mathbb{R}`, r: "Cas Δ = 0." },
          ],
        };
      }
      let alpha, beta;
      do { alpha = h.pick([-3, -2, -1, 1, 2]); beta = h.pick([2, 3, 4]); } while (Math.abs(alpha) === beta);
      const a = -2 * alpha, b = alpha * alpha + beta * beta;
      // le signe de α est toujours proposé, avec l'oubli du facteur ou l'échange de α et β (jamais les deux : leurs morceaux
      // majoritaires désigneraient la bonne réponse)
      const opts = sansDoublon([
        { t: `$${expT(alpha)}\\bigl(A\\cos(${beta}x) + B\\sin(${beta}x)\\bigr)$`, ok: true },
        { t: `$${expT(-alpha)}\\bigl(A\\cos(${beta}x) + B\\sin(${beta}x)\\bigr)$`, fb: `Tu as inversé le signe de la partie réelle : $\\alpha = -\\dfrac{a}{2} = -\\dfrac{${a}}{2} = ${alpha}$, pas $${-alpha}$.`, erreur: "signe de la partie réelle inversé" },
        ...h.melange([
          { t: `$A\\cos(${beta}x) + B\\sin(${beta}x)$`, fb: `Tu as oublié le facteur $${expT(alpha)}$ porté par la partie réelle $\\alpha = ${alpha}$.`, erreur: "facteur e^{αx} oublié pour Δ < 0" },
          { t: `$${expT(beta)}\\bigl(A\\cos(${co(Math.abs(alpha))}x) + B\\sin(${co(Math.abs(alpha))}x)\\bigr)$`, fb: `Tu as échangé $\\alpha = ${alpha}$ et $\\beta = ${beta}$ : $\\alpha$ va dans l’exponentielle, $\\beta$ dans cos et sin.`, erreur: "partie réelle et imaginaire inversées" },
        ]).slice(0, 1),
      ]);
      return {
        enonce: `<p>On considère $(E) : y'' ${sg(a)}y' + ${b}y = 0$ sur $\\mathbb{R}$.</p>`,
        questions: [{ type: "qcm", q: "Déterminer la forme générale des solutions réelles de $(E)$ ($A, B \\in \\mathbb{R}$).", sujet: "racines complexes Δ < 0", indice: "Écris l’équation caractéristique et calcule son discriminant : son signe commande la forme des solutions.", options: h.melange(opts) }],
        correction: [
          { tex: `\\Delta = ${a * a - 4 * b} < 0 \\implies r = ${alpha} \\pm ${beta}i`, r: "Deux racines complexes conjuguées." },
          { tex: `y(x) = ${expT(alpha)}\\bigl(A\\cos(${beta}x) + B\\sin(${beta}x)\\bigr)`, r: "Cas Δ < 0." },
        ],
      };
    },
  },

  /* 5 — équation physique (RC, RL, refroidissement) */
  {
    id: "ed-physique-modele",
    titre: "Reconnaître y′ = ay + b en physique",
    niveau: 2,
    capacites: ["maths-sexp 1.2.23", "maths-sm 1.3.18"],
    erreurs: [
      "terme b recopié comme palier",
      "palier oublié dans la condition initiale",
      "constante de temps inversée",
      "constante C confondue avec le palier",
    ],
    gen(h) {
      const tau = h.pick([2, 4, 5, 10]);
      const E = h.pick([6, 10, 12, 20]);
      const y0 = h.pick([0, 2, 4]);
      const C = y0 - E;
      const mode = h.pick(["palier", "ci"]);
      if (mode === "palier") {
        const opts = sansDoublon([
          { t: `$u(t) = Ce^{-t/${tau}} + ${E}$`, ok: true },
          { t: `$u(t) = Ce^{-t/${tau}} + ${nb(E / tau)}$`, fb: `Tu as pris $b = ${nb(E / tau)}$ au lieu du palier $-b/a = ${E}$.`, erreur: "terme b recopié comme palier" },
          { t: `$u(t) = Ce^{-${tau}t} + ${nb(E / (tau * tau))}$`, fb: `En divisant par $${tau}$, le coefficient $a$ vaut $-1/${tau}$, pas $-${tau}$ ; le palier $-b/a$ vaut alors $E = ${E}$, pas $${nb(E / (tau * tau))}$.`, erreur: "constante de temps inversée" },
        ]);
        return {
          enonce: `<p>Une tension $u(t)$, en volts, vérifie l’équation $${tau}u'(t) + u(t) = ${E}$ pour $t \\ge 0$ ($t$ en secondes).</p>`,
          questions: [{ type: "qcm", q: "Quelle est la forme générale des solutions $u(t)$ ($C \\in \\mathbb{R}$) ?", sujet: "équation physique de type RC/RL", indice: "Divise l’équation par le coefficient de $u'$ pour la mettre sous la forme $u' = au + b$.", options: h.melange(opts) }],
          correction: [
            { tex: `u'(t) = -\\dfrac{1}{${tau}}u(t) + \\dfrac{${E}}{${tau}} = -\\dfrac{1}{${tau}}u(t) + ${nb(E / tau)}`, r: "On divise par le coefficient de u′." },
            { tex: `u(t) = Ce^{-t/${tau}} + ${E}`, r: "Le palier vaut −b/a = E." },
          ],
        };
      }
      return {
        enonce: `<p>Une tension (en V, avec $t$ en s) vérifie $${tau}u'(t) + u(t) = ${E}$ (donc $u(t) = Ce^{-t/${tau}} + ${E}$) avec la condition initiale $u(0) = ${y0}$.</p>`,
        questions: [{
          type: "nombre", q: "Calculer la constante $C$.", sujet: "condition initiale en physique", indice: "Remplace $t$ par $0$ dans l’expression de $u(t)$ : que vaut $e^0$ ?",
          reponse: C, unite: "V", tol: { abs: 0.005 },
          pieges: distincts(C, [
            { v: y0, fb: `Tu as posé $C = u(0) = ${y0}$ en oubliant le palier $+${E}$.`, erreur: "palier oublié dans la condition initiale" },
            { v: E, fb: `$C$ est l’écart initial au palier : $C = u(0) - ${E} = ${C}$, pas le palier lui-même.`, erreur: "constante C confondue avec le palier" },
          ]),
        }],
        correction: [{ tex: `u(0) = C + ${E} = ${y0} \\implies C = ${C}`, r: "On isole C." }],
      };
    },
  },

  /* 6 — changement de fonction (SM 1.3.20) */
  {
    id: "ed-sm-changement",
    titre: "Se ramener au cours (SM)",
    niveau: 3,
    capacites: ["maths-sm 1.3.20"],
    filieres: ["SM"],
    erreurs: [
      "terme b recopié comme palier",
      "signe perdu en isolant y",
      "signe moins mal distribué",
      "retour de z à y oublié",
    ],
    gen(h) {
      const SM = "<em>Filière SM. En PC et SVT, ce n’est pas à ton programme.</em>";
      if (h.pick(["const", "affine"]) === "affine") {
        // y' − a y = c x : z = y + p x + q avec a p = c et a q = p, donc y = C e^{ax} − p x − q
        const a = h.pick([2, 3]);
        const m = h.pick([-2, -1, 1, 2]);
        const p = a * m, q = m, c = a * p;
        const lin = (u, v) => `${u < 0 ? "-" : "+"} ${co(Math.abs(u))}x ${sg(v)}`;
        const tete = (u, v) => `${u < 0 ? "-" : ""}${co(Math.abs(u))}x ${sg(v)}`;      // en début de membre : ni « + » de tête, ni « -- »
        const opts = sansDoublon([
          { t: `$y(x) = Ce^{${a}x} ${lin(-p, -q)}\\ (C \\in \\mathbb{R})$`, ok: true },
          { t: `$y(x) = Ce^{${a}x} ${lin(p, q)}\\ (C \\in \\mathbb{R})$`, fb: `De $z = y ${sg(p)}x ${sg(q)}$, on tire $y = z ${sg(-p)}x ${sg(-q)}$ : les signes de $px + q$ changent en isolant $y$.`, erreur: "signe perdu en isolant y" },
          { t: `$y(x) = Ce^{${a}x} ${lin(-p, q)}\\ (C \\in \\mathbb{R})$`, fb: `Tu as mal distribué le signe moins : $-(${tete(p, q)}) = ${tete(-p, -q)}$, pas $${tete(-p, q)}$.`, erreur: "signe moins mal distribué" },
        ]);
        return {
          enonce: `<p>${SM} On considère l’équation $(E) : y' - ${a}y = ${c}x$ sur $\\mathbb{R}$. On pose $z(x) = y(x) + px + q$, où les constantes $p$ et $q$ sont choisies pour que $z' = ${a}z$.</p>`,
          questions: [{ type: "qcm", q: "Déterminer l’ensemble des solutions de $(E)$.", sujet: "se ramener à y′ = ay par un changement affine (SM)", indice: `Remplace $y'$ par $${a}y ${sg(c)}x$ dans $z' - ${a}z$, puis annule les termes en $x$ et les termes constants pour trouver $p$ puis $q$.`, options: h.melange(opts) }],
          correction: [
            { tex: `z' - ${a}z = (${c} - ${a}p)x + (p - ${a}q) \\implies p = ${p},\\ q = ${q}`, r: "On annule les termes en $x$ puis les constantes." },
            { tex: `z' = ${a}z \\implies z(x) = Ce^{${a}x}`, r: "Cas de $y' = ay$." },
            { tex: `y(x) = Ce^{${a}x} ${lin(-p, -q)},\\quad C \\in \\mathbb{R}`, r: "On revient à $y = z - px - q$." },
          ],
        };
      }
      const k = h.pick([2, 3, 4, -2, -3]);
      const rhs = 2 * k;
      const opts = sansDoublon([
        { t: `$y(x) = Ae^{x} + Be^{2x} ${sg(k)}$`, ok: true },
        { t: `$y(x) = Ae^{x} + Be^{2x} ${sg(rhs)}$`, fb: `Une constante $k$ solution vérifie $2k = ${rhs}$, donc $k = ${k}$, pas $${rhs}$.`, erreur: "terme b recopié comme palier" },
        { t: `$y(x) = Ae^{x} + Be^{2x}$`, fb: `Tu as donné $z$ au lieu de $y$ : de $z = y ${sg(-k)}$, on tire $y = z ${sg(k)}$.`, erreur: "retour de z à y oublié" },
      ]);
      return {
        enonce: `<p>${SM} On considère l’équation $(E) : y'' - 3y' + 2y = ${rhs}$ sur $\\mathbb{R}$. On cherche une fonction constante $k$ solution, puis on pose $z = y - k$.</p>`,
        questions: [{ type: "qcm", q: "Déterminer l’ensemble des solutions de $(E)$ ($A, B \\in \\mathbb{R}$).", sujet: "se ramener à y″ + ay′ + by = 0 (SM)", indice: "Une fonction constante $k$ a des dérivées nulles : que devient $(E)$ pour $y = k$ ?", options: h.melange(opts) }],
        correction: [
          { tex: `2k = ${rhs} \\implies k = ${k}`, r: "Solution particulière constante." },
          { tex: `z = y ${sg(-k)} \\text{ vérifie } z'' - 3z' + 2z = 0 \\implies z(x) = Ae^x + Be^{2x}`, r: "Racines 1 et 2 de r² − 3r + 2 = 0." },
          { tex: `y(x) = Ae^x + Be^{2x} ${sg(k)}`, r: "On revient à y = z + k." },
        ],
      };
    },
  },
];
