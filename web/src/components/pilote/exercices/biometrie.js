// @ts-nocheck
/**
 * Les exercices de la leçon « La biométrie » (V3). Format : voir modele.js.
 * Capacités : svt-sma 2.1.1 à 2.1.4 (docs/referentiel/svt-sma.yaml, p. 6). Filière SM-A seulement.
 *
 * La réponse est CALCULÉE par biometrie-outils.js (`stats` : effectif total, moyenne, variance, écart-type,
 * intervalle, mode, sommets) ; chaque leurre est une erreur classique nommée (§5 du plan) ; tout tirage où deux
 * options s'affichent pareil, ou où un leurre se confond avec la bonne réponse, est écarté (B3). Les données sont
 * toujours INVENTÉES (« données inventées ») ; les variables sont tirées dans une liste fermée sans espèce réelle
 * chiffrée. Les barèmes sont « indicatifs » : aucun sujet de biométrie n'est transcrit.
 * Aucun gabarit ne pose le choix « bâtons ou histogramme » pour une variation discontinue (le graphe attendu au
 * bac n'est pas lu sur un corrigé), ni la médiane, ni la cloche de Quetelet, ni la génétique des populations.
 */
import { stats, fr, ent, frT } from "../biometrie-outils.js";

const CAP = (...ids) => ids.map((id) => `svt-sma 2.1.${id}`);
const OK = (t) => ({ t, ok: true });
const KO = (t, fb, erreur) => ({ t, fb, erreur });
const qcm = (h, q, bonne, leurres, sujet, indice) => ({ type: "qcm", q, sujet, ...(indice ? { indice } : {}), options: h.melange([OK(bonne), ...leurres]) });
const f2 = (x, d = 2) => fr(x, d);
const nmal = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** « de gousses », « d’épis » : l'élision devant une voyelle */
const de = (w) => (/^[aeiouyéèêâîôû]/i.test(w) ? `d’${w}` : `de ${w}`);
/** « 1 épi », « 3 épis » : l'accord avec le nombre */
const ef = (n, V) => `${n} ${n === 1 ? V.un : V.pl}`;

/* ---------- les variables, sans espèce réelle chiffrée ---------- */
const DISC = [
  { nom: "le nombre de graines par gousse", un: "gousse", pl: "gousses", u: "graines" },
  { nom: "le nombre de pétales par fleur", un: "fleur", pl: "fleurs", u: "pétales" },
  { nom: "le nombre d’épis par pied", un: "pied", pl: "pieds", u: "épis" },
  { nom: "le nombre de gousses par plant", un: "plant", pl: "plants", u: "gousses" },
];
const CONT = [
  { nom: "la masse d’une graine", un: "graine", pl: "graines", u: "cg", g: "masse" },
  { nom: "la longueur d’un épi", un: "épi", pl: "épis", u: "cm", g: "longueur" },
  { nom: "la hauteur d’une plante", un: "plante", pl: "plantes", u: "cm", g: "hauteur" },
  { nom: "la longueur d’une feuille", un: "feuille", pl: "feuilles", u: "mm", g: "longueur" },
];

/* ---------- un lot tiré : des effectifs en cloche, de somme N, un seul mode ---------- */
function tirerLot(h, { disc, n, N, larg }) {
  for (let essai = 0; essai < 80; essai++) {
    const nv = n ?? h.int(5, 8), c = h.dec(1.2, nv - 2.2, 1), s = h.dec(0.9, 1.6, 2);
    const w = Array.from({ length: nv }, (_, i) => Math.exp(-((i - c) ** 2) / (2 * s * s))), W = w.reduce((a, b) => a + b, 0);
    const e = w.map((x) => Math.max(1, Math.round((N * x) / W)));
    const diff = N - e.reduce((a, b) => a + b, 0), im = e.indexOf(Math.max(...e));
    e[im] += diff;
    if (e.some((x) => x < 1) || e.filter((x) => x === Math.max(...e)).length !== 1) continue;
    const a0 = disc ? h.int(2, 12) : h.pick([10, 20, 30, 40]);
    const lignes = e.map((f, i) => ({ f, a: disc ? a0 + i : a0 + i * larg, b: disc ? a0 + i : a0 + (i + 1) * larg, x: disc ? a0 + i : a0 + (i + 0.5) * larg }));
    return { disc, larg, N, lignes, f: Object.fromEntries(lignes.map((l) => [l.x, l.f])) };
  }
  throw new Error("aucun lot tiré");
}
const lectureTxt = (L, l) => (L.disc ? ent(l.x) : `[${ent(l.a)} ; ${ent(l.b)}[`);
/** le tableau des données : deux colonnes, valeur (ou classe) et effectif */
function tableau(L, V, entete) {
  const cell = "padding:3px 14px;border:1px solid var(--color-border-soft);text-align:center";
  return `<table style="border-collapse:collapse;margin:8px 0;font-variant-numeric:tabular-nums"><thead><tr><th style="${cell}">${entete}</th><th style="${cell}">effectif (${V.pl})</th></tr></thead><tbody>${L.lignes.map((l) => `<tr><td style="${cell}">${lectureTxt(L, l)}</td><td style="${cell}">${l.f}</td></tr>`).join("")}</tbody></table>`;
}
const enteteDe = (L, V) => (L.disc ? `nombre ${de(V.u)}` : `${V.g} (${V.u})`);

/* ---------- un polygone de fréquences (figure) : un ou deux polygones sur un même repère ---------- */
function svgPoly(L, series) {
  const W = 600, H = 310, x0 = 62, x1 = 580, yb = 242, yt = 56, ink = "var(--color-text-primary)", sec = "var(--color-text-secondary)", acc = "var(--color-signal)";
  const n = L.lignes.length, emax = Math.max(...series.flatMap((s) => s.e)), ymax = Math.ceil(emax / 5) * 5 || 5;
  const X = (i) => x0 + ((i + 0.5) / n) * (x1 - x0), Y = (e) => yb - (e / ymax) * (yb - yt), f1 = (v) => v.toFixed(1);
  let g = `<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="${sec}" stroke-width="1.5"/><line x1="${x0}" y1="${yb}" x2="${x0}" y2="${yt}" stroke="${sec}" stroke-width="1.5"/>`;
  // l'étiquette d'un point : parmi six places autour de lui, celle dont la boîte s'écarte le plus de tous les traits
  const segs = series.flatMap((s) => s.e.slice(1).map((e, i) => [X(i), Y(s.e[i]), X(i + 1), Y(e)]));
  const dSeg = (px, py, [ax, ay, bx, by]) => { const vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy))); return Math.hypot(px - ax - t * vx, py - ay - t * vy); };
  // distance d'une boîte [l, t, r, b] à un segment : 0 s'ils se coupent
  const croise = (p, q, r2, s2) => { const o = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])); return o(p, q, r2) !== o(p, q, s2) && o(r2, s2, p) !== o(r2, s2, q); };
  const dBoite = ([l, t, r, b], sg) => {
    const A = [sg[0], sg[1]], B = [sg[2], sg[3]], dedans = ([x, y]) => x >= l && x <= r && y >= t && y <= b;
    const C = [[l, t], [r, t], [r, b], [l, b]];
    if (dedans(A) || dedans(B) || C.some((c, i) => croise(A, B, c, C[(i + 1) % 4]))) return 0;
    return Math.min(...C.map(([x, y]) => dSeg(x, y, sg)), ...[A, B].map(([x, y]) => Math.hypot(Math.max(l - x, 0, x - r), Math.max(t - y, 0, y - b))));
  };
  const place = (x, y, txt) => {
    const w = 12 * txt.length, cands = [[0, -14, "middle"], [-10, -8, "end"], [10, -8, "start"], [0, 30, "middle"], [-10, 26, "end"], [10, 26, "start"], [-14, 7, "end"], [14, 7, "start"], [0, -26, "middle"]];
    let best = null;
    for (const [dx, dy, a] of cands) {
      const l = a === "middle" ? x + dx - w / 2 : a === "end" ? x + dx - w : x + dx, t = y + dy - 15, r = l + w, b = y + dy + 1;
      if (t < yt - 30 || b > yb - 3 || l < x0 + 3 || r > W - 2) continue;
      const d = Math.min(...segs.map((sg) => dBoite([l, t, r, b], sg))) - (dx === 0 && dy === -14 ? 0 : 0.5);   // à égalité, au-dessus
      if (!best || d > best.d) best = { d, x: x + dx, y: y + dy, a };
    }
    return best || { x, y: y - 14, a: "middle" };
  };
  for (let v = 0; v <= ymax; v += ymax / 5) g += `<line x1="${x0 - 5}" y1="${f1(Y(v))}" x2="${x0}" y2="${f1(Y(v))}" stroke="${sec}"/><text x="${x0 - 9}" y="${f1(Y(v) + 6)}" font-size="20" fill="${sec}" text-anchor="end">${ent(v)}</text>`;
  const pas = n > 6 ? 2 : 1;
  for (let i = 0; i <= n; i += pas) { const xx = x0 + (i / n) * (x1 - x0), v = L.lignes[0].a + i * L.larg; g += `<line x1="${f1(xx)}" y1="${yb}" x2="${f1(xx)}" y2="${yb + 6}" stroke="${sec}"/><text x="${f1(xx)}" y="${yb + 28}" font-size="20" fill="${sec}" text-anchor="middle">${ent(v)}</text>`; }
  g += `<text x="${(x0 + x1) / 2}" y="${H - 6}" font-size="20" fill="${sec}" text-anchor="middle">${L.axe}</text><text x="${x0 - 50}" y="20" font-size="20" fill="${sec}">effectif</text>`;
  series.forEach((s) => {
    const d = s.e.map((e, i) => `${i ? "L" : "M"}${f1(X(i))} ${f1(Y(e))}`).join("");
    g += `<path d="${d}" fill="none" stroke="${s.acc ? acc : ink}" stroke-width="3.5" stroke-linejoin="round"${s.tir ? ' stroke-dasharray="9 7"' : ""}/>`;
    s.e.forEach((e, i) => { g += `<circle cx="${f1(X(i))}" cy="${f1(Y(e))}" r="5" fill="${s.acc ? acc : ink}"/>`; if (s.val) { const c = place(X(i), Y(e), String(e)); g += `<text x="${f1(c.x)}" y="${f1(c.y)}" font-size="20" fill="${ink}" text-anchor="${c.a}" stroke="var(--color-surface-base)" stroke-width="5" paint-order="stroke">${e}</text>`; } });
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${L.alt}">${g}</svg>`;
}

/* =====================================================================================================
 * 1 : la nature d'une variation
 * ===================================================================================================== */
const ex1 = {
  id: "nature-variation", titre: "La nature d’une variation", niveau: 1,
  capacites: CAP(1),
  erreurs: ["nombre de valeurs pris pour la nature", "arrondi pris pour la nature", "dénombrable pris pour continue", "mesuré pris pour compté"],
  gen(h) {
    const disc = h.pick([true, false, false]), V = disc ? h.pick(DISC) : h.pick(CONT), arrondi = !disc && h.pick([true, false]);
    const notee = disc ? "" : arrondi ? `, notée en ${V.u} entiers` : `, mesurée au dixième de ${V.u === "cg" ? "cg" : V.u}`;
    let bonne, l1, l2;
    const seule = h.pick([true, false, false]); // la bonne option est seule avec son verdict une fois sur trois : aucune place ne la désigne
    if (disc) {
      bonne = h.pick([`par sauts (discontinue) : c’est un nombre compté`, `par sauts (discontinue) : on la compte, ses valeurs sont isolées`, `par sauts (discontinue) : on la compte, et ses valeurs sont des nombres entiers isolés`]); // trois longueurs : la longueur ne désigne pas la bonne
      l1 = KO(`par sauts (discontinue) : elle prend peu de valeurs différentes dans le lot`, `Le verdict est juste, la raison ne l’est pas. Tu as pris le nombre de valeurs observées pour la nature de la variation. Ce qui compte, c’est que le caractère est compté : ${V.nom} ne prend que des valeurs entières.`, "nombre de valeurs pris pour la nature");
      l2 = KO(`sans sauts (continue) : on peut la compter, valeur après valeur`, `Tu as pris « on peut compter » pour « sans sauts ». C’est l’inverse : un caractère compté ne prend que des valeurs isolées, il varie par sauts.`, "dénombrable pris pour continue");
      if (seule) l1 = KO(`sans sauts (continue) : elle prend beaucoup de valeurs différentes dans le lot`, `Le verdict est faux, et la raison aussi. Tu as pris le nombre de valeurs observées pour la nature de la variation. ${nmal(V.nom)} est compté : il ne prend que des valeurs entières, isolées, même si le lot en montre beaucoup.`, "nombre de valeurs pris pour la nature");
    } else {
      bonne = h.pick([`sans sauts (continue) : c’est une grandeur mesurée`, `sans sauts (continue) : on la mesure, d’autres valeurs existent entre deux`, `sans sauts (continue) : on la mesure, et d’autres valeurs existent entre deux valeurs notées`]);
      l1 = KO(`sans sauts (continue) : elle prend beaucoup de valeurs différentes dans le lot`, `Le verdict est juste, la raison ne l’est pas. Tu as pris le nombre de valeurs observées pour la nature de la variation. ${nmal(V.nom)} se mesure : entre deux valeurs voisines, d’autres existent, même si le lot en montre peu.`, "nombre de valeurs pris pour la nature");
      l2 = arrondi
        ? KO(`par sauts (discontinue) : elle n’est notée qu’en ${V.u} entiers`, `Tu as pris l’arrondi de la mesure pour la nature du caractère. Une grandeur mesurée notée en ${V.u} entiers reste continue : entre deux valeurs notées, d’autres existent.`, "arrondi pris pour la nature")
        : KO(`par sauts (discontinue) : on peut la compter, valeur après valeur`, `Tu as pris une grandeur mesurée pour un nombre compté. ${nmal(V.nom)} se mesure : ce n’est pas un nombre d’objets comptés.`, "mesuré pris pour compté");
      if (seule) l1 = KO(`par sauts (discontinue) : elle prend peu de valeurs différentes dans le lot`, `Le verdict est faux, et la raison aussi. Tu as pris le nombre de valeurs observées pour la nature de la variation. ${nmal(V.nom)} se mesure : entre deux valeurs voisines, d’autres existent, même si le lot en montre peu.`, "nombre de valeurs pris pour la nature");
    }
    return {
      enonce: `<p>On étudie ${V.nom}${notee}, sur un lot ${de(V.pl)} d’une même variété (données inventées).</p>`,
      questions: [qcm(h, "Quelle est la nature de la variation, et pourquoi ?", bonne, [l1, l2], "la nature d’une variation")],
      correction: [
        { t: disc ? `${nmal(V.nom)} est un nombre compté : il ne prend que des valeurs entières, isolées.` : `${nmal(V.nom)} est une grandeur mesurée : entre deux valeurs, d’autres existent.` },
        { t: disc ? "La variation est discontinue : elle se représente valeur par valeur." : "La variation est continue : les valeurs se rangent en classes." },
        { t: "Ce qui décide, c’est la nature du caractère, pas le nombre de valeurs observées ni l’arrondi de la mesure." },
      ],
    };
  },
};

/* =====================================================================================================
 * 2 : représenter une variation, une coordonnée à la fois
 * ===================================================================================================== */
const ex2 = {
  id: "representer", titre: "Représenter une variation", niveau: 2,
  capacites: CAP(1, 2),
  erreurs: ["point posé sur la borne gauche", "point posé sur la borne droite", "effectif cumulé pris pour l’effectif", "axes échangés", "échelle multipliée", "échelle ignorée"],
  gen(h) {
    for (let essai = 0; essai < 60; essai++) {
      const disc = h.pick([true, false]), V = disc ? h.pick(DISC) : h.pick(CONT), larg = disc ? 1 : h.pick([2, 5, 10]), N = h.pick([20, 25, 40, 50]);
      const L = tirerLot(h, { disc, N, larg }), k = h.pick([2, 5, 10]);
      const types = disc ? ["ord", "haut"] : ["abs", "ord", "haut"], q1 = h.pick(types), q2 = h.pick(types.filter((t) => t !== q1));
      const lignes = h.melange(L.lignes), l1 = lignes[0], l2 = lignes[1];
      // la hauteur à l'échelle : un nombre entier de centimètres (les trois options s'écrivent pareil), des leurres distincts
      const hOk = (l) => l.f % k === 0 && l.f / k !== 1;
      const qs = [[q1, l1], [q2, l2]];
      if (qs.some(([t, l]) => t === "haut" && !hOk(l))) continue;
      const cumul = (l) => L.lignes.filter((m) => m.x <= l.x).reduce((a, m) => a + m.f, 0);
      // l'ordonnée : le centre échangé doit s'afficher comme un nombre entier d'éléments, et différer de l'effectif
      if (qs.some(([t, l]) => t === "ord" && (cumul(l) === l.f || l.x === l.f || cumul(l) === l.x || !Number.isInteger(l.x)))) continue;
      const questions = qs.map(([t, l]) => {
        const nom = disc ? `la valeur ${ent(l.x)}` : `la classe ${lectureTxt(L, l)}`;
        if (t === "abs") return qcm(h, `Sur le polygone de fréquences, à quelle abscisse place-t-on le point de ${nom} ?`, `${frT(l.x, 1)} ${V.u}`,
          [KO(`${ent(l.a)} ${V.u}`, "Tu as placé le point sur la borne gauche de la classe. Le point représente toute la classe : il va en son milieu, au centre.", "point posé sur la borne gauche"),
            KO(`${ent(l.b)} ${V.u}`, "Tu as placé le point sur la borne droite de la classe, qui ouvre déjà la classe suivante. Le point va au centre de la classe.", "point posé sur la borne droite")], "l’abscisse d’un point du polygone");
        if (t === "ord") return qcm(h, `Sur le polygone de fréquences, à quelle ordonnée place-t-on le point de ${nom} ?`, ef(l.f, V),
          [KO(ef(cumul(l), V), "Tu as pris l’effectif cumulé : la somme des effectifs jusqu’à cette ligne. L’ordonnée d’un point du polygone est l’effectif de la ligne seule.", "effectif cumulé pris pour l’effectif"),
            KO(ef(l.x, V), "Tu as échangé les axes. Le centre ou la valeur se lit en abscisse ; l’effectif se lit en ordonnée.", "axes échangés")], "l’ordonnée d’un point du polygone");
        return qcm(h, `À l’échelle 1 cm pour ${k} ${V.pl}, quelle hauteur de papier millimétré représente ${ef(l.f, V)} ?`, `${frT(l.f / k, 1)} cm`,
          [KO(`${frT(l.f * k, 1)} cm`, `Tu as multiplié par l’échelle au lieu de diviser. Si 1 cm représente ${k} ${V.pl}, il faut moins de centimètres que ${de(V.pl)}.`, "échelle multipliée"),
            KO(`${frT(l.f, 1)} cm`, `Tu as pris 1 cm par ${V.un}, sans lire l’échelle. Ici 1 cm représente ${k} ${V.pl}.`, "échelle ignorée")], "lire une échelle");
      });
      return {
        enonce: `<p>On a mesuré ${V.nom} sur ${N} ${V.pl} d’une même variété (données inventées). Le tableau donne les effectifs.</p>${tableau(L, V, enteteDe(L, V))}<p>On construit le polygone de fréquences sur papier millimétré.</p>`,
        questions,
        correction: qs.map(([t, l]) => ({
          t: t === "abs" ? `Abscisse : la variation est continue, le point de la classe ${lectureTxt(L, l)} se place en son centre, (${ent(l.a)} + ${ent(l.b)}) / 2 = ${frT(l.x, 1)} ${V.u}.`
            : t === "ord" ? `Ordonnée : le point de ${disc ? `la valeur ${ent(l.x)}` : `la classe ${lectureTxt(L, l)}`} se place à son effectif, ${ef(l.f, V)}, jamais à l’effectif cumulé.`
              : `Hauteur : ${l.f} ÷ ${k} = ${frT(l.f / k, 1)} cm, car 1 cm représente ${k} ${V.pl}.`,
        })),
      };
    }
    throw new Error("aucun tirage valide");
  },
};

/* =====================================================================================================
 * 3 : les paramètres de position
 * ===================================================================================================== */
const ex3 = {
  id: "position", titre: "Les paramètres de position", niveau: 2,
  capacites: CAP(3),
  erreurs: ["lignes comptées pour l’effectif total", "division par le nombre de valeurs", "effectifs oubliés", "mode pris pour la moyenne", "valeur et effectif confondus", "bornes prises pour les centres", "somme des valeurs pour l’effectif total"],
  gen(h) {
    for (let essai = 0; essai < 80; essai++) {
      const disc = h.pick([true, false]), V = disc ? h.pick(DISC) : h.pick(CONT), larg = disc ? 1 : h.pick([2, 5, 10]), N = h.pick([20, 25, 40, 50, 100]);
      const L = tirerLot(h, { disc, N, larg }), S = stats(L.f), n = L.lignes.length;
      if (fr(S.mode) === fr(S.xbar)) continue;                       // rejet : mode = x̄ au centième
      const somVal = L.lignes.reduce((a, l) => a + l.x, 0), fmax = S.fmax;
      const xbarKO = (v) => Math.abs(v - S.xbar) > 0.05;
      const pXk = S.S1 / n, pXo = somVal / n, pXb = L.disc ? null : L.lignes.reduce((a, l) => a + l.a * l.f, 0) / N;
      const pieges = [{ v: pXk, fb: "Tu as divisé par le nombre de valeurs. On divise par l’effectif total, le nombre d’éléments du lot.", erreur: "division par le nombre de valeurs" },
        { v: pXo, fb: "Tu as fait la moyenne des valeurs sans tenir compte des effectifs. Chaque valeur compte autant de fois que son effectif.", erreur: "effectifs oubliés" },
        { v: S.mode, fb: "Tu as donné le mode, la valeur la plus fréquente. La moyenne est un calcul sur tout le lot.", erreur: "mode pris pour la moyenne" }];
      if (pXb != null) pieges.push({ v: pXb, fb: "Tu as pris les bornes gauches des classes au lieu de leurs centres. Le centre représente la classe.", erreur: "bornes prises pour les centres" });
      const ok = pieges.every((p) => xbarKO(p.v)) && new Set(pieges.map((p) => p.v.toFixed(2))).size === pieges.length;
      if (!ok || Math.abs(S.fmax - S.mode) < 0.01 || Math.abs(S.fmax - S.N) < 0.01 || n === S.N || somVal === S.N) continue;
      const modeTxt = disc ? "la valeur la plus fréquente" : "le centre de la classe modale";
      const questions = [
        { type: "nombre", sujet: "l’effectif total", q: `Quel est l’effectif total, Σ fᵢ ?`, reponse: S.N, tol: { abs: 0.01 }, unite: V.pl,
          indice: "Additionne les effectifs, pas les valeurs.", pieges: [{ v: n, fb: "Tu as compté les lignes du tableau. L’effectif total additionne les effectifs.", erreur: "lignes comptées pour l’effectif total" }, { v: somVal, fb: "Tu as additionné les valeurs. L’effectif total additionne les effectifs, les nombres d’éléments.", erreur: "somme des valeurs pour l’effectif total" }] },
        { type: "nombre", sujet: "le mode", q: `Quel est le mode : ${modeTxt} ?`, reponse: S.mode, tol: { abs: 0.01 }, unite: disc ? V.u : V.u,
          indice: "Cherche le plus grand effectif, puis lis la valeur de sa ligne.", pieges: [{ v: fmax, fb: "Tu as donné l’effectif le plus grand, pas la valeur qui le porte. Le mode est la valeur de la ligne.", erreur: "valeur et effectif confondus" }, { v: S.xbar, fb: "Tu as donné la moyenne. Le mode est la valeur la plus fréquente, qui n’est pas la moyenne.", erreur: "mode pris pour la moyenne" }] },
        { type: "nombre", sujet: "la moyenne d’un lot", q: L.disc ? "Calcule la moyenne du lot, à 0,01 près." : "Calcule la moyenne du lot, à 0,01 près, en prenant le centre de chaque classe.", reponse: S.xbar, tol: { abs: 0.011 }, unite: V.u,
          indice: "x̄ = Σ fᵢxᵢ / Σ fᵢ.", pieges },
      ];
      return {
        enonce: `<p>On a relevé ${V.nom} sur un lot ${de(V.pl)} d’une même variété (données inventées).</p>${tableau(L, V, enteteDe(L, V))}`,
        questions,
        correction: [
          { t: `Effectif total : Σ fᵢ = ${S.N}.` },
          { t: `Mode : ${modeTxt}, ${frT(S.mode, 2)} ${V.u}, portée par ${S.fmax} ${V.pl}.` },
          { t: `Σ fᵢxᵢ = ${f2(S.S1, S.S1 % 1 ? 1 : 0)} ; x̄ = ${f2(S.S1, S.S1 % 1 ? 1 : 0)} / ${S.N} ≈ ${f2(S.xbar)} ${V.u}${L.disc ? "" : ", avec xᵢ au centre de chaque classe"}.` },
        ],
      };
    }
    throw new Error("aucun tirage valide");
  },
};

/* =====================================================================================================
 * 4 : les paramètres de dispersion
 * ===================================================================================================== */
const ex4 = {
  id: "dispersion", titre: "Les paramètres de dispersion", niveau: 3,
  capacites: CAP(3),
  erreurs: ["variance prise pour l’écart-type", "division par le nombre de valeurs", "effectifs oubliés dans la somme des carrés", "intervalle x̄ ± V", "bornes arrondies avant de compter", "l’intervalle contient tout le lot"],
  gen(h) {
    for (let essai = 0; essai < 100; essai++) {
      const disc = h.pick([true, true, false]), V = disc ? h.pick(DISC) : h.pick(CONT), larg = disc ? 1 : h.pick([2, 5, 10]), N = h.pick([20, 25, 40, 50, 100]);
      const L = tirerLot(h, { disc, N, larg }), S = stats(L.f), n = L.lignes.length;
      if (S.V >= 0.8 && S.V <= 1.25) continue;                       // rejet : V et σ s'afficheraient pareil
      if (S.nDans >= S.N || S.nDans <= 0) continue;
      const sSansF = Math.sqrt(L.lignes.reduce((a, l) => a + (l.x - S.xbar) ** 2, 0) / S.N), sK = Math.sqrt(S.SC / n);
      const prem = [S.sigma, S.V, sSansF, sK].map((v) => v.toFixed(2));
      if (new Set(prem).size !== 4) continue;
      // bornes arrondies avant de compter : x̄ − σ et x̄ + σ arrondis à l'unité, la valeur voisine de chaque borne comptée à tort
      const loA = Math.round(S.lo), hiA = Math.round(S.hi), comptA = L.lignes.filter((l) => l.x >= loA && l.x <= hiA).reduce((a, l) => a + l.f, 0);
      if (comptA === S.nDans || comptA === S.N) continue;
      const lo2 = S.xbar - S.V, hi2 = S.xbar + S.V;
      if (Math.abs(lo2 - S.lo) < 0.05) continue;
      const questions = [
        { type: "nombre", sujet: "l’écart-type", q: "Quel est l’écart-type σ du lot, à 0,01 près ?", reponse: S.sigma, tol: { abs: 0.011 }, unite: V.u,
          indice: "V = Σ fᵢ(xᵢ − x̄)² / Σ fᵢ, puis σ = √V.",
          pieges: [{ v: S.V, fb: "Tu as donné la variance. Elle est dans le carré de l’unité : l’écart-type est sa racine.", erreur: "variance prise pour l’écart-type" },
            { v: sK, fb: "Tu as divisé par le nombre de valeurs. On divise par l’effectif total.", erreur: "division par le nombre de valeurs" },
            { v: sSansF, fb: "Tu as additionné les carrés sans les multiplier par les effectifs. Chaque carré compte autant de fois que son effectif.", erreur: "effectifs oubliés dans la somme des carrés" }] },
        { type: "nombre", sujet: "la borne inférieure de l’intervalle", q: "Quelle est la borne inférieure de l’intervalle [x̄ − σ ; x̄ + σ], à 0,01 près ?", reponse: S.lo, tol: { abs: 0.011 }, unite: V.u,
          indice: "Soustrais σ à la moyenne.", pieges: [{ v: lo2, fb: "Tu as retranché la variance. L’intervalle s’écrit avec l’écart-type, σ.", erreur: "intervalle x̄ ± V" }] },
        qcm(h, `Combien d’éléments du lot tombent dans l’intervalle [${f2(S.lo)} ; ${f2(S.hi)}] ?`, `${S.nDans} : ${L.disc ? "les valeurs comprises dans l’intervalle" : "les classes dont le centre est dans l’intervalle"}`,
          [KO(`${comptA} : on arrondit d’abord les bornes à ${ent(loA)} et ${ent(hiA)}`, `Tu as arrondi les bornes avant de compter. Une ${L.disc ? "valeur" : "classe"} hors de [${f2(S.lo)} ; ${f2(S.hi)}] est hors de l’intervalle, même proche d’une borne arrondie.`, "bornes arrondies avant de compter"),
            KO(`${S.N} : tout le lot est dans l’intervalle`, "Tu as cru que l’intervalle contient tout le lot. Il en contient une partie, autour de la moyenne : les valeurs éloignées de la moyenne sont dehors.", "l’intervalle contient tout le lot")], "compter les éléments de l’intervalle"),
      ];
      // le plus groupé de deux lots de même moyenne : un second lot, serré autour de la même moyenne
      return {
        enonce: `<p>On a relevé ${V.nom} sur ${N} ${V.pl} d’une même variété (données inventées).</p>${tableau(L, V, enteteDe(L, V))}<p>La moyenne du lot est x̄ = ${f2(S.xbar)} ${V.u}${L.disc ? "" : `, calculée avec le centre de chaque classe. Pour compter les éléments de l’intervalle, on retient les classes dont le centre est dans l’intervalle`}.</p>`,
        questions,
        correction: [
          { t: `Σ fᵢ(xᵢ − x̄)² = ${frT(S.SC, 2)} ; V = ${frT(S.SC, 2)} / ${S.N} ≈ ${f2(S.V)}.` },
          { t: `σ = √V ≈ ${f2(S.sigma)} ${V.u}.` },
          { t: `Intervalle [x̄ − σ ; x̄ + σ] = [${f2(S.lo)} ; ${f2(S.hi)}] : ${S.nDans} sur ${S.N} ${V.pl}, soit ${Math.round((100 * S.nDans) / S.N)} %.` },
        ],
      };
    }
    throw new Error("aucun tirage valide");
  },
};

/* =====================================================================================================
 * 5 : population homogène ou hétérogène
 * ===================================================================================================== */
const gaus = (i, c, s) => Math.exp(-((i - c) ** 2) / (2 * s * s));
function polyTire(h, deux) {
  for (let essai = 0; essai < 120; essai++) {
    const n = h.int(8, 10), N = 100, s = h.dec(0.7, 0.95, 2);
    let e;
    if (deux) {
      const p = h.dec(0.3, 0.7, 2), c1 = h.dec(1.2, 2.4, 1), c2 = h.dec(c1 + 3.2 * s + 0.4, n - 2.2, 1);
      if (c2 > n - 1.6 || c2 - c1 < 3 * s) continue;
      const w = Array.from({ length: n }, (_, i) => p * gaus(i, c1, s) / s + (1 - p) * gaus(i, c2, s) / s), W = w.reduce((a, b) => a + b, 0);
      e = w.map((x) => Math.round((N * x) / W));
    } else {
      const c = h.dec(2.4, n - 3.4, 1), w = Array.from({ length: n }, (_, i) => gaus(i, c, 1.1 * s + 0.2)), W = w.reduce((a, b) => a + b, 0);
      e = w.map((x) => Math.round((N * x) / W));
    }
    e[e.indexOf(Math.max(...e))] += N - e.reduce((a, b) => a + b, 0);       // les effectifs arrondis sont recalés : leur somme fait bien 100
    const som = e.map((v, i) => (v > (e[i - 1] ?? 0) && v > (e[i + 1] ?? 0) ? i : -1)).filter((i) => i >= 0);
    if (deux) {
      if (som.length !== 2) continue;
      const creux = Math.min(...e.slice(som[0] + 1, som[1]));
      if (creux > 0.8 * Math.min(e[som[0]], e[som[1]])) continue;
    } else if (som.length !== 1) continue;
    if (e.some((v) => v < 0)) continue;
    return { e, n, som };
  }
  throw new Error("aucun polygone tiré");
}
const ex5 = {
  id: "homogeneite", titre: "La forme d’une courbe", niveau: 2,
  capacites: CAP(1, 2),
  erreurs: ["deux sommets lus comme un grand écart-type", "les classes créent deux sommets", "toute variation prise pour un mélange", "un sommet pris pour une lignée pure prouvée", "effectif d’un sommet pris pour sa valeur"],
  gen(h) {
    const deux = h.pick([true, false]), V = h.pick(CONT), larg = h.pick([2, 5, 10]), P = polyTire(h, deux), a0 = h.pick([10, 20, 30]);
    const lignes = P.e.map((f, i) => ({ f, a: a0 + i * larg, b: a0 + (i + 1) * larg, x: a0 + (i + 0.5) * larg }));
    const L = { disc: false, larg, N: 100, lignes, axe: `${V.nom.replace(/^l[ae]s? |^l’/, "")} (${V.u})`, alt: `Polygone de fréquences de ${V.nom}` };
    const fig = svgPoly(L, [{ e: P.e, val: true }]);
    const eff = P.som.map((i) => P.e[i]), plusHaut = Math.max(...eff);
    if (lignes[P.e.indexOf(plusHaut)].x === plusHaut) return this.gen(h);
    const bonne = deux ? "courbe bimodale : population hétérogène" : "courbe unimodale : population homogène";
    const leurres = deux
      ? [KO("courbe unimodale : population homogène, mais très étalée", "Tu as lu deux sommets comme un grand écart-type. Un seul groupe, même très étalé, n’a qu’une bosse ; deux sommets montrent deux groupes mêlés.", "deux sommets lus comme un grand écart-type"),
        KO("courbe bimodale : les classes ont coupé un groupe en deux", "Tu as cru que les classes créent les deux sommets. Les classes rangent les individus, elles n’en créent pas : deux bosses viennent de deux groupes.", "les classes créent deux sommets")]
      : [KO("courbe unimodale : lignée pure, c’est prouvé", "Un seul sommet n’est pas la preuve d’une lignée pure : seule la façon dont le lot est formé le dit.", "un sommet pris pour une lignée pure prouvée"),
        KO("courbe unimodale : population hétérogène, les individus diffèrent", "Tu as pris « les individus diffèrent » pour « population hétérogène ». Tout lot varie : c’est le nombre de sommets qui compte.", "toute variation prise pour un mélange")];
    return {
      enonce: `<p>Voici le polygone de fréquences de ${V.nom} pour un lot de 100 ${V.pl} (données inventées).</p>`,
      figure: fig,
      questions: [
        qcm(h, "Que peut-on conclure sur la population ?", bonne, leurres, "population homogène ou hétérogène"),
        { type: "nombre", sujet: "lire l’effectif d’un sommet", q: `Combien ${de(V.pl)} compte la classe la plus peuplée ?`, reponse: plusHaut, tol: { abs: 0.01 }, unite: V.pl,
          indice: "Lis l’ordonnée du point le plus haut.", pieges: [{ v: lignes[P.e.indexOf(plusHaut)].x, fb: "Tu as donné le centre de la classe. Le nombre d’individus se lit en ordonnée.", erreur: "effectif d’un sommet pris pour sa valeur" }] },
      ],
      correction: [
        { t: deux ? "Le polygone a deux sommets : la courbe est bimodale, deux groupes se sont mêlés." : "Le polygone a un seul sommet : la courbe est unimodale." },
        { t: deux ? "La population est hétérogène." : "La population est homogène : c’est la convention de la leçon, qui ne prouve pas à elle seule une lignée pure." },
        { t: `La classe la plus peuplée compte ${plusHaut} ${V.pl}.` },
      ],
    };
  },
};

/* =====================================================================================================
 * 6 : la sélection artificielle
 * ===================================================================================================== */
function lotG(h, c, s, n) {
  const w = Array.from({ length: n }, (_, i) => gaus(i, c, s)), W = w.reduce((a, b) => a + b, 0);
  return w.map((x) => Math.round((100 * x) / W));
}
const mixte = (e1, e2, p) => e1.map((x, i) => Math.round(p * x + (1 - p) * e2[i]));
const ex6 = {
  id: "selection", titre: "La sélection artificielle", niveau: 3,
  capacites: CAP(1, 4),
  erreurs: ["tout changement de moyenne pris pour une sélection efficace", "descendants pris pour les parents choisis", "décalage de plus d’un σ jugé petit", "lignée pure prise pour des individus identiques", "l’acquis s’hérite", "sélectionner améliore toujours"],
  gen(h) {
    const pure = h.pick([true, false]);                              // tiré hors de la boucle : les deux cas sortent à parts égales
    for (let essai = 0; essai < 150; essai++) {
      const V = h.pick(CONT), larg = 10, n = 9, haut = h.pick([true, false]), s = h.dec(0.9, 1.2, 2), a0 = 20;
      const X = Array.from({ length: n }, (_, i) => a0 + (i + 0.5) * larg);
      let depart, desc;
      if (pure) {
        const c = h.dec(3, 5, 1);
        depart = lotG(h, c, s, n);
        const eps = h.pick([-1, 1]) * h.dec(0.03, 0.09, 2);
        desc = lotG(h, c + eps, s, n);
      } else {
        const c1 = h.dec(1.5, 2.2, 1), c2 = h.dec(5.2, 6.4, 1), p = h.dec(0.45, 0.6, 2);
        const e1 = lotG(h, c1, s, n), e2 = lotG(h, c2, s, n);
        depart = e1.map((x, i) => Math.round(p * x + (1 - p) * e2[i]));
        desc = haut ? e2 : e1;
      }
      const fix = (e) => { const d = 100 - e.reduce((a, b) => a + b, 0); const im = e.indexOf(Math.max(...e)); e[im] += d; return e; };
      depart = fix([...depart]); desc = fix([...desc]);
      const f0 = Object.fromEntries(X.map((x, i) => [x, depart[i]])), f1 = Object.fromEntries(X.map((x, i) => [x, desc[i]]));
      const S0 = stats(f0), S1 = stats(f1), dec = S1.xbar - S0.xbar, ratio = Math.abs(dec) / S1.sigma;   // le décalage se compare au σ des descendants
      if (pure && ratio >= 0.1) continue;
      if (!pure && ratio < 1.2) continue;
      if (pure && Math.abs(dec) < 0.02) continue;
      const lignes = depart.map((f, i) => ({ f, a: a0 + i * larg, b: a0 + (i + 1) * larg, x: X[i] }));
      const L = { disc: false, larg, N: 100, lignes, axe: `${V.nom.replace(/^l[ae]s? |^l’/, "")} (${V.u})`, alt: `Polygones de fréquences de ${V.nom} : lot de départ et descendants` };
      const fig = svgPoly(L, [{ e: depart }, { e: desc, acc: true, tir: true }]);
      const choisis = haut ? "les plus grands" : "les plus petits";
      const origine = pure ? "formé d’une lignée pure, issue par autofécondations successives d’une plante homozygote" : "formé de plusieurs lignées pures mêlées";
      const bonne = pure ? `inefficace : le décalage est très petit devant σ` : `efficace : le décalage est de plus d’un σ`;
      const leurres = pure
        ? [KO("efficace : la moyenne des descendants a changé", "Tu as pris tout changement de la moyenne pour une sélection efficace. Un décalage minuscule devant σ ne compte pas : les deux polygones se superposent.", "tout changement de moyenne pris pour une sélection efficace"),
          KO("inefficace : les individus de la lignée sont tous identiques", "Le verdict est juste, la raison ne l’est pas. Tu as cru qu’une lignée pure a des individus tous identiques. Ils ont le même génotype, mais des phénotypes différents, dus au milieu : il y a des extrêmes, qui ne s’héritent pas.", "lignée pure prise pour des individus identiques")]
        : [KO(haut ? "inefficace : les descendants ne dépassent pas les plus grands du lot de départ" : "inefficace : les descendants ne descendent pas sous les plus petits du lot de départ", "Tu as exigé que les descendants égalent les individus choisis, ou les dépassent. La sélection est efficace dès que le polygone des descendants est nettement décalé, même s’il reste en deçà des extrêmes du lot.", "descendants pris pour les parents choisis"),
          KO("inefficace : le décalage est très petit devant σ", "Tu as jugé petit un décalage qui dépasse un σ. Compare la différence des deux moyennes au σ des descendants : elle est de plus d’un σ, les deux polygones sont nettement décalés.", "décalage de plus d’un σ jugé petit")];
      const rend = pure
        ? qcm(h, "Que conclure pour le rendement ?", "resélectionner dans cette lignée ne servira à rien : il faut une autre lignée",
          [KO("resélectionner chaque année dans cette lignée finira par améliorer le rendement", "Tu as cru que sélectionner améliore toujours. Dans une lignée pure, choisir les plus beaux ne change pas la moyenne de la descendance.", "sélectionner améliore toujours"),
            KO("mieux nourrir les individus : leurs descendants seront plus productifs", "Tu as cru que l’acquis s’hérite. Ce que le milieu apporte à un individu ne se transmet pas à ses descendants.", "l’acquis s’hérite")], "la sélection pour le rendement")
        : qcm(h, "Que conclure pour le rendement ?", "isoler dans ce mélange une lignée pure productive, puis la cultiver",
          [KO("resélectionner sans fin dans la lignée isolée pour la rendre meilleure", "Tu as cru que sélectionner améliore toujours. Une fois la lignée pure isolée, la sélection n’a plus d’effet.", "sélectionner améliore toujours"),
            KO("mieux nourrir les individus : leurs descendants seront plus productifs", "Tu as cru que l’acquis s’hérite. Ce que le milieu apporte à un individu ne se transmet pas à ses descendants.", "l’acquis s’hérite")], "la sélection pour le rendement");
      return {
        enonce: `<p>Un lot de 100 ${V.pl} (${V.nom}, données inventées), ${origine}, a une moyenne x̄ = ${f2(S0.xbar, 1)} ${V.u}. On choisit ${choisis} individus et on les fait se reproduire : leurs descendants ont pour moyenne ${f2(S1.xbar, 1)} ${V.u} et pour écart-type σ ≈ ${f2(S1.sigma, 1)} ${V.u}. Les deux polygones sont tracés (départ en trait plein, descendants en tirets).</p>`,
        figure: fig,
        questions: [qcm(h, "Cette sélection est-elle efficace, et pourquoi ?", bonne, leurres, "juger une sélection"), rend],
        correction: [
          { t: `Décalage : ${f2(S1.xbar, 1)} − ${f2(S0.xbar, 1)} = ${f2(dec, 1)} ${V.u}, soit ${Math.round(100 * ratio)} % du σ des descendants (≈ ${f2(S1.sigma, 1)} ${V.u}).` },
          { t: pure ? "Selon la règle de la leçon, un décalage petit devant σ ne compte pas : la sélection est inefficace. Dans une lignée pure, les écarts viennent du milieu et ne s’héritent pas." : "Le décalage dépasse σ : la sélection est efficace, parce que la population de départ était un mélange de lignées." },
          { t: pure ? "Pour le rendement, resélectionner dans cette lignée n’apporte rien : il faut une autre lignée, plus productive." : "Pour le rendement, on isole dans le mélange la lignée pure la plus productive, puis on la cultive seule." },
        ],
      };
    }
    throw new Error("aucun tirage valide");
  },
};

/* =====================================================================================================
 * 7 : la partie I (définir, vrai ou faux, QCM)
 * ===================================================================================================== */
const NOTIONS = [
  { n: "variation discontinue", ok: "une variation par sauts : le caractère est compté, ses valeurs sont isolées", ko: [["une variation à peu de valeurs : le lot ne montre que quelques valeurs différentes", "nombre de valeurs pris pour la nature", "Tu as pris le nombre de valeurs pour la nature. Une variation discontinue est définie par la nature du caractère, compté, et non par le nombre de valeurs observées."], ["une variation en nombres entiers : la mesure est notée sans aucune décimale", "arrondi pris pour la nature", "Tu as pris l’arrondi pour la nature du caractère. Un caractère mesuré noté en entiers reste continu."]] },
  { n: "variation continue", ok: "une variation sans sauts : le caractère est mesuré, toute valeur d’un intervalle est possible", ko: [["une variation riche en valeurs : le lot montre beaucoup de valeurs différentes", "nombre de valeurs pris pour la nature", "Tu as pris le nombre de valeurs pour la nature. Un caractère compté qui prend beaucoup de valeurs reste discontinu."], ["une variation par comptage : on peut dénombrer ses valeurs, une à une dans le lot", "dénombrable pris pour continue", "Tu as inversé : on peut compter les valeurs d’une variation discontinue, pas d’une variation continue."]] },
  { n: "lignée pure (race pure)", ok: "des individus issus d’un ancêtre homozygote par autofécondation : ils ont tous le même génotype", ko: [["des individus tous identiques : aucune différence n’existe entre eux, même de masse", "lignée pure prise pour des individus identiques", "Tu as cru qu’une lignée pure a des individus tous identiques. Ils ont le même génotype, mais des phénotypes différents, dus au milieu."], ["des individus choisis pour leur productivité : ce sont les plus productifs d’une récolte", "lignée pure prise pour un lot sélectionné", "Tu as confondu lignée pure et résultat d’une sélection. Une lignée pure se définit par le génotype, pas par un choix d’individus."]] },
  { n: "population homogène", ok: "une population dont la courbe de fréquences n’a qu’un seul sommet", ko: [["une population dont tous les individus sont identiques entre eux", "homogène pris pour identique", "Tu as cru qu’homogène veut dire identique. Les individus varient, mais autour d’un seul centre."], ["une population dont les valeurs ont un écart-type nul sur le caractère", "homogène pris pour identique", "Un écart-type nul voudrait dire des individus tous identiques. Une population homogène varie, mais n’a qu’un sommet."]] },
  { n: "population hétérogène", ok: "une population formée de groupes différents, dont la courbe a plusieurs sommets", ko: [["une population dont les individus diffèrent les uns des autres sur le caractère", "toute variation prise pour un mélange", "Tu as pris « les individus diffèrent » pour « hétérogène ». Tout lot varie : c’est la présence de plusieurs groupes, donc de plusieurs sommets, qui compte."], ["une population très étalée : son écart-type est grand sur le caractère étudié", "deux sommets lus comme un grand écart-type", "Tu as lu un grand écart-type à la place de plusieurs sommets. Un groupe très étalé reste un seul groupe."]] },
  { n: "sélection efficace", ok: "une sélection qui décale nettement la moyenne de la descendance", ko: [["une sélection dont les descendants égalent les individus choisis", "descendants pris pour les parents choisis", "Tu as exigé trop. Une sélection est efficace quand la moyenne de la descendance se déplace nettement, même si elle n’atteint pas les parents."], ["une sélection qui augmente un peu la moyenne, quelle que soit la hausse", "toute hausse prise pour une sélection efficace", "Tu as pris toute hausse pour une sélection efficace. Selon la règle de la leçon, un décalage petit devant σ ne compte pas."]] },
  { n: "fluctuation", ok: "une différence entre individus due au milieu seulement, qui ne s’hérite pas", ko: [["une différence entre individus qui se transmet à la moitié de la descendance", "l’acquis s’hérite", "Tu as cru que l’acquis s’hérite en partie. Une fluctuation est due au milieu : elle ne se transmet pas."], ["une différence entre deux lignées pures, due à leur génotype différent", "fluctuation prise pour une différence génétique", "Tu as confondu fluctuation et différence génétique. Deux lignées pures diffèrent par leur génotype ; une fluctuation vient du milieu, au sein d’une même lignée."]] },
];
const ex7 = {
  id: "partie-1", titre: "Partie I : restitution des connaissances", niveau: 1,
  capacites: CAP(1, 4),
  erreurs: ["nombre de valeurs pris pour la nature", "arrondi pris pour la nature", "dénombrable pris pour continue", "lignée pure prise pour des individus identiques", "lignée pure prise pour un lot sélectionné", "homogène pris pour identique", "toute variation prise pour un mélange", "deux sommets lus comme un grand écart-type", "descendants pris pour les parents choisis", "toute hausse prise pour une sélection efficace", "l’acquis s’hérite", "fluctuation prise pour une différence génétique"],
  gen(h) {
    const N = h.pick(NOTIONS), forme = h.pick(["definir", "vf", "qcm"]), bar = h.pick(["0,5 pt", "0,25 pt", "0,75 pt"]);
    const bas = (t) => t.charAt(0).toLowerCase() + t.slice(1);
    const corr = [{ t: `« La ${N.n} » désigne ${N.ok}.` }];
    if (forme === "definir") {
      return { enonce: `<p>Dans le style de la Partie I du bac, forme « définir » (${bar}, barème indicatif).</p>`, questions: [qcm(h, `Choisis la définition de « ${N.n} ».`, nmal(N.ok), N.ko.map(([t, e, fb]) => KO(nmal(t), fb, e)), N.n)], correction: corr };
    }
    if (forme === "qcm") {
      return { enonce: `<p>Dans le style de la Partie I du bac, forme QCM (${bar}, barème indicatif).</p>`, questions: [qcm(h, `Choisis la proposition exacte. « La ${N.n} » désigne :`, bas(N.ok), N.ko.map(([t, e, fb]) => KO(bas(t), fb, e)), N.n)], correction: corr };
    }
    const vrai = h.pick([true, false]), i = h.int(0, 1), faux = N.ko[i], autre = N.ko[1 - i];
    const dit = (d) => `la notion désigne ${bas(d)}`;
    const bonne = vrai ? `vrai : ${dit(N.ok)}` : `faux : ${dit(N.ok)}`;
    const leurres = vrai
      ? N.ko.map(([t, e, fb]) => KO(`faux : ${dit(t)}`, fb, e))
      : [KO(`vrai : ${dit(faux[0])}`, faux[2], faux[1]), KO(`faux : ${dit(autre[0])}`, autre[2], autre[1])];
    return {
      enonce: `<p>Dans le style de la Partie I du bac, forme « vrai ou faux » (${bar}, barème indicatif). Proposition : « La ${N.n} désigne ${bas(vrai ? N.ok : faux[0])}. »</p>`,
      questions: [qcm(h, "Cette proposition est-elle vraie ou fausse, et pourquoi ?", bonne, leurres, N.n)],
      correction: [...corr, { t: vrai ? "La proposition est vraie : elle reprend la définition." : "La proposition est fausse : elle donne une idée voisine, pas la définition." }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7];
