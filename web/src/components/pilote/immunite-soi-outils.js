/* eslint-disable */
// @ts-nocheck
/**
 * « Le rein du jumeau » (immunite-soi, SVT, filière SVT) : les données, les règles et l'écriture des scènes.
 *
 * Toute valeur affichée ou comparée sort d'ici : la leçon, ses scènes et ses exercices lisent les mêmes données. Les données des sujets
 * viennent de docs/sujets/svt/ (second lecteur passé) ; « lu » : valeur lue sur une courbe ; « construit » : inventé par nous, et dit à l'écran.
 */
export const NB = "\u00a0";
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
/** un nombre à la française : 37,3 ; 190 */
export const fr = (v, d = 2) => String(Number(Number(v).toFixed(d))).replace("-", "−").replace(".", ",");

/* ---------- les règles ---------- */
/** Une greffe de peau, sans traitement : rejetée si le greffon porte un CMH que le receveur n'a pas. Un CMH : une chaîne de blocs, "A", "AB". */
export const absents = (donneur, receveur) => [...donneur].filter((x) => !receveur.includes(x));
export const rejet = (donneur, receveur) => absents(donneur, receveur).length > 0;
/** Le groupe : les marqueurs portés par les globules ; le plasma contient les anticorps contre les marqueurs absents. */
export const GROUPES = { A: "A", B: "B", AB: "AB", O: "" };
export const anticorps = (groupe) => ["A", "B"].filter((m) => !GROUPES[groupe].includes(m));
/** les marqueurs du donneur visés par le plasma du receveur (vide : globules gardés) */
export const vises = (donneur, receveur) => anticorps(receveur).filter((m) => GROUPES[donneur].includes(m));
/** Les enfants de deux parents qui transmettent chacun un bloc de CMH sur deux : quatre cases à une chance sur quatre. */
export const enfants = (pere, mere) => [...pere].flatMap((p) => [...mere].map((m) => p + m));
/** ce que deux personnes ont en commun, en blocs : 0, 1 ou 2 */
export const communs = (x, y) => { const reste = [...y]; return [...x].filter((b) => { const i = reste.indexOf(b); if (i < 0) return false; reste.splice(i, 1); return true; }).length; };

/* ---------- les données ---------- */
export const FAMILLE = { pere: "ab", mere: "cd", malade: "ac" };
export const CHANCE = (100 * enfants(FAMILLE.pere, FAMILLE.mere).filter((e) => communs(e, FAMILLE.malade) === 2).length) / 4;
/** construit : 100 phagocytes marqués, dans le sang puis dans le tissu blessé, à 0, 6 et 24 h */
export const SORTIE = { h: [0, 6, 24], sang: [100, 70, 40], tissu: [0, 30, 60] };
/** 2024 rattrapage, exercice 4, document 3 : IFN-γ ; lot 1 (témoin), lot 2 (THC) */
export const THC = { tumeur: [190, 73.2], rate: [37.3, 21.1] };
/** 2016 normale, exercice 4, document 1 : allures lues, en unités arbitraires (hauteur du cadre : 10) */
export const GRIPPE = {
  symptomes: [[0, 3], [1, 6.5], [2, 9], [3, 8.2], [4, 6.4], [5, 4.6], [6, 3], [7, 1.6], [8, 0.6], [9, 0]],
  virus: [[0, 0], [0.7, 2.6], [1.4, 5.4], [2, 7], [3, 7], [4, 7], [5, 7], [6, 5.2], [7, 3], [8, 1.1], [9, 0]],
  anticorps: [[0, 0], [5, 0], [6, 0.8], [7, 2.2], [8, 4], [9, 5.8], [10, 7.2], [11, 8]],
};
/** 2025 normale, exercice 4, document 2 : destruction de Listeria (%), lue ; aucun point au jour 1 dans le tube 2 */
export const LISTERIA = { tube1: [[0, 0], [1, 11], [2, 14], [3, 17], [4, 17], [5, 17], [6, 19]], tube2: [[0, 0], [2, 79], [3, 86], [4, 89], [5, 91], [6, 92]] };

/* ---------- les tableaux montrés par la scène `table` ---------- */
const verdict = (d, r) => (rejet(d, r) ? "rejetée" : "gardée");
const greffe = (d, r) => { const n = (x) => (x.length > 1 ? "petit A×B" : `souris ${x}`); return { l: n(d), c: [n(r), verdict(d, r)] }; };
export const TABLES = {
  greffes: { ti: "Quatre greffes de peau", su: "situation construite", cols: ["La peau de…", "posée sur…", "est…"], rows: [["A", "A"], ["B", "B"], ["A", "B"], ["B", "A"]].map(([d, r]) => greffe(d, r)) },
  hybrides: { ti: "Avec les petits de A et de B", su: "situation construite", cols: ["La peau de…", "posée sur…", "est…"], rows: [["A", "AB"], ["B", "AB"], ["AB", "A"], ["AB", "B"]].map(([d, r]) => greffe(d, r)) },
  sortie: { ti: "Où sont les 100 phagocytes marqués ?", su: "valeurs construites", cols: ["", ...SORTIE.h.map((h) => `${h} h`)], rows: [{ l: "dans le sang", c: SORTIE.sang.map(String) }, { l: "dans le tissu blessé", c: SORTIE.tissu.map(String) }] },
  thc: { ti: "La concentration de l’IFN-γ", su: "document 3 du sujet", cols: ["", "Tumeur (pg/ml/500 mg)", "Rate (pg/ml/10⁶ cellules)"], rows: [{ l: "lot 1, témoin", c: [fr(THC.tumeur[0]), fr(THC.rate[0])] }, { l: "lot 2, avec THC", c: [fr(THC.tumeur[1]), fr(THC.rate[1])] }] },
};

/* ---------- l'écriture dans les scènes ---------- */
const BAS = "₀₁₂₃₄₅₆₇₈₉", HAUT = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺";
export function outilsImmunite(ctx) {
  const { E } = ctx, ty = ctx.ty;
  const TAILLE = { "im-ti": 32, "im-su": 28, "im-p": 30, "im-n": 30, "im-g": 44 };
  const taille = (cls) => { for (const c of String(cls).split(/\s+/)) if (TAILLE[c]) return TAILLE[c]; return 30; };
  // un indice ou un exposant : un vrai chiffre décalé, lisible au téléphone ; *mot* passe en italique
  function rempl(t, str) {
    t.__s = str; t.textContent = "";
    String(str).split(/(\*[^*\s][^*]*\*)/).forEach((q) => {
      if (!q) return; const it = q[0] === "*" && q.length > 2, T = it ? q.slice(1, -1) : q; let dec = 0;
      T.split(/([₀-₉]+|[⁰¹²³⁴-⁹⁺]+)/).forEach((x) => {
        if (!x) return; const b = BAS.includes(x[0]), h = HAUT.includes(x[0]), d = b ? 0.2 : h ? -0.38 : 0, k = b || h ? 0.76 : 1;
        const txt = b ? [...x].map((c) => BAS.indexOf(c)).join("") : h ? [...x].map((c) => (c === "⁺" ? "+" : HAUT.indexOf(c))).join("") : x;
        const dy = d - dec; dec = d;
        E("tspan", { text: txt, ...(it ? { "font-style": "italic" } : {}), ...(k < 1 ? { "font-size": `${k}em` } : {}), ...(Math.abs(dy) > 0.001 ? { dy: `${(dy / k).toFixed(3)}em` } : {}) }, t);
      });
    });
  }
  function fx(parent, x, y, str, cls, anchor) { const t = E("text", { x, y, class: cls, "text-anchor": anchor || "start" }, parent); t.__fs = taille(cls); rempl(t, ty(str)); return t; }
  function setFx(t, str) { const s = ty(str); if (t.__s !== s) rempl(t, s); }
  function titre(g) { const T = fx(g, 500, 46, "", "im-ti s-ink", "middle"), S = fx(g, 500, 84, "", "im-su s-dim", "middle"); return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } }; }
  const show = (el, o) => { el.style.opacity = clamp(o, 0, 1); el.style.visibility = o > 0.004 ? "" : "hidden"; };
  /** une flèche droite */
  function fleche(g, x1, y1, x2, y2, cls = "ink", w = 5) {
    const gg = E("g", {}, g), a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), h = 9 + w * 2;
    E("line", { x1, y1, x2: x2 - c * h * 0.8, y2: y2 - s * h * 0.8, class: `k-${cls}`, "stroke-width": w }, gg);
    E("path", { d: `M${x2} ${y2} L${x2 - c * h - s * h * 0.55} ${y2 - s * h + c * h * 0.55} L${x2 - c * h + s * h * 0.55} ${y2 - s * h - c * h * 0.55} Z`, class: `s-${cls}` }, gg);
    return gg;
  }
  /** un hasard à graine fixe : les points sont toujours aux mêmes places */
  function graine(s) { let x = s; return () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; }; }
  /** couper une phrase en lignes d'au plus `n` caractères */
  function coupe(s, n) { const L = []; let l = ""; String(s).split(" ").forEach((m) => { if (l && (l + " " + m).length > n) { L.push(l); l = m; } else l = l ? `${l} ${m}` : m; }); if (l) L.push(l); return L; }
  return { fx, setFx, titre, ty, show, fleche, graine, coupe };
}
