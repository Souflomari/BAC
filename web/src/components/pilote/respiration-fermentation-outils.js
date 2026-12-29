/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Respiration cellulaire et fermentation » : les outils et les données.
 *
 * Ce fichier ne dessine rien (sauf `outilsRf`, le mini-balisage des textes SVG). Il donne aux scènes, au
 * script et aux exercices : les bilans (comptés étape par étape, jamais écrits : 2 + 2 + 34 = 38 et 2 sortent
 * d'ici), les rendements, les courbes d'ExAO (un modèle linéaire par morceaux, JAMAIS une mesure), les tableaux
 * des scènes, les deux exercices du bac. Aucune valeur affichée n'est écrite ailleurs.
 *
 * SOURCES : [V] vérifié sur la source citée ; [S] source secondaire (cours marocain) ; « corrigé » : imprimé au
 * corrigé officiel transcrit dans docs/sujets/svt/energie.md (statut : vérifié, second lecteur, 2026-12-12).
 *  1. Les taux de la chaîne (3 ATP par NADH,H⁺, 2 par FADH₂) : NB de NS 32F 2024 Ex. 1. Le bilan « 38 » est
 *     celui des sujets avec LEURS taux, jamais une constante mesurée (plan §10 q. 2).
 *  2. Glycolyse : 2 pyruvates, 2 ATP, 2 NADH,H⁺ par glucose (corrigé NR 32F Q1 ; QCM NS 34F II.2).
 *  3. Décarboxylation oxydative et cycle de Krebs, d'après le document 1 de NS 32F : par pyruvate, 1 CO₂ et
 *     1 NADH,H⁺ puis, par tour, 2 CO₂, 3 NADH,H⁺, 1 FADH₂, 1 ATP (« 2 pyruvates : 2 CO₂, 2 NADH,H⁺ ; cycle :
 *     6 NADH,H⁺, 2 FADH₂, 2 ATP, 4 CO₂ »).
 *  4. Rendement : 30,5 kJ par mole d'ATP [V] (Wikipedia, « Adenosine triphosphate ») ; 2 860 kJ par mole de
 *     glucose [S] : cours marocain NéoSVT, 2ème Bac SVT et PC, lu le 2026-12-22 (« 1 mole de glucose contient
 *     2860 kJ », rendements 40,5 % et 2,13 %) ; d'autres ouvrages écrivent 2 840 ou 2 870. Toujours affichée comme
 *     une donnée d'énoncé, jamais à retenir (plan §9.3). Aucun corrigé d'examen lu ne calcule de rendement.
 *  5. Les courbes d'ExAO ne viennent d'aucun sujet lu : unité µmol/L par défaut, valeurs « modèles ».
 *  6. Les deux exemples du bac : docs/sujets/svt/energie.md (NS 32F Ex. 1 ; NS 34F Ex. 1 ; RS 34F Partie I.2).
 *     Sujets de 2024, antérieurs au cadre 2025.
 * Capacités du cadre 2025 : svt-svt 1.1.1 à 1.1.10 et 1.3.1 (partielle) ; mêmes ids en svt-pc.
 */

export const NB = " ";
export const fr = (x, d = 1) => {
  const s = Math.abs(x).toFixed(d);
  return (x < 0 && Number(s) !== 0 ? "−" : "") + s.replace(".", ",");
};
/** un entier avec espace insécable pour les milliers : 2 860 */
export const ent = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/* ---------- les bilans, comptés étape par étape ---------- */
export const TAUX = { NADH: 3, FADH2: 2 };           // NB de NS 32F 2024
export const ATP_KJ = 30.5;                          // [V]
export const GLUCOSE_KJ = 2860;                      // [S] donnée d'énoncé, jamais à retenir
export const INVEST = 2;                             // les 2 ATP investis au début de la glycolyse
const MOITIE = { atp: 2, nadh: 1 };                  // chaque moitié à 3 C : 2 ATP et 1 NADH,H⁺
const PAR_PYR_DECARB = { co2: 1, nadh: 1 };
const PAR_TOUR = { co2: 2, nadh: 3, fadh: 1, atp: 1 };

/** la glycolyse de n glucoses */
export function glycolyse(n = 1) {
  const moities = 2 * n;
  const brut = moities * MOITIE.atp;
  return { glucose: n, pyr: moities, atpBrut: brut, invest: INVEST * n, atp: brut - INVEST * n, nadh: moities * MOITIE.nadh, fadh: 0, co2: 0, rh2: moities * MOITIE.nadh };
}
/** l'oxydation complète de p pyruvates dans la matrice (décarboxylation oxydative, puis un tour par acétyl-CoA) */
export function matrice(p = 2) {
  const co2 = p * (PAR_PYR_DECARB.co2 + PAR_TOUR.co2), nadh = p * (PAR_PYR_DECARB.nadh + PAR_TOUR.nadh), fadh = p * PAR_TOUR.fadh, atp = p * PAR_TOUR.atp;
  return { pyr: p, co2, atp, nadh, fadh, rh2: nadh + fadh, decarb: { co2: p * PAR_PYR_DECARB.co2, nadh: p * PAR_PYR_DECARB.nadh }, cycle: { co2: p * PAR_TOUR.co2, nadh: p * PAR_TOUR.nadh, fadh, atp } };
}
/** l'ATP formé par la réoxydation de nadh NADH,H⁺ et fadh FADH₂ */
export const chaine = (nadh, fadh) => nadh * TAUX.NADH + fadh * TAUX.FADH2;
/** la respiration de n glucoses */
export function respiration(n = 1) {
  const g = glycolyse(n), m = matrice(g.pyr), nadh = g.nadh + m.nadh, fadh = g.fadh + m.fadh;
  const ch = chaine(nadh, fadh);
  return { glucose: n, g, m, nadh, fadh, rh2: nadh + fadh, chaine: ch, atp: g.atp + m.atp + ch, co2: m.co2, o2: 6 * n };
}
/** la fermentation de n glucoses : l'ATP est celui de la glycolyse ; alcoolique : un CO₂ par pyruvate */
export function fermentation(n = 1, type = "alc") {
  const g = glycolyse(n);
  return { glucose: n, g, atp: g.atp, co2: type === "alc" ? g.pyr : 0, produits: g.pyr, type };
}
export const R1 = respiration(1), F1 = fermentation(1, "alc"), G1 = glycolyse(1), M1 = matrice(2);
export const RAPPORT = R1.atp / F1.atp;              // 19 fois plus d'ATP par glucose

/* ---------- les rendements ---------- */
export const rendement = (atp) => (atp * ATP_KJ / GLUCOSE_KJ) * 100;
export const R_RESP = Math.round(rendement(R1.atp) * 10) / 10;          // 40,5
export const R_FERM = Math.round(rendement(F1.atp) * 10) / 10;          // 2,1
export const KJ_ATP_RESP = R1.atp * ATP_KJ;                              // 1 159
export const R_RESTE = Math.round((100 - R_RESP) * 10) / 10;             // 59,5
export const R_RESTE_F = Math.round((100 - R_FERM) * 10) / 10;           // 97,9

/* ---------- les courbes d'ExAO : un MODÈLE linéaire par morceaux (µmol/L par défaut, §9.3) ---------- */
export const UNITE = "µmol/L";
export const EXAO = { o2_0: 240, co2_0: 20, t_inj: 5, pente_o2: 8, pente_co2: 8, tmax: 30, ech: 5 };   // 1 CO₂ rejeté par O₂ consommé : mêmes pentes
export const lin = (pts) => (t) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [a, b] = pts[i - 1], [c, d] = pts[i]; return b + ((d - b) * (t - a)) / (c - a); }
  return pts[pts.length - 1][1];
};
const E_ = EXAO;
export const O2_EXAO = lin([[0, E_.o2_0], [E_.t_inj, E_.o2_0], [E_.tmax, E_.o2_0 - E_.pente_o2 * (E_.tmax - E_.t_inj)]]);
export const CO2_EXAO = lin([[0, E_.co2_0], [E_.t_inj, E_.co2_0], [E_.tmax, E_.co2_0 + E_.pente_co2 * (E_.tmax - E_.t_inj)]]);
export const O2_TEMOIN = () => E_.o2_0;
/** le tableau de l'ExAO à tracer : l'O₂ RESTANT toutes les 5 min, de t_inj à t_inj + 20 min */
export const TAB_O2 = [0, 1, 2, 3, 4].map((k) => ({ t: k * E_.ech, o2: E_.o2_0 - E_.pente_o2 * k * E_.ech }));
export const DELTA_O2 = TAB_O2[0].o2 - TAB_O2[TAB_O2.length - 1].o2;     // l'O₂ consommé en 20 min
/** les trois échelles verticales du tracé : [max, graduation] ; seule la première convient */
export const ECHELLES = [
  { id: "ok", max: 250, pas: 50, nom: "0 à 250", retour: "" },
  { id: "coupe", max: 120, pas: 20, nom: "0 à 120", retour: `Cette échelle s’arrête à 120 : les premières valeurs du tableau (${TAB_O2.filter((r) => r.o2 > 120).map((r) => r.o2).join(", ")}) sortent du cadre.` },
  { id: "serre", max: 2000, pas: 500, nom: "0 à 2 000", retour: "Avec cette échelle, tous les points se confondent près de la base : on ne verrait pas la baisse." },
];
export const TOL_Y = 10;                                                    // tolérance de lecture, en µmol/L
/** anaérobiose : l'O₂ tombe à 0 vers 12 min, le CO₂ monte encore ; l'éthanol apparaît ensuite */
export const ANAER = { t_o2: 12, o2_0: 120, tmax: 30, co2_0: 20, pente_et: 6 };
ANAER.pente_co2_resp = ANAER.o2_0 / ANAER.t_o2;     // respiration : autant de CO₂ rejeté que d'O₂ consommé
ANAER.pente_co2_ferm = ANAER.pente_et;               // fermentation alcoolique : 1 CO₂ par éthanol
const A_ = ANAER;
export const O2_ANAER = lin([[0, A_.o2_0], [A_.t_o2, 0], [A_.tmax, 0]]);
const co2At = A_.co2_0 + A_.pente_co2_resp * A_.t_o2;
export const CO2_ANAER = lin([[0, A_.co2_0], [A_.t_o2, co2At], [A_.tmax, co2At + A_.pente_co2_ferm * (A_.tmax - A_.t_o2)]]);
export const ET_ANAER = lin([[0, 0], [A_.t_o2, 0], [A_.tmax, A_.pente_et * (A_.tmax - A_.t_o2)]]);
/** mitochondries isolées, milieu riche en O₂ : glucose à 2 min (rien), pyruvate à 6 min (l'O₂ baisse) */
export const MITO = { o2_0: 240, t_glu: 2, t_pyr: 6, tmax: 14, pente: 10 };
export const O2_MITO = lin([[0, MITO.o2_0], [MITO.t_pyr, MITO.o2_0], [MITO.tmax, MITO.o2_0 - MITO.pente * (MITO.tmax - MITO.t_pyr)]]);

/* ---------- les levures de la scène `zoom` et les flacons de Pasteur ---------- */
export const LEVURES = { aero: { n: 6, r: 15 }, ana: { n: 2, r: 8 } };    // mitochondries : nombre et taille relative
export const PASTEUR = { depart: 6, avec: 22, sans: 10 };                    // levures par flacon (schéma, pas une mesure)

/* ---------- les tableaux de la scène `table` ----------
 * rows[i] = { l: libellé, c: [cellules], n: niveau `rv` d'apparition, q: niveau `rv` où les cellules « ? » se révèlent,
 *   hl: indices des colonnes mises en accent quand rv >= hn }. Une cellule « ? » n'est jamais calculée à l'écran avant `q`. */
const f2 = (x) => String(x);
export const TABLES = {
  // SVT, filière PC, 2023 N, exercice 1, document 1 : les hauteurs des barres et le tableau de la figure (c)
  narp: {
    ti: "NS 34F 2023 : dans le sang, puis dans les cellules", su: "+++ : valeur élevée · + : valeur faible",
    cols: ["", "sain", "malade"], lab: 440,
    rows: [
      { l: "pyruvate (mmol/L)", c: ["0,08", "0,12"] }, { l: "lactate (mmol/L)", c: ["1", "2,2"] },
      { l: "mitochondries par cellule", c: ["+++", "+++"] }, { l: "activité de la glycolyse", c: ["+++", "+++"] },
      { l: "activité mitochondriale", c: ["+++", "+"] },
    ],
    hl: { col: 2, rows: [4], n: 1 },
  },
  c14: {
    ti: "Le glucose marqué au ¹⁴C", su: "G : glucose · P : acide pyruvique · K : acides du cycle · t₀ à t₄ : instants successifs",
    cols: ["", "milieu extracellulaire", "hyaloplasme", "mitochondrie"],
    rows: [
      { l: "t₀", c: ["G", "—", "—"] }, { l: "t₁", c: ["G", "G, P", "—"] }, { l: "t₂", c: ["G", "G, P", "—"] },
      { l: "t₃", c: ["G", "P", "P, K"] }, { l: "t₄", c: ["G", "P", "P, K"] },
    ],
    hl: { col: 2, rows: [1, 2], n: 1 },
  },
  glyc: {
    ti: "La glycolyse d’un glucose", su: "un glucose à 6 C, coupé en deux moitiés à 3 C",
    cols: ["", "ATP", "RH₂"],
    rows: [
      { l: "début : activation", c: [`−${INVEST}`, ""], n: 1 },
      { l: "moitié n° 1 (3 C)", c: [`+${MOITIE.atp}`, `+${MOITIE.nadh}`], n: 2 },
      { l: "moitié n° 2 (3 C)", c: [`+${MOITIE.atp}`, `+${MOITIE.nadh}`], n: 2 },
      { l: "bilan net", c: [`+${G1.atp}`, `+${G1.rh2}`], n: 0, q: 4, fort: true },
    ],
  },
  krebs: {
    ti: "Dans la matrice, par pyruvate", su: "acides organiques du cycle : un tour par acétyl-CoA",
    cols: ["", "CO₂", "ATP", "RH₂"],
    rows: [
      { l: "décarboxylation oxydative", c: [f2(PAR_PYR_DECARB.co2), "0", f2(PAR_PYR_DECARB.nadh)], n: 1 },
      { l: "un tour de cycle", c: [f2(PAR_TOUR.co2), f2(PAR_TOUR.atp), f2(PAR_TOUR.nadh + PAR_TOUR.fadh)], n: 2 },
      { l: `pour un glucose (${M1.pyr} pyruvates)`, c: [f2(M1.co2), f2(M1.atp), f2(M1.rh2)], n: 0, q: 3, fort: true },
    ],
  },
  b34: {
    ti: "Les coenzymes réduits d’un glucose", su: "RH₂ : NADH,H⁺ ou FADH₂",
    cols: ["", "NADH,H⁺", "FADH₂"],
    rows: [
      { l: "glycolyse", c: [f2(R1.g.nadh), "0"], n: 1 },
      { l: "décarboxylation oxydative", c: [f2(R1.m.decarb.nadh), "0"], n: 1 },
      { l: "cycle de Krebs", c: [f2(R1.m.cycle.nadh), f2(R1.m.cycle.fadh)], n: 1 },
      { l: "total", c: [f2(R1.nadh), f2(R1.fadh)], n: 1, fort: true },
      { l: "ATP par coenzyme réoxydé", c: [f2(TAUX.NADH), f2(TAUX.FADH2)], n: 2 },
    ],
  },
  ferm1: {
    ti: "Chez la levure, sans O₂", su: "un pyruvate devient un éthanol",
    cols: ["molécule", "carbones"],
    rows: [{ l: "pyruvate", c: ["3 C"] }, { l: "éthanol", c: ["2 C"] }, { l: "CO₂", c: ["1 C"], n: 1 }],
  },
  ferm2: {
    ti: "Chez les bactéries du lait, sans O₂", su: "les électrons des RH₂ vont au pyruvate lui-même",
    cols: ["", "pyruvate", "acide lactique"],
    rows: [{ l: "bactéries du lait", c: ["CH₃COCOOH", "CH₃CHOHCOOH"] }, { l: "muscle, sans assez d’O₂", c: ["", "acide lactique aussi"], n: 1 }],
  },
  ferm3: {
    ti: "Le bilan de la fermentation", su: "par glucose",
    cols: ["voie", "ATP par glucose"],
    rows: [{ l: "fermentation", c: [String(F1.atp)], n: 0, q: 1, fort: true }],
  },
  rend1: {
    ti: "Le rendement de la respiration", su: "deux énergies données, un bilan connu",
    cols: ["", "valeur"],
    rows: [
      { l: "énergie libérée, 1 mol de glucose oxydée", c: [`${ent(GLUCOSE_KJ).replace(/\s/g, NB)}${NB}kJ`] },
      { l: "énergie libérée, 1 mol d’ATP hydrolysée", c: [`${fr(ATP_KJ)} kJ`] },
      { l: "ATP formés par glucose, respiration", c: [String(R1.atp)] },
      { l: "énergie dans l’ATP", c: [`${ent(KJ_ATP_RESP).replace(/\s/g, NB)}${NB}kJ`], n: 1 },
      { l: "rendement", c: [`${fr(R_RESP)} %`], n: 1, fort: true },
    ],
  },
  rend2: {
    ti: "Le rendement de la fermentation", su: "même énergie du glucose, 2 ATP",
    cols: ["", "respiration", "fermentation"],
    rows: [
      { l: "ATP par glucose", c: [String(R1.atp), String(F1.atp)] },
      { l: "rendement", c: [`${fr(R_RESP)} %`, `${fr(R_FERM)} %`], n: 1, fort: true },
    ],
    hl: { col: 2, rows: [1], n: 1 },
  },
  rend3: {
    ti: "Où est l’énergie de la fermentation ?", su: "pour un glucose",
    cols: ["", "part de l’énergie"],
    rows: [{ l: "dans l’ATP", c: [`${fr(R_FERM)} %`] }, { l: "ailleurs", c: [`${fr(R_RESTE_F)} %`] }],
  },
};
/** le tableau de comparaison de `bilan-2` (HTML du panneau) */
export const compHTML = () => `<table class="rf-tab"><thead><tr><th></th><th>respiration</th><th>fermentation</th></tr></thead><tbody>`
  + `<tr><th>dioxygène</th><td>oui</td><td>non</td></tr>`
  + `<tr><th>lieux</th><td>hyaloplasme, puis mitochondrie</td><td>hyaloplasme</td></tr>`
  + `<tr><th>produits</th><td>CO₂ et H₂O</td><td>éthanol et CO₂, ou lactate</td></tr>`
  + `<tr><th>ATP par glucose</th><td>${R1.atp}</td><td>${F1.atp}</td></tr></tbody></table>`;
/** le tableau des quatre lieux (HTML de `rappel`) */
export const LIEUX = [
  ["hyaloplasme", "la glycolyse ; la fermentation"],
  ["matrice", "la décarboxylation oxydative et le cycle de Krebs"],
  ["membrane interne", "la chaîne respiratoire"],
  ["sphères pédonculées", "la synthèse d’ATP, par le retour des H⁺"],
];
export const lieuxHTML = () => `<table class="rf-tab"><thead><tr><th>lieu</th><th>ce qui s’y passe</th></tr></thead><tbody>${LIEUX.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join("")}</tbody></table>`;
/** les trois milieux de l'expérience des vésicules (non attribuée, non datée, sans valeur de pH, §9.3) */
export const VESICULES = [["sans gradient de H⁺", "pas d’ATP"], ["gradient de H⁺ et sphères pédonculées", "ATP formé"], ["gradient de H⁺, sans sphères", "pas d’ATP"]];
export const vesiculesHTML = () => `<table class="rf-tab"><thead><tr><th>milieu</th><th>résultat</th></tr></thead><tbody>${VESICULES.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join("")}</tbody></table>`;

/* ---------- les six repères de la mitochondrie (`ultra`) ---------- */
export const REPERES = [
  { nom: "membrane externe", indice: "C’est la membrane la plus à l’extérieur : elle enveloppe toute la mitochondrie." },
  { nom: "membrane interne", indice: "Elle borde la matrice et forme les replis ; la chaîne respiratoire y est logée." },
  { nom: "crête", indice: "C’est un repli de la membrane interne vers l’intérieur : il augmente sa surface." },
  { nom: "matrice", indice: "C’est le compartiment central, entouré par la membrane interne." },
  { nom: "espace intermembranaire", indice: "C’est l’espace étroit entre les deux membranes." },
  { nom: "sphère pédonculée", indice: "Elle est fixée à la membrane interne par une tige : c’est l’ATP synthase." },
];

/* ---------- le schéma de synthèse (`synthese`) ---------- */
export const BLOCS = [
  { id: "gly", nom: "glycolyse" }, { id: "pyr", nom: "pyruvate" }, { id: "fer", nom: "fermentation" },
  { id: "kre", nom: "décarboxylation et cycle de Krebs" }, { id: "rh2", nom: "RH₂" }, { id: "cha", nom: "chaîne respiratoire" },
  { id: "syn", nom: "ATP synthase" }, { id: "o2", nom: "½ O₂ → H₂O" },
];
/** les liaisons à tracer : [départ, arrivée, retour si l'élève l'écrit à l'envers] */
export const LIENS = [["gly", "pyr"], ["gly", "rh2"], ["pyr", "kre"], ["pyr", "fer"], ["kre", "rh2"], ["rh2", "cha"], ["cha", "syn"], ["o2", "cha"]];
export const SYNTH_ATP = [
  { id: "gly", nom: "glycolyse", v: R1.g.atp }, { id: "kre", nom: "matrice", v: R1.m.atp },
  { id: "syn", nom: "phosphorylation oxydative", v: R1.chaine }, { id: "fer", nom: "fermentation (par glucose)", v: F1.atp },
];

/* ---------- l'exercice du bac, SVT 2024 N (NS 32F Ex. 1, Q1) : le document 1 ---------- */
export const DOC1 = {
  hyalo: ["glucose", "hexokinase", `${G1.atp} ATP`, `${G1.nadh} (NADH, H⁺)`, `${G1.pyr} pyruvates`],
  mito: { acetyl: `${M1.pyr} acétyl-CoA`, decarb: { co2: `${M1.decarb.co2} CO₂`, nadh: `${M1.decarb.nadh} (NADH, H⁺)` }, cycle: { nadh: `${M1.cycle.nadh} (NADH, H⁺)`, fadh: `${M1.cycle.fadh} FADH₂`, atp: `${M1.cycle.atp} ATP`, co2: `${M1.cycle.co2} CO₂` } },
};
const NADH_MIT = M1.nadh;
export const BAC_Q1 = {
  l1: `hyaloplasme : ${G1.pyr} acide pyruvique, ${G1.nadh} (NADH, H⁺), ${G1.atp} ATP`,
  l2: `mitochondrie : ${NADH_MIT} (NADH, H⁺) ; ${M1.fadh} FADH₂ ; ${M1.atp} ATP`,
  l3: `(${NADH_MIT} × ${TAUX.NADH}) + (${M1.fadh} × ${TAUX.FADH2}) + ${M1.atp} = ${NADH_MIT * TAUX.NADH + M1.fadh * TAUX.FADH2 + M1.atp} ATP`,
  total: NADH_MIT * TAUX.NADH + M1.fadh * TAUX.FADH2 + M1.atp,
};

/* ---------- l'exercice du bac, SVT 2024 N filière PC (NS 34F Ex. 1) : documents 3 et 4 ---------- */
export const DOC3 = { temp: { cox: 38, wt: 37 }, ucp: { cox: 6, wt: 2 } };

/* ---------- le bilan de fin ---------- */
export const FIN = [
  ["Le glucose cède ses électrons.", "L’O₂ les reçoit au bout de la chaîne : c’est l’accepteur final."],
  ["Leur chute pompe les H⁺ hors de la matrice.", "Leur retour par la sphère pédonculée fait l’ATP."],
  ["Percer la membrane : de la chaleur.", "Bloquer la chaîne : la consommation d’O₂ et l’ATP mitochondrial s’arrêtent."],
  ["Sans O₂, la fermentation refait les R.", `La glycolyse continue : ${F1.atp} ATP par glucose.`],
  [`${R1.atp} ATP contre ${F1.atp} par glucose.`, "Le reste de l’énergie part en chaleur, ou reste dans les déchets organiques."],
];

/* ---------- le texte des scènes (copie de outilsGh : *x* italique, ^{2} exposant, _{0} indice) ---------- */
export function outilsRf(ctx) {
  const { E } = ctx;
  const ty = (s) => ctx.ty(s).replace(/ %/g, NB + "%");
  function fill(t, str) {
    const fs = t.__fs; t.__s = str; t.textContent = ""; let shift = 0; const items = [];
    const ital = (txt, dy, small) => String(txt).split(/(\*[^*\s][^*]*\*)/).forEach((q) => {
      if (!q) return;
      const it = q[0] === "*" && q.length > 2 && q.endsWith("*");
      items.push({ txt: it ? q.slice(1, -1) : q, dy, small, it });
    });
    String(str).split(/(\^\{[^}]*\}|_\{[^}]*\})/).forEach((part) => {
      if (!part) return;
      if (part.startsWith("^{")) ital(part.slice(2, -1), -0.42 * fs, true);
      else if (part.startsWith("_{")) ital(part.slice(2, -1), 0.24 * fs, true);
      else ital(part, 0, false);
    });
    const tel = typeof matchMedia === "function" && matchMedia("(max-width: 639px)").matches, R = 0.82;
    items.forEach(({ txt, dy, small, it }) => {
      const a = { text: txt };
      if (tel) {
        const s = small ? R : 1, d = (dy - shift) / fs / s;
        if (Math.abs(d) > 0.001) a.dy = `${d.toFixed(3)}em`;
        shift = dy;
        if (small) a["font-size"] = `${R}em`;
        if (it) a["font-style"] = "italic";
        E("tspan", a, t);
        return;
      }
      const d = dy - shift;
      if (Math.abs(d) > 0.01) a.dy = d.toFixed(1);
      shift = dy;
      if (small) a["font-size"] = (0.7 * fs).toFixed(1);
      if (it) a["font-style"] = "italic";
      E("tspan", a, t);
    });
  }
  const TAILLE = { "t-titre": 18, "t-sous": 16, "t-lab": 18, "t-lab2": 20, "t-cle": 26, "t-big": 30, "t-big2": 30, "t-huge": 60, "t-tick": 15 };
  const taille = (cls) => { for (const c of String(cls).split(/\s+/)) if (TAILLE[c]) return TAILLE[c]; return 18; };
  function fx(parent, x, y, str, cls, anchor, size) {
    const t = E("text", { x, y, class: cls, "text-anchor": anchor || "start" }, parent);
    t.__fs = size || taille(cls); if (size) t.style.fontSize = `${size}px`;
    fill(t, ty(str)); return t;
  }
  function setFx(t, str, size) {
    const s = ty(str);
    if (size && t.__fs !== size) { t.__fs = size; t.style.fontSize = `${size}px`; t.__s = null; }
    if (t.__s !== s) fill(t, s);
  }
  function titre(g, t, s, x = 500, anchor = "middle") {
    const T = fx(g, x, 64, t || "", "t-titre s-ink", anchor), S = fx(g, x, 92, s || "", "t-sous", anchor);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { fx, setFx, titre, ty };
}
