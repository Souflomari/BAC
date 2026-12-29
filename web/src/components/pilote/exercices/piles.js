// @ts-nocheck
/**
 * Exercices générés de la leçon « Les piles » (`piles`, V3). Format : voir `modele.js`. Chaque réponse est calculée par le code.
 *
 * Règles du plan (docs/refonte/specs/piles.md, §7) :
 *   - K vient d’un sujet cité (5·10³⁶ zinc-cuivre, 10¹⁸ zinc-nickel, 10²⁰⁰ aluminium-cuivre), ou de l’inverse de cette valeur quand
 *     l’équation est écrite dans l’autre sens ; ailleurs, la réaction est donnée par une observation ;
 *   - une paire de métaux suit toujours l’ordre Al, Zn, Cr, Fe, Ni, Cu, Ag : le premier s’oxyde ; jamais la paire zinc-chrome ;
 *   - les nombres du sujet de la réponse écrite (PC 2012 N, question 3) ne sont jamais tirés ;
 *   - la réponse se calcule depuis les données AFFICHÉES ; un piège à moins de 10 % de la réponse est écarté ;
 *   - une question ne redonne pas la valeur qu’une question précédente fait trouver.
 */
import { frTex, sciTex } from "./nombre.js";

const F = 9.65e4, FTEX = "9{,}65\\cdot10^{4}";
const CAP = (...n) => n.flatMap((i) => [`pc-pc 2.3.2.${i}`, `pc-sm 2.3.2.${i}`, `pc-svt 2.3.7.${i}`]);
const LG = (...l) => "\\begin{aligned}" + l.map((x) => "&" + x).join("\\\\") + "\\end{aligned}";
const m = (s) => `\\mathrm{${s}}`;
const TOL = { rel: 0.03 };
const num = (x, n = 3) => {
  x = Number(x.toPrecision(10));
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e5 || a < 1e-2)) return sciTex(x, n);
  return mil(frTex(x, Math.max(0, n - 1 - Math.floor(Math.log10(a || 1)))));
};
/** une espace fine entre les milliers */
const mil = (t) => t.replace(/^-?\d{4,}/, (e) => e.replace(/\B(?=(\d{3})+$)/g, "\\,"));
/** une donnée d’énoncé, sans zéros inutiles */
const dn = (x) => mil(String(Number(x.toPrecision(6))).replace(".", "{,}"));
/** « = » et la valeur entière quand trois chiffres suffisent, « ≈ » sinon */
const exact = (x) => {
  const c = [1, 2, 3].find((n) => Math.abs(Number(x.toPrecision(n)) - x) < Math.abs(x) * 1e-9);
  return c && x >= 1e-2 && x < 1e5 ? `=${dn(x)}` : `${c ? "=" : "\\approx"}${num(x, c || 3)}`;
};

/* ---------- les métaux, dans l’ordre où le premier d’une paire s’oxyde ---------- */
const MET = [
  { s: "Al", z: 3, M: 27, de: "d’aluminium", l: "l’aluminium", n: "aluminium" },
  { s: "Zn", z: 2, M: 65.4, de: "de zinc", l: "le zinc", n: "zinc" },
  { s: "Cr", z: 3, M: 52, de: "de chrome", l: "le chrome", n: "chrome" },
  { s: "Fe", z: 2, M: 56, de: "de fer", l: "le fer", n: "fer" },
  { s: "Ni", z: 2, M: 58.7, de: "de nickel", l: "le nickel", n: "nickel" },
  { s: "Cu", z: 2, M: 63.5, de: "de cuivre", l: "le cuivre", n: "cuivre" },
  { s: "Ag", z: 1, M: 108, de: "d’argent", l: "l’argent", n: "argent" },
];
const ION = (a) => `${a.s}^{${a.z === 1 ? "" : a.z}+}`;
const EL = (n) => (n === 1 ? "e^-" : `${n}\\,e^-`);
const k = (n) => (n === 1 ? "" : `${n}\\,`);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
/** a s’oxyde (borne −), b se dépose (borne +) */
function pile(h, ok = () => true) {
  return tire(() => {
    const i = h.int(0, MET.length - 2), j = h.int(i + 1, MET.length - 1);
    const a = MET[i], b = MET[j], g = pgcd(a.z, b.z);
    return { a, b, na: b.z / g, nb: a.z / g, ne: (a.z * b.z) / g };
  }, (p) => !(p.a.s === "Zn" && p.b.s === "Cr") && ok(p));
}
const ox = (a) => `${m(a.s)}\\rightleftarrows ${m(ION(a))}+${EL(a.z)}`;
const red = (b) => `${m(ION(b))}+${EL(b.z)}\\rightleftarrows ${m(b.s)}`;
const bilan = (p, na = p.na, nb = p.nb) => `${k(na)}${m(p.a.s)}+${k(nb)}${m(ION(p.b))}\\rightarrow ${k(na)}${m(ION(p.a))}+${k(nb)}${m(p.b.s)}`;
const sch = (g, d) => `$\\ominus\\ ${m(g.s)}/${m(ION(g))}//${m(ION(d))}/${m(d.s)}\\ \\oplus$`;
const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function pieges(rep, liste) {
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v) || Math.abs(p.v - rep) <= 0.1 * Math.abs(rep)) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= 0.07 * Math.max(Math.abs(q.v), Math.abs(p.v)))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) {
  let t = f();
  for (let i = 0; i < 400 && !ok(t); i++) t = f();
  return t;
}
/** la durée affichée : en minutes ou en heures, jamais en secondes */
const DUREES = [[10, "min"], [15, "min"], [20, "min"], [30, "min"], [45, "min"], [1, "h"], [1.5, "h"], [2, "h"], [3, "h"]];
const enS = ([v, u]) => v * (u === "h" ? 3600 : 60);
const dTex = ([v, u]) => `${dn(v)}\\ ${m(u)}`;
const FARADAY = `\${F=${FTEX}\\ ${m("C\\cdot mol^{-1}")}}$`;

/* ---------- les étiquettes d’erreur ---------- */
const E = {
  K: "critère d’évolution lu à l’envers",
  POL: "borne + et borne − échangées",
  COUR: "courant dans le sens des électrons",
  AN: "anode et cathode échangées",
  ORD: "métal et ions échangés dans le schéma",
  CHG: "charges non équilibrées",
  COEF: "coefficients échangés",
  NBE: "nombre d’électrons oublié",
  UNI: "durée laissée en minutes ou en heures",
  AFF: "signe de l’ampèremètre mal lu",
  VOL: "signe du voltmètre mal lu",
  LAM: "les deux lames supposées évoluer pareil",
  SGN: "signe de la variation de masse oublié",
  LIM: "réactif limitant mal choisi",
  INIT: "concentration et variation confondues",
  SENSC: "variation de concentration comptée à l’envers",
  PONT: "rôle du pont salin mal compris",
  USE: "état d’équilibre de la pile mal compris",
  FEM: "f.é.m. confondue avec une tension quelconque",
  NRJ: "pile vue comme une réserve d’électricité",
};

export const EXERCICES = [
  /* 1 : du critère au sens du courant */
  {
    id: "pil-sens", titre: "Du critère au sens du courant", niveau: 1, capacites: CAP(2, 3), erreurs: [E.K, E.POL, E.COUR],
    gen(h) {
      const S = h.pick([
        { a: MET[1], b: MET[5], na: 1, nb: 1, lk: 36, mk: 5, an: "2012, session normale" },
        { a: MET[1], b: MET[4], na: 1, nb: 1, lk: 18, mk: 1, an: "2011, session de rattrapage" },
        { a: MET[0], b: MET[5], na: 2, nb: 3, lk: 200, mk: 1, an: "2017, session normale" },
      ]);
      const env = h.int(0, 1) === 1;                       // l’équation est écrite dans le sens où la pile n’évolue pas
      const [R, P, nR, nP] = env ? [S.b, S.a, S.nb, S.na] : [S.a, S.b, S.na, S.nb];   // R : le métal écrit à gauche
      const lk = env ? -(S.lk + (S.mk === 5 ? 1 : 0)) : S.lk, mk = env ? (S.mk === 5 ? 2 : 1) : S.mk;
      const Ktex = `${mk === 1 ? "" : `${mk}\\cdot`}10^{${lk}}`;
      const C = [1e-3, 1e-2, 5e-2, 1e-1, 2e-1, 1];
      const [cR, cP] = tire(() => [h.pick(C), h.pick(C)], ([u, v]) => !(S.lk === 36 && u === 1e-2 && v === 1e-2));                // ions de R (formés dans le sens 1), ions de P (consommés)
      const q = cR ** nR / cP ** nP;
      const x = (n) => (n === 1 ? "" : `^{${n}}`);
      const dir = !env;
      const eq = `$$${LG(`${k(nR)}${m(R.s)}+${k(nP)}${m(ION(P))}`, `\\underset{2}{\\overset{1}{\\rightleftarrows}}\\ ${k(nR)}${m(ION(R))}+${k(nP)}${m(P.s)}`)}$$`;
      const e = (d, a) => `électrons : ${d.n} → ${a.n}`, c = (d, a) => `$I$ : ${d.n} → ${a.n}`;
      return {
        enonce: `<p>Une pile associe les couples $${m(ION(R))}/${m(R.s)}$ et $${m(ION(P))}/${m(P.s)}$. On écrit la réaction ainsi :</p>${eq}`
          + `<p>Sa constante d’équilibre vaut \${K=${Ktex}}$ (${env ? "calculée à partir d’un" : "d’après un"} sujet PC de ${S.an}).</p>`
          + `<p>Au départ : $[${m(ION(R))}]_i=${dn(cR)}\\ ${m("mol\\cdot L^{-1}")}$ et $[${m(ION(P))}]_i=${dn(cP)}\\ ${m("mol\\cdot L^{-1}")}$.</p>`,
        questions: [
          { type: "qcm", q: "Quand la pile débite, le système évolue dans…", options: h.melange([
            { t: "le sens direct (1)", ok: dir, ...(dir ? {} : { fb: "$Q_{r,i}$ est au-dessus de $K$ : $Q_r$ doit diminuer. Le sens direct, lui, l’augmente.", erreur: E.K }) },
            { t: "le sens inverse (2)", ok: !dir, ...(!dir ? {} : { fb: "$Q_{r,i}$ est au-dessous de $K$ : $Q_r$ doit augmenter. Le sens inverse, lui, le diminue.", erreur: E.K }) },
            { t: "aucun des deux", fb: "Il faudrait $Q_{r,i}=K$. Calcule $Q_{r,i}$ et compare." },
          ]) },
          { type: "qcm", q: "La borne − de la pile est la lame…", options: h.melange([
            { t: S.a.de, ok: true },
            { t: S.b.de, fb: `Dans le sens d’évolution, l’ion $${m(ION(S.b))}$ capte des électrons et devient du métal. Ils arrivent donc sur cette lame : c’est la borne +.`, erreur: E.POL },
          ]) },
          { type: "qcm", q: "Dans le fil, on a…", options: h.melange([
            { t: `${e(S.a, S.b)} ; ${c(S.b, S.a)}`, ok: true },
            { t: `${e(S.a, S.b)} ; ${c(S.a, S.b)}`, fb: "Le sens des électrons est bon. Mais le courant $I$ va toujours en sens inverse des électrons.", erreur: E.COUR },
            { t: `${e(S.b, S.a)} ; ${c(S.a, S.b)}`, fb: `Les deux sens sont bien opposés, mais les électrons partent du métal qui s’oxyde : ${S.a.l}.`, erreur: E.POL },
            { t: `${e(S.b, S.a)} ; ${c(S.b, S.a)}`, fb: `Le courant est bien placé. Les électrons, eux, vont dans l’autre sens : ils partent du métal qui s’oxyde, ${S.a.l}.`, erreur: E.COUR },
          ]) },
        ],
        correction: [
          { tex: LG(`Q_{r,i}=\\dfrac{[${m(ION(R))}]_i${x(nR)}}{[${m(ION(P))}]_i${x(nP)}}`, `Q_{r,i}${exact(q)}`), r: "Les solides n’y figurent pas ; les coefficients deviennent des exposants." },
          { tex: `Q_{r,i}${dir ? "<" : ">"}K`, r: `Le système évolue dans le sens ${dir ? "direct (1)" : "inverse (2)"}.` },
          { tex: ox(S.a), r: `Dans ce sens, ${S.a.l} est consommé : il cède des électrons, c’est la borne −.` },
          { t: `Les électrons vont de la lame ${S.a.de} à la lame ${S.b.de}, par le fil. Le courant va dans l’autre sens.` },
        ],
      };
    },
  },

  /* 2 : le schéma conventionnel */
  {
    id: "pil-schema", titre: "Le schéma conventionnel", niveau: 1, capacites: CAP(1), erreurs: [E.POL, E.ORD, E.LAM],
    gen(h) {
      const p = pile(h), cas = h.int(0, 2);
      const info = [
        `Quand la pile débite, la réaction est $${bilan(p)}$.`,
        `Quand la pile débite, des électrons quittent la lame ${p.a.de} par le fil.`,
        `Quand la pile débite, un dépôt ${p.b.de} se forme sur la lame ${p.b.de}.`,
      ][cas];
      const [u, v] = h.melange([p.a, p.b]);
      return {
        enonce: `<p>Une pile est faite d’une lame ${u.de} dans une solution d’ions $${m(ION(u))}$, et d’une lame ${v.de} dans une solution d’ions $${m(ION(v))}$. ${info}</p>`,
        questions: [
          { type: "qcm", q: "Son schéma conventionnel est…", options: h.melange([
            { t: sch(p.a, p.b), ok: true },
            { t: sch(p.b, p.a), fb: `La borne − s’écrit à gauche. C’est la lame qui cède des électrons : ${p.a.l}.`, erreur: E.POL },
            { t: `$\\ominus\\ ${m(ION(p.a))}/${m(p.a.s)}//${m(p.b.s)}/${m(ION(p.b))}\\ \\oplus$`, fb: "Les bornes sont bien placées. Mais le pont // relie deux solutions : les ions se mettent près de lui, les métaux aux deux bouts.", erreur: E.ORD },
          ]) },
          { type: "qcm", q: "Pendant que cette pile débite…", options: h.melange([
            { t: `la lame ${p.a.de} perd de la masse`, ok: true },
            { t: `la lame ${p.b.de} perd de la masse`, fb: `C’est la borne +. Des ions $${m(ION(p.b))}$ s’y déposent : sa masse augmente.`, erreur: E.POL },
            { t: "les deux lames perdent de la masse", fb: "Une lame s’oxyde et perd des atomes. Sur l’autre, des ions deviennent des atomes : elle en gagne.", erreur: E.LAM },
          ]) },
        ],
        correction: [
          { t: `${cap1(p.a.l)} s’oxyde : c’est la borne −, écrite à gauche. ${cap1(p.b.l)} est la borne +, écrite à droite.` },
          { tex: `\\ominus\\ ${m(p.a.s)}/${m(ION(p.a))}//${m(ION(p.b))}/${m(p.b.s)}\\ \\oplus`, r: "Les métaux aux deux bouts, les ions près du pont salin." },
          { tex: ox(p.a), r: `${cap1(p.a.l)} passe en solution : cette lame perd de la masse, l’autre en gagne.` },
        ],
      };
    },
  },

  /* 3 : une seule information */
  {
    id: "pil-information", titre: "Une seule information, toute la pile", niveau: 2, capacites: CAP(3), erreurs: [E.POL, E.AFF, E.VOL, E.COUR, E.AN],
    gen(h) {
      const p = pile(h), { a, b } = p, [u, v] = h.melange([a, b]), i = h.pick([20, 35, 50, 80, 120]);
      const comSur = h.pick([a, b]), autre = comSur === a ? b : a, sg = comSur === a ? "+" : "−";
      const cas = h.int(0, 5);
      const [info, pourquoi] = [
        [`On branche un ampèremètre entre les deux lames, sa borne COM reliée à la lame ${comSur.de}. Il affiche $${sg === "+" ? "+" : "-"}${i}\\ ${m("mA")}$.`,
          sg === "+" ? `L’affichage est positif : le courant sort de l’appareil par COM. Il va donc vers la lame ${a.de}, qui est la borne −.` : `L’affichage est négatif : le courant entre dans l’appareil par COM. Il vient donc de la lame ${b.de}, qui est la borne +.`],
        [`La pile ne débite pas. On branche un voltmètre, sa borne COM sur la lame ${comSur.de}, sa borne V sur la lame ${autre.de}. Il affiche une tension ${sg === "+" ? "positive" : "négative"}.`,
          `Le voltmètre mesure $V$ de la lame ${autre.de} moins $V$ de la lame ${comSur.de}. Ce nombre est ${sg === "+" ? "positif" : "négatif"} : la lame ${b.de} est au potentiel le plus haut, c’est la borne +.`],
        [`Quand la pile débite, un dépôt ${b.de} se forme sur la lame ${b.de}.`, `Des ions $${m(ION(b))}$ deviennent des atomes : ils captent des électrons. C’est une réduction, donc la borne +.`],
        [`Quand la pile débite, la lame ${a.de} perd de la masse.`, `${cap1(a.l)} passe en solution : il cède des électrons. C’est une oxydation, donc la borne −.`],
        [`Le pont salin contient du nitrate de potassium. Quand la pile débite, ses ions $${m("K^+")}$ vont vers la solution d’ions $${m(ION(b))}$.`, `Cette solution perd des ions positifs $${m(ION(b))}$ : les ions $${m("K^+")}$ les remplacent. Les ions $${m(ION(b))}$ captent donc des électrons : borne +.`],
        [`Quand la pile débite, la concentration des ions $${m(ION(a))}$ augmente.`, `Des atomes ${a.de} deviennent des ions : ils cèdent des électrons. C’est une oxydation, donc la borne −.`],
      ][cas];
      const op = (x, d, f) => `anode : ${x.n} ; électrons : ${d.n} → ${f.n}`;
      return {
        enonce: `<p>Une pile associe une lame ${u.de} et une lame ${v.de}, chacune dans une solution de ses ions. ${info}</p>`,
        questions: [
          { type: "qcm", q: "La borne + est la lame…", options: h.melange([
            { t: b.de, ok: true },
            { t: a.de, fb: cas === 0 ? "Le courant sort de la borne + de la pile. Il entre dans l’ampèremètre par la borne A quand l’affichage est positif, par COM quand il est négatif." : cas === 1 ? "La borne + est la lame au potentiel le plus haut. Le voltmètre affiche $V$(borne V) − $V$(borne COM) : regarde son signe." : "Demande-toi quelle lame cède des électrons : celle-là est la borne −.", erreur: cas === 0 ? E.AFF : cas === 1 ? E.VOL : E.POL },
          ]) },
          { type: "qcm", q: "L’anode, et le sens des électrons dans le fil :", options: h.melange([
            { t: op(a, a, b), ok: true },
            { t: op(b, a, b), fb: "Le sens des électrons est bon. L’anode est l’électrode de l’oxydation : celle d’où partent les électrons.", erreur: E.AN },
            { t: op(a, b, a), fb: "L’anode est bonne. L’oxydation y libère des électrons : ils en partent, ils n’y arrivent pas. Le courant, lui, y arrive.", erreur: E.COUR },
            { t: op(b, b, a), fb: `C’est cohérent, mais à l’envers : cela ferait de la lame ${b.de} la borne −.`, erreur: E.POL },
          ]) },
        ],
        correction: [
          { t: pourquoi },
          { t: `Borne − : lame ${a.de}, oxydation, anode. Borne + : lame ${b.de}, réduction, cathode.` },
          { t: `Dans le fil, les électrons vont de la borne − à la borne +, donc de la lame ${a.de} à la lame ${b.de}.` },
        ],
      };
    },
  },

  /* 4 : les équations */
  {
    id: "pil-equations", titre: "Les deux équations et le bilan", niveau: 1, capacites: CAP(4), erreurs: [E.POL, E.CHG, E.COEF, E.NBE],
    gen(h) {
      const p = pile(h, (x) => x.a.z !== x.b.z), { a, b, na, nb, ne } = p;
      // deux bilans dans chaque sens : la liste ne souffle pas la question a
      const [n1, n2, fbF, erF] = h.pick([
        [1, 1, `Compte les charges : $+${b.z}$ à gauche, $+${a.z}$ à droite. Il faut autant d’électrons cédés que captés.`, E.CHG],
        [nb, na, `Les coefficients sont échangés : ${a.l} céderait ${nb * a.z} électrons, et les ions $${m(ION(b))}$ en capteraient ${na * b.z}.`, E.COEF],
      ]);
      const envers = (x, y) => `${k(x)}${m(ION(a))}+${k(y)}${m(b.s)}\\rightarrow ${k(x)}${m(a.s)}+${k(y)}${m(ION(b))}`;
      const fbE = `Le sens est inversé : quand la pile débite, ${a.l} est à la borne −, il s’oxyde. Il doit être à gauche de la flèche.`;
      return {
        enonce: `<p>On considère la pile :</p>$$\\ominus\\ ${m(a.s)}/${m(ION(a))}//${m(ION(b))}/${m(b.s)}\\ \\oplus$$<p>Elle débite.</p>`,
        questions: [
          { type: "qcm", q: "À la borne +, on écrit…", options: h.melange([
            { t: `$${red(b)}$`, ok: true },
            { t: `$${m(b.s)}\\rightleftarrows ${m(ION(b))}+${EL(b.z)}$`, fb: "Écrite ainsi, l’équation libère des électrons. À la borne +, ils arrivent et ils sont captés.", erreur: E.POL },
            { t: `$${red(a)}$`, fb: `Ce couple est à gauche du schéma : c’est celui de la borne −.`, erreur: E.POL },
          ]) },
          { type: "qcm", q: "Le bilan de la pile s’écrit…", options: h.melange([
            { t: `$${bilan(p)}$`, ok: true },
            { t: `$${bilan(p, n1, n2)}$`, fb: fbF, erreur: erF },
            { t: `$${envers(na, nb)}$`, fb: fbE, erreur: E.POL },
            { t: `$${envers(n1, n2)}$`, fb: fbE, erreur: E.POL },
          ]) },
          { type: "nombre", q: "Combien d’électrons sont échangés pour un bilan écrit avec les plus petits coefficients entiers ?", reponse: ne, tol: { abs: 0.01 }, unite: "",
            indice: `Multiplie le nombre d’atomes ${a.de} du bilan par le nombre d’électrons que cède chacun.`,
            pieges: pieges(ne, [{ v: a.z + b.z, fb: "On n’ajoute pas les électrons cédés et les électrons captés : ce sont les mêmes.", erreur: E.NBE }, ...[a.z, b.z].filter((z) => z > 1).map((z) => ({ v: z, fb: `${z}, c’est pour un seul atome ou un seul ion. Le bilan en compte plusieurs.`, erreur: E.NBE })), { v: 1, fb: "Regarde les deux équations : combien d’électrons chaque espèce cède-t-elle ou capte-t-elle ?", erreur: E.NBE }]) },
        ],
        correction: [
          { tex: ox(a), r: `Borne −, à multiplier par ${na}.` },
          { tex: red(b), r: `Borne +, à multiplier par ${nb}.` },
          { tex: bilan(p), r: `Il passe ${ne} électrons : ${na} × ${a.z} = ${nb} × ${b.z}.` },
        ],
      };
    },
  },

  /* 5 : la masse d’une lame */
  {
    id: "pil-masse", titre: "La masse d’une lame", niveau: 2, capacites: CAP(5), erreurs: [E.NBE, E.UNI, E.SGN],
    gen(h) {
      const p = pile(h), { a, b } = p, X = h.pick([a, b]), s = X === a ? -1 : 1;
      const { I, D } = tire(() => ({ I: h.pick([50, 80, 100, 150, 200, 250, 300, 400]), D: h.pick(DUREES) }), (t) => t.I * enS(t.D) >= 1e5 && !(a.s === "Zn" && b.s === "Cu" && t.I === 50 && t.D[1] === "h" && t.D[0] === 1));
      const Q = (I / 1000) * enS(D), ne = Q / F, n = ne / X.z, dm = s * n * X.M * 1000;
      return {
        enonce: `<p>La pile $\\ominus\\ ${m(a.s)}/${m(ION(a))}//${m(ION(b))}/${m(b.s)}\\ \\oplus$ débite un courant constant $I=${I}\\ ${m("mA")}$ pendant $${dTex(D)}$.</p>`
          + `<p>Données : ${FARADAY} ; $M(${m(X.s)})=${dn(X.M)}\\ ${m("g\\cdot mol^{-1}")}$.</p>`,
        questions: [
          { type: "nombre", q: "Calcule la quantité d’électrons $n(e^-)$ qui a traversé le fil.", reponse: ne, tol: TOL, unite: "mol",
            indice: "$Q=I\\,\\Delta t=n(e^-)\\,F$, avec $I$ en ampères et $\\Delta t$ en secondes.",
            pieges: pieges(ne, [
              { v: ((I / 1000) * D[0]) / F, fb: `Convertis la durée en secondes : $${dTex(D)}=${dn(enS(D))}\\ ${m("s")}$.`, erreur: E.UNI },
              ...(D[1] === "h" ? [{ v: ((I / 1000) * D[0] * 60) / F, fb: `Ta durée est en minutes. En secondes : $${dTex(D)}=${dn(enS(D))}\\ ${m("s")}$.`, erreur: E.UNI }] : []),
              { v: ne * 1000, fb: `Convertis l’intensité : $${I}\\ ${m("mA")}=${dn(I / 1000)}\\ ${m("A")}$.` },
              { v: Q, fb: "C’est la charge $Q$, en coulombs. Divise par $F$ pour avoir des moles d’électrons." },
            ]) },
          { type: "nombre", q: `Calcule la variation de masse de la lame ${X.de}, $\\Delta m=m_{\\text{fin}}-m_{\\text{début}}$, en milligrammes et avec son signe.`, reponse: dm, tol: TOL, unite: "mg",
            indice: `Combien d’électrons pour un atome ${X.de} ? La lame perd-elle des atomes, ou en gagne-t-elle ?`,
            pieges: pieges(dm, [
              { v: -dm, fb: s < 0 ? "La valeur est bonne, pas le signe : cette lame est la borne −, elle s’oxyde et perd de la masse." : "La valeur est bonne, pas le signe : cette lame est la borne +, des atomes s’y déposent.", erreur: E.SGN },
              ...(X.z > 1 ? [{ v: dm * X.z, fb: `Un atome ${X.de} met en jeu ${X.z} électrons : divise $n(e^-)$ par ${X.z}.`, erreur: E.NBE }] : []),
              { v: dm / 1000, fb: "C’est la valeur en grammes. On la demande en milligrammes." },
            ]) },
        ],
        correction: [
          { tex: LG(`Q=${dn(I / 1000)}\\times${dn(enS(D))}=${dn(Q)}\\ ${m("C")}`, `n(e^-)=\\dfrac{Q}{F}\\approx${num(ne)}\\ ${m("mol")}`), r: "En ampères et en secondes." },
          { tex: X === a ? ox(X) : red(X), r: X === a ? "Borne − : oxydation, la lame perd des atomes." : "Borne + : réduction, la lame gagne des atomes." },
          { tex: LG(`n(${m(X.s)})=${X.z === 1 ? "n(e^-)" : `\\dfrac{n(e^-)}{${X.z}}`}\\approx${num(n)}\\ ${m("mol")}`, `\\Delta m=${s < 0 ? "-" : "+"}n(${m(X.s)})\\,M(${m(X.s)})`, `\\Delta m\\approx${s < 0 ? "" : "+"}${num(dm / 1000)}\\ ${m("g")}=${s < 0 ? "" : "+"}${num(dm)}\\ ${m("mg")}`), r: "Les moles, puis la masse, avec son signe." },
        ],
      };
    },
  },

  /* 6 : la durée maximale */
  {
    id: "pil-duree-max", titre: "La durée maximale de fonctionnement", niveau: 3, capacites: CAP(5), erreurs: [E.LIM, E.NBE, E.UNI],
    gen(h) {
      const oppose = h.int(0, 1) === 1;                    // une fois sur deux, comparer les moles sans les électrons trompe
      const t = tire(() => {
        const p = pile(h), V = h.pick([50, 100, 150, 200, 250]), c = h.pick([0.02, 0.05, 0.1, 0.15, 0.2]), I = h.pick([20, 40, 50, 60, 80, 100, 150]);
        const ma = h.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3, 5]);
        const nA = ma / p.a.M, nB = (V / 1000) * c, eA = p.a.z * nA, eB = p.b.z * nB;
        return { p, V, c, I, ma, nA, nB, eA, eB, h: (Math.min(eA, eB) * F) / (I / 1000) / 3600 };
      }, (x) => Math.max(x.eA, x.eB) >= 1.3 * Math.min(x.eA, x.eB) && x.h >= 0.8 && x.h <= 60 && !(x.V === 200 && x.c === 0.02 && x.I === 150)
        && Math.max(x.nA, x.nB) >= 1.1 * Math.min(x.nA, x.nB) && (!oppose || (x.nA < x.nB) !== (x.eA < x.eB)));
      const { p, V, c, I, ma, nA, nB, eA, eB } = t, { a, b } = p, ionLim = eB < eA, ne = Math.min(eA, eB), Q = ne * F, dt = Q / (I / 1000), H = dt / 3600;
      const Hautre = (Math.max(eA, eB) * F) / (I / 1000) / 3600, z = ionLim ? b.z : a.z;
      return {
        enonce: `<p>Pile $\\ominus\\ ${m(a.s)}/${m(ION(a))}//${m(ION(b))}/${m(b.s)}\\ \\oplus$. La partie immergée de la lame ${a.de} pèse $${dn(ma)}\\ ${m("g")}$. Du côté de la lame ${b.de}, il y a $${V}\\ ${m("mL")}$ de solution, avec $[${m(ION(b))}]=${dn(c)}\\ ${m("mol\\cdot L^{-1}")}$.</p>`
          + `<p>La pile débite $I=${I}\\ ${m("mA")}$, supposée constante, jusqu’à l’épuisement d’un réactif.</p>`
          + `<p>Données : ${FARADAY} ; $M(${m(a.s)})=${dn(a.M)}\\ ${m("g\\cdot mol^{-1}")}$.</p>`,
        questions: [
          { type: "qcm", q: "Le réactif limitant est…", options: h.melange([
            { t: `le métal, $${m(a.s)}$`, ok: !ionLim, ...(ionLim ? { fb: `Compare les électrons possibles : ce métal peut en céder $${num(eA)}\\ ${m("mol")}$, les ions $${m(ION(b))}$ en captent moins.`, erreur: E.LIM } : {}) },
            { t: `les ions, $${m(ION(b))}$`, ok: ionLim, ...(!ionLim ? { fb: `Compare les électrons possibles : ces ions peuvent en capter $${num(eB)}\\ ${m("mol")}$, le métal en cède moins.`, erreur: E.LIM } : {}) },
          ]) },
          { type: "nombre", q: "Calcule la durée maximale $\\Delta t_{max}$, en heures.", reponse: H, tol: TOL, unite: "h",
            indice: "Trois pas : les moles d’électrons que peut échanger le réactif limitant, la charge $Q_{max}$, puis la durée.",
            pieges: pieges(H, [
              { v: Hautre, fb: "Tu as fait le calcul avec l’autre réactif : il en reste quand la pile s’arrête.", erreur: E.LIM },
              ...(z > 1 ? [{ v: H / z, fb: `Il manque les ${z} électrons par ${ionLim ? "ion" : "atome"}.`, erreur: E.NBE }] : []),
              { v: dt, fb: "C’est la durée en secondes. Divise par 3 600.", erreur: E.UNI },
              { v: dt / 60, fb: "C’est la durée en minutes. Divise encore par 60.", erreur: E.UNI },
              { v: H / 1000, fb: `Convertis l’intensité : $${I}\\ ${m("mA")}=${dn(I / 1000)}\\ ${m("A")}$.` },
            ]) },
        ],
        correction: [
          { tex: LG(`n(${m(a.s)})=\\dfrac{${dn(ma)}}{${dn(a.M)}}\\approx${num(nA)}\\ ${m("mol")}`, `n(${m(ION(b))})=${dn(V / 1000)}\\times${dn(c)}=${num(nB)}\\ ${m("mol")}`), r: "Les quantités de départ." },
          { tex: LG(`${m(a.s)}:\\ ${k(a.z)}n\\approx${num(eA)}\\ ${m("mol")}\\ \\text{d’électrons}`, `${m(ION(b))}:\\ ${k(b.z)}n=${num(eB)}\\ ${m("mol")}\\ \\text{d’électrons}`), r: `Le plus petit nombre fixe la durée : ${ionLim ? "les ions sont limitants" : "le métal est limitant"}.` },
          { tex: LG(`Q_{max}=n(e^-)\\,F\\approx${num(Q)}\\ ${m("C")}`, `\\Delta t_{max}=\\dfrac{Q_{max}}{I}\\approx${num(dt)}\\ ${m("s")}`, `\\Delta t_{max}\\approx${num(H)}\\ ${m("h")}`), r: "La charge, puis la durée, puis la conversion." },
        ],
      };
    },
  },

  /* 7 : une concentration à la fin */
  {
    id: "pil-concentration", titre: "Concentration et charge débitée", niveau: 2, capacites: CAP(5), erreurs: [E.NBE, E.INIT, E.SENSC, E.UNI],
    gen(h) {
      const envers = h.int(0, 1) === 1;
      if (envers) {
        const t = tire(() => {
          const p = pile(h), V = h.pick([50, 80, 100, 150, 200]), ci = h.pick([0.1, 0.2, 0.3, 0.4, 0.5]), cf = h.pick([0.04, 0.05, 0.08, 0.12, 0.15, 0.25, 0.35]);
          return { p, V, ci, cf };
        }, (x) => x.ci - x.cf >= 0.04 && Math.abs(x.ci - 2 * x.cf) > 0.1 * x.ci);
        const { p, V, ci, cf } = t, { a, b } = p, dn_ = (ci - cf) * (V / 1000), q = b.z * dn_ * F;
        return {
          enonce: `<p>Pile $\\ominus\\ ${m(a.s)}/${m(ION(a))}//${m(ION(b))}/${m(b.s)}\\ \\oplus$. La solution d’ions $${m(ION(b))}$ a un volume de $${V}\\ ${m("mL")}$. Sa concentration passe de $${dn(ci)}$ à $${dn(cf)}\\ ${m("mol\\cdot L^{-1}")}$ pendant que la pile débite.</p><p>Donnée : ${FARADAY}.</p>`,
          questions: [
            { type: "nombre", q: "Calcule la quantité d’électricité $Q$ débitée par la pile.", reponse: q, tol: TOL, unite: "C",
              indice: `Combien de moles d’ions $${m(ION(b))}$ ont disparu ? Combien d’électrons chacun a-t-il captés ?`,
              pieges: pieges(q, [
                ...(b.z > 1 ? [{ v: q / b.z, fb: `Chaque ion $${m(ION(b))}$ capte ${b.z} électrons.`, erreur: E.NBE }] : []),
                { v: b.z * cf * (V / 1000) * F, fb: "Tu as pris les ions qui restent. Ceux qui comptent sont ceux qui ont disparu.", erreur: E.INIT },
                { v: b.z * ci * (V / 1000) * F, fb: "Tu as pris tous les ions du départ. Il en reste à la fin.", erreur: E.INIT },
                { v: q * 1000, fb: "Convertis le volume en litres." },
              ]) },
          ],
          correction: [
            { tex: LG(`n=(${dn(ci)}-${dn(cf)})\\times${dn(V / 1000)}`, `n=${num(dn_)}\\ ${m("mol")}`), r: `Les ions $${m(ION(b))}$ disparus.` },
            { tex: red(b), r: `Chaque ion capte ${b.z} électron${b.z > 1 ? "s" : ""}.` },
            { tex: LG(`Q=${b.z === 1 ? "" : `${b.z}\\,`}n\\,F`, `Q\\approx${num(q)}\\ ${m("C")}`), r: "La charge portée par ces électrons." },
          ],
        };
      }
      const t = tire(() => {
        const p = pile(h), X = h.pick([p.a, p.b]), s = X === p.a ? 1 : -1, V = h.pick([50, 100, 150, 200]), c0 = h.pick([0.05, 0.1, 0.15, 0.2]), I = h.pick([100, 150, 200, 250, 300, 400, 500]), D = h.pick(DUREES);
        const dc = ((I / 1000) * enS(D)) / F / X.z / (V / 1000);
        return { p, X, s, V, c0, I, D, dc, c: c0 + s * dc };
      }, (x) => x.dc >= 0.2 * x.c0 && x.c >= 0.2 * x.c0 && x.dc <= 1.5 * x.c0 && Math.abs(x.dc - x.c) > 0.1 * x.c);
      const { p, X, s, V, c0, I, D, dc, c } = t, { a, b } = p, Q = (I / 1000) * enS(D);
      return {
        enonce: `<p>La pile $\\ominus\\ ${m(a.s)}/${m(ION(a))}//${m(ION(b))}/${m(b.s)}\\ \\oplus$ débite $I=${I}\\ ${m("mA")}$ pendant $${dTex(D)}$.</p>`
          + `<p>Au départ, $[${m(ION(X))}]_0=${dn(c0)}\\ ${m("mol\\cdot L^{-1}")}$, dans $${V}\\ ${m("mL")}$ de solution. Donnée : ${FARADAY}.</p>`,
        questions: [
          { type: "qcm", q: `Pendant ce temps, la concentration des ions $${m(ION(X))}$…`, options: h.melange([
            { t: "augmente", ok: s > 0, ...(s > 0 ? {} : { fb: `Ces ions sont du côté de la borne + : ils captent des électrons et se déposent. Ils disparaissent de la solution.`, erreur: E.SENSC }) },
            { t: "diminue", ok: s < 0, ...(s < 0 ? {} : { fb: `Ces ions sont du côté de la borne − : la lame s’oxyde et en fabrique.`, erreur: E.SENSC }) },
            { t: "ne change pas", fb: "Une pile qui débite transforme de la matière : le métal d’un côté, les ions de l’autre." },
          ]) },
          { type: "nombre", q: `Calcule $[${m(ION(X))}]$ à la fin.`, reponse: c, tol: TOL, unite: "mol·L⁻¹",
            indice: `De la charge aux électrons, des électrons aux ions $${m(ION(X))}$, puis divise par le volume.`,
            pieges: pieges(c, [
              { v: dc, fb: "C’est la variation de concentration. Il reste à tenir compte des ions présents au départ.", erreur: E.INIT },
              { v: c0 - s * dc, fb: s > 0 ? "Ici les ions s’ajoutent : la lame s’oxyde." : "Ici les ions disparaissent : ils se déposent.", erreur: E.SENSC },
              ...(X.z > 1 ? [{ v: c0 + s * dc * X.z, fb: `${c0 + s * dc * X.z < 0 ? "Une concentration négative est impossible. " : ""}Il faut ${X.z} électrons par ion $${m(ION(X))}$ : divise $n(e^-)$ par ${X.z}.`, erreur: E.NBE }] : []),
              { v: c0 + (s * dc * D[0]) / enS(D), fb: "Tu retrouves presque la concentration de départ : la durée doit être en secondes.", erreur: E.UNI },
            ]) },
        ],
        correction: [
          { tex: LG(`n(e^-)=\\dfrac{I\\,\\Delta t}{F}=\\dfrac{${dn(Q)}}{${FTEX}}`, `n(e^-)\\approx${num(Q / F)}\\ ${m("mol")}`), r: "En ampères et en secondes." },
          { tex: X === a ? ox(X) : red(X), r: X === a ? "Borne − : des ions se forment." : "Borne + : des ions sont consommés." },
          { tex: LG(`[${m(ION(X))}]=[${m(ION(X))}]_0${s > 0 ? "+" : "-"}\\dfrac{n(e^-)}{${X.z === 1 ? "" : `${X.z}\\,`}V}`, `[${m(ION(X))}]\\approx${num(c)}\\ ${m("mol\\cdot L^{-1}")}`), r: "On part de la concentration de départ." },
        ],
      };
    },
  },

  /* 8 : les idées fausses */
  {
    id: "pil-idees", titre: "Les idées fausses, une à une", niveau: 1, capacites: CAP(2, 3), erreurs: [E.PONT, E.USE, E.FEM, E.NRJ, E.POL],
    gen(h) {
      const p = pile(h), { a, b } = p;
      const Q = [
        { f: "pont", q: "On retire le pont salin d’une pile qui débite. L’ampèremètre indique alors…", o: [["une intensité nulle", 1], ["la même intensité", 0, "Le fil est toujours là, mais rien ne ferme plus le circuit entre les deux solutions.", E.PONT], ["une intensité plus grande", 0, "Le pont n’est pas un obstacle : sans lui, les ions ne peuvent plus passer d’une solution à l’autre.", E.PONT]],
          c: "Sans pont, le circuit est ouvert : les ions ne passent plus d’une solution à l’autre, et le courant s’arrête." },
        { f: "pont", q: "On remplace le pont salin par une bande de papier. Pour que la pile débite, on imbibe ce papier…", o: [["d’eau salée", 1], ["d’huile", 0, "L’huile ne contient pas d’ions mobiles : le circuit reste ouvert.", E.PONT], ["d’eau distillée", 0, "L’eau distillée ne contient presque pas d’ions : elle conduit très mal.", E.PONT]],
          c: "Un pont salin conduit par ses ions. L’eau salée en contient beaucoup, l’huile et l’eau distillée presque pas." },
        { f: "eq", q: "Une pile est usée. On peut affirmer que…", o: [["$Q_r=K$", 1], ["$Q_r=0$", 0, "$Q_r$ ne s’annule pas : il a rejoint une valeur bien précise.", E.USE], ["tous les réactifs ont disparu", 0, "Il reste souvent beaucoup de métal. C’est l’équilibre qui arrête la pile.", E.USE]],
          c: "Une pile usée a atteint l’équilibre : $Q_r=K$. Elle ne débite plus." },
        { f: "eq", q: "Une pile débite. Son quotient $Q_r$ est alors…", o: [["différent de $K$", 1], ["égal à $K$", 0, "À l’équilibre, plus rien ne pousse les électrons : $I=0$.", E.USE], ["égal à 0", 0, "$Q_r=0$ voudrait dire qu’il n’y a aucun ion du côté de la borne −. Ce n’est pas une condition pour débiter.", E.USE]],
          c: "Une pile qui débite est un système hors équilibre : $Q_r\\neq K$." },
        { q: "Pour mesurer la f.é.m. d’une pile, on branche…", o: [["un voltmètre, sur la pile seule", 1], ["un voltmètre, sur la pile et sa lampe allumée", 0, "Quand la pile débite, la tension entre ses bornes est plus petite que sa f.é.m.", E.FEM], ["un ampèremètre, sur la pile seule", 0, "Un ampèremètre mesure une intensité, pas une tension.", E.FEM]],
          c: "La f.é.m. est la tension entre la borne + et la borne − quand la pile ne débite pas. Elle se mesure au voltmètre." },
        { q: `Dans la pile $\\ominus\\ ${m(a.s)}/${m(ION(a))}//${m(ION(b))}/${m(b.s)}\\ \\oplus$, on remplace la demi-pile ${a.de} par une demi-pile d’argent. De l’argent se dépose. La lame ${b.de}…`, o: [["devient la borne −", 1], ["reste la borne +", 0, "Le signe ne tient pas au métal. Les ions argent captent des électrons : qui les cède ?", E.POL], ["n’a plus de signe", 0, "Toute pile a une borne + et une borne −. Seule la réaction dit laquelle.", E.POL]],
          c: `L’argent se dépose : c’est la borne +. ${cap1(b.l)} cède alors les électrons, c’est la borne −. Le signe d’une lame dépend de la réaction.`, ok: b.s !== "Ag" },
        { q: "Dans une pile, l’énergie électrique vient…", o: [["de la réaction chimique", 1], ["d’électricité rangée dans les lames", 0, "Une pile ne range pas d’électricité. Elle en produit tant que la réaction avance.", E.NRJ], ["des ions du pont salin", 0, "Le pont ferme le circuit, mais ses ions ne réagissent pas.", E.PONT]],
          c: "Une pile convertit en énergie électrique une partie de l’énergie libérée par la réaction." },
        { f: "pont", q: "Une pile est posée sur une table, sans fil entre ses bornes. Dans le pont salin, le courant est…", o: [["nul", 1], ["faible, mais il dure", 0, "Le pont ne suffit pas seul : sans le fil, le circuit reste ouvert.", E.PONT], ["le même qu’avec le fil", 0, "Il faut deux chemins. Sans le fil, les électrons ne peuvent pas aller d’une lame à l’autre.", E.PONT]],
          c: "Il faut deux chemins : le fil pour les électrons, le pont pour les ions. S’il en manque un, rien ne circule." },
      ].filter((x) => x.ok !== false);
      // jamais deux questions de la même famille : l’une soufflerait l’autre
      const T = h.melange(Q).filter((x, i, L) => !x.f || L.findIndex((y) => y.f === x.f) === i).slice(0, 3);
      return {
        enonce: "<p>Trois questions rapides, sans calcul.</p>",
        questions: T.map((x) => ({ type: "qcm", q: x.q, options: h.melange(x.o.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true } : { t, fb, erreur }))) })),
        correction: T.map((x) => ({ t: x.c })),
      };
    },
  },
];
