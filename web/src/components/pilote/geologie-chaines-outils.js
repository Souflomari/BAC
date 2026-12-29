/* eslint-disable */
// @ts-nocheck
/**
 * « Une lave sous-marine à 2 634 m » (geologie-chaines, SVT et Sciences Physiques) : la géométrie des couches et l'écriture des scènes.
 *
 * Une couche est un polygone calculé, jamais posé à l'œil. Le même motif pour la même roche partout : croix, croûte continentale ;
 * aplat sombre, roches de la lithosphère océanique ; petits points, manteau ; vagues, sédiments.
 */
export const NB = "\u00a0";
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const f1 = (v) => Number(v).toFixed(1);
/** un nombre à la française : 14,3 ; 2 634 */
export function fr(v, d = 1) {
  const s = String(Number(Number(v).toFixed(d))).replace("-", "−").replace(".", ",");
  const [e, f] = s.split(",");
  const E = e.replace(/^−?/, "").length > 3 ? e.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") : e;
  return f ? `${E},${f}` : E;
}

/* ---------- raccourcir : la surface de la coupe ne change pas ---------- */
/** une bande de 100 km de long et 10 km d'épaisseur ; s : la part de longueur perdue */
export const BANDE = { L: 100, e: 10 };
export const longueur = (s) => BANDE.L * (1 - s);
export const epaisseur = (s) => (BANDE.L * BANDE.e) / longueur(s);
/** l'amplitude d'une ondulation (n bosses) de largeur l dont la longueur dépliée reste L0 */
export function amplitude(L0, l, n) {
  const arc = (A) => { let t = 0, y0 = 0; for (let i = 1; i <= 240; i++) { const x = (l * i) / 240, y = A * Math.cos((2 * Math.PI * n * x) / l); t += Math.hypot(l / 240, y - (i === 1 ? A : y0)); y0 = y; } return t; };
  let a = 0, b = l; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (arc(m) < L0) a = m; else b = m; } return a;
}

/* ---------- le plancher de l'océan, de haut en bas ---------- */
export const PLANCHER_OCEAN = [
  { k: "sed", t: "sédiments océaniques", f: "boue déposée au fond de l’eau" },
  { k: "cous", t: "basalte en coussins", f: "lave refroidie dans l’eau" },
  { k: "dol", t: "filons de dolérite", f: "magma figé dans des fentes" },
  { k: "gab", t: "gabbro", f: "magma refroidi lentement, plus bas" },
  { k: "man", t: "péridotite", f: "roche du manteau" },
];

/* ---------- les plaques, en coupe : un dessin de 1000 × 380 par état ---------- */
const CG = "M0 96 L200 88 L268 100 L300 132 L292 196 L0 196 Z", MG = "M0 196 L292 196 L296 262 L0 268 Z";
export const PLAQUES = {
  // deux continents, un océan entre eux
  ocean: [["man", MG + "M292 150 L708 150 L708 236 L296 262 Z M708 196 L1000 196 L1000 268 L708 262 Z"], ["cont", CG], ["cont", "M1000 96 L800 88 L732 100 L700 132 L708 196 L1000 196 Z"], ["oph", "M298 134 L702 134 L706 158 L294 158 Z"], ["eau", "M272 102 L728 102 L700 134 L300 134 Z"]],
  // l'océan plonge sous le continent de droite
  subduction: [["man", MG + "M294 158 L560 158 Q640 164 700 232 L786 362 L706 380 L640 292 Q590 240 540 238 L296 262 Z M664 180 L1000 200 L1000 268 L740 262 Z"], ["cont", CG], ["cont", "M1000 96 L880 84 L760 92 L676 112 L636 150 L700 204 L1000 208 Z"], ["oph", "M298 134 L556 134 Q650 138 716 220 L806 350 L786 364 L700 236 Q640 166 556 158 L294 158 Z"], ["eau", "M272 102 L664 116 L636 148 L566 136 L300 134 Z"], ["volc", "M806 92 L842 40 L856 40 L892 88 Z"]],
  // il n'en reste presque rien
  ferme: [["man", "M0 196 L500 196 L560 200 Q620 214 660 262 L740 372 L660 390 L600 304 Q560 262 510 262 L0 268 Z M664 190 L1000 200 L1000 268 L716 262 Z"], ["cont", "M0 96 L420 86 L520 98 L560 136 L556 200 L0 196 Z"], ["cont", "M1000 96 L880 84 L760 90 L676 106 L624 144 L700 204 L1000 208 Z"], ["oph", "M558 138 Q640 146 684 214 L760 350 L740 372 L660 262 Q620 212 556 180 Z"], ["eau", "M528 104 L672 108 L624 144 L560 138 Z"], ["volc", "M806 90 L842 40 L856 40 L892 86 Z"]],
  // les deux continents se touchent
  choc: [["man", "M0 200 L540 206 Q600 222 640 276 L700 372 L624 390 L572 310 Q540 270 490 268 L0 268 Z M700 200 L1000 204 L1000 268 L700 262 Z"], ["cont", "M0 96 L380 88 L500 78 L596 92 L640 176 L600 226 L540 210 L0 204 Z"], ["cont", "M1000 96 L880 86 L760 76 L648 84 L640 176 L700 208 L1000 210 Z"], ["oph", "M600 84 L646 82 L668 168 L700 300 L716 362 L700 374 L652 268 L628 170 Z"]],
  // la croûte s'est épaissie : plis, failles inverses, suture
  chaine: [["man", "M0 204 L240 212 L440 320 L560 330 L760 212 L1000 206 L1000 290 L780 296 L580 386 L420 382 L220 296 L0 288 Z"], ["cont", "M0 100 L180 96 L260 70 L320 84 L392 34 L440 54 L500 12 L516 60 L528 330 L440 322 L240 214 L0 206 Z"], ["cont", "M1000 100 L830 96 L760 66 L700 82 L632 30 L590 52 L536 14 L520 60 L528 330 L560 330 L760 214 L1000 208 Z"], ["oph", "M498 12 L540 14 L552 90 L562 200 L540 210 L520 100 Z"]],
  // une lame d'océan est passée sur le continent de gauche
  obduction: [["man", "M0 204 L300 214 L560 300 L720 372 L700 392 L540 372 L280 286 L0 280 Z M430 146 L640 150 L1000 158 L1000 240 L760 236 L640 214 Z"], ["cont", "M0 100 L200 92 L300 120 L430 160 L640 226 L760 300 L720 372 L560 302 L300 216 L0 206 Z"], ["oph", "M236 72 L330 52 L470 76 L640 118 L1000 134 L1000 160 L640 152 L430 146 L300 116 Z"], ["eau", "M560 104 L1000 104 L1000 134 L640 118 Z"]],
};
/** les plis et les failles inverses d'une chaîne, posés sur l'état */
export const DEFORMATIONS = {
  subduction: { plis: ["M900 128 q14 -18 28 0 t28 0 t28 0", "M900 150 q14 -18 28 0 t28 0 t28 0"], failles: ["M770 98 L812 176", "M728 104 L776 182"] },
  obduction: { plis: ["M60 130 q16 -20 32 0 t32 0 t32 0", "M60 154 q16 -20 32 0 t32 0 t32 0"], failles: ["M196 98 L262 182", "M250 110 L318 194"] },
  chaine: { plis: ["M90 132 q18 -22 36 0 t36 0 t36 0", "M90 158 q18 -22 36 0 t36 0 t36 0", "M800 132 q18 -22 36 0 t36 0 t36 0", "M800 158 q18 -22 36 0 t36 0 t36 0"], failles: ["M292 82 L420 246", "M392 40 L486 236", "M706 86 L600 246", "M640 40 L576 170"] },
};

const NOMS_MOTIFS = ["cont", "man", "sed", "volc", "mag", "sable", "argile", "hach", "calc", "cous", "dol", "gab", "eau", "sedp"];
const DESSINS = {
  cont: [36, 36, "M18 9 V27 M9 18 H27", "k-dim", 3], sed: [44, 22, "M0 12 q11 -10 22 0 t22 0", "k-dim", 3], sedp: [22, 22, "M0 22 L22 0", "k-ink", 5], volc: [36, 28, "M7 20 L18 7 L29 20", "k-dim", 3.4], mag: [18, 18, "M0 0 L18 18 M18 0 L0 18", "k-ink", 2.4],
  argile: [44, 24, "M4 6 H24 M26 18 H44", "k-dim", 3.4], hach: [18, 18, "M0 18 L18 0", "k-dim", 3], calc: [52, 36, "M0 1 H52 M0 19 H52 M14 1 V19 M40 19 V36", "k-dim", 2.6], dol: [16, 20, "M8 0 V20", "k-ink", 3.4], cous: [44, 30, "M2 28 q0 -22 20 -22 q20 0 20 22 M2 28 H42", "k-ink", 3], gab: [34, 34, "M6 8 l12 -4 l8 9 l-9 9 l-11 -5 z M22 24 l9 -3 l3 8 l-9 4 z", "k-ink", 2.6], eau: [60, 20, "M4 10 h22 M36 18 h18", "k-line", 3],
};

/** l'écriture des scènes et les gestes communs */
export function outilsGeologie(ctx) {
  const { E } = ctx, ty = ctx.ty;
  const TAILLE = { "ge-ti": 32, "ge-su": 28, "ge-p": 30, "ge-n": 30, "ge-g": 44 };
  const taille = (cls) => { for (const c of String(cls).split(/\s+/)) if (TAILLE[c]) return TAILLE[c]; return 30; };
  function fx(parent, x, y, str, cls, anchor) { const t = E("text", { x, y, class: cls, "text-anchor": anchor || "start" }, parent); t.__fs = taille(cls); setFx(t, str); return t; }
  function setFx(t, str) { const s = ty(str); if (t.__s !== s) { t.__s = s; t.textContent = s; } }
  function titre(g) { const T = fx(g, 500, 46, "", "ge-ti s-ink", "middle"), S = fx(g, 500, 84, "", "ge-su s-dim", "middle"); return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } }; }
  const show = (el, o) => { el.style.opacity = clamp(o, 0, 1); el.style.visibility = o > 0.004 ? "" : "hidden"; };
  /** une flèche droite */
  function fleche(g, x1, y1, x2, y2, cls = "ink", w = 5) {
    const gg = E("g", {}, g), a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), h = 9 + w * 2;
    E("line", { x1, y1, x2: x2 - c * h * 0.8, y2: y2 - s * h * 0.8, class: `k-${cls}`, "stroke-width": w }, gg);
    E("path", { d: `M${f1(x2)} ${f1(y2)} L${f1(x2 - c * h - s * h * 0.55)} ${f1(y2 - s * h + c * h * 0.55)} L${f1(x2 - c * h + s * h * 0.55)} ${f1(y2 - s * h - c * h * 0.55)} Z`, class: `s-${cls}` }, gg);
    return gg;
  }
  const coupe = (s, n) => { const L = []; let l = ""; String(s).split(" ").forEach((m) => { if (l && (l + " " + m).length > n) { L.push(l); l = m; } else l = l ? `${l} ${m}` : m; }); if (l) L.push(l); return L; };
  /** un texte sur plusieurs lignes, centré en hauteur sur y */
  function bloc(g, x, y, str, n, cls = "ge-p s-ink", anchor = "middle", pas = 37) { const M = coupe(str, n); return M.map((l, j) => fx(g, x, y + 11 + (j - (M.length - 1) / 2) * pas, l, cls, anchor)); }
  /** les motifs, une seule fois par dessin */
  function motifs(g) {
    const D = E("defs", {}, g);
    NOMS_MOTIFS.forEach((k) => {
      if (k === "man" || k === "sable") { const n = k === "man" ? 24 : 32, P = E("pattern", { id: `ge-m-${k}`, width: n, height: n, patternUnits: "userSpaceOnUse" }, D); [[n / 4, n / 4], [(3 * n) / 4, (3 * n) / 4]].forEach(([cx, cy]) => E("circle", { cx, cy, r: k === "man" ? 2.4 : 4, class: "s-dim" }, P)); return; }
      const [w, h, d, cls, ep] = DESSINS[k]; E("path", { d, class: `${cls} nofill`, "stroke-width": ep }, E("pattern", { id: `ge-m-${k}`, width: w, height: h, patternUnits: "userSpaceOnUse" }, D));
    });
  }
  /** une roche : son contour et son motif ; « oph » est un aplat, « vide » n'a pas de motif */
  function zone(g, d, k, w = 4, cadre = "k-ink") {
    const gg = E("g", {}, g);
    if (k === "oph") { E("path", { d, class: `ge-oph ${cadre}`, "stroke-width": w, "stroke-linejoin": "round" }, gg); return gg; }
    E("path", { d, class: `s-bg ${cadre}`, "stroke-width": w, "stroke-linejoin": "round" }, gg);
    if (k !== "vide" && k !== "fond") E("path", { d, style: `fill:url(#ge-m-${k})` }, gg);
    return gg;
  }
  /** un trait souple : une faille, un contour */
  const trait = (g, d, cls = "k-ink", w = 5, tirets) => E("path", { d, class: `${cls} nofill`, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round", ...(tirets ? { "stroke-dasharray": tirets } : {}) }, g);
  /** une ligne brisée passant par y(x), de a à b */
  const ligne = (y, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = lerp(a, b, i / n); return `${f1(x)} ${f1(y(x))}`; });
  /** la bande entre deux surfaces */
  const bande = (haut, bas, a, b, n = 60) => `M${ligne(haut, a, b, n).join(" L")} L${ligne(bas, a, b, n).reverse().join(" L")} Z`;
  /** un état des plaques, dans une boîte : x, y, échelle ; `def` ajoute plis et failles inverses */
  function plaques(g, etat, x, y, k = 1, def = false) {
    const gg = E("g", { transform: `translate(${x} ${y}) scale(${k})` }, g);
    PLAQUES[etat].forEach(([m, d]) => zone(gg, d, m, 4 / Math.sqrt(k), m === "eau" ? "k-dim" : "k-ink"));
    const D = def && DEFORMATIONS[etat]; if (D) { D.plis.forEach((d) => { trait(gg, d, "ge-halo", 13); trait(gg, d, "k-ink", 6); }); D.failles.forEach((d) => { trait(gg, d, "ge-halo", 13); trait(gg, d, "k-ink", 7); }); }
    return gg;
  }
  /** une étiquette reliée à ce qu'elle nomme */
  function repere(g, x, y, x2, y2, str, cls = "ge-n s-ink", anchor = "middle") { const gg = E("g", {}, g); E("line", { x1: x2, y1: y2, x2: x, y2: y2 > y ? y + 10 : y - 28, class: "k-ink", "stroke-width": 3 }, gg); E("circle", { cx: x2, cy: y2, r: 6, class: "s-ink" }, gg); fx(gg, x, y, str, cls, anchor); return gg; }
  /** une case de légende : le motif, puis le nom */
  function legende(g, x, y, k, str, l = 54) { if (k === "faille") trait(g, `M${x + 6} ${y + 32} L${x + l - 6} ${y}`, "k-ink", 6); else zone(g, `M${x} ${y} h${l} v32 h${-l} Z`, k, 3); return fx(g, x + l + 14, y + 27, str, "ge-p s-ink"); }
  return { fx, setFx, titre, ty, show, fleche, coupe, bloc, motifs, zone, trait, ligne, bande, plaques, repere, legende };
}
