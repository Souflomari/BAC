// @ts-nocheck
/**
 * Les 8 gabarits d'exercices de la leçon « L'oscillateur élastique » (plan : docs/refonte/specs/oscillateur-elastique.md §7).
 * Chaque réponse est calculée par le code ; un piège à moins de deux tolérances de la réponse, ou d'un autre piège, est
 * rejeté. Tolérance : 2 % pour un calcul depuis des valeurs imprimées, 12 % pour ce qui se lit sur une figure (elle porte un
 * quadrillage et les points utiles tombent sur des nœuds) et pour ce qui se calcule depuis cette lecture.
 *
 * Capacités : 1.4.4.x en SM et PC, 1.4.3.x en SVT (1.4.4.x y désigne l'énergie) : chaque gabarit porte les trois.
 */
import { frTex } from "./nombre.js";

const TOL = { rel: 0.02 }, LU = { rel: 0.12 };
const PI = Math.PI;
const capa = (...n) => n.flatMap((k) => [`pc-sm 1.4.4.${k}`, `pc-pc 1.4.4.${k}`, `pc-svt 1.4.3.${k > 12 ? k - 16 : k}`]);
const periode = (m, K) => 2 * PI * Math.sqrt(m / K);

const u = (s) => `\\ \\mathrm{${s}}`;
const NM = u("N\\cdot m^{-1}");
/** c chiffres significatifs, en écriture ordinaire */
const nb = (x, c = 3) => frTex(x, Math.max(0, c - 1 - Math.floor(Math.log10(Math.abs(x) || 1))));
const ent = (x) => frTex(x, 0);
const net = (x) => String(+x.toFixed(4)).replace(".", ",");      // 0,25 ; 2 : un nombre rond, pour une figure
const netT = (x) => net(x).replace(",", "{,}");

function pieges(rep, tol, liste) {
  const seuil = Math.abs(rep) * tol.rel, garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v) || Math.abs(p.v - rep) <= 2 * seuil) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= 2 * tol.rel * Math.abs(q.v))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) { let t = f(); for (let i = 0; i < 800 && !ok(t); i++) t = f(); return t; }
const qcm = (h, q, ok, faux, sujet) => ({ type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map(([t, fb, erreur]) => ({ t, fb, erreur }))]) });
const nombre = (q, reponse, tol, unite, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, unite, indice, pieges: pieges(reponse, tol, pg.map(([v, fb, erreur]) => ({ v, fb, erreur }))), sujet });

/* ---------- les figures ---------- */
const ENC = "var(--color-text-primary)", GRIS = "var(--color-text-secondary)", ACC = "var(--color-signal)";
const ln = (x1, y1, x2, y2, c = ENC, w = 2.5, plus = "") => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}"${plus}/>`;
const txt = (x, y, s, a = "middle", c = ENC, t = 18) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" font-size="${t}" fill="${c}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const svg = (W, H, alt, g) => `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${alt}" style="max-width:${W}px;display:block;margin:8px 0">${g}</svg>`;
function fl(x1, y1, x2, y2, c = ENC, w = 3) {
  const l = Math.hypot(x2 - x1, y2 - y1), a = (x2 - x1) / l, b = (y2 - y1) / l, X = x2 - a * 12, Y = y2 - b * 12;
  return `${ln(x1, y1, X, Y, c, w)}<path d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${(X - b * 5).toFixed(1)} ${(Y + a * 5).toFixed(1)}L${(X + b * 5).toFixed(1)} ${(Y - a * 5).toFixed(1)}Z" fill="${c}"/>`;
}
/**
 * une courbe sur quadrillage : nt carreaux de dt en largeur, nv carreaux de dv de chaque côté de zéro ;
 * `nomV` : le nom de l'axe vertical ; un nombre tous les deux carreaux
 */
function figCourbe({ fn, dt, nt, dv, nv, nomV, alt, crete }) {
  const x0 = 58, k = 286 / nt, W = 400, kv = Math.min(30, 100 / nv), yc = 38 + nv * kv, H = yc + nv * kv + 26;
  const X = (t) => x0 + (t / dt) * k, Y = (v) => yc - (v / dv) * kv; let g = "";
  for (let i = 1; i <= nt; i++) g += ln(x0 + i * k, yc - nv * kv, x0 + i * k, yc + nv * kv, GRIS, 0.9, ' stroke-opacity="0.5"');
  for (let j = -nv; j <= nv; j++) if (j) g += ln(x0, yc - j * kv, x0 + nt * k, yc - j * kv, GRIS, 0.9, ' stroke-opacity="0.5"');
  g += fl(x0, yc + nv * kv, x0, 14, ENC, 2) + fl(x0, yc, 357, yc, ENC, 2);
  for (let j = -nv; j <= nv; j++) if (j % 2 === 0) g += txt(x0 - 8, yc - j * kv + 6, (j < 0 ? "−" : "") + net(Math.abs(j) * dv), "end", GRIS, 16);
  for (let i = 2; i < nt; i += 2) g += txt(x0 + i * k, yc + nv * kv + 19, net(i * dt), "middle", GRIS, 16);
  g += txt(x0 + 12, 24, nomV, "start") + txt(361, yc + 6, `${it("t")} (s)`, "start");
  let d = ""; const n = 300, tm = nt * dt;
  for (let i = 0; i <= n; i++) { const t = (tm * i) / n; d += `${i ? "L" : "M"}${X(t).toFixed(1)} ${Y(fn(t)).toFixed(1)}`; }
  g += `<path d="${d}" fill="none" stroke="${ENC}" stroke-width="3" stroke-linejoin="round"/>`;
  if (crete) g += `<circle cx="${X(crete[0]).toFixed(1)}" cy="${Y(crete[1]).toFixed(1)}" r="6" fill="${ACC}"/>${txt(X(crete[0]), Y(crete[1]) + (crete[1] > 0 ? -11 : 21), "M", "middle", ACC, 20)}`;
  return svg(W, Math.round(H), alt, g);
}
/** le montage : mur, ressort, solide écarté ; s = 1 : l'axe va vers la droite */
function figMontage(s, cote) {
  const y = 70, xs = cote > 0 ? 268 : 178, xo = 223; let g = ln(20, 24, 20, 96, ENC, 4) + ln(20, 96, 384, 96, ENC, 2.5), d = `M20 ${y}h14`;
  const N = 9, pas = (xs - 28 - 34 - 12) / N; for (let i = 0; i < N; i++) d += `l${(pas * 0.25).toFixed(1)} -14l${(pas * 0.5).toFixed(1)} 28l${(pas * 0.25).toFixed(1)} -14`;
  g += `<path d="${d}H${xs - 28}" fill="none" stroke="${ENC}" stroke-width="2.2" stroke-linejoin="round"/><rect x="${xs - 28}" y="44" width="56" height="52" fill="none" stroke="${ENC}" stroke-width="3"/><circle cx="${xs}" cy="${y}" r="4" fill="${ENC}"/>${txt(xs + 10, y - 6, "G", "start")}`;
  g += (s > 0 ? fl(120, 130, 384, 130, GRIS, 2) : fl(384, 130, 70, 130, GRIS, 2)) + ln(xo, 122, xo, 138, ENC, 2.5) + txt(xo, 158, "O") + txt(s > 0 ? 376 : 80, 156, it("x"));
  return svg(400, 166, `Un solide accroché à un ressort horizontal fixé à gauche. Le solide est à ${cote > 0 ? "droite" : "gauche"} de O. L’axe x est orienté vers la ${s > 0 ? "droite" : "gauche"}`, g);
}
/** l'amplitude en fonction de la période de l'excitateur : deux courbes sans nom, P et Q */
function figResonance(inv) {
  const x0 = 40, yb = 190, X = (t) => x0 + t * 110, amp = (t, z) => { if (t < 0.02) return 0; const r = 1 / t; return 1 / Math.sqrt((1 - r * r) ** 2 + (2 * z * r) ** 2); };
  const tr = (z, w, da) => { let d = ""; for (let i = 0; i <= 260; i++) { const t = (3.1 * i) / 260; d += `${i ? "L" : "M"}${X(t).toFixed(1)} ${(yb - amp(t, z) * 30).toFixed(1)}`; } return `<path d="${d}" fill="none" stroke="${ENC}" stroke-width="${w}"${da ? ' stroke-dasharray="9 6"' : ""}/>`; };
  const g = fl(x0, yb, x0, 12, ENC, 2) + fl(x0, yb, 394, yb, ENC, 2) + txt(x0 + 12, 24, "amplitude", "start") + txt(392, yb + 24, "période de l’excitateur", "end") + tr(0.11, 3.2) + tr(0.33, 3.2, 1) + txt(X(1.22), 80, inv ? "Q" : "P", "start", ENC, 20) + txt(X(0.94), 174, inv ? "P" : "Q", "start", ENC, 20);
  return svg(400, 222, `Deux courbes de résonance : ${inv ? "Q" : "P"}, en trait plein, haute et étroite ; ${inv ? "P" : "Q"}, en tirets, basse et large`, g);
}

const cell = "border:1px solid var(--color-border-soft);padding:5px 5px;text-align:center";
const tableau = (L) => `<table style="border-collapse:collapse;margin:8px 0;font-variant-numeric:tabular-nums"><tbody>${L.map((l) => `<tr>${l.map((c, i) => `<t${i ? "d" : "h"} style="${cell}${i ? "" : ";text-align:left"}">${c}</t${i ? "d" : "h"}>`).join("")}</tr>`).join("")}</tbody></table>`;
/** une donnée chiffrée de l'énoncé ne se coupe pas en fin de ligne */
const insecable = (s) => s.replace(/\$([^$]+)\$/g, (_, f) => "${" + f + "}$");
const PROPRE = "Les frottements sont négligeables.";

/* Une courbe qui se lit : la période fait n carreaux ; n est pair, et multiple de 6 quand φ = ±π/3 (la crête reste sur un nœud) */
const PHI = [
  { v: 0, t: "0", c: 1, s: 0 }, { v: PI, t: "\\pi", c: -1, s: 0 },
  { v: PI / 2, t: "\\dfrac{\\pi}{2}", c: 0, s: 1 }, { v: -PI / 2, t: "-\\dfrac{\\pi}{2}", c: 0, s: -1 },
  { v: PI / 3, t: "\\dfrac{\\pi}{3}", c: 0.5, s: 1 }, { v: -PI / 3, t: "-\\dfrac{\\pi}{3}", c: 0.5, s: -1 },
];
const phiT = (p) => `$\\varphi=${p.t}$`;
function courbeTiree(h, p, Vs, pas = [0.05, 0.1, 0.2, 0.25, 0.5]) {
  return tire(() => {
    const n = Math.abs(p.c) === 0.5 ? 6 : 4, dt = h.pick(pas);
    return { n, dt, T: n * dt, nt: n === 6 ? 12 : h.pick([8, 10]), ...Vs(n * dt) };
  }, (s) => s.T >= 0.2 && s.T <= 3 && s.ok);
}

const GABARITS = [
  /* 1 : la période propre, dans les trois sens */
  {
    id: "oe-periode",
    titre: "Période, raideur, masse",
    niveau: 1,
    capacites: capa(11),
    erreurs: ["fraction retournée", "2π oublié", "racine oubliée", "grammes non convertis", "fréquence et période confondues", "durée totale prise pour T₀", "carrés oubliés", "facteur du mauvais côté"],
    gen(h) {
      const forme = h.pick(["T", "K", "m"]);
      const intro = "<p>Un solide de masse $m$ est accroché à un ressort horizontal de raideur $K$. " + PROPRE + "</p>";
      if (forme === "T") {
        const t = tire(() => { const m = 10 * h.int(5, 80), K = h.int(5, 60); return { m, K, T: periode(m / 1000, K) }; }, (s) => s.T >= 0.2 && Math.abs(s.T - 1) > 0.08);
        return {
          enonce: `${intro}<p>On donne $m=${t.m}${u("g")}$ et $K=${t.K}${NM}$.</p>`,
          questions: [
            nombre("Calculer la période propre $T_0$.", t.T, TOL, "s", "$T_0=2\\pi\\sqrt{\\dfrac{m}{K}}$ : dans quelle unité faut-il mettre $m$ ?", [
              [2 * PI * Math.sqrt((1000 * t.K) / t.m), "Tu as retourné la fraction : c’est $m$ qui est au-dessus.", "fraction retournée"],
              [t.T / (2 * PI), "Tu as oublié le facteur $2\\pi$ devant la racine.", "2π oublié"],
              [periode(t.m, t.K), "Tu as laissé la masse en grammes : il faut des kilogrammes.", "grammes non convertis"],
              [(2 * PI * t.m) / 1000 / t.K, "Tu as oublié la racine carrée.", "racine oubliée"]], "T₀ = 2π√(m/K)"),
            nombre("Calculer la fréquence propre $f_0$.", 1 / t.T, TOL, "Hz", "Une fréquence, c’est un nombre d’oscillations par seconde.", [
              [t.T, "C’est la période. La fréquence est son inverse.", "fréquence et période confondues"],
              [Math.sqrt((1000 * t.K) / t.m), "Tu as oublié le facteur $2\\pi$ de la période.", "2π oublié"]], "f₀ = 1/T₀"),
          ],
          correction: [
            { tex: `T_0=2\\pi\\sqrt{\\dfrac{m}{K}}=2\\pi\\sqrt{\\dfrac{${netT(t.m / 1000)}}{${t.K}}}=${nb(t.T)}${u("s")}`, r: "la masse en kilogrammes" },
            { tex: `f_0=\\dfrac{1}{T_0}=${nb(1 / t.T)}${u("Hz")}` },
          ],
        };
      }
      const t = tire(() => {
        const n = h.pick([10, 20]), m = 10 * h.int(5, 80), K = h.int(5, 60), dt = +(n * periode(m / 1000, K)).toFixed(1);
        return { n, m, K, dt, T: dt / n };
      }, (s) => s.T >= 0.25 && Math.abs(s.T - 1) > 0.08);
      const debut = nombre("Calculer la période propre $T_0$.", t.T, TOL, "s", "Combien d’oscillations as-tu dans la durée mesurée ?", [
        [t.dt, "C’est la durée de toutes les oscillations. Il en faut une seule.", "durée totale prise pour T₀"],
        [t.n / t.dt, "Tu as calculé des oscillations par seconde : c’est la fréquence.", "fréquence et période confondues"]], "T₀ à partir de plusieurs oscillations");
      const corT = { tex: `T_0=\\dfrac{${nb(t.dt, 3)}}{${t.n}}=${nb(t.T)}${u("s")}`, r: "la durée d’une seule oscillation" };
      if (forme === "K") {
        const m = t.m / 1000, K = (4 * PI * PI * m) / t.T ** 2;
        return {
          enonce: `${intro}<p>La masse est $m=${t.m}${u("g")}$. On chronomètre $${t.n}$ oscillations : elles durent $${nb(t.dt, 3)}${u("s")}$.</p>`,
          questions: [debut, nombre("En déduire la raideur $K$.", K, { rel: 0.045 }, "N·m⁻¹", "Élève $T_0=2\\pi\\sqrt{\\dfrac{m}{K}}$ au carré avant d’isoler $K$.", [
            [(2 * PI * m) / t.T, "Tu as oublié les carrés : $T_0$ et $2\\pi$ sont au carré quand on sort $K$ de la racine.", "carrés oubliés"],
            [1000 * K, "Tu as laissé la masse en grammes.", "grammes non convertis"],
            [m / t.T ** 2, "Tu as oublié le facteur $4\\pi^2$.", "2π oublié"],
            [t.T ** 2 / (4 * PI * PI * m), "Tu as trouvé l’inverse de $K$.", "facteur du mauvais côté"]], "K = 4π²·m/T₀²")],
          correction: [corT, { tex: `T_0^2=4\\pi^2\\,\\dfrac{m}{K}\\ \\Rightarrow\\ K=\\dfrac{4\\pi^2\\,m}{T_0^2}=${nb(K)}${NM}`, r: "$m$ en kilogrammes ; calcul fait avec la valeur non arrondie de $T_0$" }],
        };
      }
      const M = (t.K * t.T ** 2) / (4 * PI * PI);
      return {
        enonce: `${intro}<p>La raideur est $K=${t.K}${NM}$. On chronomètre $${t.n}$ oscillations : elles durent $${nb(t.dt, 3)}${u("s")}$.</p>`,
        questions: [debut, nombre("En déduire la masse $m$, en grammes.", 1000 * M, { rel: 0.045 }, "g", "Élève $T_0=2\\pi\\sqrt{\\dfrac{m}{K}}$ au carré avant d’isoler $m$.", [
          [M, "C’est la masse en kilogrammes. On la demande en grammes.", "grammes non convertis"],
          [(1000 * t.K * t.T) / (2 * PI), "Tu as oublié les carrés : $T_0$ et $2\\pi$ sont au carré quand on sort $m$ de la racine.", "carrés oubliés"],
          [1000 * t.K * t.T ** 2, "Tu as oublié de diviser par $4\\pi^2$.", "2π oublié"]], "m = K·T₀²/(4π²)")],
        correction: [corT, { tex: `T_0^2=4\\pi^2\\,\\dfrac{m}{K}\\ \\Rightarrow\\ m=\\dfrac{K\\,T_0^2}{4\\pi^2}=${nb(M)}${u("kg")}=${ent(1000 * M)}${u("g")}`, r: "calcul fait avec la valeur non arrondie de $T_0$" }],
      };
    },
  },

  /* 2 : ce qui change la période */
  {
    id: "oe-facteur",
    titre: "Changer un réglage",
    niveau: 1,
    capacites: capa(11),
    erreurs: ["racine oubliée", "plus raide, plus lent", "la masse sans effet", "la raideur sans effet", "la période suit l’amplitude", "plus d’écart, période plus courte", "sens inversé"],
    gen(h) {
      const g = h.pick(["m", "K"]), k = h.pick([4, 9, 16]), r = Math.sqrt(k), kx = h.pick([2, 3]), haut = h.pick([true, false]), enM = g === "m";
      const x = (n) => `multipliée par ${n}`, d = (n) => `divisée par ${n}`;
      const change = `${enM ? "la masse" : "la raideur"} est ${haut ? x(k) : d(k)}`, monte = enM === haut;
      const nom = enM ? "$m$" : "$K$";
      const g2 = enM ? "K" : "m", v = h.pick([2, 3]), ralentir = h.pick([true, false]);   // T₀ × v ou ÷ v, en jouant sur l'autre réglage
      const f1 = h.pick([r, k]), f2 = h.pick([v, v * v]);                      // le leurre de sens : tantôt avec la racine, tantôt sans
      const up2 = (g2 === "m") === ralentir;
      return {
        enonce: `<p>Un solide accroché à un ressort horizontal oscille avec la période propre $T_0$. ${PROPRE}</p><p>On change un seul réglage à la fois.</p>`,
        questions: [
          qcm(h, `Si ${change}, la période est…`, monte ? x(r) : d(r), [
            [monte ? x(k) : d(k), `${nom} est sous une racine carrée : $\\sqrt{${k}}=${r}$.`, "racine oubliée"],
            [monte ? d(f1) : x(f1), enM ? "Tu as inversé le sens. Un solide plus lourd est plus lent à ramener." : "Tu as inversé le sens. Un ressort plus raide ramène le solide plus vite.", enM ? "sens inversé" : "plus raide, plus lent"]], enM ? "l’effet de la masse" : "l’effet de la raideur"),
          qcm(h, `Si l’amplitude est ${kx === 2 ? "doublée" : "triplée"}, la période est…`, "inchangée", [
            [`plus longue`, "Le solide a plus de chemin à faire, mais il va aussi plus vite. $X_m$ n’est pas dans la formule de $T_0$.", "la période suit l’amplitude"],
            [`plus courte`, "La force est plus grande, mais le chemin aussi. $X_m$ n’est pas dans la formule de $T_0$.", "plus d’écart, période plus courte"]], "l’amplitude ne compte pas"),
          qcm(h, `On veut une période ${ralentir ? `${v} fois plus longue` : `${v} fois plus courte`}, en ne changeant que ${g2 === "m" ? "la masse" : "la raideur"}. Il faut la…`, up2 ? `multiplier par ${v * v}` : `diviser par ${v * v}`, [
            [up2 ? `multiplier par ${v}` : `diviser par ${v}`, `La racine carrée d’un facteur ${v} ne donne pas ${v}. Quel nombre a pour racine ${v} ?`, "racine oubliée"],
            [up2 ? `diviser par ${f2}` : `multiplier par ${f2}`, "Tu vas dans le mauvais sens. Relis $T_0=2\\pi\\sqrt{\\dfrac{m}{K}}$.", g2 === "K" ? "plus raide, plus lent" : "sens inversé"]], "choisir un réglage"),
        ],
        correction: [
          { tex: "T_0=2\\pi\\sqrt{\\dfrac{m}{K}}", r: "$m$ en haut, $K$ en bas, tous deux sous la racine ; $X_m$ n’y est pas" },
          { t: `${enM ? "La masse" : "La raideur"} change d’un facteur ${k}, donc la période change d’un facteur $\\sqrt{${k}}=${r}$. Elle est ${monte ? x(r) : d(r)}.` },
          { t: "Changer l’amplitude ne change pas la période." },
          { t: `Pour un facteur ${v} sur $T_0$, il faut un facteur $${v}^2=${v * v}$ sous la racine : on ${up2 ? "multiplie" : "divise"} ${g2 === "m" ? "la masse" : "la raideur"} par ${v * v}.` },
        ],
      };
    },
  },

  /* 3 : lire x(t) */
  {
    id: "oe-lire-x",
    titre: "Une courbe de position",
    niveau: 2,
    capacites: capa(6, 9),
    erreurs: ["crête à creux pris pour Xₘ", "demi-période prise pour T₀", "φ sans le sens du départ", "cosinus mal lu", "cm non convertis", "2π oublié dans la vitesse", "carré de trop"],
    gen(h) {
      const p = h.pick(PHI), X = h.pick([2, 4, 6]);
      const c = courbeTiree(h, p, () => ({ ok: true }));
      const V = (2 * PI * X) / 100 / c.T, fn = (t) => X * Math.cos((2 * PI * t) / c.T + p.v);
      const sg = h.pick([p.s, -p.s]);
      const autres = p.s !== 0
        ? [[PHI.find((q) => q.c === p.c && q.s === -p.s), "Le cosinus est bon, mais regarde le sens du départ : la courbe monte-t-elle ou descend-elle à $t=0$ ?", "φ sans le sens du départ"], [PHI.find((q) => q.s === sg && q.c !== p.c), `À $t=0$, $\\cos\\varphi=\\dfrac{x(0)}{X_m}$. Lis d’abord $x(0)$ sur la courbe.`, "cosinus mal lu"]]
        : [[PHI.find((q) => q.s === 0 && q.c !== p.c), "À $t=0$, le solide est à une extrémité. Laquelle ? Le signe de $x(0)$ est celui de $\\cos\\varphi$.", "cosinus mal lu"], [PHI[2], "Avec cet angle, le solide partirait de O. Lis $x(0)$ sur la courbe.", "cosinus mal lu"]];
      return {
        enonce: `<p>La figure donne la position $x$ d’un solide accroché à un ressort horizontal. Son équation s’écrit $x(t)=X_m\\cos\\left(\\dfrac{2\\pi}{T_0}t+\\varphi\\right)$, avec $-\\pi\\lt\\varphi\\le\\pi$.</p>`,
        figure: figCourbe({ fn, dt: c.dt, nt: c.nt, dv: 1, nv: X + 1, nomV: `${it("x")} (cm)`, alt: `Courbe sinusoïdale x(t) sur quadrillage : un carreau vaut 1 cm en hauteur et ${net(c.dt)} s en largeur` }),
        questions: [
          nombre("Lire l’amplitude $X_m$.", X, LU, "cm", "Mesure depuis l’axe, pas depuis un creux.", [[2 * X, "Tu as mesuré d’un creux à une crête. L’amplitude part de l’axe.", "crête à creux pris pour Xₘ"]], "lire Xₘ"),
          nombre("Lire la période propre $T_0$.", c.T, LU, "s", "Cherche deux crêtes qui se suivent, ou deux creux.", [[c.T / 2, "C’est la moitié d’une oscillation : entre deux passages par zéro qui se suivent, le solide n’a fait qu’un demi-aller-retour.", "demi-période prise pour T₀"]], "lire T₀"),
          qcm(h, "La phase à l’origine est…", phiT(p), autres.map(([q, fb, e]) => [phiT(q), fb, e]), "φ : la position et le sens du départ"),
          nombre("Calculer la plus grande valeur de la vitesse, en $\\mathrm{m\\cdot s^{-1}}$.", V, LU, "m·s⁻¹", "Dérive $x(t)$ : quel facteur est devant le sinus ?", [
            [100 * V, "Tu as laissé l’amplitude en centimètres.", "cm non convertis"],
            [X / 100 / c.T, "Tu as oublié le facteur $2\\pi$.", "2π oublié dans la vitesse"],
            [(2 * PI) ** 2 * X / 100 / c.T ** 2, "C’est la plus grande accélération : une seule dérivation suffit.", "carré de trop"]], "V_max = 2πXₘ/T₀"),
        ],
        correction: [
          { t: `De l’axe à une crête, on compte ${X} carreaux de 1\u00a0cm : $X_m=${X}${u("cm")}$.` },
          { t: `Une oscillation couvre ${c.n} carreaux de ${net(c.dt)}\u00a0s : $T_0=${netT(c.T)}${u("s")}$.` },
          { t: `À $t=0$, $\\cos\\varphi=\\dfrac{x(0)}{X_m}=${netT(p.c)}$${p.s ? ` et la courbe ${p.s > 0 ? "descend : $\\sin\\varphi>0$" : "monte : $\\sin\\varphi<0$"}` : ""}. Donc ${phiT(p)}.` },
          { tex: `V_{max}=\\dfrac{2\\pi X_m}{T_0}=${nb(V, 2)}${u("m\\cdot s^{-1}")}`, r: "$X_m$ en mètres" },
        ],
      };
    },
  },

  /* 4 : l'équation différentielle, ligne par ligne */
  {
    id: "oe-ed",
    titre: "De la deuxième loi à la période",
    niveau: 2,
    capacites: capa(7, 5, 10),
    erreurs: ["P⃗ ou R⃗ gardé sur l’axe", "signe de la force de rappel", "x confondu avec Xₘ", "cm non convertis", "signe perdu dans l’équation", "m et K permutés", "carré oublié", "facteur 2π mal placé"],
    gen(h) {
      const s = h.pick([1, -1]), cote = h.pick([1, -1]), K = h.int(5, 40), e = h.int(2, 9), X = s * cote * e, F = (-K * X) / 100;
      const k = h.pick(["K", "k"]), m = h.pick(["m", "M"]), ou = cote > 0 ? "droite" : "gauche";
      const forces = h.pick([["$\\vec P$ et $\\vec F$", "Le poids est vertical, l’axe est horizontal : sa projection est nulle."], ["$\\vec R$ et $\\vec F$", "Sans frottement, $\\vec R$ est verticale : sa projection sur l’axe est nulle."]]);
      // deux jeux de leurres : la bonne option n'est pas toujours celle qui ressemble le plus aux deux autres
      const signe = "Avec ce signe, le solide s’éloignerait de O sans jamais revenir.", perm = `C’est $${m}$ qui multiplie $\\ddot x$ : on divise tout par $${m}$.`;
      const ED = h.pick([
        [[`$\\ddot x-\\dfrac{${k}}{${m}}\\,x=0$`, signe, "signe perdu dans l’équation"], [`$\\ddot x+\\dfrac{${k}}{${m}}\\,X_m=0$`, "La force dépend de la position à chaque instant, pas de l’écart maximal.", "x confondu avec Xₘ"]],
        [[`$\\ddot x+\\dfrac{${m}}{${k}}\\,x=0$`, perm, "m et K permutés"], [`$\\ddot x-\\dfrac{${m}}{${k}}\\,x=0$`, `Le signe et la fraction sont à revoir. ${perm}`, "m et K permutés"]],
      ]);
      const carre = "On dérive deux fois : le facteur $\\dfrac{2\\pi}{T_0}$ est au carré, donc $2\\pi$ aussi.", lourd = `Un solide plus lourd oscille plus lentement : où doit être $${m}$ ?`;
      const FT = h.pick([
        [[`$T_0^2=\\dfrac{2\\pi\\,${m}}{${k}}$`, carre, "carré oublié"], [`$T_0^2=\\dfrac{${m}}{4\\pi^2\\,${k}}$`, "Le facteur $4\\pi^2$ est du mauvais côté. Reprends la ligne et multiplie par $T_0^2$.", "facteur 2π mal placé"]],
        [[`$T_0^2=\\dfrac{2\\pi\\,${k}}{${m}}$`, `Deux points à revoir. ${lourd} Et le facteur $\\dfrac{2\\pi}{T_0}$ est au carré.`, "m et K permutés"], [`$T_0^2=\\dfrac{4\\pi^2\\,${k}}{${m}}$`, lourd, "m et K permutés"]],
      ]);
      return {
        enonce: `<p>Un solide de masse $${m}$ est accroché à un ressort horizontal de raideur $${k}$. Il subit son poids $\\vec P$, la réaction $\\vec R$ du support et la force $\\vec F$ du ressort. ${PROPRE} Le référentiel terrestre est supposé galiléen.</p><p>O est la position d’équilibre. <b>Attention au sens de l’axe</b> : il va vers la ${s > 0 ? "droite" : "gauche"}.</p>`,
        figure: figMontage(s, cote),
        questions: [
          qcm(h, "Sur l’axe $x$, la projection n’est pas nulle pour…", "$\\vec F$ seulement", [[forces[0], forces[1], "P⃗ ou R⃗ gardé sur l’axe"], ["les trois forces", "$\\vec P$ et $\\vec R$ sont verticales : elles ne se projettent pas sur l’axe.", "P⃗ ou R⃗ gardé sur l’axe"]], "les forces le long de l’axe"),
          nombre(`Le solide est à $${e}${u("cm")}$ de O, vers la ${ou}. On prend $${k}=${K}${NM}$. Calculer la projection $F_x$, avec son signe.`, F, TOL, "N", "La force va toujours vers O. Compare son sens à celui de l’axe.", [
            [-F, "La valeur est bonne, pas le signe. La force pointe vers O : est-ce dans le sens de l’axe ?", "signe de la force de rappel"],
            [100 * F, "Tu as laissé l’écart en centimètres.", "cm non convertis"],
            [-100 * F, "Tu as laissé l’écart en centimètres, et le signe est à revoir.", "cm non convertis"]], "Fₓ = −K·x, avec son signe"),
          qcm(h, "L’équation différentielle du mouvement est…", `$\\ddot x+\\dfrac{${k}}{${m}}\\,x=0$`, ED, "l’équation différentielle"),
          qcm(h, "On remplace $x$ par $X_m\\cos\\left(\\dfrac{2\\pi}{T_0}t+\\varphi\\right)$ dans l’équation. On trouve…", `$T_0^2=\\dfrac{4\\pi^2\\,${m}}{${k}}$`, FT, "l’expression de T₀"),
        ],
        correction: [
          { tex: `\\vec P+\\vec R+\\vec F=${m}\\,\\vec a_G`, r: "système : le solide ; $\\vec P$ et $\\vec R$ sont verticales, leur projection sur l’axe est nulle" },
          { tex: `F_x=-${k}\\,x=${nb(F, 3)}${u("N")}`, r: `ici $x=${X}${u("cm")}$, car l’axe va vers la ${s > 0 ? "droite" : "gauche"}` },
          { tex: `-${k}\\,x=${m}\\,\\ddot x\\ \\Rightarrow\\ \\ddot x+\\dfrac{${k}}{${m}}\\,x=0`, r: "le sens de l’axe ne change pas l’équation" },
          { tex: `\\ddot x=-\\left(\\dfrac{2\\pi}{T_0}\\right)^2x\\ \\Rightarrow\\ \\left(\\dfrac{2\\pi}{T_0}\\right)^2=\\dfrac{${k}}{${m}}`, r: "on dérive le cosinus deux fois" },
          { tex: `T_0=2\\pi\\sqrt{\\dfrac{${m}}{${k}}}` },
        ],
      };
    },
  },

  /* 5 : lire v(t) ou ẍ(t) */
  {
    id: "oe-lire-va",
    titre: "Une autre courbe",
    niveau: 3,
    capacites: capa(6, 8, 11),
    erreurs: ["demi-période prise pour T₀", "hauteur de la courbe prise pour Xₘ", "facteur du mauvais côté", "un seul facteur 2π/T₀", "2π oublié", "grammes non convertis", "carrés oubliés", "vitesse mal reliée à la position", "accélération du signe de x", "accélération maximale placée en O", "mètres au lieu de centimètres"],
    gen(h) {
      const acc = h.pick([true, false]), m = 50 * h.int(2, 12);
      const p = h.pick(PHI.filter((q) => Math.abs(q.c) !== 0.5));
      const c = courbeTiree(h, p, (T) => {
        const nv = h.int(2, 4), dv = acc ? h.pick([0.1, 0.2, 0.5, 1]) : h.pick([0.05, 0.1, 0.2]), A = nv * dv, w = (2 * PI) / T, X = A / (acc ? w * w : w);
        return { nv, dv, A, X, K: (m / 1000) * w * w, ok: X >= 0.01 && X <= 0.1 && (m / 1000) * w * w >= 2 && (m / 1000) * w * w <= 120 };
      }, [0.1, 0.15, 0.4, 0.5]);                                        // T₀ loin de 1 s : « 2π oublié » se distingue de « hauteur lue »
      const w = (2 * PI) / c.T, fn = acc ? (t) => -c.A * Math.cos(w * t + p.v) : (t) => -c.A * Math.sin(w * t + p.v);
      const nom = acc ? `${it("ẍ")} (m·s⁻²)` : `${it("v")}ₓ (m·s⁻¹)`;
      const haut = h.pick([1, -1]);                                   // M : une crête (1) ou un creux (−1) de la courbe
      let tM = 0; for (let i = 0; i <= 40; i++) { const t = (i * c.T) / 40; if (Math.abs(fn(t) - haut * c.A) < 1e-9 && t > 0.05 * c.T) { tM = t; break; } }
      const lieu = acc ? (haut > 0 ? "à gauche, à l’écart maximal" : "à droite, à l’écart maximal") : `en O, et il va vers la ${haut > 0 ? "droite" : "gauche"}`;
      const pos = acc
        ? [["à gauche, à l’écart maximal", "à droite, à l’écart maximal"].filter((t) => t !== lieu).map((t) => [t, "$\\ddot x=-\\dfrac{K}{m}x$ : l’accélération est du signe opposé à $x$.", "accélération du signe de x"])[0], ["en O, là où il va le plus vite", "En O, $x=0$ : l’accélération est nulle, elle n’est pas à son maximum.", "accélération maximale placée en O"]]
        : [[`en O, et il va vers la ${haut > 0 ? "gauche" : "droite"}`, "Le signe de $v_x$ donne le sens : positif, vers la droite.", "vitesse mal reliée à la position"], [`à ${h.pick(["gauche", "droite"])}, à l’écart maximal`, "À une extrémité, le solide s’arrête : sa vitesse est nulle.", "vitesse mal reliée à la position"]];
      const Kc = (4 * PI * PI * m) / 1000 / c.T ** 2;
      return {
        enonce: `<p>Un solide de masse $m=${m}${u("g")}$ est accroché à un ressort horizontal. L’axe $x$ va vers la droite, O est la position d’équilibre. ${PROPRE}</p><p>La figure donne ${acc ? "son <b>accélération</b> $\\ddot x$" : "sa <b>vitesse</b> $v_x$"} au cours du temps. M est un point de cette courbe.</p>`,
        figure: figCourbe({ fn, dt: c.dt, nt: c.nt, dv: c.dv, nv: c.nv + 1, nomV: nom, crete: [tM, haut * c.A], alt: `Courbe sinusoïdale ${acc ? "de l’accélération" : "de la vitesse"} sur quadrillage : un carreau vaut ${net(c.dv)} ${acc ? "m·s⁻²" : "m·s⁻¹"} en hauteur et ${net(c.dt)} s en largeur. M est ${haut > 0 ? "un sommet" : "un creux"}` }),
        questions: [
          nombre("Lire la période propre $T_0$.", c.T, LU, "s", "Cherche deux passages par zéro dans le même sens.", [[c.T / 2, "C’est la moitié d’une oscillation.", "demi-période prise pour T₀"]], "lire T₀"),
          nombre("Calculer l’amplitude $X_m$, en centimètres.", 100 * c.X, LU, "cm", acc ? "$\\ddot x_{max}=\\left(\\dfrac{2\\pi}{T_0}\\right)^2X_m$ : isole $X_m$." : "$V_{max}=\\dfrac{2\\pi}{T_0}X_m$ : isole $X_m$.", [
            [100 * c.A, `Tu as lu la hauteur de la courbe comme une longueur. C’est une ${acc ? "accélération" : "vitesse"}.`, "hauteur de la courbe prise pour Xₘ"],
            [100 * c.A * (acc ? w * w : w), `Tu as multiplié par $\\dfrac{2\\pi}{T_0}$ au lieu de diviser.`, "facteur du mauvais côté"],
            ...(acc ? [[(100 * c.A) / w, "Tu as divisé une seule fois par $\\dfrac{2\\pi}{T_0}$. On a dérivé deux fois.", "un seul facteur 2π/T₀"]] : []),
            [100 * c.A * (acc ? c.T ** 2 : c.T), `Tu as oublié de diviser par $${acc ? "4\\pi^2" : "2\\pi"}$.`, "2π oublié"],
            [c.X, "C’est l’amplitude en mètres. On la demande en centimètres.", "mètres au lieu de centimètres"]], acc ? "Xₘ à partir de l’accélération" : "Xₘ à partir de la vitesse"),
          nombre("Calculer la raideur $K$ du ressort.", Kc, { rel: 0.24 }, "N·m⁻¹", "Élève $T_0=2\\pi\\sqrt{\\dfrac{m}{K}}$ au carré.", [
            [1000 * Kc, "Tu as laissé la masse en grammes.", "grammes non convertis"],
            [(2 * PI * m) / 1000 / c.T, "Tu as oublié les carrés.", "carrés oubliés"],
            [m / 1000 / c.T ** 2, "Tu as oublié le facteur $4\\pi^2$.", "2π oublié"]], "K = 4π²·m/T₀²"),
          qcm(h, "À l’instant du point M, le solide est…", lieu, pos, acc ? "relier l’accélération à la position" : "relier la vitesse à la position"),
        ],
        correction: [
          { t: `Une oscillation couvre ${c.n} carreaux de ${net(c.dt)}\u00a0s : $T_0=${netT(c.T)}${u("s")}$.` },
          acc ? { tex: `X_m=\\dfrac{\\ddot x_{max}\\,T_0^2}{4\\pi^2}=\\dfrac{${netT(c.A)}\\times${netT(c.T)}^2}{4\\pi^2}=${nb(c.X, 2)}${u("m")}=${nb(100 * c.X, 2)}${u("cm")}`, r: "deux dérivations : le facteur est au carré" } : { tex: `X_m=\\dfrac{V_{max}\\,T_0}{2\\pi}=\\dfrac{${netT(c.A)}\\times${netT(c.T)}}{2\\pi}=${nb(c.X, 2)}${u("m")}=${nb(100 * c.X, 2)}${u("cm")}`, r: "une dérivation : un seul facteur" },
          { tex: `K=\\dfrac{4\\pi^2\\,m}{T_0^2}=${nb(Kc)}${NM}`, r: "$m$ en kilogrammes" },
          { t: acc ? `En M, $\\ddot x$ est ${haut > 0 ? "positive et maximale" : "négative, à son extrême"}. Comme $\\ddot x=-\\dfrac{K}{m}x$, le solide est du côté opposé : ${lieu}.` : `En M, le solide va le plus vite : il passe en O. $v_x$ est ${haut > 0 ? "positive" : "négative"} : il va vers la ${haut > 0 ? "droite" : "gauche"}.` },
        ],
      };
    },
  },

  /* 6 : un tableau de mesures */
  {
    id: "oe-mesures",
    titre: "Exploiter des mesures",
    niveau: 2,
    capacites: capa(11),
    erreurs: ["durée totale prise pour T₀", "carrés oubliés", "période proportionnelle à la masse", "2π oublié", "grammes non convertis"],
    gen(h) {
      const t = tire(() => {
        const K = h.int(8, 30), ms = [100, 200, 300, 400], d = ms.map((m) => +(10 * periode(m / 1000, K) * (1 + h.int(-6, 6) / 1000)).toFixed(1)), i = h.int(1, 2), m2 = h.pick([600, 800, 900]);
        return { K, ms, d, i, m2, T: d[i] / 10 };
      }, (s) => s.T >= 0.35 && s.T <= 1.6 && Math.abs(s.T - 1) > 0.08);
      const m = t.ms[t.i] / 1000, K = (4 * PI * PI * m) / t.T ** 2, T2 = t.T * Math.sqrt(t.m2 / t.ms[t.i]);
      return {
        enonce: `<p>On accroche des solides de masses différentes au même ressort horizontal. À chaque fois, on chronomètre 10 oscillations. ${PROPRE}</p>${tableau([["$m$ (g)", ...t.ms.map(String)], ["durée de 10 oscillations (s)", ...t.d.map((x) => x.toFixed(1).replace(".", ","))]])}`,
        questions: [
          nombre(`Donner la période propre pour ${"${m=" + t.ms[t.i] + u("g") + "}$"}.`, t.T, TOL, "s", "Combien d’oscillations a-t-on chronométrées ?", [[t.d[t.i], "C’est la durée de 10 oscillations.", "durée totale prise pour T₀"]], "T₀ à partir de 10 oscillations"),
          nombre("Avec cette mesure, calculer la raideur $K$ du ressort.", K, { rel: 0.04 }, "N·m⁻¹", "Élève $T_0=2\\pi\\sqrt{\\dfrac{m}{K}}$ au carré, et mets $m$ en kilogrammes.", [
            [(2 * PI * m) / t.T, "Tu as oublié les carrés.", "carrés oubliés"],
            [1000 * K, "Tu as laissé la masse en grammes.", "grammes non convertis"],
            [m / t.T ** 2, "Tu as oublié le facteur $4\\pi^2$.", "2π oublié"]], "K = 4π²·m/T₀²"),
          nombre(`Prévoir la période propre pour une masse de $${t.m2}${u("g")}$.`, T2, { rel: 0.05 }, "s", "La période suit la racine carrée de la masse.", [[(t.T * t.m2) / t.ms[t.i], "La période n’est pas proportionnelle à la masse. Vérifie dans le tableau : de 100 à 400 g, la durée est-elle multipliée par 4 ?", "période proportionnelle à la masse"]], "T₀ suit la racine de m"),
        ],
        correction: [
          { tex: `T_0=\\dfrac{${t.d[t.i].toFixed(1).replace(".", "{,}")}}{10}=${netT(t.T)}${u("s")}`, r: "chronométrer 10 oscillations réduit l’erreur de mesure" },
          { tex: `K=\\dfrac{4\\pi^2\\,m}{T_0^2}=${nb(K)}${NM}`, r: "une autre colonne donne une valeur voisine : les mesures ne sont jamais parfaites" },
          { tex: `T_0'=2\\pi\\sqrt{\\dfrac{${netT(t.m2 / 1000)}}{${nb(K)}}}=${nb(T2)}${u("s")}`, r: "calcul fait avec la valeur non arrondie de $K$" },
        ],
      };
    },
  },

  /* 7 : un enregistrement amorti */
  {
    id: "oe-amorti",
    titre: "Un enregistrement",
    niveau: 2,
    capacites: capa(3, 4, 12),
    erreurs: ["demi-pseudo-période", "durée totale prise pour T", "régime apériodique mal reconnu", "le frottement oublié", "solide et fluide permutés", "la pseudo-période suit l’amplitude"],
    gen(h) {
      const solide = h.pick([true, false]), n = h.pick([2, 4]), dt = h.pick([0.1, 0.2, 0.25, 0.5]), T = n * dt;
      const X0 = 5, dec = 1, q = 0.6;                                  // crêtes : 5 ; 4 ; 3 ; 2 ou 5 ; 3 ; 1,8 ; 1,1
      const w = (2 * PI) / T;
      const fSol = (t) => { const k = Math.floor((2 * t) / T + 1e-9), c0 = dec / 4, A = X0 - 2 * c0 * k, s = k % 2 ? -1 : 1; return s * (c0 + (A - c0) * Math.cos(w * (t - (k * T) / 2))); };
      const fFlu = (t) => X0 * q ** (t / T) * Math.cos(w * t);
      const cr = solide ? [5, 4, 3, 2] : [5, 3, 1.8, 1.1], ordre = h.pick(["solide", "fluide"]);
      const nt = 3 * n + (n === 2 ? 1 : 0);
      return {
        enonce: `<p>On lâche un solide accroché à un ressort horizontal. On enregistre sa position. Les crêtes sont à ${cr.slice(0, 4).map((x) => net(x)).join(" ; ")} cm.</p>`,
        figure: figCourbe({ fn: solide ? fSol : fFlu, dt, nt, dv: 1, nv: 5, nomV: `${it("x")} (cm)`, alt: `Courbe x(t) dont les crêtes baissent, sur quadrillage : un carreau vaut 1 cm en hauteur et ${net(dt)} s en largeur` }),
        questions: [
          qcm(h, "Le régime de ces oscillations est…", "pseudo-périodique", [["périodique", "En régime périodique, toutes les crêtes ont la même hauteur.", "le frottement oublié"], ["apériodique", "Apériodique veut dire sans oscillation. Ici, le solide repasse plusieurs fois par O.", "régime apériodique mal reconnu"]], "reconnaître le régime"),
          nombre("Lire la durée $T$ d’une oscillation.", T, LU, "s", "Mesure d’une crête à la suivante.", [[T / 2, "Tu as mesuré d’une crête au creux suivant.", "demi-pseudo-période"], [3 * T, "Tu as mesuré plusieurs oscillations. Prends deux crêtes qui se suivent.", "durée totale prise pour T"]], "lire la pseudo-période"),
          qcm(h, "Le frottement en cause est de type…", solide ? "solide" : "fluide", [[solide ? "fluide" : "solide", `Compare les baisses entre deux crêtes : sont-elles égales ? Des baisses égales donnent une enveloppe droite.`, "solide et fluide permutés"], [ordre === "solide" ? "solide, puis fluide" : "fluide, puis solide", "Un seul frottement agit ici, du début à la fin. Regarde la forme de l’enveloppe.", "solide et fluide permutés"]], "solide ou fluide, d’après l’enveloppe"),
          qcm(h, "On enlève le frottement. La durée d’une oscillation devient…", "à peu près la même", [["bien plus longue", "Le solide irait plus loin, mais aussi plus vite. L’amplitude ne règle pas la durée.", "la pseudo-période suit l’amplitude"], ["bien plus courte", "Un frottement faible change l’amplitude, presque pas la durée.", "la pseudo-période suit l’amplitude"]], "pseudo-période et période propre"),
        ],
        correction: [
          { t: "Le solide oscille et ses crêtes baissent : le régime est pseudo-périodique." },
          { t: `D’une crête à la suivante, on compte ${n} carreaux de ${net(dt)}\u00a0s : $T=${netT(T)}${u("s")}$. C’est la pseudo-période.` },
          { t: solide ? "Chaque crête perd la même hauteur, 1\u00a0cm : l’enveloppe est une droite. Le frottement est solide." : "Les baisses sont de plus en plus petites : l’enveloppe est une courbe qui s’aplatit. Le frottement est fluide." },
          { t: "Quand l’amortissement est faible, la pseudo-période est voisine de la période propre $T_0$." },
        ],
      };
    },
  },

  /* 8 : l'excitateur et la résonance */
  {
    id: "oe-resonance",
    titre: "Un système entraîné",
    niveau: 2,
    capacites: capa(29, 30),
    erreurs: ["excitateur et résonateur confondus", "le système garde sa période propre", "les deux périodes ajoutées", "un moteur rapide secoue plus", "un moteur lent donne plus d’amplitude", "l’amortissement agrandit la résonance", "l’amortissement sans effet sur la hauteur"],
    gen(h) {
      const S = h.pick([
        { t: "Le tambour d’une machine à laver tourne. La cuve, suspendue à des ressorts, se met à osciller.", e: "le tambour", r: "la cuve et ses ressorts", x: "les pieds de la machine" },
        { t: "Un moteur fait monter et descendre le haut d’un ressort. Un solide est accroché en bas.", e: "le moteur", r: "le solide et son ressort", x: "le support du moteur" },
        { t: "Une voiture roule à vitesse constante sur une piste ondulée. Les bosses sont régulières et la caisse, posée sur ses ressorts, oscille.", e: "la suite des bosses", r: "la caisse et ses ressorts", x: "le conducteur assis" },
      ]);
      const c = tire(() => ({ T0: h.int(5, 14) / 10, Te: h.int(2, 40) / 10 }), (s) => (s.Te < 0.65 * s.T0 || s.Te > 1.5 * s.T0) && Math.abs(s.Te / s.T0 - Math.round(s.Te / s.T0)) > 0.15);
      const inv = h.pick([true, false]), fort = h.pick([true, false]);
      const haute = inv ? "Q" : "P", basse = inv ? "P" : "Q", ok = fort ? basse : haute;
      // les leurres : la période de la question 2, et une autre, d'un côté ou de l'autre
      const lent = c.Te > c.T0, autre = h.pick([true, false]) ? (lent ? c.T0 / 4 : c.T0 * 4) : lent ? c.Te * 2 : c.Te / 2, sec = (x) => `$${nb(x, 2)}${u("s")}$`;
      return {
        enonce: `<p>${S.t}</p><p>Sans excitateur, une oscillation dure $${nb(c.T0, 2)}${u("s")}$. L’amortissement est faible.</p><p>La figure montre l’amplitude pour deux amortissements différents, sans dire lequel est le plus fort.</p>`,
        figure: figResonance(inv),
        questions: [
          qcm(h, "L’excitateur est…", S.e, [[S.r, "C’est ce qui oscille : le résonateur. L’excitateur est ce qui impose le mouvement.", "excitateur et résonateur confondus"], [S.x, "Cherche ce qui agit régulièrement, et donne son rythme au reste.", "excitateur et résonateur confondus"]], "reconnaître l’excitateur"),
          nombre(`L’excitateur agit toutes les $${nb(c.Te, 2)}${u("s")}$. Une fois le mouvement installé, combien dure une oscillation ?`, c.Te, TOL, "s", "En oscillations forcées, qui impose le rythme ?", [
            [c.T0, "C’est la période propre, quand rien n’agit. Ici, l’excitateur impose la sienne.", "le système garde sa période propre"],
            [c.T0 + c.Te, "Les deux périodes ne s’ajoutent pas : l’excitateur impose la sienne.", "les deux périodes ajoutées"]], "l’excitateur impose sa période"),
          qcm(h, "On change le rythme de l’excitateur. L’amplitude est la plus grande quand sa période est voisine de…", sec(c.T0), [c.Te, autre].map((x) => (x < c.T0 ? [sec(x), "Trop rapide : le système n’a pas le temps de suivre.", "un moteur rapide secoue plus"] : [sec(x), "Trop lent : le système suit l’excitateur, sans plus.", "un moteur lent donne plus d’amplitude"])), "la condition de résonance"),
          qcm(h, `Sur la figure, l’amortissement le plus ${fort ? "fort" : "faible"} correspond à…`, `la courbe ${ok}`, [[`la courbe ${ok === "P" ? "Q" : "P"}`, "Un amortissement fort limite l’amplitude et étale la bosse. Compare les deux hauteurs.", "l’amortissement agrandit la résonance"], ["on ne peut pas le dire", "Si : l’amortissement limite la hauteur et étale la bosse. Compare les deux courbes.", "l’amortissement sans effet sur la hauteur"]], "résonance aiguë ou floue"),
        ],
        correction: [
          { t: `L’excitateur impose le rythme : ${S.e}. Le résonateur oscille : ${S.r}.` },
          { t: `Les oscillations sont forcées : leur période est celle de l’excitateur, $${nb(c.Te, 2)}${u("s")}$.` },
          { t: `La résonance se produit quand la période de l’excitateur est voisine de la période propre, $${nb(c.T0, 2)}${u("s")}$.` },
          { t: `Amortissement faible : résonance aiguë, une bosse haute et étroite (courbe ${haute}). Amortissement fort : résonance floue, une bosse basse et large (courbe ${basse}).` },
        ],
      };
    },
  },
];

export const EXERCICES = GABARITS.map((e) => ({ ...e, gen(h) { const x = e.gen(h); return { ...x, enonce: insecable(x.enonce) }; } }));
