/* eslint-disable */
// @ts-nocheck
/**
 * « Ce qui fond sous les volcans » (geologie-subduction, SVT et Sciences Physiques) : la plaque qui plonge, la température et la pression sous terre,
 * les domaines des minéraux, les solidus. L'écriture des scènes (motifs, titres, flèches) est celle de la leçon 1 : geologie-chaines-outils.js.
 *
 * Sources des nombres : 2017 N, document 3a (domaines) ; 2022 N, document 2 (solidus, 2,5 GPa pour 80 km). La température loin de la plaque est
 * un modèle : 500 °C à 40 km, 800 °C à 70 km, 1 000 °C à 100 km, choisi pour rester entre les courbes de ces sujets.
 */
export { NB, clamp, lerp, f1, fr, outilsGeologie } from "./geologie-chaines-outils.js";
import { clamp, lerp, f1 } from "./geologie-chaines-outils.js";

/** interpolation dans une liste [x, y] croissante en x, prolongée aux deux bouts */
export function interp(L, x) { let i = 1; while (i < L.length - 1 && x > L[i][0]) i++; const [a, b] = [L[i - 1], L[i]]; return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])); }

/* ---------- température et pression selon la profondeur ---------- */
export const LOIN = [[0, 20], [40, 500], [70, 800], [100, 1000], [160, 1285], [220, 1500]];
/** la température à cette profondeur, loin de la plaque (°C) */
export const loin = (km) => interp(LOIN, km);
/** la pression à cette profondeur (GPa) : 2,5 GPa pour 80 km */
export const GPA_PAR_KM = 2.5 / 80;
export const pression = (km) => GPA_PAR_KM * km;
export const profondeur = (gpa) => gpa / GPA_PAR_KM;
export const ISOTHERMES = [[500, 40], [800, 70], [1000, 100]];

/* ---------- les trois associations de minéraux (°C ; GPa) : 2017 N, document 3a ---------- */
export const DOMAINES = [
  { k: "vert", facies: "schiste vert", mine: ["plagioclase", "chlorite", "actinote"], pts: [[0, 0], [400, 0], [540, 1.01], [464, 0.81], [338, 0.49], [83, 0.49]], lab: [225, 0.25] },
  { k: "bleu", facies: "schiste bleu", mine: ["plagioclase", "glaucophane"], pts: [[83, 0.49], [338, 0.49], [464, 0.81], [250, 1.35]], lab: [285, 0.8] },
  { k: "eclo", facies: "éclogite", mine: ["grenat", "jadéite"], pts: [[464, 0.81], [540, 1.01], [540, 2.07], [394, 2.16], [250, 1.35]], lab: [428, 1.52] },
];
const dedans = (P, x, y) => { let d = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j]; if (b > y !== e > y && x < ((c - a) * (y - b)) / (e - b) + a) d = !d; } return d; };
/** le domaine d'un point (°C ; GPa), ou null */
export const domaineDe = (T, P) => DOMAINES.find((d) => dedans(d.pts, T, P)) || null;
/** la croûte de l'océan qui s'enfonce : (km ; °C), s de 0 à 1 */
const DESCENTE = [[10, 120], [26, 250], [32, 300], [58, 430]];
export function trajet(s) { const km = lerp(10, 58, clamp(s, 0, 1)); return { km, T: interp(DESCENTE, km), P: pression(km) }; }

/* ---------- les deux solidus de la péridotite (km ; °C) : 2022 N, document 2 ---------- */
export const SOLIDUS = {
  sec: [[0, 1200], [220, 1975]],
  eau: [[0, 1200], [20, 1080], [40, 965], [60, 910], [80, 893], [100, 903], [120, 990], [140, 1125], [160, 1285], [180, 1445], [205, 1625], [220, 1710]],
};
export const fondA = (km, avecEau) => interp(avecEau ? SOLIDUS.eau : SOLIDUS.sec, km);

/* ---------- la plaque en coupe : 2,8 unités par kilomètre ---------- */
export const Y0 = 150, KM = 2.8;
export const yKm = (km) => Y0 + km * KM;
const PAS = 6, PLAT = 270, COURBE = 300, PENTE = (50 * Math.PI) / 180;
/** le dessus de la plaque : un point et sa normale vers le bas, à la distance s du bord gauche */
const CHEMIN = (() => { const L = []; let x = -20, y = Y0 + 8; for (let i = 0; i <= 190; i++) { const s = i * PAS, a = PENTE * clamp((s - PLAT) / COURBE, 0, 1); L.push({ x, y, a }); x += Math.cos(a) * PAS; y += Math.sin(a) * PAS; } return L; })();
export function surPlaque(s, d = 0) { const u = clamp(s / PAS, 0, CHEMIN.length - 1), i = Math.min(CHEMIN.length - 2, Math.floor(u)), t = u - i, A = CHEMIN[i], B = CHEMIN[i + 1], a = lerp(A.a, B.a, t); return [lerp(A.x, B.x, t) - Math.sin(a) * d, lerp(A.y, B.y, t) + Math.cos(a) * d]; }
/** la distance s où le dessus de la plaque (décalé de d) atteint cette profondeur */
export function sA(km, d = 0) { let a = 0, b = (CHEMIN.length - 1) * PAS; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (surPlaque(m, d)[1] < yKm(km)) a = m; else b = m; } return a; }
export const EP = { croute: 24, plaque: 104 };
/** une bande de la plaque, entre deux décalages */
export function bandePlaque(d1, d2, s1 = 0, s2 = 1140) { const L = (d) => Array.from({ length: 77 }, (_, i) => surPlaque(lerp(s1, s2, i / 76), d).map(f1).join(" ")); return `M${L(d1).join(" L")} L${L(d2).reverse().join(" L")} Z`; }
export const X_ARC = surPlaque(sA(100))[0];
/** les isothermes : plates loin de la plaque ; r = 1, elles plongent avec elle (°C, profondeur de base, décalages, profondeur de la pointe, place et hauteur de la bosse) */
const PLONGE = { 500: [-14, 62, 168, 655, 14], 800: [-32, 84, 196, 700, 20], 1000: [-40, 104, 230, 755, 22] };
export function isotherme(T, r) {
  const km = ISOTHERMES.find((q) => q[0] === T)[1], [dh, db, tip, bx, haut] = PLONGE[T], y = yKm(km), L = [], st = sA(tip, (dh + db) / 2), sb = sA(km, db), sh = sA(km, dh);
  const xb = surPlaque(sb, db)[0], xh = surPlaque(sh, dh)[0];
  for (let i = 0; i < 8; i++) L.push([lerp(0, xb - 60, i / 7), y]);
  for (let i = 1; i <= 14; i++) { const t = i / 14, s = lerp(sb, st, t); L.push(surPlaque(s, lerp(db, (dh + db) / 2 + 9, t * t * t * t))); }
  for (let i = 0; i < 14; i++) { const t = i / 14, s = lerp(st, sh, t), u = 1 - t; L.push(surPlaque(s, lerp(dh, (dh + db) / 2 - 9, u * u * u * u))); }
  // sous l’arc, le magma qui monte apporte de la chaleur : les isothermes remontent (2022 N, document 1)
  for (let i = 0; i < 20; i++) { const a = lerp(xh + 50, 1000, i / 19), u = (a - bx) / 38; L.push([a, y - haut * KM * Math.exp(-u * u)]); }
  const n = L.length - 1, P = L.map(([a, b], i) => [lerp((1000 * i) / n, a, r), lerp(y, b, r)]);
  let d = `M${f1(P[0][0])} ${f1(P[0][1])}`; for (let i = 1; i < P.length - 1; i++) d += ` Q${f1(P[i][0])} ${f1(P[i][1])} ${f1((P[i][0] + P[i + 1][0]) / 2)} ${f1((P[i][1] + P[i + 1][1]) / 2)}`;
  return `${d} L${f1(P[n][0])} ${f1(P[n][1])}`;
}
/** des foyers de séismes, sur le dessus de la plaque */
export const FOYERS = [12, 20, 34, 46, 60, 76, 92, 112, 130, 152, 172].map((km, i) => { const [x, y] = surPlaque(sA(km, 14), 14 + (i % 3) * 5); return { x, y, km }; });

/* ---------- les tableaux ---------- */
const o = "oui", n = "–";
export const TABLES = {
  roches: { ti: "Trois morceaux du même gabbro", su: "de moins en moins près de la surface", cols: ["minéral", "roche 1", "roche 2", "roche 3"], rows: [["plagioclase", o, o, n], ["chlorite", o, n, n], ["actinote", o, n, n], ["glaucophane", n, o, n], ["grenat", n, n, o], ["jadéite", n, n, o]] },
  index: { ti: "Trois roches ramassées en montagne", su: "elles viennent toutes d’un gabbro", cols: ["", "couleur", "un minéral", "ce minéral existe"], rows: [["A", "gris", "plagioclase", "près de la surface et plus bas"], ["B", "bleu", "glaucophane", "dans un seul domaine"], ["C", "presque noir", "pyroxène", "près de la surface et plus bas"]] },
  eau: { ti: "L’eau tenue dans les minéraux", su: "le même gabbro, à trois profondeurs", cols: ["roche", "minéraux", "eau"], rows: [["roche 1", "plagioclase, chlorite, actinote", "beaucoup"], ["roche 2", "plagioclase, glaucophane", "un peu"], ["roche 3", "grenat, jadéite", "presque pas"]] },
  alpes: { ti: "Trois sites d’ophiolites des Alpes", su: "les minéraux des gabbros transformés", cols: ["site", "minéraux"], rows: [["Chenaillet", "plagioclase, pyroxène, hornblende"], ["Queyras", "plagioclase, pyroxène, glaucophane"], ["Viso", "plagioclase, glaucophane, jadéite, grenat"]] },
};
/** 2026 N, document 2 : les étiquettes des quatre lames */
export const LAMES = [["Gabbro", ["pyroxène", "feldspaths"]], ["R₁", ["plagioclase", "pyroxène", "actinote"]], ["R₂", ["glaucophane", "pyroxène", "plagioclase"]], ["R₃", ["grenat", "jadéite"]]];

/* ---------- les graphiques des sujets, relevés sur les scans ---------- */
export const BAC17 = {
  a: { nom: "péridotite", tx: [0, 1000, 2000], ty: [0, 80, 160, 240], eau: [[1, 1115], [29, 940], [54, 818], [75, 788], [97, 798], [115, 850], [133, 925], [153, 1018], [174, 1175], [194, 1330], [211, 1465], [223, 1550]], sec: [[1, 1165], [225, 1855]],
    D: [["1", [[325, 190], [740, 178], [1025, 198], [845, 240], [450, 224], [325, 219]], [560, 206]], ["2", [[886, 106], [1123, 91], [1376, 94], [1364, 135], [1265, 137], [993, 141]], [1230, 116]], ["3", [[1630, 55], [1857, 53], [1844, 76], [1950, 87], [1888, 112], [1688, 122], [1575, 76]], [1760, 86]]] },
  b: { nom: "basalte", tx: [400, 800, 1200], ty: [0, 50, 100, 150], eau: [[1, 960], [10, 730], [19, 660], [29, 630], [43, 625], [57, 652], [72, 700], [88, 738], [105, 777], [124, 815], [142, 856]], sec: [[0, 1060], [142, 1318]],
    D: [["4", [[325, 130], [522, 122], [683, 135], [580, 163], [318, 149]], [500, 142]], ["5", [[715, 56], [870, 43], [1052, 45], [1049, 81], [952, 83], [770, 87]], [905, 64]], ["6", [[1220, 29], [1360, 28], [1353, 42], [1415, 48], [1380, 66], [1255, 72], [1196, 44]], [1305, 50]]] },
};
/** 2026 N, document 3 (°C ; MPa) */
export const BAC26 = { R: [["Gabbro", 958, 190], ["R₁", 376, 230], ["R₂", 268, 610], ["R₃", 294, 1580]],
  voie: [[676, 150], [510, 190], [437, 200], [376, 230], [322, 330], [282, 460], [268, 610], [250, 850], [242, 1130], [254, 1370], [294, 1580], [340, 1770]],
  bornes: [[[78, 420], [324, 450], [465, 865], [505, 990]], [[465, 865], [352, 1130], [243, 1450]], [[418, 0], [465, 460], [517, 1000], [511, 1445], [499, 2240]], [[682, 0], [738, 410], [823, 1130]]],
  noms: [["1", 880, 640], ["2", 620, 640], ["3", 270, 90], ["4", 340, 890], ["5", 420, 1520]] };
