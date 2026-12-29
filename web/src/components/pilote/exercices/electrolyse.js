// @ts-nocheck
/**
 * Exercices générés de la leçon « L’électrolyse » (`electrolyse`, V3). Format : voir `modele.js`. Chaque réponse est
 * calculée par le code.
 *
 * Règles du plan (docs/refonte/specs/electrolyse.md, §7) :
 *   - les couples sont toujours donnés, avec les produits observés ; V_m est toujours donnée ;
 *   - tolérance 2 à 3 % sur un calcul, 12 % sur une lecture ; un piège trop près de la réponse est écarté ;
 *   - une masse sous 1 mg est refusée ; un dépôt que les ions disponibles ne permettent pas aussi (sauf `ely-solution`) ;
 *   - les nombres du sujet de la réponse écrite (PC 2018 N : 20,72 g en 3600 s) ne sont jamais tirés ;
 *   - la réponse se calcule depuis les données affichées ; une question ne redonne pas la valeur qu'une autre fait trouver.
 */
import { frTex, sciTex } from "./nombre.js";

const F = 9.65e4, FTEX = "9{,}65\\cdot10^{4}";
const CAP = (pc, sm) => [...pc.map((k) => `pc-pc 2.3.3.${k}`), ...sm.map((k) => `pc-sm 2.3.3.${k}`)];
const LG = (...l) => "\\begin{aligned}" + l.map((x) => "&" + x).join("\\\\") + "\\end{aligned}";
const m = (s) => `\\mathrm{${s}}`;
const TOL = { rel: 0.03 };
const num = (x, n = 3) => {
  x = Number(x.toPrecision(10));
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e5 || a < 1e-2)) return sciTex(x, n);
  return mil(frTex(x, Math.max(0, n - 1 - Math.floor(Math.log10(a || 1)))));
};
const mil = (t) => t.replace(/^-?\d{4,}/, (e) => e.replace(/\B(?=(\d{3})+$)/g, "\\,"));
const dn = (x) => mil(String(Number(x.toPrecision(6))).replace(".", "{,}"));
const FARADAY = `\${F=${FTEX}\\ ${m("C\\cdot mol^{-1}")}}$`;
const fM = (s, M) => `$M(${m(s)})=${dn(M)}\\ ${m("g\\cdot mol^{-1}")}$`;

/* ---------- les espèces ---------- */
const part = (a) => (a.de.startsWith("d’") ? `de l’${a.de.slice(2)}` : `du ${a.de.slice(3)}`);
const MET = [
  { s: "Ag", z: 1, M: 108, de: "d’argent" },
  { s: "Cu", z: 2, M: 63.5, de: "de cuivre" },
  { s: "Ni", z: 2, M: 58.7, de: "de nickel" },
  { s: "Zn", z: 2, M: 65.4, de: "de zinc" },
  { s: "Sn", z: 2, M: 118.7, de: "d’étain" },
  { s: "Au", z: 3, M: 197, de: "d’or" },
  { s: "Cr", z: 3, M: 52, de: "de chrome" },
];
const ION = (a) => `${a.s}^{${a.z === 1 ? "" : a.z}+}`;
const HAL = [
  { s: "Cl", gaz: "le dichlore", de: "de dichlore", g: "Cl_2", i: "Cl^-" },
  { s: "Br", gaz: "le dibrome", de: "de dibrome", g: "Br_2", i: "Br^-" },
  { s: "I", gaz: "le diiode", de: "de diiode", g: "I_2", i: "I^-" },
];
/** Les halogénures qui restent dissous avec l'ion du métal : AgCl, AgBr et AgI précipitent ; I⁻ réagit seul avec Cu²⁺ et Au³⁺. */
const halDe = (a) => (a.s === "Ag" ? [] : HAL.filter((x) => !(x.s === "I" && (a.s === "Cu" || a.s === "Au"))));
const METHAL = MET.filter((a) => halDe(a).length);
const EL = (n) => (n === 1 ? "e^-" : `${n}\\,e^-`);
const k = (n) => (n === 1 ? "" : `${n}\\,`);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const red = (a) => `${m(ION(a))}+${EL(a.z)}\\rightleftarrows ${m(a.s)}`;
const oxHal = (x) => `2\\,${m(x.i)}\\rightleftarrows ${m(x.g)}+2\\,e^-`;
const oxEau = `2\\,${m("H_2O")}\\rightleftarrows ${m("O_2")}+4\\,${m("H^+")}+4\\,e^-`;
const couples = (a, x) => `$${m(ION(a))}/${m(a.s)}$ et $${x ? `${m(x.g)}/${m(x.i)}` : `${m("O_2")}/${m("H_2O")}`}$`;
/** les coefficients justes du métal et du produit de l'anode (halogène x, ou dioxygène si x = null) */
function coefs(a, x) {
  const z = x ? 2 : 4, l = (a.z * z) / pgcd(a.z, z);
  return [l / a.z, l / z];
}
/** bilan d'une électrolyse, écrit avec les coefficients donnés (justes par défaut) */
function bilan(a, x, [nm, ng] = coefs(a, x)) {
  if (x) return `${k(nm)}${m(ION(a))}+${k(2 * ng)}${m(x.i)}\\rightarrow ${k(nm)}${m(a.s)}+${k(ng)}${m(x.g)}`;
  return `${k(nm)}${m(ION(a))}+${k(2 * ng)}${m("H_2O")}\\rightarrow ${k(nm)}${m(a.s)}+${k(ng)}${m("O_2")}+${k(4 * ng)}${m("H^+")}`;
}
/** deux bilans aux charges inégales : les coefficients laissés à 1, puis échangés ; si 1 et 1 sont justes, un côté doublé */
function bilansFaux(a, x) {
  const [nm, ng] = coefs(a, x);
  return nm === 1 && ng === 1 ? [[2, 1], [1, 2]] : [[1, 1], [ng, nm]];
}

function pieges(rep, liste, marge = 0.1) {
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v) || Math.abs(p.v - rep) <= marge * Math.abs(rep)) continue;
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
const DUREES = [[10, "min"], [20, "min"], [30, "min"], [45, "min"], [1, "h"], [1.5, "h"], [2, "h"], [3, "h"], [5, "h"]];
const enS = ([v, u]) => v * (u === "h" ? 3600 : 60);
const dTex = ([v, u]) => `${dn(v)}\\ ${m(u)}`;
/** la durée en heures passée en minutes, mais pas en secondes : `f` donne la réponse fausse pour `v` « secondes » */
const enMin = (D, f) => (D[1] === "h" ? [{ v: f(D[0] * 60), fb: `Ta durée est en minutes. En secondes : $${dn(enS(D))}\\ ${m("s")}$.`, erreur: E.UNI }] : []);
const INT = [0.05, 0.1, 0.2, 0.4, 0.5, 0.8, 1, 1.5, 2, 3, 5];

const E = {
  POL: "borne + et borne − échangées",
  COUR: "sens du courant ou des électrons à revoir",
  SAVOIR: "électrodes jugées impossibles à nommer",
  SOL: "électrons dessinés dans la solution",
  NBE: "mauvais nombre d’électrons",
  OXR: "oxydation et réduction échangées",
  EAU: "le métal supposé réagir à la place de l’eau",
  UNI: "durée dans la mauvaise unité",
  CALC: "relation mal inversée ou mal calculée",
  VM: "volume molaire oublié ou à l’envers",
  GEN: "le générateur supposé apporter la matière",
  FORCE: "forcer confondu avec accélérer",
  SOURCE: "l’électrolyseur vu comme une source d’énergie",
  TENS: "la quantité lue sur la tension",
  UNIV: "F supposée dépendre du métal ou du réglage",
  BILAN: "bilan mal fait entre les deux électrodes",
};

export const EXERCICES = [
  /* 1 : anode et cathode */
  {
    id: "ely-electrodes", titre: "Anode et cathode", niveau: 1, capacites: CAP([2], [1]), erreurs: [E.POL, E.COUR, E.OXR, E.SAVOIR],
    gen(h) {
      const a = h.pick(METHAL), x = h.pick(halDe(a));
      const noms = ["E_1", "E_2"], i = h.int(0, 1), ca = noms[i], an = noms[1 - i];   // ca : la cathode
      const cas = h.int(0, 2);
      const info = [
        `L’électrode $${an}$ est reliée à la borne + du générateur, $${ca}$ à la borne −.`,
        `Dans les fils, le courant $I$ arrive à l’électrode $${an}$ depuis le générateur.`,
        `On observe un dépôt ${a.de} sur l’électrode $${ca}$.`,
      ][cas];
      return {
        enonce: `<p>On fait l’électrolyse d’une solution contenant des ions $${m(ION(a))}$ et $${m(x.i)}$, avec deux électrodes en graphite $E_1$ et $E_2$. ${info}</p>`,
        questions: [
          { type: "qcm", q: "L’anode est…", options: h.melange([
            { t: `$${an}$`, ok: true },
            { t: `$${ca}$`, fb: "Regarde l’indice donné : la borne +, le courant, ou le métal qui se dépose. L’anode est l’électrode de l’oxydation, reliée à la borne +.", erreur: [E.POL, E.COUR, E.OXR][cas] },
            { t: "impossible à dire", fb: "Une seule information suffit : la borne, le sens du courant ou ce qui se forme.", erreur: E.SAVOIR },
          ]) },
          { type: "qcm", q: "Dans les fils, les électrons vont…", options: h.melange([
            { t: `de $${an}$ vers $${ca}$`, ok: true },
            { t: `de $${ca}$ vers $${an}$`, fb: "Les électrons partent de l’anode, où ils sont cédés. Le courant $I$, lui, va en sens inverse.", erreur: E.COUR },
            { t: "dans les deux sens", fb: "Un générateur continu les pousse dans un seul sens.", erreur: E.COUR },
          ]) },
        ],
        correction: [
          { t: `$${an}$ est l’anode : borne +, oxydation de $${m(x.i)}$. $${ca}$ est la cathode : borne −, réduction de $${m(ION(a))}$.` },
          { tex: oxHal(x), r: "À l’anode, des électrons sont cédés." },
          { tex: red(a), r: "À la cathode, ils sont captés." },
          { t: `Les électrons vont de $${an}$ vers $${ca}$, à travers le générateur.` },
        ],
      };
    },
  },
  /* 2 : le montage à partir d'un énoncé */
  {
    id: "ely-schema", titre: "Le montage à partir d’un énoncé", niveau: 1, capacites: CAP([3], [2]), erreurs: [E.POL, E.COUR, E.SOL],
    gen(h) {
      const a = h.pick(METHAL), x = h.pick(halDe(a)), objet = h.pick([...(a.s === "Cu" ? [] : ["une plaque de cuivre"]), "une clé en acier", "un anneau en laiton", "une cuillère en fer"]);
      return {
        enonce: `<p>On veut déposer ${part(a)} sur ${objet}. On plonge l’objet dans une solution contenant des ions $${m(ION(a))}$ et $${m(x.i)}$, avec une électrode en graphite, et on branche un générateur. Il se forme ${part(a)} sur l’objet et du ${x.gaz.slice(3)} sur le graphite.</p>`,
        questions: [
          { type: "qcm", q: "Comment brancher ?", options: h.melange([
            { t: "l’objet à la borne −, le graphite à la borne +", ok: true },
            { t: "l’objet à la borne +, le graphite à la borne −", fb: "À la borne +, l’objet serait l’anode, où l’on cède des électrons. Or les ions du métal doivent en capter.", erreur: E.POL },
            { t: "les deux électrodes à la même borne", fb: "Le courant n’existe que si les deux bornes sont reliées, chacune à une électrode.", erreur: E.POL },
          ]) },
          { type: "qcm", q: "Sur le schéma, le courant $I$ sort du générateur par…", options: h.melange([
            { t: "la borne +", ok: true },
            { t: "la borne −", fb: "Hors du générateur, le courant conventionnel sort par la borne +.", erreur: E.COUR },
            { t: "les deux bornes", fb: "Le courant sort par une borne et rentre par l’autre.", erreur: E.COUR },
          ]) },
          { type: "qcm", q: "Que dessine-t-on dans la solution ?", options: h.melange([
            { t: "des ions qui se déplacent", ok: true },
            { t: "des électrons qui se déplacent", fb: "Les électrons restent dans les métaux. Dans une solution, ce sont les ions.", erreur: E.SOL },
            { t: "des atomes qui se déplacent", fb: "Un atome n’est pas chargé : il ne transporte pas de courant.", erreur: E.SOL },
          ]) },
        ],
        correction: [
          { t: `L’objet est la cathode (réduction, borne −) ; le graphite est l’anode (oxydation, borne +).` },
          { t: "Le courant sort de la borne + et va à l’anode. Les électrons vont de l’anode à la cathode par les fils." },
          { tex: bilan(a, x), r: "Le bilan, une seule flèche." },
        ],
      };
    },
  },
  /* 3 : les équations */
  {
    id: "ely-equations", titre: "Les demi-équations et le bilan", niveau: 2, capacites: CAP([4], [3]), erreurs: [E.NBE, E.OXR, E.EAU],
    gen(h) {
      const a = h.pick(MET), eau = h.int(0, 3) === 0 || !halDe(a).length, x = eau ? null : h.pick(halDe(a));
      const ne = x ? (a.z * 2) / pgcd(a.z, 2) : (a.z * 4) / pgcd(a.z, 4);
      const anode = x ? oxHal(x) : oxEau;
      const lesAutres = x
        ? [
          { t: `$${m(x.g)}+2\\,e^-\\rightleftarrows 2\\,${m(x.i)}$`, fb: "Écrite ainsi, elle capte des électrons : c’est une réduction, pas celle de l’anode.", erreur: E.OXR },
          { t: `$${red(a)}$`, fb: "C’est la réaction de la cathode, où le métal se dépose.", erreur: E.OXR },
        ]
        : [
          { t: `$${m("O_2")}+4\\,${m("H^+")}+4\\,e^-\\rightleftarrows 2\\,${m("H_2O")}$`, fb: "Elle consomme du dioxygène et capte des électrons : c’est l’écriture d’une réduction.", erreur: E.OXR },
          { t: `$${red(a)}$`, fb: "C’est la réaction de la cathode, où le métal se dépose.", erreur: E.EAU },
        ];
      return {
        enonce: `<p>On fait l’électrolyse d’une solution qui contient des ions $${m(ION(a))}$${x ? ` et $${m(x.i)}$` : ""}. Les couples sont ${couples(a, x)}. Un dépôt ${a.de} se forme à la cathode, et ${x ? `du ${x.gaz.slice(3)}` : "du dioxygène"} à l’anode.</p>`,
        questions: [
          { type: "qcm", q: "À l’anode, on écrit…", options: h.melange([{ t: `$${anode}$`, ok: true }, ...lesAutres]) },
          { type: "qcm", q: "Le bilan de l’électrolyse est…", options: h.melange([
            { t: `$${bilan(a, x)}$`, ok: true },
            { t: `$${bilan(a, x, bilansFaux(a, x)[0])}$`, fb: "Compte les charges à gauche et à droite : elles ne sont pas égales. Les électrons cédés et captés doivent être en même nombre.", erreur: E.NBE },
            { t: `$${bilan(a, x, bilansFaux(a, x)[1])}$`, fb: "Compte les charges à gauche et à droite : elles ne sont pas égales. Les électrons cédés et captés doivent être en même nombre.", erreur: E.NBE },
          ]) },
          { type: "nombre", q: "Combien d’électrons sont échangés pour ce bilan ?", reponse: ne, tol: { abs: 0.01 }, unite: "",
            indice: "Multiplie le nombre d’atomes du métal dans le bilan par les électrons de chacun.",
            pieges: pieges(ne, [
              { v: a.z, fb: "C’est le nombre pour un seul atome de métal. Le bilan peut en compter plusieurs.", erreur: E.NBE },
              { v: x ? 2 : 4, fb: "C’est le nombre pour une seule molécule formée à l’anode. Le bilan peut en compter plusieurs.", erreur: E.NBE },
              { v: a.z + (x ? 2 : 4), fb: "On n’ajoute pas les électrons cédés et captés : ce sont les mêmes.", erreur: E.NBE },
            ], 0.01) },
        ],
        correction: [
          { tex: red(a), r: "Cathode : réduction, le métal se dépose." },
          { tex: anode, r: "Anode : oxydation." },
          { tex: bilan(a, x), r: `${ne} électrons échangés.` },
        ],
      };
    },
  },
  /* 4 : la masse */
  {
    id: "ely-masse", titre: "La masse déposée", niveau: 2, capacites: CAP([5], [4]), erreurs: [E.NBE, E.UNI, E.CALC],
    gen(h) {
      const a = h.pick(MET);
      const { I, D } = tire(() => ({ I: h.pick(INT), D: h.pick(DUREES) }), (t) => { const q = t.I * enS(t.D), masse = (q / (a.z * F)) * a.M; return masse >= 1e-3 && masse <= 100 && q >= 100; });
      const Q = I * enS(D), ne = Q / F, n = ne / a.z, mas = n * a.M;
      return {
        enonce: `<p>On électrolyse une solution d’ions $${m(ION(a))}$ avec un courant constant $I=${dn(I)}\\ ${m("A")}$ pendant $${dTex(D)}$. Le métal se dépose à la cathode : $${red(a)}$.</p>`
          + `<p>Données : ${FARADAY} ; ${fM(a.s, a.M)}.</p>`,
        questions: [
          { type: "nombre", q: "Calcule la quantité d’électrons $n(e^-)$ qui a traversé le circuit.", reponse: ne, tol: TOL, unite: "mol",
            indice: "$Q=I\\,\\Delta t=n(e^-)\\,F$, avec $\\Delta t$ en secondes.",
            pieges: pieges(ne, [
              { v: (I * D[0]) / F, fb: `Convertis la durée en secondes : $${dTex(D)}=${dn(enS(D))}\\ ${m("s")}$.`, erreur: E.UNI },
              ...(D[1] === "h" ? [{ v: (I * D[0] * 60) / F, fb: `Ta durée est en minutes. En secondes : $${dn(enS(D))}\\ ${m("s")}$.`, erreur: E.UNI }] : []),
              { v: Q, fb: "C’est la charge $Q$, en coulombs. Divise par $F$.", erreur: E.CALC },
              { v: Q * F, fb: "Tu as multiplié par $F$. Or $Q=n(e^-)\\,F$.", erreur: E.CALC },
            ]) },
          { type: "nombre", q: `Calcule la masse ${a.de} déposée.`, reponse: mas, tol: TOL, unite: "g",
            indice: "Combien d’électrons pour un atome du métal ? Puis $m=n\\,M$.",
            pieges: pieges(mas, [
              ...(a.z > 1 ? [{ v: ne * a.M, fb: `Un atome ${a.de} met en jeu ${a.z} électrons : divise $n(e^-)$ par ${a.z}.`, erreur: E.NBE }] : []),
              { v: mas * 1000, fb: "C’est la valeur en milligrammes. On la demande en grammes.", erreur: E.CALC },
              { v: n, fb: "C’est la quantité de métal, en moles. Multiplie par la masse molaire.", erreur: E.CALC },
              { v: ((I * D[0]) / (a.z * F)) * a.M, fb: `La durée est à convertir en secondes : $${dTex(D)}=${dn(enS(D))}\\ ${m("s")}$.`, erreur: E.UNI },
              ...enMin(D, (v) => ((I * v) / (a.z * F)) * a.M),
            ]) },
        ],
        correction: [
          { tex: LG(`Q=${dn(I)}\\times${dn(enS(D))}=${dn(Q)}\\ ${m("C")}`, `n(e^-)=\\dfrac{Q}{F}\\approx${num(ne)}\\ ${m("mol")}`), r: "En ampères et en secondes." },
          { tex: LG(`n(${m(a.s)})=\\dfrac{n(e^-)}{${a.z}}\\approx${num(n)}\\ ${m("mol")}`, `m=n\\,M\\approx${num(mas)}\\ ${m("g")}`), r: `${a.z} électron${a.z > 1 ? "s" : ""} par atome.` },
        ],
      };
    },
  },
  /* 5 : la durée ou l'intensité */
  {
    id: "ely-duree-intensite", titre: "La durée ou l’intensité", niveau: 2, capacites: CAP([5], [4]), erreurs: [E.NBE, E.UNI, E.CALC],
    gen(h) {
      const a = h.pick(MET), dur = h.int(0, 1) === 0;
      const { I, D, mas } = tire(() => {
        const I = h.pick(INT), D = h.pick(DUREES), masse = ((I * enS(D)) / (a.z * F)) * a.M;
        const arr = Number(masse.toPrecision(3));
        return { I, D, mas: arr };
      }, (t) => t.mas >= 1e-3 && t.mas <= 60 && !(Math.abs(t.mas - 20.72) < 0.3 && enS(t.D) === 3600));
      const n = mas / a.M, ne = n * a.z, Q = ne * F, t = Q / I, tmin = t / 60;
      const iVal = Q / enS(D);
      return dur ? {
        enonce: `<p>On électrolyse une solution d’ions $${m(ION(a))}$ avec un courant $I=${dn(I)}\\ ${m("A")}$. On veut déposer $${dn(mas)}\\ ${m("g")}$ ${a.de} à la cathode.</p><p>Données : ${FARADAY} ; ${fM(a.s, a.M)}.</p>`,
        questions: [
          { type: "nombre", q: "Détermine la durée nécessaire, en minutes.", reponse: tmin, tol: TOL, unite: "min",
            indice: "$n$ du métal, puis $n(e^-)$, puis $Q$, puis $\\Delta t=Q/I$ (en secondes).",
            pieges: pieges(tmin, [
              ...(a.z > 1 ? [{ v: tmin / a.z, fb: `Chaque atome met en jeu ${a.z} électrons : la charge est ${a.z} fois plus grande.`, erreur: E.NBE }] : []),
              { v: t, fb: "C’est la durée en secondes. On la demande en minutes.", erreur: E.UNI },
              { v: tmin * I * I, fb: "Vérifie $\\Delta t=Q/I$ : un courant plus fort donne une durée plus courte.", erreur: E.CALC },
            ]) },
        ],
        correction: [
          { tex: LG(`n(${m(a.s)})=\\dfrac{m}{M}\\approx${num(n)}\\ ${m("mol")}`, `n(e^-)=${a.z}\\,n\\approx${num(ne)}\\ ${m("mol")}`), r: `${a.z} électron${a.z > 1 ? "s" : ""} par atome.` },
          { tex: LG(`\\Delta t=\\dfrac{n(e^-)\\,F}{I}\\approx${num(t)}\\ ${m("s")}`, `\\Delta t\\approx${num(tmin)}\\ ${m("min")}`), r: "Puis on passe en minutes." },
        ],
      } : {
        enonce: `<p>On électrolyse une solution d’ions $${m(ION(a))}$ pendant $${dTex(D)}$. Il se dépose $${dn(mas)}\\ ${m("g")}$ ${a.de} à la cathode.</p><p>Données : ${FARADAY} ; ${fM(a.s, a.M)}.</p>`,
        questions: [
          { type: "nombre", q: "Détermine l’intensité du courant.", reponse: iVal, tol: TOL, unite: "A",
            indice: "$Q=n(e^-)\\,F$, puis $I=Q/\\Delta t$, avec $\\Delta t$ en secondes.",
            pieges: pieges(iVal, [
              ...(a.z > 1 ? [{ v: iVal / a.z, fb: `Chaque atome met en jeu ${a.z} électrons.`, erreur: E.NBE }] : []),
              { v: Q / D[0], fb: `La durée doit être en secondes : $${dTex(D)}=${dn(enS(D))}\\ ${m("s")}$.`, erreur: E.UNI },
              ...enMin(D, (v) => Q / v),
              { v: Q * enS(D), fb: "$I=Q/\\Delta t$ : on divise par la durée.", erreur: E.CALC },
            ]) },
        ],
        correction: [
          { tex: LG(`n(e^-)=${a.z}\\,\\dfrac{m}{M}\\approx${num(ne)}\\ ${m("mol")}`, `Q=n(e^-)\\,F\\approx${num(Q)}\\ ${m("C")}`), r: "La charge qui est passée." },
          { tex: `I=\\dfrac{Q}{\\Delta t}\\approx${num(iVal)}\\ ${m("A")}`, r: "La durée en secondes." },
        ],
      };
    },
  },
  /* 6 : le volume de gaz */
  {
    id: "ely-volume", titre: "Le volume d’un gaz", niveau: 2, capacites: CAP([5], [4]), erreurs: [E.NBE, E.UNI, E.VM],
    gen(h) {
      const g = h.pick([
        { s: "Cl_2", nom: "le dichlore", de: "de dichlore", z: 2, eq: oxHal(HAL[0]), elec: "à l’anode" },
        { s: "H_2", nom: "le dihydrogène", de: "de dihydrogène", z: 2, eq: `2\\,${m("H_2O")}+2\\,e^-\\rightleftarrows ${m("H_2")}+2\\,${m("HO^-")}`, elec: "à la cathode" },
        { s: "O_2", nom: "le dioxygène", de: "de dioxygène", z: 4, eq: oxEau, elec: "à l’anode" },
      ]);
      const Vm = h.pick([24, 25, 22.4]);
      const { I, D } = tire(() => ({ I: h.pick(INT), D: h.pick(DUREES) }), (t) => { const V = ((t.I * enS(t.D)) / (g.z * F)) * Vm; return V >= 0.01 && V <= 100; });
      const ne = (I * enS(D)) / F, n = ne / g.z, V = n * Vm;
      return {
        enonce: `<p>Pendant une électrolyse, $${m(g.s)}$ se forme ${g.elec} : $${g.eq}$. Le courant vaut $I=${dn(I)}\\ ${m("A")}$ pendant $${dTex(D)}$.</p><p>Données : ${FARADAY} ; $V_m=${dn(Vm)}\\ ${m("L\\cdot mol^{-1}")}$.</p>`,
        questions: [
          { type: "nombre", q: `Calcule le volume ${g.de} formé.`, reponse: V, tol: TOL, unite: "L",
            indice: "$n(e^-)$, puis la quantité de gaz avec la demi-équation, puis $V=n\\,V_m$.",
            pieges: pieges(V, [
              { v: ne * Vm, fb: `La demi-équation donne ${g.z} électrons pour une molécule de gaz : divise $n(e^-)$ par ${g.z}.`, erreur: E.NBE },
              { v: n / Vm, fb: "On multiplie par $V_m$ : $V=n\\,V_m$.", erreur: E.VM },
              { v: ((I * D[0]) / (g.z * F)) * Vm, fb: `Convertis la durée en secondes : $${dn(enS(D))}\\ ${m("s")}$.`, erreur: E.UNI },
              ...enMin(D, (v) => ((I * v) / (g.z * F)) * Vm),
              { v: n, fb: "C’est la quantité de gaz, en moles. Multiplie par $V_m$.", erreur: E.VM },
            ]) },
        ],
        correction: [
          { tex: `n(e^-)=\\dfrac{I\\,\\Delta t}{F}\\approx${num(ne)}\\ ${m("mol")}`, r: "La durée en secondes." },
          { tex: LG(`n(${m(g.s)})=\\dfrac{n(e^-)}{${g.z}}\\approx${num(n)}\\ ${m("mol")}`, `V=n\\,V_m\\approx${num(V)}\\ ${m("L")}`), r: `${g.z} électrons par molécule.` },
        ],
      };
    },
  },
  /* 7 : assez d'ions ? */
  {
    id: "ely-solution", titre: "La solution suffit-elle ?", niveau: 3, capacites: CAP([5], [4]), erreurs: [E.GEN, E.NBE, E.CALC],
    gen(h) {
      const a = h.pick(MET.slice(0, 5));
      // les volumes diffèrent : la solution la plus concentrée n'est pas toujours celle qui contient le plus d'ions
      const VOL = [0.1, 0.2, 0.25, 0.5], cas = h.pick(["1", "2", "1", "2", "deux", "aucune"]);
      const d = tire(() => {
        const I = h.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5]), mn = h.pick([15, 20, 30, 45, 60]);
        const besoin = (I * mn * 60) / (a.z * F);
        const [V1, V2, V3] = h.melange(VOL);
        const conc = (V, suffit) => Number(((besoin / V) * h.pick(suffit ? [1.3, 1.5, 1.8] : [0.4, 0.5, 0.65])).toPrecision(2));
        const c1 = conc(V1, cas === "1" || cas === "deux"), c2 = conc(V2, cas === "2" || cas === "deux");
        const c3 = Number(((besoin / V3) * h.pick([1.8, 2.2, 2.5, 3])).toPrecision(2));
        return { I, mn, besoin, V1, V2, V3, c1, c2, c3 };
      }, (t) => Math.min(t.c1, t.c2) > 0.001 && Math.max(t.c1, t.c2, t.c3) < 3 && t.c1 !== t.c2);
      const n3 = d.c3 * d.V3, cf = (n3 - d.besoin) / d.V3, masse = d.besoin * a.M;
      const sol = (c, V) => `$${dn(V)}\\ ${m("L")}$ à $${dn(c)}\\ ${m("mol\\cdot L^{-1}")}$`;
      const fbSeule = cas === "deux" ? "Elle suffit, mais calcule aussi $C\\,V$ pour l’autre solution."
        : "Calcule $C\\,V$ : cette solution contient moins d’ions qu’il n’en faut. Le générateur n’en fournit pas.";
      const FB = {
        1: fbSeule, 2: fbSeule,
        deux: "Une solution au moins contient trop peu d’ions : compare $C\\,V$ avec la quantité nécessaire.",
        aucune: "Une solution au moins contient assez d’ions : compare $C\\,V$ avec la quantité nécessaire.",
      };
      const opt = (cle, t) => (cle === cas ? { t, ok: true } : { t, fb: FB[cle], erreur: cas === "deux" || cle === "aucune" ? E.CALC : E.GEN });
      return {
        enonce: `<p>On veut déposer $${num(masse)}\\ ${m("g")}$ ${a.de} avec $I=${dn(d.I)}\\ ${m("A")}$ pendant $${d.mn}\\ ${m("min")}$. Couple : $${m(ION(a))}/${m(a.s)}$. On dispose de trois solutions d’ions $${m(ION(a))}$ : $(S_1)$, ${sol(d.c1, d.V1)} ; $(S_2)$, ${sol(d.c2, d.V2)} ; $(S_3)$, ${sol(d.c3, d.V3)}.</p><p>Données : ${FARADAY}.</p>`,
        questions: [
          { type: "qcm", q: "Entre $(S_1)$ et $(S_2)$, laquelle permet ce dépôt ?", options: h.melange([
            opt("1", "$(S_1)$ seulement"), opt("2", "$(S_2)$ seulement"), opt("deux", "les deux"), opt("aucune", "aucune des deux"),
          ]) },
          { type: "nombre", q: `On fait le dépôt avec $(S_3)$, qui suffit. Calcule sa concentration finale en ions $${m(ION(a))}$.`, reponse: cf, tol: { abs: 0.03 * d.c3 }, unite: "mol·L⁻¹",
            indice: "Ce qui reste : ce qu’il y avait moins ce qui s’est déposé, puis divise par $V$.",
            pieges: pieges(cf, [
              { v: d.c3, fb: "C’est la concentration de départ : des ions se sont déposés.", erreur: E.GEN },
              { v: d.besoin / d.V3, fb: "C’est ce qui est parti. On demande ce qui reste.", erreur: E.CALC },
              { v: d.c3 + d.besoin / d.V3, fb: "Les ions se déposent : la concentration diminue.", erreur: E.CALC },
              { v: n3 - d.besoin, fb: "C’est la quantité restante, en moles. Divise par le volume.", erreur: E.CALC },
              ...(a.z > 1 ? [{ v: d.c3 - (d.besoin * a.z) / d.V3, fb: `$n(e^-)$ n’est pas la quantité de métal : divise par ${a.z}.`, erreur: E.NBE }] : []),
            ].filter((p) => p.v > 0), 0.2) },
        ],
        correction: [
          { tex: `n(${m(a.s)})=\\dfrac{I\\,\\Delta t}{${a.z === 1 ? "" : `${a.z}\\,`}F}\\approx${num(d.besoin)}\\ ${m("mol")}`, r: "La quantité d’ions nécessaire." },
          { tex: LG(`n(S_1)=C_1V_1\\approx${num(d.c1 * d.V1)}\\ ${m("mol")}`, `n(S_2)=C_2V_2\\approx${num(d.c2 * d.V2)}\\ ${m("mol")}`), r: { 1: "Seule $(S_1)$ en contient assez.", 2: "Seule $(S_2)$ en contient assez.", deux: "Les deux en contiennent assez.", aucune: "Aucune des deux n’en contient assez." }[cas] },
          { tex: LG(`n(S_3)=C_3V_3\\approx${num(n3)}\\ ${m("mol")}`, `C_f=\\dfrac{${num(n3)}-${num(d.besoin)}}{${dn(d.V3)}}`, `C_f\\approx${num(cf)}\\ ${m("mol\\cdot L^{-1}")}`), r: "Ce qui reste, divisé par le volume." },
        ],
      };
    },
  },
  /* 8 : mesurer F */
  {
    id: "ely-faraday", titre: "Mesurer la constante de Faraday", niveau: 2, capacites: CAP([5], [4]), erreurs: [E.UNIV, E.NBE, E.CALC],
    gen(h) {
      const M = 63.5, pente0 = M / (2 * F);
      const Qs = [200, 400, 600, 800, 1000];
      const Qm = Qs.map((q) => [q, Number((pente0 * q * (1 + (h.int(-10, 10) / 1000))).toPrecision(3))]);
      const pente = Qm.reduce((s, [q, mm]) => s + q * mm, 0) / Qm.reduce((s, [q]) => s + q * q, 0);
      const Fm = M / (2 * pente);
      const X = (q) => 60 + (q / 1100) * 500, Y = (mm) => 300 - (mm / 0.4) * 260;
      let svg = `<svg viewBox="0 0 600 350" role="img" aria-label="Masse de cuivre déposée en fonction de la charge"><line x1="60" y1="300" x2="580" y2="300" stroke="currentColor"/><line x1="60" y1="300" x2="60" y2="20" stroke="currentColor"/>`;
      Qs.forEach((q) => { svg += `<line x1="${X(q)}" y1="300" x2="${X(q)}" y2="20" stroke="currentColor" opacity=".18"/><text x="${X(q)}" y="325" text-anchor="middle" fill="currentColor" font-size="20">${q}</text>`; });
      for (let v = 0.1; v <= 0.4001; v += 0.1) svg += `<line x1="60" y1="${Y(v)}" x2="580" y2="${Y(v)}" stroke="currentColor" opacity=".18"/><text x="52" y="${Y(v) + 6}" text-anchor="end" fill="currentColor" font-size="20">${v.toFixed(1).replace(".", ",")}</text>`;
      Qm.forEach(([q, mm]) => { svg += `<circle cx="${X(q)}" cy="${Y(mm)}" r="7" fill="currentColor"/>`; });
      svg += `<text x="580" y="345" text-anchor="end" fill="currentColor" font-size="20">Q (C)</text><text x="68" y="24" fill="currentColor" font-size="20">m (g)</text></svg>`;
      const t = Qm.map(([q, mm]) => `<tr><td>${q}</td><td>${mm.toPrecision(3).replace(".", ",")}</td></tr>`).join("");
      return {
        enonce: `<p>On électrolyse une solution d’ions $${m("Cu^{2+}")}$ et on pèse le cuivre déposé pour plusieurs charges. ${fM("Cu", M)}.</p><table><thead><tr><th>$Q$ (C)</th><th>$m$ (g)</th></tr></thead><tbody>${t}</tbody></table>`,
        figure: svg,
        questions: [
          { type: "nombre", q: "Calcule la pente de la droite $m=f(Q)$, en grammes par coulomb, avec deux points éloignés.", reponse: pente, tol: { rel: 0.04 }, unite: "g/C",
            indice: "Pente : une différence de masses divisée par la différence des charges.",
            pieges: pieges(pente, [{ v: 1 / pente, fb: "Tu as divisé les charges par les masses : la pente est $m/Q$.", erreur: E.CALC }]) },
          { type: "nombre", q: "Déduis la valeur de la constante de Faraday $F$, avec ces mesures.", reponse: Fm, tol: { rel: 0.04 }, unite: "C/mol",
            indice: "Le cuivre capte 2 électrons par ion : $m=\\dfrac{Q\\,M}{2F}$.",
            pieges: pieges(Fm, [
              { v: 2 * Fm, fb: "Le cuivre capte 2 électrons par ion : divise par 2.", erreur: E.NBE },
              { v: (2 * pente) / M, fb: "Le rapport est renversé : $F=M/(2\\times\\text{pente})$.", erreur: E.CALC },
            ]) },
          { type: "qcm", q: "Avec une solution d’ions argent et un autre générateur, la valeur de $F$…", options: h.melange([
            { t: "serait la même", ok: true },
            { t: "serait plus petite", fb: "$F$ est la charge d’une mole d’électrons : elle ne dépend pas du métal.", erreur: E.UNIV },
            { t: "serait plus grande", fb: "Ni le métal ni la tension ne changent la charge d’un électron.", erreur: E.UNIV },
          ]) },
        ],
        correction: [
          { tex: `\\text{pente}\\approx${num(pente, 3)}\\ ${m("g\\cdot C^{-1}")}`, r: "Les points sont presque alignés avec l’origine." },
          { tex: `F=\\dfrac{M}{2\\times\\text{pente}}\\approx${sciTex(Fm, 3)}\\ ${m("C\\cdot mol^{-1}")}`, r: "Le cuivre capte 2 électrons par ion." },
          { t: "$F$ ne dépend ni du métal ni du réglage." },
        ],
      };
    },
  },
  /* 9 : la démonstration */
  {
    id: "ely-demo", titre: "Établir la relation de la masse", niveau: 2, capacites: CAP([5], [4]), erreurs: [E.NBE, E.CALC, E.UNI],
    gen(h) {
      const a = h.pick(MET.filter((x) => x.z > 1));
      const { I, D } = tire(() => ({ I: h.pick(INT), D: h.pick(DUREES) }), (t) => { const mm = ((t.I * enS(t.D)) / (a.z * F)) * a.M; return mm >= 1e-3 && mm <= 50; });
      const mas = ((I * enS(D)) / (a.z * F)) * a.M;
      return {
        enonce: `<p>À la cathode : $${red(a)}$. On veut la masse ${a.de} déposée en fonction de $I$, $\\Delta t$, $M$ et $F$.</p><p>Données : ${FARADAY} ; ${fM(a.s, a.M)} ; $I=${dn(I)}\\ ${m("A")}$ ; $\\Delta t=${dTex(D)}$.</p>`,
        questions: [
          { type: "qcm", q: "La charge passée dans le circuit s’écrit…", options: h.melange([
            { t: "$Q=I\\,\\Delta t$", ok: true },
            { t: "$Q=\\dfrac{I}{\\Delta t}$", fb: "Une intensité est une charge par seconde : la charge est l’intensité multipliée par la durée.", erreur: E.CALC },
            { t: "$Q=\\dfrac{\\Delta t}{I}$", fb: "Une durée longue doit donner beaucoup de charge, et un courant fort aussi.", erreur: E.CALC },
          ]) },
          { type: "qcm", q: "La quantité de métal s’écrit…", options: h.melange([
            { t: `$n=\\dfrac{Q}{${a.z}\\,F}$`, ok: true },
            { t: "$n=\\dfrac{Q}{F}$", fb: `Un atome ${a.de} met en jeu ${a.z} électrons.`, erreur: E.NBE },
            { t: `$n=\\dfrac{${a.z}\\,Q}{F}$`, fb: "Plus d’électrons par atome veut dire moins d’atomes.", erreur: E.NBE },
          ]) },
          { type: "nombre", q: "Calcule la masse déposée.", reponse: mas, tol: TOL, unite: "g",
            indice: "Remplace dans $m=n\\,M$, avec $\\Delta t$ en secondes.",
            pieges: pieges(mas, [
              { v: mas * a.z, fb: `Divise par ${a.z} : il faut ${a.z} électrons pour un atome.`, erreur: E.NBE },
              { v: ((I * D[0]) / (a.z * F)) * a.M, fb: `La durée est à convertir : $${dn(enS(D))}\\ ${m("s")}$.`, erreur: E.UNI },
              ...enMin(D, (v) => ((I * v) / (a.z * F)) * a.M),
            ]) },
        ],
        correction: [
          { tex: LG("Q=I\\,\\Delta t", `n=\\dfrac{Q}{${a.z}\\,F}`, `m=\\dfrac{I\\,\\Delta t\\,M}{${a.z}\\,F}`), r: "La relation." },
          { tex: `m\\approx${num(mas)}\\ ${m("g")}`, r: "Application numérique." },
        ],
      };
    },
  },
  /* 10 : les idées */
  {
    id: "ely-idees", titre: "Les idées, une à une", niveau: 1, capacites: CAP([1, 2], [1]), erreurs: [E.FORCE, E.SOURCE, E.TENS, E.BILAN, E.POL],
    gen(h) {
      const BANQUE = [
        { q: "Une électrolyse est une transformation…", o: [
          { t: "forcée, à contre-sens de son évolution spontanée", ok: true },
          { t: "spontanée, mais plus rapide qu’en bécher", fb: "Un générateur fait reculer la réaction, il ne l’accélère pas.", erreur: E.FORCE },
          { t: "spontanée, dans le même sens que dans un bécher", fb: "Ce serait une pile ou un mélange, pas une électrolyse.", erreur: E.FORCE },
        ] },
        { q: "Pendant une électrolyse, le quotient de réaction $Q_r$…", o: [
          { t: "s’éloigne de la constante d’équilibre", ok: true },
          { t: "se rapproche de la constante d’équilibre", fb: "Ce serait l’évolution spontanée. Forcée, la réaction s’en éloigne.", erreur: E.FORCE },
          { t: "reste égal à la constante d’équilibre", fb: "Le système n’est pas à l’équilibre : un courant le fait évoluer.", erreur: E.FORCE },
        ] },
        { q: "Dans une électrolyse, l’énergie électrique…", o: [
          { t: "est reçue par l’électrolyseur", ok: true },
          { t: "est fournie par l’électrolyseur", fb: "Il faut un générateur : c’est lui qui fournit l’énergie.", erreur: E.SOURCE },
          { t: "n’intervient pas dans l’électrolyseur", fb: "La réaction ne se ferait pas seule : il faut de l’énergie.", erreur: E.SOURCE },
        ] },
        { q: "On garde la même intensité et la même durée, avec un générateur de tension plus grande. La masse déposée…", o: [
          { t: "reste la même", ok: true },
          { t: "est plus grande", fb: "C’est $I\\,\\Delta t$ qui compte les électrons, pas la tension.", erreur: E.TENS },
          { t: "est plus petite", fb: "La tension ne compte pas les électrons : seule la charge $I\\,\\Delta t$.", erreur: E.TENS },
        ] },
        { q: "On électrolyse avec une anode de cuivre qui s’oxyde et une cathode en cuivre. La concentration en ions $\\mathrm{Cu^{2+}}$…", o: [
          { t: "reste stable", ok: true },
          { t: "baisse peu à peu", fb: "L’anode donne à la solution ce que la cathode lui prend.", erreur: E.BILAN },
          { t: "monte peu à peu", fb: "La cathode reprend ce que l’anode donne.", erreur: E.BILAN },
        ] },
        { q: "On recharge un accumulateur. À la borne −, qui débitait avec une oxydation, il se produit…", o: [
          { t: "une réduction", ok: true },
          { t: "une oxydation plus rapide", fb: "Recharger force la réaction à l’envers.", erreur: E.FORCE },
          { t: "la même oxydation", fb: "Le courant est inversé : la réaction aussi.", erreur: E.FORCE },
        ] },
        { q: "Dans un électrolyseur, l’anode est reliée à…", o: [
          { t: "la borne + du générateur", ok: true },
          { t: "la borne − du générateur", fb: "Dans une pile, l’anode est la borne − ; dans un électrolyseur, elle est reliée à la borne +.", erreur: E.POL },
          { t: "aucune borne du générateur", fb: "Les deux électrodes sont reliées aux deux bornes.", erreur: E.POL },
        ] },
      ];
      const tirees = h.melange(BANQUE).slice(0, 3);
      return {
        enonce: "<p>Trois questions sur les idées de la leçon, sans calcul.</p>",
        questions: tirees.map((t) => ({ type: "qcm", q: t.q, options: h.melange(t.o) })),
        correction: tirees.map((t) => ({ t: t.q.endsWith("…") ? `${t.q.slice(0, -1).trimEnd()} ${t.o[0].t}.` : `${t.q} ${t.o[0].t}.` })),
      };
    },
  },
];
