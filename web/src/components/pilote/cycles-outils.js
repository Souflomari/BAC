/* eslint-disable */
// @ts-nocheck
/**
 * Outils de « La poussière de la fougère » (cycles de développement et cycles chromosomiques, SM-A).
 *
 * Seule source de toute réponse, dans la leçon et dans les exercices :
 *   · un cycle est la suite de ses stades à partir de la cellule-œuf, et ce qui mène à chacun ;
 *   · `phases`, `type`, `role` et `placeMeiose` se calculent ; rien n'est tapé à la main ;
 *   · au chargement, le fichier refuse un cycle sans exactement une méiose et une fécondation, et les six
 *     sujets du bac doivent redonner le type imprimé par leur corrigé.
 * Puis la géométrie de la figure-clé (`traceRoue`) et les petits dessins au trait, en chaînes SVG : les scènes
 * et les exercices dessinent avec le même code, seule la palette change.
 */

/* ---------- les cycles ---------- */
const NB = "\u00A0";
/** Un stade : [nom, ce qui y mène, corps ?]. Le premier est la cellule-œuf. */
const cycle = (cle, qui, n, stades, plus) => ({ cle, qui, n, stades: stades.map(([nom, , corps]) => ({ nom, corps: !!corps })), liens: stades.map(([, l]) => l), ...(plus || {}) });

export const CYCLES = {
  fougere: cycle("fougere", "la fougère", null, [["la cellule-œuf", "fecondation"], ["la fougère feuillée", "mitoses", 1], ["les spores", "meiose"], ["la lame verte", "mitoses", 1], ["les gamètes", "mitoses"]]),
  homme: cycle("homme", "l’Homme", 23, [["la cellule-œuf", "fecondation"], ["le corps", "mitoses", 1], ["les gamètes", "meiose"]]),
  venturia: cycle("venturia", "la tavelure", null, [["la cellule-œuf", "fecondation"], ["les ascospores", "meiose"], ["le champignon", "mitoses", 1], ["les cellules qui s’unissent", "mitoses"]], { officiel: "haplophasique" }),
  allomyces: cycle("allomyces", "Allomyces", 8, [["(c)", "fecondation"], ["le thalle (I)", "mitoses", 1], ["(a)", "meiose"], ["le thalle (II)", "mitoses", 1], ["(b₁) et (b₂)", "mitoses"]], { officiel: "haplodiplophasique" }),
  coelomomyces: cycle("coelomomyces", "Coelomomyces", null, [["(b)", "fecondation"], ["le mycélium \"B\"", "mitoses", 1], ["(d)", "meiose"], ["le mycélium \"D\"", "mitoses", 1], ["(a) et (a')", "mitoses"]], { officiel: "haplodiplophasique" }),
  antithamnion: cycle("antithamnion", "Antithamnion", null, [["(c)", "fecondation"], ["l’organe (d)", "mitoses"], ["les cellules (e)", "mitoses"], ["le thalle III", "mitoses", 1], ["les cellules (g)", "meiose"], ["les thalles I et II", "mitoses", 1], ["(a) et (b)", "mitoses"]], { officiel: "haplodiplophasique" }),
  tulipe: cycle("tulipe", "la tulipe", 12, [["le zygote", "fecondation"], ["la plante feuillée", "mitoses", 1], ["les microspores et les macrospores", "meiose"], ["le grain de pollen et le sac embryonnaire", "mitoses", 1], ["les gamètes", "mitoses"]], { officiel: "haplodiplophasique" }),
  derbesia: cycle("derbesia", "Derbesia", null, [["le zygote", "fecondation"], ["le sporophyte filamenteux", "mitoses", 1], ["les zoospores", "meiose"], ["le stade Halicystis", "mitoses", 1], ["les gamètes", "mitoses"]], { officiel: "haplodiplophasique" }),
  helix: cycle("helix", "l’escargot", 27, [["l’œuf", "fecondation"], ["l’escargot", "mitoses", 1], ["les gamètes (a₃) et (b₃)", "meiose"]], { officiel: "diplophasique" }),
};

/** "2n" ou "n" pour chaque stade : 2n après la fécondation, n après la méiose, gardé par les mitoses. */
export function phases(c) {
  let ph = null;
  return c.liens.map((l) => { if (l === "fecondation") ph = "2n"; else if (l === "meiose") ph = "n"; return ph; });
}
/** Le type, d'après les phases où un corps pousse. */
export function type(c) {
  const ph = phases(c), d = c.stades.some((s, i) => s.corps && ph[i] === "2n"), h = c.stades.some((s, i) => s.corps && ph[i] === "n");
  return d && h ? "haplodiplophasique" : d ? "diplophasique" : "haplophasique";
}
/** "sporogene", "gametogene" ou null : ce que produit le corps i avant le corps suivant, ou avant la fécondation. */
export function role(c, i) {
  if (!c.stades[i] || !c.stades[i].corps) return null;
  for (let j = i + 1, m = false; j < c.stades.length; j++) {
    if (c.liens[j] === "meiose") m = true;
    if (c.stades[j].corps) return m ? "sporogene" : null;
  }
  return "gametogene";
}
/** Le rang du stade que donne la méiose. */
export const placeMeiose = (c) => c.liens.indexOf("meiose");
/** La formule du stade i, avec son nombre : « 2n = 16 », « n = 8 ». */
export const nombre = (c, i) => (phases(c)[i] === "2n" ? 2 * c.n : c.n);
export const formule = (c, i) => `${phases(c)[i]} = ${nombre(c, i)}`;
/** Où peut être la méiose, si l'on ne connaît que les liens `dits` (rangs dont l'énoncé dit « par mitoses ») ? */
export const placesPossibles = (c, dits) => c.liens.map((_, i) => i).filter((i) => i > 0 && !dits.includes(i));

export function verifier(c) {
  const nb = (l) => c.liens.filter((x) => x === l).length;
  if (c.liens[0] !== "fecondation" || nb("fecondation") !== 1 || nb("meiose") !== 1) throw new Error(`cycles : « ${c.cle || c.qui} » n’a pas exactement une méiose et une fécondation`);
  if (!c.stades.some((s) => s.corps)) throw new Error(`cycles : « ${c.cle || c.qui} » n’a aucun corps`);
  if (c.officiel && type(c) !== c.officiel) throw new Error(`cycles : « ${c.cle} » : type calculé ${type(c)}, corrigé ${c.officiel}`);
  return c;
}
Object.values(CYCLES).forEach(verifier);

/** La place de la méiose sur la roue, pour chaque type (part du cercle en trait double). */
export const M_TYPE = { haplophasique: 0.1, haplodiplophasique: 0.5, diplophasique: 0.9 };
export const mDe = (c) => M_TYPE[type(c)];
/** Ce que règle le curseur : une butée de chaque côté, et tout ce qui est entre les deux. */
export const typeDeM = (m) => (m <= 0.1501 ? "haplophasique" : m >= 0.8499 ? "diplophasique" : "haplodiplophasique");

/* ---------- la géométrie de la roue ---------- */
export const PAL_SCENE = { ink: "var(--st-ink)", a: "var(--st-a)", dim: "var(--st-dim)", line: "var(--st-line)", bg: "var(--st-bg)", cell: "var(--st-cell)" };
export const PAL_EXO = { ink: "var(--color-text-primary)", a: "var(--color-signal)", dim: "var(--color-text-tertiary)", line: "var(--color-border-soft)", bg: "var(--color-surface-base)", cell: "var(--color-surface-raised)" };
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const f1 = (v) => (Math.abs(v) < 0.05 ? "0" : v.toFixed(1));

/**
 * Le chemin : une ligne droite (`ouv` 0) qui se courbe jusqu'au cercle fermé (`ouv` 1). s de 0 à 1 le parcourt dans
 * le sens des aiguilles d'une montre, depuis la fécondation, à droite. `d` : l'écart vers l'extérieur.
 */
export function chemin({ cx = 500, cy = 380, R = 205, ouv = 1, plat = 860 } = {}) {
  const L = lerp(plat, 2 * Math.PI * R, ouv), tour = 2 * Math.PI * ouv, h0 = lerp(0, Math.PI / 2, ouv);
  const brut = (s) => (tour < 1e-3 ? [L * s * Math.cos(h0), L * s * Math.sin(h0)] : [(L / tour) * (Math.sin(h0 + tour * s) - Math.sin(h0)), (L / tour) * (Math.cos(h0) - Math.cos(h0 + tour * s))]);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let i = 0; i <= 80; i++) { const [x, y] = brut(i / 80); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  // à mi-chemin, la courbe serait plus haute que le cadre : on la réduit à la hauteur du cercle
  const e = Math.min(1, (2.1 * R) / Math.max(1, y1 - y0)), dx = cx - (e * (x0 + x1)) / 2, dy = cy - (e * (y0 + y1)) / 2;
  return (s, d = 0) => { const [x, y] = brut(s), h = h0 + tour * s; return [e * x + dx + d * Math.sin(h), e * y + dy - d * Math.cos(h)]; };
}
const poly = (pts) => pts.map(([x, y], i) => (i ? "L" : "M") + f1(x) + " " + f1(y)).join("");
const arc = (P, a, b, d) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)), D = typeof d === "function" ? d : () => d || 0; return poly(Array.from({ length: n + 1 }, (_, i) => { const s = lerp(a, b, i / n); return P(s, D(s)); })); };
const trait = (d, c, w, o = 1, plus = "") => (o <= 0.01 ? "" : `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o.toFixed(2)}"` : ""}${plus}/>`);

/**
 * La roue, en chaîne SVG. Paramètres (tous justes pour une valeur intermédiaire) :
 *   m      place de la méiose, 0,1 à 0,9 ; ouv, 0 la chaîne à plat, 1 la boucle ;
 *   trait  0 tout en gris, un seul trait ; 1 simples et doubles ;
 *   sym    le symbole de la méiose ; fec, celui de la fécondation ; ext, la seconde méiose (diplophasique) ;
 *   gest   0 à 5, les gestes de `tracer` ; rouge "", "meiose", "fecondation" ; k, l'échelle des symboles ;
 *   inverse  un leurre d'exercice : traits simple et double échangés ; seul : une seule méiose, un second gamète venu d'ailleurs.
 */
export function traceRoue(o, C = PAL_SCENE) {
  const { cx = 500, cy = 380, R = 205, m = 0.5, ouv = 1, trait: t = 1, sym = 1, fec = 1, ext = 0, gest = 5, rouge = "", k = 1, plat, inverse = false } = o;
  const P = chemin({ cx, cy, R, ouv, plat }), tour = lerp(plat || 860, 2 * Math.PI * R, ouv), u = (v) => (v * k) / tour;
  const w = 4 * Math.min(1, 0.55 + 0.45 * k), g = (n) => clamp(gest - n, 0, 1);
  const sm = m, z = u(24), bar = u(12), e1 = u(17), e2 = u(56), ec = 5.5 * k;
  let s = "";
  // le trait gris, sous tout le reste
  s += trait(arc(P, 0, 1), C.dim, w * 0.7, 1 - t * (gest >= 5 ? 1 : 0.55 + 0.45 * g(3)));
  const fin = sm + e2, retour = u(34);   // la branche qui se prolonge revient sur le cercle
  const D = (x) => { const v = clamp((x - fin) / retour, 0, 1); return 9 * k * sym * (1 - v * v * (3 - 2 * v)); };
  const dec = (d, e) => (typeof d === "function" ? (x) => d(x) + e : d + e);
  const deux = (a, b, d, op) => trait(arc(P, a, b, dec(d, -ec)), C.ink, w, op) + trait(arc(P, a, b, dec(d, ec)), C.ink, w, op), un = (a, b, d, op) => trait(arc(P, a, b, d), C.ink, w, op);
  const [tn, t2n] = inverse ? [deux, un] : [un, deux];   // le trait de n, le trait de 2n
  if (t > 0) {
    // le trait double, du zygote à la méiose
    const a = lerp(0, z + u(10), fec), bm = Math.max(a, sm - u(4) * sym), b = lerp(a, bm, g(2));
    if (g(2) > 0) s += inverse ? trait(arc(P, a, b), C.ink, w, t) : deux(a, b, 0, t);
    // le trait simple, d'une seule branche à la fécondation
    const a2 = sym > 0.01 ? fin : sm + u(6), b2 = 1 - u(3) * fec, c2 = lerp(a2, b2, g(3));
    if (g(3) > 0 && c2 > a2) s += inverse ? deux(a2, c2, 0, t) : trait(arc(P, a2, c2, D), C.ink, w, t);
    // ce qui arrive sur la barre se dessine avec elle (geste 1)
    if (gest < 4 && fec > 0) s += trait(arc(P, Math.max(a2, 1 - u(120)), b2), C.ink, w, t * g(0));
  }
  // la méiose : deux barres, un éventail de quatre branches
  const eventail = (S, off, op, col) => {
    if (op <= 0.01) return "";
    let r = "";
    [-bar * 0.75, 0].forEach((q) => { r += trait(poly([P(S + q, off - 25 * k), P(S + q, off + 25 * k)]), col, w * 1.15); });
    [-1, 1].forEach((c) => { r += trait(poly([P(S + u(2), off), P(S + e1 * 1.5, off + 16 * k * c)]), col, w * 0.8);
      [-1, 1].forEach((q) => { const [x, y] = P(S + e2, off + 18 * k * c + 9 * k * q); r += trait(poly([P(S + e1 * 1.5, off + 16 * k * c), [x, y]]), col, w * 0.8) + `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5 * k)}" fill="${col}"/>`; }); });
    return `<g opacity="${op.toFixed(2)}">${r}</g>`;
  };
  const cm = rouge === "meiose" ? C.a : C.ink;
  s += eventail(sm, 0, sym * clamp((g(2) - 0.75) * 4, 0, 1), cm);
  // la fécondation : une barre, deux traits simples qui arrivent, le zygote dessous
  if (fec > 0) {
    const cf = rouge === "fecondation" ? C.a : C.ink, op = fec * g(0), bout = 32 * k;
    // le second gamète, venu de l'extérieur
    const de = Math.max(1 - u(140), fin + u(6));
    if (t > 0) s += tn(de, 1 - u(3), (x) => lerp(58 * k, bout, clamp((x - de) / (1 - de), 0, 1)), op * t * (1 - ext));
    if (ext > 0.01) {
      const S2 = sm + u(6), off = 84 * k, A = S2 - u(96), q = S2 + e2;
      s += `<g opacity="${ext.toFixed(2)}">${t2n(A, S2 - u(4), off, 1)}${eventail(S2, off, 1, cm)}${tn(q, 1 - u(3), (x) => { const v = clamp((x - q) / (1 - u(3) - q), 0, 1); return lerp(off - 9 * k, bout, v * v * (3 - 2 * v)); }, 1)}</g>`;
    }
    s += trait(poly([P(0, -26 * k), P(0, 60 * k)]), cf, w * 1.5, op);
    const [zx, zy] = P(z, 0);
    s += `<circle cx="${f1(zx)}" cy="${f1(zy)}" r="${f1(13 * k)}" fill="${C.bg}" stroke="${C.ink}" stroke-width="${f1(w)}" opacity="${(fec * g(1)).toFixed(2)}"/>`;
  }
  return s;
}

/* ---------- les petits dessins au trait ---------- */
const pt = (x, y) => `${f1(x)} ${f1(y)}`;
const rond = (x, y, r, fill, st, w = 2.5) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}"${st ? ` stroke="${st}" stroke-width="${w}"` : ""}/>`;
/** une flèche courbe : `c` est l'écart du milieu, à gauche du sens de marche. La pointe est dessinée, pas un `marker`. */
export function fleche(x1, y1, x2, y2, c = 0, C = PAL_SCENE, { w = 3.5, k = "ink", op = 1 } = {}) {
  const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = (y2 - y1) / L, ny = -(x2 - x1) / L, mx = (x1 + x2) / 2 + 2 * c * nx, my = (y1 + y2) / 2 + 2 * c * ny;
  const a = Math.atan2(y2 - my, x2 - mx), q = (d) => pt(x2 - 15 * Math.cos(a + d), y2 - 15 * Math.sin(a + d));
  return `<g opacity="${op}"><path d="M${pt(x1, y1)}Q${pt(mx, my)} ${pt(x2 - 8 * Math.cos(a), y2 - 8 * Math.sin(a))}" fill="none" stroke="${C[k]}" stroke-width="${w}"/><path d="M${pt(x2, y2)}L${q(0.45)}L${q(-0.45)}Z" fill="${C[k]}"/></g>`;
}
/** une cellule ronde à noyau ; `fl` : l'angle du flagelle (radians) ; `nx` : le nombre de noyaux */
export function cellule(x, y, r, C = PAL_SCENE, { fl = null, nx = 1, w = 3 } = {}) {
  let s = "";
  if (fl != null) { const a = fl, X = (d, e) => pt(x + (r + d) * Math.cos(a) - e * Math.sin(a), y + (r + d) * Math.sin(a) + e * Math.cos(a)); s += `<path d="M${X(0, 0)}C${X(r * 0.6, r * 0.7)} ${X(r * 1.1, -r * 0.7)} ${X(r * 1.8, 0)}" fill="none" stroke="${C.ink}" stroke-width="${w * 0.9}" stroke-linecap="round"/>`; }
  s += rond(x, y, r, C.cell, C.ink, w);
  for (let i = 0; i < nx; i++) s += rond(x + (i - (nx - 1) / 2) * r * 0.85, y, r * (nx > 1 ? 0.26 : 0.32), C.ink);
  return s;
}
/** une fronde de fougère : de son pied (x, y), longueur L, inclinaison a ; `sori` : la poussière au dos */
export function fronde(x, y, L, a, C = PAL_SCENE, { n = 9, sori = false, w = 3 } = {}) {
  let s = "";
  for (let i = 1; i <= n; i++) {
    const v = 0.16 + (0.8 * i) / n, px = x + L * v * Math.cos(a), py = y + L * v * Math.sin(a), l = L * 0.34 * Math.sin(Math.PI * (0.2 + 0.78 * (1 - (i - 1) / n) * 0.9)) * (1 - 0.55 * (i / n)) + L * 0.03;
    [-1, 1].forEach((c) => {
      const b = a + c * 1.12, ex = px + l * Math.cos(b), ey = py + l * Math.sin(b), nx = -Math.sin(b), ny = Math.cos(b), e = L * 0.026;
      s += `<path d="M${pt(px, py)}Q${pt((px + ex) / 2 + nx * e * 1.7, (py + ey) / 2 + ny * e * 1.7)} ${pt(ex, ey)}Q${pt((px + ex) / 2 - nx * e * 1.7, (py + ey) / 2 - ny * e * 1.7)} ${pt(px, py)}Z" fill="${C.cell}" stroke="${C.ink}" stroke-width="${w * 0.7}" stroke-linejoin="round"/>`;
      if (sori) for (let q = 1; q <= Math.max(1, Math.round(l / (L * 0.075))); q++) { const d = q * L * 0.068; if (d < l * 0.92) s += rond(px + d * Math.cos(b), py + d * Math.sin(b), L * 0.0115, C.ink); }
    });
  }
  return `<path d="M${pt(x, y)}L${pt(x + L * Math.cos(a), y + L * Math.sin(a))}" stroke="${C.ink}" stroke-width="${w}" stroke-linecap="round"/>` + s;
}
/** la fougère entière : quelques frondes en touffe, et ses racines */
export function fougere(x, y, H, C = PAL_SCENE, { w = 2.5, n = 5 } = {}) {
  let s = "";
  for (let i = 0; i < n; i++) { const q = n > 1 ? i / (n - 1) - 0.5 : 0; s += fronde(x, y, H * (1 - 0.38 * Math.abs(q) * 2), -Math.PI / 2 + q * 1.75, C, { n: 7, w }); }
  [-0.5, 0, 0.5].forEach((q) => { s += `<path d="M${pt(x, y)}q${pt(q * H * 0.12, H * 0.05)} ${pt(q * H * 0.24, H * 0.13)}" fill="none" stroke="${C.ink}" stroke-width="${w * 0.8}"/>`; });
  return s;
}
/** la petite lame verte en forme de cœur, et ses fins filaments ; g : sa croissance, 0 à 1 */
export function lame(x, y, H, C = PAL_SCENE, { g = 1, w = 3.5 } = {}) {
  const h = H * Math.max(0.02, g), X = (a, b) => pt(x + a * h, y + b * h);
  let s = "";
  [-0.16, -0.06, 0.05, 0.15].forEach((q, i) => { s += `<path d="M${X(q * 0.8, 0.36)}q${pt(q * h * 0.6, h * 0.12)} ${pt(q * h * (i % 2 ? 0.5 : 1.3), h * 0.24)}" fill="none" stroke="${C.ink}" stroke-width="${w * 0.6}"/>`; });
  return s + `<path d="M${X(0, 0.5)}C${X(-0.22, 0.42)} ${X(-0.62, 0.08)} ${X(-0.5, -0.24)}C${X(-0.42, -0.5)} ${X(-0.1, -0.48)} ${X(0, -0.16)}C${X(0.1, -0.48)} ${X(0.42, -0.5)} ${X(0.5, -0.24)}C${X(0.62, 0.08)} ${X(0.22, 0.42)} ${X(0, 0.5)}Z" fill="${C.cell}" stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round"/>`;
}
/** un être humain debout */
export function homme(x, y, H, C = PAL_SCENE, { w = 3 } = {}) {
  const X = (a, b) => pt(x + a * H, y + b * H);
  return rond(x, y - 0.4 * H, 0.095 * H, C.cell, C.ink, w) + `<path d="M${X(-0.12, -0.26)}Q${X(0, -0.31)} ${X(0.12, -0.26)}L${X(0.19, 0.06)}L${X(0.13, 0.07)}L${X(0.09, -0.13)}L${X(0.1, 0.48)}L${X(0.02, 0.48)}L${X(0, 0.13)}L${X(-0.02, 0.48)}L${X(-0.1, 0.48)}L${X(-0.09, -0.13)}L${X(-0.13, 0.07)}L${X(-0.19, 0.06)}Z" fill="${C.cell}" stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round"/>`;
}
/** une feuille de pommier tachée par le champignon */
export function feuille(x, y, H, C = PAL_SCENE, { w = 3 } = {}) {
  const X = (a, b) => pt(x + a * H, y + b * H);
  return `<path d="M${X(0, 0.5)}L${X(0, 0.36)}C${X(-0.42, 0.2)} ${X(-0.36, -0.3)} ${X(0, -0.5)}C${X(0.36, -0.3)} ${X(0.42, 0.2)} ${X(0, 0.36)}" fill="${C.cell}" stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round"/><path d="M${X(0, 0.36)}L${X(0, -0.36)}M${X(0, 0.16)}L${X(-0.2, 0)}M${X(0, 0.16)}L${X(0.2, 0)}M${X(0, -0.06)}L${X(-0.17, -0.2)}M${X(0, -0.06)}L${X(0.17, -0.2)}" stroke="${C.dim}" stroke-width="${w * 0.6}" fill="none"/>`
    + [[-0.15, 0.13, 0.06], [0.13, -0.05, 0.07], [-0.09, -0.19, 0.045], [0.1, 0.2, 0.04]].map(([a, b, r]) => rond(x + a * H, y + b * H, r * H, C.ink)).join("");
}
/** un asque : un sac allongé, des spores en file */
export function asque(x, y, H, C = PAL_SCENE, { w = 3 } = {}) {
  let s = `<rect x="${f1(x - H * 0.16)}" y="${f1(y - H / 2)}" width="${f1(H * 0.32)}" height="${f1(H)}" rx="${f1(H * 0.16)}" fill="${C.cell}" stroke="${C.ink}" stroke-width="${w}"/>`;
  for (let i = 0; i < 8; i++) s += `<ellipse cx="${f1(x)}" cy="${f1(y - H * 0.371 + i * H * 0.106)}" rx="${f1(H * 0.085)}" ry="${f1(H * 0.038)}" fill="${C.ink}"/>`;
  return s;
}
/** des grains à deux cellules */
export function ascospores(x, y, H, C = PAL_SCENE, { w = 3 } = {}) {
  return [[-0.24, -0.16, -0.5], [0.22, -0.06, 0.4], [-0.06, 0.26, 0.1]].map(([a, b, r]) => `<g transform="translate(${pt(x + a * H, y + b * H)}) rotate(${f1((r * 180) / Math.PI)})">${rond(-H * 0.09, 0, H * 0.1, C.cell, C.ink, w)}${rond(H * 0.08, 0, H * 0.13, C.cell, C.ink, w)}</g>`).join("");
}
/** deux filaments qui se rejoignent */
export function filaments(x, y, H, C = PAL_SCENE, { w = 3 } = {}) {
  const X = (a, b) => pt(x + a * H, y + b * H);
  return `<path d="M${X(-0.5, 0.3)}Q${X(-0.3, 0.3)} ${X(-0.13, 0)}M${X(0.5, 0.3)}Q${X(0.3, 0.3)} ${X(0.13, 0)}" fill="none" stroke="${C.ink}" stroke-width="${w * 1.6}" stroke-linecap="round"/>` + rond(x - 0.13 * H, y - 0.06 * H, 0.14 * H, C.cell, C.ink, w) + rond(x + 0.13 * H, y - 0.06 * H, 0.14 * H, C.cell, C.ink, w);
}

/* ---------- le texte des scènes ---------- */
/** Les outils de dessin d'une leçon : `fx` (texte à mini-balisage : *x* italique), `titre`, `ty`. */
export function outilsScene(ctx) {
  const { E } = ctx, ty = ctx.ty;
  const TAILLE = { "t-titre": 18, "t-sous": 16, "t-lab": 18, "t-lab2": 20, "t-cle": 26, "t-big": 30, "t-tick": 15, "cy-nom": 26, "cy-p": 24, "cy-let": 30 };
  const taille = (cls) => { for (const c of String(cls).split(/\s+/)) if (TAILLE[c]) return TAILLE[c]; return 18; };
  function rempl(t, str) {
    t.__s = str; t.textContent = "";
    String(str).split(/(\*[^*\s][^*]*\*)/).forEach((q) => { if (!q) return; const it = q[0] === "*" && q.length > 2 && q.endsWith("*"); const T = it ? q.slice(1, -1) : q, st = it ? { "font-style": "italic" } : {}; let bas = false;
      // les indices ₁ ₂ ₃ : un vrai chiffre, un peu plus bas ; le signe tout fait est trop petit au téléphone
      T.split(/([₁₂₃])/).forEach((x) => { if (!x) return; const i = "₁₂₃".indexOf(x), sub = x.length === 1 && i >= 0; E("tspan", { text: sub ? String(i + 1) : x, ...st, ...(sub ? { dy: "0.2em", "font-size": "0.88em" } : bas ? { dy: "-0.176em" } : {}) }, t); bas = sub; }); });
  }
  function fx(parent, x, y, str, cls, anchor) { const t = E("text", { x, y, class: cls, "text-anchor": anchor || "start" }, parent); t.__fs = taille(cls); rempl(t, ty(str)); return t; }
  function setFx(t, str) { const s = ty(str); if (t.__s !== s) rempl(t, s); }
  function titre(g, t, s) { const T = fx(g, 500, 48, t || "", "t-titre s-ink", "middle"), S = fx(g, 500, 76, s || "", "t-sous", "middle"); return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } }; }
  return { fx, setFx, titre, ty };
}
export { NB, lerp, clamp };
