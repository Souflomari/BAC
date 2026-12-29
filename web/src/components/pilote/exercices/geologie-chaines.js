// @ts-nocheck
/**
 * Les exercices de la leçon « Une lave sous-marine à 2 634 m » (lire une chaîne de montagnes, SVT et Sciences Physiques).
 * Format : voir modele.js. Capacités : svt-svt 6.1 et 6.2, svt-pc 4.1 et 4.2 (docs/referentiel/).
 *
 * Les coupes, les cartes et les nombres sont tirés et inventés, et l'énoncé le dit ; tout verdict est CALCULÉ à partir du tirage.
 * Les items de l'exercice 8 sont recopiés mot pour mot (content/svt/chaines-de-montagnes/bank.yaml) ; aucun n'est déjà dans la leçon.
 */
import { PAL_EXO as C } from "../cycles-outils.js";

const X = {
  bosse: "un pli lu à sa forme, ou à un âge mal compris", repere: "un repère du pli pris pour un autre", forme: "la position du plan axial mal lue", etire: "une contrainte prise pour une autre", nom: "faille inverse et faille normale échangées", bloc: "le bloc qui monte mal repéré", calcul: "un décalage mal calculé",
  klippe: "klippe et fenêtre échangées", dessus: "le paquet du dessus mal repéré", age: "un contact du vieux sur le jeune pris pour un dépôt", sens: "le sens du déplacement inversé", loin: "la distance parcourue par la nappe mal lue", pile: "une roche de continent mise dans l’océan", rang: "un niveau de l’océan pris pour un autre", origine: "l’origine de la pile mal déduite",
  indice: "un indice donné pour un autre sens", decor: "un détail du paysage pris pour un indice", ordre: "des étapes dans le désordre", phenomene: "un phénomène pris pour un autre", chaine: "une chaîne prise pour une autre", commun: "une observation commune donnée pour preuve", def: "un item lu trop vite",
};
const cap = (...L) => L.flatMap((c) => [`svt-svt ${c}`, `svt-pc 4${c.slice(1)}`]);
/** Un QCM : [texte, juste ?, explication, erreur], mélangé. */
const qcm = (h, q, L, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange(L.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true, ...(fb ? { fb } : {}) } : { t, fb, ...(erreur ? { erreur } : {}) }))) });
/** Un item du bac : ses mots, ses choix mélangés. Le signe qui ferme chaque choix (« ; » ou « . ») est ôté : mélangé, il désignerait le dernier du sujet. */
const item = (h, q, L) => qcm(h, q, L.map(([t, ok, fb]) => [t.replace(/\s*[;.]$/, ""), !!ok, fb, X.def]));
const mille = (n) => (n < 1000 ? String(n) : `${Math.floor(n / 1000)}\u202f${String(n % 1000).padStart(3, "0")}`);
const TD = "padding:6px 8px 6px 0;border-bottom:1px solid var(--color-border-soft);text-align:left;vertical-align:top";
const tab = (tete, L) => `<table style="width:100%;border-collapse:collapse;margin:10px 0;font-size:.9375rem;line-height:1.35"><thead><tr>${tete.map((t) => `<th style="${TD};font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${L.map((r) => `<tr>${r.map((c) => `<td style="${TD}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const liste = (L) => `<ul style="list-style:none;padding-left:0">${L.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const Maj = (s) => s[0].toUpperCase() + s.slice(1);
const min = (s) => s[0].toLowerCase() + s.slice(1);
const INVENTE = "L’exemple est inventé.";

/* ---------- les figures ---------- */
const r1 = (v) => Math.round(v * 10) / 10;
const svg = (h, aria, s) => `<svg viewBox="0 0 340 ${h}" role="img" aria-label="${aria}" style="display:block;width:100%;max-width:440px;height:auto;margin:0 auto">${s}</svg>`;
const txt = (x, y, t, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${o.a || "middle"}" font-size="${o.s || 13}" font-weight="${o.w || 400}" fill="${o.c || C.ink}" font-family="var(--font-ui)">${t}</text>`;
const ch = (d, op, o = {}) => `<path d="${d}" fill="${op == null ? "none" : C.ink}" fill-opacity="${op || 0}" stroke="${o.c || C.ink}" stroke-width="${o.w || 1.3}" stroke-linejoin="round"${o.t ? ` stroke-dasharray="${o.t}"` : ""}/>`;
const rond = (x, y, t) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="1.2"/>${txt(x, y + 4.5, t, { w: 700 })}`;
const fl = (x1, y1, x2, y2, c = C.ink) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (b, l) => `${r1(x2 - l * Math.cos(a + b))} ${r1(y2 - l * Math.sin(a + b))}`; return `<path d="M${r1(x1)} ${r1(y1)} L${r1(x2)} ${r1(y2)} M${p(0.45, 9)} L${r1(x2)} ${r1(y2)} L${p(-0.45, 9)}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`; };
const OMBRE = [0.04, 0.22, 0.1, 0.3, 0.16];

/** cinq couches plissées sous un sol plat ; num[z] : le numéro de la zone z, du bord vers le cœur */
function svgPli(anti, num) {
  const G = 34, B = 156, A = anti ? 62 : -62, haut = anti ? [-62, -38, -14, 10] : [58, 80, 102, 124], Y = (i, x) => { const k = (1 - Math.cos((Math.PI * (x - 170)) / 160)) / 2; return (anti ? haut[i] : haut[3 - i]) + 2 * A * k; };
  const xs = Array.from({ length: 65 }, (_, i) => 10 + i * 5), cl = (v) => Math.min(B, Math.max(G, v)); // anti : zone 0 au-dessus de la ligne 0 ; synclinal : zone 0 sous la ligne la plus basse
  const bords = (z, x) => (anti ? [z === 0 ? G : Y(z - 1, x), z === 4 ? B : Y(z, x)] : [z === 4 ? G : Y(z, x), z === 0 ? B : Y(z - 1, x)]).map(cl);
  let s = "", n = "";
  for (let z = 0; z < 5; z++) { const ep = (x) => { const [a, c] = bords(z, x); return c - a; }, b = xs.map((x) => [x, ...bords(z, x)]).filter(([, a, c]) => c - a > 0.2), gr = [];
    const pointe = (x, dx) => { if (x + dx < 10 || x + dx > 330) return []; let u = x, v = x + dx; for (let i = 0; i < 14; i++) { const w = (u + v) / 2; if (ep(w) > 0.05) u = w; else v = w; } return [[u, ...bords(z, u)]]; }; /* la couche finit en pointe sous le sol */ b.forEach((p) => { const g = gr[gr.length - 1]; if (g && p[0] - g[g.length - 1][0] <= 5) g.push(p); else gr.push([p]); });
    gr.forEach((g0) => { const g = [...pointe(g0[0][0], -5), ...g0, ...pointe(g0[g0.length - 1][0], 5)]; s += ch(`M${g.map(([x, a]) => `${x} ${r1(a)}`).join(" L")} L${g.slice().reverse().map(([x, , c]) => `${x} ${r1(c)}`).join(" L")} Z`, OMBRE[z]);
      const m = g.map(([x, a, c]) => [x, a, c, c - a]); const best = m.filter((q) => q[3] >= 21 && q[0] >= 21 && q[0] <= 319); if (best.length) { const q = z === 4 ? best.reduce((u, v) => (Math.abs(v[0] - 170) < Math.abs(u[0] - 170) ? v : u)) : best.reduce((u, v) => { const e = (w) => Math.abs((w[1] + w[2]) / 2 - (z === 0 ? 46 : 38 + (anti ? z : 5 - z) * 25)); return e(v) < e(u) ? v : u; }); n += rond(q[0], (z === 0 && !anti) || (z === 4 && anti) ? q[1] + 16 : (q[1] + q[2]) / 2, String(num[z])); } }); }
  return svg(172, `Cinq couches plissées, numérotées, sous un sol plat. Au cœur du pli, la couche ${num[4]}`, `${txt(170, 20, "le sol, aplani par l’érosion", { c: C.dim })}${s}<path d="M10 ${G} H330" stroke="${C.ink}" stroke-width="2.4"/>${n}`);
}
/** le même pli vu de dessus : des bandes, sans aucune forme à lire */
function svgBandes(num) {
  const L = [34, 32, 36, 30, 56, 30, 36, 32, 34]; let x = 10, s = "", n = "";
  L.forEach((l, i) => { const z = i < 5 ? i : 8 - i; s += ch(`M${x} 34 H${x + l} V150 H${x} Z`, OMBRE[z]); n += rond(x + l / 2, i % 2 ? 72 : 112, String(num[z])); x += l; });
  return svg(172, `Neuf bandes de roches vues de dessus, numérotées. Au milieu, la couche ${num[4]}`, `${txt(170, 20, "vu de dessus\u202f: le sol, aplani par l’érosion", { c: C.dim })}${s}${n}`);
}
/** un pli isolé, son plan axial incliné de a degrés, une flèche numérotée */
function svgAxe(a, ou) {
  const R = (a * Math.PI) / 180, v = [Math.sin(R), -Math.cos(R)], b = R * 0.75, u = [Math.cos(b), Math.sin(b)], P = (t, d) => { const k = 30 * t, w = 74 * Math.cos(t * 0.95) - d - 12; return [165 + k * u[0] + w * v[0], 100 + k * u[1] + w * v[1]]; };
  const haut = ou === "charnière" ? 14 : 88; // la flèche de la charnière ne doit pas toucher aussi les tirets
  const T = Array.from({ length: 31 }, (_, i) => -1.6 + i * (3.2 / 30)), L = (d) => T.map((t) => P(t, d).map(r1).join(" "));
  let s = ""; [0, 14, 28].forEach((d, i) => { s += ch(`M${L(d).join(" L")} L${L(d + 14).reverse().join(" L")} Z`, OMBRE[i + 1]); });
  s += `<path d="M${r1(165 + haut * v[0])} ${r1(100 + haut * v[1])} L${r1(165 - 62 * v[0])} ${r1(100 - 62 * v[1])}" stroke="${C.a}" stroke-width="2" stroke-dasharray="8 5"/>`;
  const cib = ou === "charnière" ? P(-0.1, 0) : ou === "flanc" ? P(1.15, 0) : [165 - 52 * v[0], 100 - 52 * v[1]], dep = ou === "charnière" ? [cib[0] - 62, cib[1] - (a > 60 ? 50 : 20)] : ou === "flanc" ? [Math.min(300, cib[0] + 62), cib[1] + 12] : [cib[0] - 78, cib[1] + 8];
  return svg(190, "Un pli en coupe, avec son plan axial en tirets et une flèche numérotée 1", `${s}${fl(dep[0], dep[1], cib[0], cib[1])}${rond(dep[0], dep[1], "1")}`);
}
/** une faille inclinée ; le bloc du dessus (côté d) monte (1) ou descend (-1) */
function svgFaille(d, monte, p1, p2) {
  const m = (x) => (d > 0 ? x : 340 - x), F = (y) => 130 + (y - 30) * 0.5, k = monte > 0 ? -26 : 26, B = 170;
  const bloc = (dessus) => { const y0 = 62 + (dessus ? k : 0); return [[40, y0 + 30, 0.05], [y0 + 30, y0 + 50, 0.38], [y0 + 50, y0 + 74, 0.12], [y0 + 74, B, 0.22]].map(([a, b, o]) => { const c = dessus ? 330 : 10; return ch(`M${m(c)} ${a} L${r1(m(F(a)))} ${a} L${r1(m(F(b)))} ${b} L${m(c)} ${b} Z`, o); }).join(""); };
  return svg(196, "Une faille inclinée coupe des couches ; la couche C est décalée", `${bloc(false)}${bloc(true)}<path d="M${r1(m(F(34)))} 34 L${r1(m(F(B + 8)))} ${B + 8}" stroke="${C.a}" stroke-width="3"/>${txt(m(60), 107, `C : ${mille(p1)} m`, { w: 700 })}${txt(m(276), 107 + k, `C : ${mille(p2)} m`, { w: 700 })}${txt(m(60), 190, "bloc 1")}${txt(170, 24, "le sol, aplani\u202f; décalage hors échelle", { c: C.dim })}${txt(m(280), 190, "bloc 2")}`);
}
/** une carte : à l'est le paquet du dessus, ses klippes à l'ouest, une fenêtre parfois ; les zones portent une lettre */
function svgCarte(miroir, kl, fen, lettres, pts, noms) {
  const m = (x) => (miroir ? 340 - x : x), T = (x, y, ang, sg) => { const c = Math.cos(ang), s = Math.sin(ang); return `<path d="M${r1(x - 5 * s)} ${r1(y + 5 * c)} L${r1(x + 5 * s)} ${r1(y - 5 * c)} L${r1(x + sg * 9 * c)} ${r1(y + sg * 9 * s)} Z" fill="${C.ink}"/>`; };
  const tour = (x, y, rx, ry, sg, op) => { let s = `<ellipse cx="${m(x)}" cy="${y}" rx="${rx}" ry="${ry}" fill="${C.bg}"/><ellipse cx="${m(x)}" cy="${y}" rx="${rx}" ry="${ry}" fill="${C.ink}" fill-opacity="${op}" stroke="${C.ink}" stroke-width="1.6"/>`; for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5; s += T(m(x) + rx * Math.cos(a), y + ry * Math.sin(a), Math.atan2(ry * Math.sin(a), rx * Math.cos(a)), sg); } return s; };
  let s = `<rect x="10" y="24" width="320" height="150" fill="${C.ink}" fill-opacity="0.04" stroke="${C.ink}" stroke-width="1.6"/>`;
  s += ch(`M${m(190)} 24 L${m(182)} 62 L${m(196)} 99 L${m(184)} 136 L${m(190)} 174 L${m(330)} 174 L${m(330)} 24 Z`, 0.26, { w: 1.6 });
  [[186, 43], [189, 80], [190, 118], [187, 155]].forEach(([x, y]) => { s += T(m(x), y, miroir ? Math.PI : 0, 1); });
  kl.forEach(([x, y]) => { s += tour(x, y, 25, 20, -1, 0.26); }); if (fen) s += tour(262, 99, 26, 21, 1, 0.04);
  pts.forEach(([x, y], i) => { s += txt(m(x), y + 5, lettres[i], { w: 700, s: 14 }); });
  return svg(206, "Une carte avec deux sortes de roches ; les contacts portent de petits triangles", `${txt(12, 16, "Ouest", { a: "start" })}${txt(328, 16, "Est", { a: "end" })}${s}<rect x="12" y="186" width="20" height="13" fill="${C.ink}" fill-opacity="0.04" stroke="${C.ink}"/>${txt(38, 197, noms[1], { a: "start" })}<rect x="176" y="186" width="20" height="13" fill="${C.ink}" fill-opacity="0.26" stroke="${C.ink}"/>${txt(202, 197, noms[0], { a: "start" })}`);
}

/* ===== 1 : lire un pli ===== */
const ex1 = {
  id: "pli-legende", titre: "Un pli sous un sol plat", niveau: 1, capacites: cap("6.2.1"), erreurs: [X.bosse, X.repere, X.forme],
  gen(h) {
    const anti = h.int(0, 1) === 1, vieux1 = h.int(0, 1) === 1, coeurVieux = anti, a = h.pick([0, h.int(32, 48), h.int(80, 88)]), ou = h.pick(["charnière", "flanc", "plan axial"]), dessus = h.int(0, 1) === 1;
    const rangCoeur = coeurVieux === vieux1 ? [5, 4, 3, 2, 1] : [1, 2, 3, 4, 5], nom = a === 0 ? "droit" : a < 60 ? "déversé" : "couché", nC = rangCoeur[4];
    const K = [["Un anticlinal", 1, 1], ["Un anticlinal", 1, 0], ["Un synclinal", 0, 0], ["Un synclinal", 0, 1]];
    const FORME = { droit: "droit : son plan axial est vertical", "déversé": "déversé : son plan axial est penché", "couché": "couché : son plan axial est presque à plat" };
    const DIT = { "charnière": "l’endroit où le pli tourne le plus", flanc: "le côté du pli, à partir de la charnière", "plan axial": "la surface qui partage le pli en deux" };
    return {
      enonce: `Deux plis, dans une région inventée. Sur la figure, la couche 1 est la plus <b>${vieux1 ? "ancienne" : "récente"}</b>, la couche 5 la plus <b>${vieux1 ? "récente" : "ancienne"}</b>. Le premier pli est vu ${dessus ? "de dessus" : "en coupe"}. Le second est dessiné en dessous, avec une flèche.`,
      figure: `${dessus ? svgBandes(rangCoeur) : svgPli(anti, rangCoeur)}${svgAxe(a, ou)}`,
      questions: [
        qcm(h, "Quel est le premier pli ?", K.map(([n, t, v]) => { const ok = !!t === anti && !!v === coeurVieux; return [`${n} : la couche la plus ${v ? "ancienne" : "récente"} est au cœur`, ok, ok ? "Oui : l’âge du cœur suffit, même quand la bosse a disparu." : !!v !== coeurVieux ? `Au cœur, on lit la couche ${nC}. Relis la légende des âges.` : `Le cœur est bien lu. Mais ${v ? "un anticlinal" : "un synclinal"} porte cet âge au cœur.`, X.bosse]; }), "Lis le numéro au cœur, puis la légende des âges."),
        qcm(h, "Sur le second pli, que montre la flèche\u00a01 ?", ["charnière", "flanc", "plan axial"].map((n) => [`${n === "flanc" ? "Un" : n === "charnière" ? "La" : "Le"} ${n}`, n === ou, n === ou ? `Oui : ${DIT[n]}.` : `${n === "flanc" ? "Un" : n === "charnière" ? "La" : "Le"} ${n}, c’est ${DIT[n]}. La flèche s’arrête ailleurs.`, X.repere]), "Suis la flèche jusqu’à sa pointe."),
        qcm(h, "Quelle est la forme du second pli ?", Object.keys(FORME).map((n) => [`Un pli ${FORME[n]}`, n === nom, n === nom ? "Oui : c’est le plan axial qui donne le nom." : "Compare la ligne en tirets à la verticale.", X.forme]), "Regarde la ligne en tirets."),
      ],
      correction: [{ t: `Au cœur du premier pli, on lit la couche ${nC}, la plus ${coeurVieux ? "ancienne" : "récente"} : c’est un ${anti ? "anticlinal" : "synclinal"}. Le sol plat ne change rien.` }, { t: `La flèche montre ${ou === "flanc" ? "un flanc" : ou === "charnière" ? "la charnière" : "le plan axial"} : ${DIT[ou]}.` }, { t: `Le plan axial est ${a === 0 ? "vertical" : `incliné d’environ ${a}° par rapport à la verticale`} : c’est un pli ${nom}.` }],
    };
  },
};

/* ===== 2 : lire une faille ===== */
const ex2 = {
  id: "faille-type", titre: "Une couche décalée", niveau: 1, capacites: cap("6.2.1", "6.2.4"), erreurs: [X.bloc, X.nom, X.etire, X.calcul],
  gen(h) {
    const inv = h.int(0, 1) === 1, d = h.pick([1, -1]), p1 = h.int(9, 16) * 50, dec = h.int(2, 8) * 50, p2 = inv ? p1 - dec : p1 + dec;
    const K = [["Une faille inverse", 1, 1], ["Une faille inverse", 1, 0], ["Une faille normale", 0, 0], ["Une faille normale", 0, 1]], M = [["comprimée", 1, 1], ["comprimée", 1, 0], ["étirée", 0, 0], ["étirée", 0, 1]];
    return {
      enonce: `${INVENTE} Deux forages donnent la profondeur du haut de la couche C, de part et d’autre d’une faille inclinée. Le bloc 2 repose sur la faille : c’est le bloc du dessus. Avant la faille, la couche était à la même profondeur partout. Le bloc 1 n’a pas bougé, et l’érosion a aplani le sol.`,
      figure: svgFaille(d, inv ? 1 : -1, p1, p2),
      questions: [
        qcm(h, "Quelle est cette faille ?", K.map(([n, t, m]) => { const ok = !!t === inv && !!m === inv; return [`${n} : le bloc 2 est ${m ? "monté" : "descendu"}`, ok, ok ? "Oui : c’est le mouvement du bloc du dessus qui décide." : !!m !== inv ? `Le haut de la couche est à ${mille(p2)} m dans le bloc 2, contre ${mille(p1)} m dans le bloc 1. Le plus petit nombre est le plus haut.` : "Le mouvement est bien lu. C’est le nom qui ne va pas avec lui.", !!m !== inv ? X.bloc : X.nom]; }), "Dans quel bloc la couche est-elle le moins profonde ?"),
        qcm(h, "Qu’a subi la région ?", M.map(([n, t, c]) => { const ok = !!t === inv && !!c === inv; return [`Elle a été ${n} : elle est plus ${c ? "courte" : "longue"}`, ok, ok ? `Oui : ${inv ? "le bloc 2 a grimpé sur le bloc 1" : "les deux blocs se sont écartés"}.` : !!t !== inv ? `${inv ? "Un bloc qui grimpe sur l’autre" : "Un bloc qui glisse vers le bas"} : a-t-on poussé, ou tiré ?` : "La contrainte est la bonne. Pousser raccourcit, étirer allonge.", X.etire]; }), "Les deux blocs se sont-ils rapprochés, ou écartés ?"),
        { type: "nombre", q: "De combien de mètres la couche est-elle décalée, à la verticale ?", reponse: dec, tol: { abs: 1 }, unite: "m", indice: "Compare les deux profondeurs.", pieges: [{ v: p1 + p2, fb: "Tu as ajouté. Un décalage est une différence.", erreur: X.calcul }, { v: p2, fb: "C’est la profondeur dans le bloc 2. Compare-la à celle du bloc 1.", erreur: X.calcul }, { v: p1, fb: "C’est la profondeur dans le bloc 1. Compare-la à celle du bloc 2.", erreur: X.calcul }].filter((q) => Math.abs(q.v - dec) > 5) },
      ],
      correction: [{ t: `Le haut de la couche est à ${mille(p1)} m dans le bloc 1 et à ${mille(p2)} m dans le bloc 2 : le bloc 2 est ${inv ? "monté" : "descendu"}.` }, { t: `Le bloc du dessus est ${inv ? "monté" : "descendu"}, donc c’est une faille ${inv ? "inverse" : "normale"}.` }, { t: `La région a été ${inv ? "comprimée, donc raccourcie" : "étirée, donc allongée"}.` }, { t: `Le décalage vertical : ${mille(Math.max(p1, p2))} − ${mille(Math.min(p1, p2))} = ${dec} m.` }],
    };
  },
};

/* ===== 3 : lire une carte de nappe ===== */
const ex3 = {
  id: "nappe-carte", titre: "Des triangles sur une carte", niveau: 2, capacites: cap("6.2.2", "6.2.3"), erreurs: [X.klippe, X.dessus, X.age, X.sens, X.loin],
  gen(h) {
    const miroir = h.int(0, 1) === 1, n = h.int(1, 3), fen = h.int(0, 1) === 1, KL = h.melange([[48, 60], [70, 138], [126, 88]]).slice(0, n), vieux = h.int(18, 30) * 10, jeune = h.int(3, 7) * 10, km = h.int(5, 9) * 10;
    const pts = [KL[0], ...(fen ? [[262, 99]] : []), [fen ? 304 : 262, 50], [130, 160]], L = h.melange(["P", "Q", "R", "S"]).slice(0, pts.length), cible = fen && h.int(0, 1) === 1 ? 1 : 0, zone = L[cible], N = L[pts.length - 2], est = miroir ? "ouest" : "est", ouest = miroir ? "est" : "ouest", aL = `l’${ouest}`, aE = `l’${est}`;
    const V = `${vieux} millions d’années`, J = `${jeune} millions d’années`;
    return {
      enonce: `${INVENTE} La carte montre deux sortes de roches : les unes ont ${V}, les autres ${J}. Une ligne à triangles marque un chevauchement ; les triangles sont du côté du paquet du dessus. Les roches de ${V} se retrouvent en place, là où elles se sont formées, ${km} km plus loin, vers ${aE}. Ma : million d’années.`,
      figure: svgCarte(miroir, KL, fen, L, pts, [`${vieux} Ma`, `${jeune} Ma`]),
      questions: [
        qcm(h, `Qu’est-ce que la zone ${zone} ?`, [["Une klippe : un reste du paquet du dessus", cible === 0, cible === 0 ? "Oui : ses triangles sont tournés vers l’intérieur." : "Ici, les triangles sont à l’extérieur. Le paquet du dessus est donc autour.", X.klippe], ["Une fenêtre : un trou dans le paquet du dessus", cible === 1, cible === 1 ? "Oui : on y voit les roches du dessous." : "Ici, les triangles sont à l’intérieur. Le paquet du dessus est donc dedans.", X.klippe], ["Un pli : une bosse dans le paquet du dessous", false, "Un pli n’a pas de ligne à triangles. Elle marque un contact entre deux paquets.", X.dessus]], "Les triangles sont-ils à l’intérieur, ou autour ?"),
        qcm(h, `On perce au point ${N}, vers le bas. Que rencontre-t-on ?`, [[`Des roches de ${vieux} Ma, puis des roches de ${jeune} Ma`, true, "Oui : du vieux sur du jeune, séparés par le chevauchement."], [`Des roches de ${jeune} Ma, puis des roches de ${vieux} Ma`, false, `Regarde la légende : au point ${N}, en surface, les roches ont ${vieux} Ma.`, X.age], [`Des roches de ${vieux} Ma, puis d’autres encore plus vieilles`, false, "Ce serait un dépôt normal. Mais ce paquet a glissé par-dessus un autre.", X.age]], `Quelles roches vois-tu au point ${N} ? Et sous un paquet déplacé ?`),
        qcm(h, "Vers où la nappe s’est-elle déplacée ?", [[`Vers ${aL}, sur au moins ${km} km`, true, "Oui : de l’endroit où ces roches se sont formées, jusqu’ici."], [`Vers ${aE}, sur au moins ${km} km`, false, `Ces roches viennent de ${aE}. Dans quel sens ont-elles voyagé ?`, X.sens], [`Vers ${aL}, sur ${Math.round(km / 10)} km au plus`, false, `Le sens est bon. Mais le chemin va du lieu de départ jusqu’à la carte : relis la distance.`, X.loin], [`Vers ${aE}, sur ${Math.round(km / 10)} km au plus`, false, `Ces roches viennent de ${aE}, et de plus loin que cela. Relis le sens, puis la distance.`, X.sens]], "Pars du lieu où ces roches se sont formées."),
      ],
      correction: [{ t: cible === 0 ? `La zone ${zone} : triangles à l’intérieur, roches de ${V}. C’est une klippe, un reste de la nappe isolé par l’érosion.` : `La zone ${zone} : triangles autour, roches de ${J}. C’est une fenêtre, un trou creusé par l’érosion dans la nappe.` }, { t: `Au point ${N}, on perce la nappe (${vieux} Ma), puis le contact, puis les roches du dessous (${jeune} Ma).` }, { t: `Les roches de la nappe se sont formées ${km} km vers ${aE} : elle a avancé vers ${aL}, sur au moins ${km} km.` }],
    };
  },
};

/* ===== 4 : la pile d'une ophiolite ===== */
const PILE = [["sédiments océaniques", "Une boue tombée au fond de l’eau"], ["basalte en coussins", "Une lave refroidie dans l’eau"], ["filons de dolérite", "Un magma figé dans des fentes"], ["gabbro", "Un magma refroidi lentement, sous les filons"], ["péridotite", "Un morceau du manteau, sous la croûte"]];
const ex4 = {
  id: "ophiolite-pile", titre: "Deux niveaux effacés", niveau: 1, capacites: cap("6.1.1"), erreurs: [X.pile, X.rang, X.origine],
  gen(h) {
    const i = h.int(1, 4), j = h.pick([0, 1, 2, 3, 4].filter((k) => k !== i)), faux = h.pick([["granite", "Le granite appartient aux continents."], ["andésite", "L’andésite est la lave des volcans, au-dessus d’une subduction."]]), lieu = h.pick(["dans une montagne, à 1 900 m", "au milieu d’un continent", "sur un plateau, loin de toute mer"]);
    const autre = h.pick([0, 1, 2, 3, 4].filter((k) => k !== i && k !== j));
    return {
      enonce: `${INVENTE} Des géologues relèvent une pile de roches ${lieu}. Deux niveaux sont illisibles.${tab(["De haut en bas", "Roche"], PILE.map(([n], k) => [String(k + 1), k === i || k === j ? "<b>illisible</b>" : Maj(n)]))}`,
      questions: [
        qcm(h, `Quelle roche attends-tu au niveau ${i + 1} ?`, [[Maj(PILE[i][0]), true, "Oui : la pile est alors celle du plancher d’un océan."], [Maj(faux[0]), false, faux[1], X.pile], [Maj(PILE[j][0]), false, `Elle est bien dans la pile, mais au rang ${j + 1}.`, X.rang]], "Récite la pile, du fond de l’eau jusqu’au manteau."),
        qcm(h, "Quelle est l’histoire de cette roche ?", [[PILE[i][1], true, "Oui."], [PILE[j][1], false, `C’est l’histoire du niveau ${j + 1}.`, X.rang], [PILE[autre][1], false, `C’est l’histoire du niveau ${autre + 1}.`, X.rang]], "Est-elle au contact de l’eau, dans des fentes, ou plus bas ?"),
        qcm(h, "Que prouve cette pile, trouvée à cet endroit ?", [["Un morceau d’océan a été porté sur un continent", true, "Oui : c’est une ophiolite."], ["Un volcan de continent a empilé ses laves ici", false, "Un volcan n’apporte pas la suite entière, jusqu’à la roche du manteau.", X.origine], ["Une mer a recouvert le continent, puis s’est retirée", false, "Une mer peu profonde laisse des sédiments. Ni gabbro, ni péridotite.", X.origine]], "De quoi cette pile entière est-elle la copie ?"),
      ],
      correction: [{ t: `De haut en bas : ${PILE.map((p) => p[0]).join(", ")}. Le niveau ${i + 1} : ${PILE[i][0]}. Le niveau ${j + 1} : ${PILE[j][0]}.` }, { t: `Son histoire : ${min(PILE[i][1])}.` }, { t: "La pile entière est celle de la lithosphère océanique : c’est une ophiolite, donc un morceau d’océan porté sur un continent." }],
    };
  },
};

/* ===== 5 : un indice et son sens ===== */
const CONV = ["des failles inverses, dans tout le massif", "une nappe de charriage, longue de 40 km", "un chevauchement, sur 80 km de long", "des plis serrés, coupés par des failles inverses"];
const OCE = ["du basalte en coussins, sur du gabbro et de la péridotite", "une suture, avec des ophiolites", "des sédiments de mer profonde, coincés entre deux blocs"];
const DEC = [["un lac salé, au pied de la chaîne", "C’est un lac d’aujourd’hui. Il ne garde rien d’un ancien océan.", "C’est un lac d’aujourd’hui. Il ne dit pas si les roches ont été poussées."], ["un sommet, à 3 200 m d’altitude", "Une altitude ne dit pas comment la montagne s’est faite."], ["une rivière, qui coupe la chaîne en deux", "Une rivière creuse la chaîne. Elle ne raconte pas sa formation."]];
const ETI = ["des failles normales, en bordure de la chaîne", "Une faille normale vient d’un étirement, pas d’une poussée."];
const ex5 = {
  id: "indices-sens", titre: "Dégager deux indices", niveau: 2, capacites: cap("6.1.1", "6.1.2", "6.2.5"), erreurs: [X.indice, X.decor, X.etire],
  gen(h) {
    const c = h.pick(CONV), o = h.pick(OCE), [d, fd, fc = fd] = h.pick(DEC), L = h.melange([c, o, d, ETI[0]]), LT = ["A", "B", "C", "D"], de = (x) => LT[L.indexOf(x)];
    return {
      enonce: `${INVENTE} Sur la coupe d’une chaîne de montagnes et sa légende, on relève quatre observations.${liste(L.map((x, i) => `<b>${LT[i]}</b> : ${x}`))}`,
      questions: [
        qcm(h, "Quelle observation montre que des roches ont été comprimées ?", [[`L’observation ${de(c)}`, true, "Oui : ces déformations raccourcissent le terrain."], [`L’observation ${de(o)}`, false, "Elle parle d’abord d’un océan disparu. Cherche des roches déformées par une poussée.", X.indice], [`L’observation ${de(ETI[0])}`, false, ETI[1], X.etire], [`L’observation ${de(d)}`, false, fc, X.decor]], "Cherche une déformation qui raccourcit."),
        qcm(h, "Quelle observation montre qu’un ancien océan s’est fermé ?", [[`L’observation ${de(o)}`, true, "Oui : ces roches viennent d’un océan, et il n’y est plus."], [`L’observation ${de(c)}`, false, "Elle montre une poussée. Où sont les roches de l’océan ?", X.indice], [`L’observation ${de(ETI[0])}`, false, "Aucune de ces roches ne vient d’un océan.", X.indice], [`L’observation ${de(d)}`, false, fd, X.decor]], "Quelles roches viennent du fond d’une mer ?"),
        qcm(h, "Quelle phrase écris-tu pour la convergence ?", [[`On voit ${c}, donc deux plaques se sont rapprochées.`, true, "Oui : l’indice, puis ce qu’il montre."], [`On voit ${o}, donc deux plaques se sont éloignées.`, false, "Coincées dans une chaîne, ces roches montrent un océan qui s’est refermé : les plaques se sont rapprochées.", X.etire], [`On voit ${ETI[0]}, donc deux plaques se sont rapprochées.`, false, ETI[1], X.indice]], "Il faut le bon indice, et le bon sens."),
      ],
      correction: [{ t: `Observation ${de(c)} : ${c}. C’est une compression, donc une convergence.` }, { t: `Observation ${de(o)} : ${o}. Un océan a existé ici, puis il s’est fermé.` }, { t: `Observation ${de(ETI[0])} : un étirement, pas une poussée. Observation ${de(d)} : le paysage d’aujourd’hui.` }, { t: "Au bac, écris chaque indice avec ce qu’il montre, sur une ligne à part." }],
    };
  },
};

/* ===== 6 : ranger et nommer des étapes ===== */
const HIST = {
  collision: { nom: "collision", E: (o, e) => [[`Un océan sépare deux continents. Sa lithosphère plonge sous le continent de l’${e}.`, "subduction"], ["L’océan a disparu. Les deux continents se heurtent.", "collision"], ["Une seule masse, avec des plis et des failles inverses. Au milieu, une bande d’ophiolites.", "suture"]], S: ["subduction → fermeture de l’océan → collision", "collision → fermeture de l’océan → subduction", "subduction → collision → ouverture de l’océan"] },
  obduction: { nom: "obduction", E: (o, e) => [["Un océan borde un continent. La lithosphère de cet océan plonge sous une autre lithosphère océanique.", "subduction"], [`La croûte du continent arrive dans la zone de subduction. Elle s’y coince.`, "blocage"], [`Un morceau de lithosphère océanique avance sur le continent, vers l’${o}.`, "obduction"]], S: ["subduction → blocage → obduction", "obduction → blocage → subduction", "blocage → obduction → subduction"] },
};
const NOMS = { subduction: "Une subduction", collision: "Une collision", suture: "Une suture entre deux continents", blocage: "Un blocage de la subduction", obduction: "Une obduction" };
const POUR = { subduction: "Une lithosphère plonge sous une autre", collision: "Deux continents se heurtent", suture: "Des ophiolites restent entre deux continents soudés", blocage: "La croûte du continent, peu dense, ne plonge pas", obduction: "Une lithosphère océanique passe sur un continent" };
const ex6 = {
  id: "etapes", titre: "Trois dates, une histoire", niveau: 2, capacites: cap("6.1.3"), erreurs: [X.ordre, X.phenomene],
  gen(h) {
    const cle = h.pick(["collision", "obduction"]), H = HIST[cle], [o, e] = h.pick([["ouest", "est"], ["est", "ouest"]]), E = H.E(o, e), d0 = h.int(16, 24) * 5, d1 = d0 - h.int(3, 5) * 5, d2 = d1 - h.int(4, 6) * 5, D = [[d0, d1], [d1, d2 + 5], [d2, d2 - 10]];
    let ordre = h.melange([0, 1, 2]); while (ordre.every((x, i) => x === i) || ordre.every((x, i) => x === 2 - i)) ordre = h.melange(ordre);
    const LT = ["A", "B", "C"], de = (i) => LT[ordre.indexOf(i)], rep = [0, 1, 2].map(de).join(" "), k = h.int(0, 2), vrai = E[k][1], autres = h.melange(Object.keys(NOMS).filter((x) => x !== vrai && !(vrai === "suture" && x === "collision") && !(vrai === "blocage" && x === "subduction") && !(vrai === "collision" && (x === "suture" || x === "blocage")))).slice(0, 2);
    return {
      enonce: `${INVENTE} Trois états d’une même région, donnés dans le désordre. Ma : million d’années.${tab(["État", "Date", "Ce que montre la coupe"], ordre.map((i, q) => [`<b>${LT[q]}</b>`, `−${D[i][0]} à −${D[i][1]} Ma`, E[i][0]]))}`,
      questions: [
        { type: "texte", q: "Range les trois états, du plus ancien au plus récent.", reponse: rep, aide: "trois lettres, espacées", indice: `−${d0} Ma, c’est il y a ${d0} millions d’années.`, pieges: [{ v: rep.split(" ").reverse().join(" "), fb: "Tu es parti du plus récent. Plus le nombre après « − » est grand, plus c’est ancien.", erreur: X.ordre }] },
        qcm(h, `Quel phénomène l’état ${de(k)} montre-t-il ?`, [[NOMS[vrai], true, `Oui. ${POUR[vrai]}.`], ...autres.map((x) => [NOMS[x], false, `${POUR[x]} : est-ce ce que dit le tableau pour cet état ?`, X.phenomene])], `Relis la ligne ${de(k)} : qui est dessus, qui est dessous, qui se touche ?`),
        qcm(h, "Quelle suite résume l’histoire ?", H.S.map((s, i) => [s, i === 0, i === 0 ? "Oui : elle suit les dates." : s.includes("ouverture") ? "Le début est bon. Mais que devient l’océan : s’ouvre-t-il, ou se ferme-t-il ?" : "Vérifie avec les dates : quel état est le plus ancien ?", X.ordre]), "Pars de l’état le plus ancien, puis suis l’océan."),
      ],
      correction: [{ t: `Du plus ancien au plus récent : ${rep.split(" ").join(", puis ")}.` }, ...E.map(([, p], i) => ({ t: `État ${de(i)}, de −${D[i][0]} à −${D[i][1]} Ma : ${min(NOMS[p])}. ${POUR[p]}.` })), { t: `L’histoire : rapprochement → ${H.S[0]}.` }],
    };
  },
};

/* ===== 7 : quelle chaîne ? ===== */
const COMMUN = ["des plis serrés et des failles inverses, dans les roches du continent", "des chevauchements, visibles sur des dizaines de kilomètres de long", "des couches raccourcies et épaissies, sur tout le bord du continent"];
const TYPE = {
  subduction: { n: "Une chaîne de subduction", P: ["des volcans actifs, sur le bord d’un continent longé par un océan", "un océan qui plonge aujourd’hui sous le continent"], c: "l’océan est encore là, et il plonge" },
  obduction: { n: "Une chaîne d’obduction", P: ["une vaste nappe d’ophiolites, posée sur le bord du continent, face à un océan", "un grand morceau de lithosphère océanique sur un seul continent, au bord de la mer"], c: "un morceau d’océan repose sur le continent" },
  collision: { n: "Une chaîne de collision", P: ["deux continents soudés, avec une bande d’ophiolites entre eux", "une croûte de 65 km, là où deux continents se touchent"], c: "deux continents se touchent, l’océan a disparu" },
};
const ex7 = {
  id: "quelle-chaine", titre: "Ce qui tranche", niveau: 2, capacites: cap("6.1.1", "6.1.2"), erreurs: [X.chaine, X.commun, X.etire],
  gen(h) {
    const cles = Object.keys(TYPE), t = h.pick(cles), T = TYPE[t], p = h.pick(T.P), [c1, c2] = h.melange(COMMUN).slice(0, 2), L = h.melange([p, c1, c2]), LT = ["A", "B", "C"], de = (x) => LT[L.indexOf(x)];
    const NON = { subduction: "Il faudrait un océan qui plonge encore.", obduction: "Il faudrait une nappe d’ophiolites posée sur un seul continent.", collision: "Il faudrait deux continents l’un contre l’autre." };
    return {
      enonce: `${INVENTE} Dans une chaîne de montagnes, on relève trois observations.${liste(L.map((x, i) => `<b>${LT[i]}</b> : ${x}`))}`,
      questions: [
        qcm(h, "De quelle chaîne s’agit-il ?", cles.map((k) => [TYPE[k].n, k === t, k === t ? `Oui : ${T.c}.` : NON[k], X.chaine]), "Où est l’océan ? Combien vois-tu de continents ?"),
        qcm(h, "Quelle observation permet de trancher ?", [p, c1, c2].map((x) => [`L’observation ${de(x)}`, x === p, x === p ? "Oui : les deux autres existent dans les trois types de chaînes." : "On la fait dans les trois types de chaînes. Elle ne départage rien.", X.commun]), "Laquelle ne trouve-t-on pas dans les autres chaînes ?"),
        qcm(h, `Que montre l’observation ${de(c1)}, à elle seule ?`, [["La région a été comprimée", true, "Oui : c’est vrai des trois types de chaînes."], ["La région a été étirée", false, "Ces roches sont raccourcies. A-t-on poussé, ou tiré ?", X.etire], ["La région a été décalée sur le côté", false, "Un décalage sur le côté ne raccourcit pas les couches.", X.etire]], "Pousser, ou tirer ?"),
      ],
      correction: [{ t: `L’observation ${de(p)} tranche : ${T.c}. C’est ${min(T.n)}.` }, { t: `Les observations ${[de(c1), de(c2)].sort().join(" et ")} montrent une compression. Elles existent dans les trois types de chaînes.` }],
    };
  },
};

/* ===== 8 : la première partie ===== */
const QCMS = [
  { q: "« Les ophiolites sont des traces d’une ancienne lithosphère mises en place suite à : »", s: "SVT, 2023, rattrapage", c: "Les ophiolites suivent la fermeture d’un ancien océan, dans une zone de convergence", o: [
    ["l’ouverture d’un nouveau domaine océanique dans une zone de divergence.", 0, "Là, l’océan naît. Il ne monte pas encore sur un continent."], ["la fermeture d’un ancien domaine océanique dans une zone de convergence.", 1, "Oui : l’océan se ferme, et il en reste des morceaux."], ["l’ouverture d’un nouveau domaine océanique dans une zone de convergence.", 0, "Une convergence rapproche. Un océan peut-il s’y ouvrir ?"], ["la fermeture d’un ancien domaine océanique dans une zone de divergence.", 0, "Une divergence éloigne. Un océan peut-il s’y fermer ?"]] },
  { q: "« La faille inverse est une structure caractérisée par : »", s: "SVT, 2022, rattrapage", c: "Une faille inverse : un plan incliné, et deux compartiments qui se rapprochent", o: [
    ["un plan de faille incliné avec rapprochement des deux compartiments de la faille.", 1, "Oui : un bloc grimpe sur l’autre."], ["un plan de faille incliné avec éloignement des deux compartiments de la faille.", 0, "Incliné, oui. Mais l’éloignement donne une faille normale."], ["un plan de faille vertical avec éloignement des deux compartiments de la faille.", 0, "Pour qu’un bloc grimpe sur l’autre, le plan doit-il être vertical ?"], ["un plan de faille vertical avec rapprochement des deux compartiments de la faille.", 0, "Le rapprochement, oui. Mais un bloc ne grimpe pas le long d’un mur."]] },
  { q: "« L’ophiolite est un complexe rocheux constitué par les roches suivantes : »", s: "SVT, 2019, normale", c: "Une ophiolite : péridotite, gabbro, filons doléritiques et basalte", o: [
    ["péridotite, andésite, filons doléritiques et basalte;", 0, "L’andésite vient des volcans de subduction. Quelle roche manque ?"], ["andésite, gabbro, filons doléritiques et basalte;", 0, "L’andésite vient des volcans de subduction. Et où est le manteau ?"], ["péridotite, gabbro, andésite et basalte;", 0, "L’andésite vient des volcans de subduction. Par où la lave est-elle montée ?"], ["péridotite, gabbro, filons doléritiques et basalte.", 1, "Oui : la pile, de bas en haut."]] },
];
const VRAIES = [
  ["« Les chaînes d’obduction résultent du chevauchement d’une lithosphère océanique sur une lithosphère continentale. »", "SVT, 2025, normale", "Elle est vraie : l’océan passe sur le continent."],
  ["« Les nappes de charriage résultent d’un déplacement de formations rocheuses sur de longues distances, sous l’effet de forces compressives. »", "SVT, 2016, normale", "Elle est vraie : c’est presque la définition."],
  ["« Les plis et les failles inverses sont des déformations tectoniques caractéristiques des zones d’affrontement entre les plaques lithosphériques. »", "SVT, 2016, normale", "Elle est vraie : les plaques s’affrontent, les roches sont comprimées."],
];
const FAUSSES = [
  ["« La chaîne d’obduction résulte de l’enfouissement d’une plaque océanique sous une plaque continentale. »", "SVT, 2019, normale", "Oui, elle est fausse : un enfouissement sous un continent, c’est une subduction.", "Un enfouissement sous un continent est une subduction. Dans une obduction, l’océan passe dessus"],
  ["« La croûte océanique est formée de granites et de gabbro. »", "SVT, 2019, normale", "Oui, elle est fausse : le granite appartient aux continents.", "Le granite appartient à la croûte continentale. Dans la croûte océanique : basalte et gabbro"],
];
const ex8 = {
  id: "partie-un", titre: "La première partie du bac", niveau: 1, capacites: cap("6.1.1", "6.1.2", "6.2.1", "6.2.3"), erreurs: [X.def],
  gen(h) {
    const Q = h.melange(QCMS).slice(0, 2), F = h.pick(FAUSSES), V = h.melange(VRAIES).slice(0, 2);
    return {
      enonce: "Des items de la première partie, tombés au bac SVT. Ils sont recopiés mot pour mot, avec leurs choix, dans un autre ordre. La troisième question réunit trois propositions, prises dans plusieurs sujets.",
      questions: [
        ...Q.map((x) => item(h, `${x.q} <i>(${x.s})</i>`, x.o)),
        qcm(h, "Laquelle de ces propositions est <b>fausse</b> ?", [[F[0], true, F[2]], ...V.map(([t, , fb]) => [t, false, fb, X.def])], "Pour chacune, dis qui est dessus, ou de quoi la croûte est faite."),
      ],
      correction: [...Q.map((x) => ({ t: `${x.c}.` })), { t: `La proposition fausse : ${F[0]} (${F[1]}). ${F[3]}.` }, { t: `Les deux autres sont vraies (${V.map((v) => v[1]).join(" ; ")}).` }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8];
