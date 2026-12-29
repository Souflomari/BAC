// @ts-nocheck
/**
 * Les 8 gabarits d'exercices de la leçon « La cinétique chimique » (V3, plan : docs/refonte/specs/cinetique.md §8).
 * Chaque réponse est calculée par le code ; les options et pièges sont comparés en valeur (rejet d'un leurre à moins de
 * deux tolérances de la réponse, ou de deux leurres entre eux). Les courbes sont x(t) = x_f·(1 − e^(−t/τ)), la seule
 * forme du code : aucune formule n'est montrée à l'élève. Tolérance : 2 % pour un calcul exact, 12 % pour tout ce qui se
 * lit sur une figure.
 *
 * Écart au plan : le gabarit gen(h) ne connaît pas la filière. Les questions sur les chocs efficaces (PC, SM seulement)
 * ne peuvent donc pas vivre dans le gabarit 2 (toutes filières) : elles sont dans un huitième gabarit, cin-chocs, filtré
 * PC et SM. Pour la même raison, l'affirmation c- du vrai/faux du gabarit 7 est « La température est un facteur
 * cinétique. » pour toutes les filières.
 */
import { frTex, sciTex } from "./nombre.js";
import { S21, S24 } from "../cinetique-outils.js";

/** identifiants du référentiel : r = rang PC/SM (2.1.2.r) ; SVT décale de un à partir de 6 */
const svt = (r) => (r >= 6 ? r + 1 : r);
const CAP = (...r) => r.flatMap((x) => [`pc-pc 2.1.2.${x}`, `pc-sm 2.1.2.${x}`, `pc-svt 2.1.2.${svt(x)}`]);
const CAP11 = (...r) => r.flatMap((x) => [`pc-pc 2.1.1.${x}`, `pc-sm 2.1.1.${x}`, `pc-svt 2.1.1.${x}`]);
const CAPPCSM = (...r) => r.flatMap((x) => [`pc-pc 2.1.2.${x}`, `pc-sm 2.1.2.${x}`]);

const TOL = { rel: 0.02 }, LU = { rel: 0.12 };

function pieges(rep, tol, liste) {
  const seuil = Math.abs(rep) * tol.rel;
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v)) continue;
    if (Math.abs(p.v - rep) <= Math.max(2 * seuil, Math.abs(rep) * 0.02)) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= Math.max(Math.abs(q.v) * tol.rel, Math.abs(q.v) * 0.02))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) {
  let t = f();
  for (let i = 0; i < 200 && !ok(t); i++) t = f();
  return t;
}
const m = (s) => `\\mathrm{${s}}`;
const num = (x, n = 3) => {
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e5 || a < 1e-2)) return sciTex(x, n);
  const e = Math.floor(Math.log10(a || 1));
  return frTex(x, Math.max(0, n - 1 - e));
};
const nice = (x) => { const e = Math.floor(Math.log10(x)), k = x / 10 ** e; return (k <= 1 ? 1 : k <= 2 ? 2 : k <= 5 ? 5 : 10) * 10 ** e; };
const dec = (step) => (step >= 1 ? 0 : step >= 0.1 ? 1 : 2);
const fr1 = (x, d) => Number(x.toFixed(d)).toString().replace(".", ",");

/** QCM : une bonne option, des leurres {t, fb, erreur} ; les options sont mélangées par le tirage */
const qcm = (h, q, ok, faux, sujet) => ({
  type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map((f) => ({ t: f.t, fb: f.fb, erreur: f.erreur }))]),
});

/** Figure : courbe y(t) sur un quadrillage principal et secondaire ; tangente tracée en entier ; points marqués */
function svgCourbe({ fn, tmax, ymax, ymin = 0, tl, yl, aria, tang = null, pts = [] }) {
  const tstep = nice(tmax / 6), ystep = nice((ymax - ymin) / 6);
  const Ym = Math.floor(ymin / ystep + 1e-9) * ystep;
  const T = Math.ceil(tmax / tstep - 1e-9) * tstep, Y = Ym + Math.ceil((ymax - Ym) / ystep - 1e-9) * ystep;
  const X0 = 62, X1 = 440, Y0 = 226, Y1 = 22;
  const X = (t) => X0 + (t / T) * (X1 - X0), YY = (y) => Y0 - ((y - Ym) / (Y - Ym)) * (Y0 - Y1);
  const ln = (x1, y1, x2, y2, o, w) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--color-text-secondary)" stroke-opacity="${o}" stroke-width="${w}"/>`;
  let grid = "";
  for (let i = 1; (i * tstep) / 5 <= T + 1e-9; i++) { const t = (i * tstep) / 5, maj = i % 5 === 0; grid += ln(X(t), Y1, X(t), Y0, maj ? 0.26 : 0.1, maj ? 1 : 0.6); }
  for (let i = 1; Ym + (i * ystep) / 5 <= Y + 1e-9; i++) { const y = Ym + (i * ystep) / 5, maj = i % 5 === 0; grid += ln(X0, YY(y), X1, YY(y), maj ? 0.26 : 0.1, maj ? 1 : 0.6); }
  let ticks = "";
  for (let t = 0; t <= T + 1e-9; t += tstep) ticks += `${ln(X(t), Y0, X(t), Y0 + 5, 1, 1)}<text x="${X(t).toFixed(1)}" y="${Y0 + 21}" text-anchor="middle" font-size="17" fill="var(--color-text-secondary)">${fr1(t, dec(tstep))}</text>`;
  for (let y = Ym; y <= Y + 1e-9; y += ystep) ticks += `${ln(X0 - 5, YY(y), X0, YY(y), 1, 1)}<text x="${X0 - 9}" y="${(YY(y) + 6).toFixed(1)}" text-anchor="end" font-size="17" fill="var(--color-text-secondary)">${fr1(y, dec(ystep))}</text>`;
  let d = "";
  for (let i = 0; i <= 160; i++) { const t = (T * i) / 160; d += `${i ? "L" : "M"} ${X(t).toFixed(1)} ${YY(fn(t)).toFixed(1)} `; }
  let extra = "";
  if (tang) {
    const { t: ta, y: ya, s } = tang;
    let a = 0, b = T;
    if (s > 0) { a = Math.max(a, ta + (Ym - ya) / s); b = Math.min(b, ta + (Y - ya) / s); } else { a = Math.max(a, ta + (Y - ya) / s); b = Math.min(b, ta + (Ym - ya) / s); }
    extra += `<line x1="${X(a).toFixed(1)}" y1="${YY(ya + s * (a - ta)).toFixed(1)}" x2="${X(b).toFixed(1)}" y2="${YY(ya + s * (b - ta)).toFixed(1)}" stroke="var(--color-signal)" stroke-width="1.8" stroke-dasharray="5 4"/>`;
  }
  pts.forEach((p) => { extra += `<circle cx="${X(p.t).toFixed(1)}" cy="${YY(p.y).toFixed(1)}" r="4.5" fill="var(--color-signal)"/>`; });
  const lab = (o) => `<tspan font-style="italic">${o.l}</tspan> (${o.u})`;
  return `<svg viewBox="0 0 470 278" width="100%" role="img" aria-label="${aria}" style="max-width:470px;display:block;margin:8px 0">
    ${grid}
    <line x1="${X0}" y1="${Y0}" x2="${X1 + 10}" y2="${Y0}" stroke="var(--color-text-secondary)" stroke-width="1.5"/>
    <line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 10}" stroke="var(--color-text-secondary)" stroke-width="1.5"/>
    ${ticks}
    <text x="${X1 + 8}" y="${Y0 + 45}" text-anchor="end" font-size="18" fill="var(--color-text-primary)">${lab(tl)}</text>
    <text x="${X0 + 8}" y="${Y1 - 6}" text-anchor="start" font-size="18" fill="var(--color-text-primary)">${lab(yl)}</text>
    <path d="${d}" fill="none" stroke="var(--color-text-primary)" stroke-width="2.2"/>
    ${extra}
  </svg>`;
}

/* ---------- les couples du gabarit 1 ---------- */
const COUPLES = {
  h2o2: { nom: "H₂O₂/H₂O", ox: { "H_2O_2": 1, "H_3O^+": 2 }, rd: { "H_2O": 4 }, n: 2 },
  i2: { nom: "I₂/I⁻", ox: { "I_2": 1 }, rd: { "I^-": 2 }, n: 2 },
  s2o8: { nom: "S₂O₈²⁻/SO₄²⁻", ox: { "S_2O_8^{2-}": 1 }, rd: { "SO_4^{2-}": 2 }, n: 2 },
  s4o6: { nom: "S₄O₆²⁻/S₂O₃²⁻", ox: { "S_4O_6^{2-}": 1 }, rd: { "S_2O_3^{2-}": 2 }, n: 2 },
  mno4: { nom: "MnO₄⁻/Mn²⁺", ox: { "MnO_4^-": 1, "H_3O^+": 8 }, rd: { "Mn^{2+}": 1, "H_2O": 12 }, n: 5 },
  h3o: { nom: "H₃O⁺/H₂", ox: { "H_3O^+": 2 }, rd: { "H_2": 1, "H_2O": 2 }, n: 2 },
  zn: { nom: "Zn²⁺/Zn", ox: { "Zn^{2+}": 1 }, rd: { "Zn": 1 }, n: 2 },
  mg: { nom: "Mg²⁺/Mg", ox: { "Mg^{2+}": 1 }, rd: { "Mg": 1 }, n: 2 },
};
const PAIRES = [["h2o2", "i2"], ["s2o8", "i2"], ["i2", "s4o6"], ["mno4", "i2"], ["h3o", "zn"], ["h3o", "mg"]];
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const side = (d) => Object.entries(d).filter(([, c]) => c > 0).map(([sp, c]) => `${c > 1 ? c : ""}${m(sp)}`).join("+");
const demi = (c, ordre = "ox") => {
  const g = `${side(c.ox)}+${c.n > 1 ? c.n : ""}e^-`;
  return ordre === "ox" ? `${g}\\rightleftarrows ${side(c.rd)}` : `${side(c.rd)}\\longrightarrow ${g}`;
};
function bilan(a, b, o = {}) {
  const A = COUPLES[a], B = COUPLES[b];
  const L = o.egal ? 1 : (A.n * B.n) / pgcd(A.n, B.n);
  const m1 = o.egal ? 1 : L / A.n, m2 = o.egal ? 1 : L / B.n;
  const mult = (d, k) => Object.fromEntries(Object.entries(d).map(([s, c]) => [s, c * k]));
  const ox1 = mult(o.sansH ? { ...A.ox, "H_3O^+": 0 } : A.ox, o.coef ? m1 + 1 : m1), rd1 = mult(A.rd, m1), rd2 = mult(B.rd, m2), ox2 = mult(B.ox, m2);
  const el = o.garde ? `+${L}e^-` : "";
  const g = o.inverse ? `${side(rd1)}+${side(ox2)}${el}` : `${side(ox1)}+${side(rd2)}${el}`;
  const dr = o.inverse ? `${side(ox1)}+${side(rd2)}${el}` : `${side(rd1)}+${side(ox2)}${el}`;
  return `${g}\\longrightarrow ${dr}`;
}

export const EXERCICES = [
  /* 1 : équations d'oxydoréduction */
  {
    id: "cin-redox",
    titre: "Écrire une équation d’oxydoréduction",
    niveau: 1,
    capacites: CAP11(1),
    erreurs: ["électrons non égalisés", "électrons non annulés", "H₃O⁺ oublié", "rôles inversés", "électrons du mauvais côté", "coefficient stœchiométrique oublié"],
    gen(h) {
      const [a, b] = h.pick(PAIRES);
      const A = COUPLES[a], B = COUPLES[b];
      const bonne = bilan(a, b);
      const faux = [];
      if (A.n !== B.n) faux.push({ t: `$${bilan(a, b, { egal: true })}$`, fb: "Les électrons ne sont pas égalisés : l’oxydant en capte plus que le réducteur n’en cède. Multiplie chaque demi-équation pour égaliser.", erreur: "électrons non égalisés" });
      faux.push({ t: `$${bilan(a, b, { garde: true })}$`, fb: "Les électrons figurent des deux côtés : ils s’annulent, ils n’apparaissent pas dans l’équation.", erreur: "électrons non annulés" });
      faux.push({ t: `$${bilan(a, b, { inverse: true })}$`, fb: "Tu as inversé les rôles : dans l’énoncé, c’est l’oxydant du premier couple qui réagit.", erreur: "rôles inversés" });
      if (A.ox["H_3O^+"] && a !== "h3o") faux.push({ t: `$${bilan(a, b, { sansH: true })}$`, fb: "Les ions $\\mathrm{H_3O^+}$ du milieu acide ont disparu : il en faut pour équilibrer les atomes d’hydrogène.", erreur: "H₃O⁺ oublié" });
      if (faux.length < 3) faux.push({ t: `$${bilan(a, b, { coef: true })}$`, fb: "Les éléments ne sont pas conservés : un coefficient est faux. Recompte chaque élément de chaque côté.", erreur: "coefficient stœchiométrique oublié" });
      const ok2 = faux.slice(0, 3);
      const demiok = demi(A);
      const demifaux = [
        { t: `$${side(A.ox)}\\rightleftarrows ${side(A.rd)}+${A.n}e^-$`, fb: "Les électrons sont du mauvais côté : l’oxydant les capte, ils sont du côté de l’oxydant.", erreur: "électrons du mauvais côté" },
        { t: `$${side(A.ox)}+${A.n + 1}e^-\\rightleftarrows ${side(A.rd)}$`, fb: "Le nombre d’électrons ne rend pas les charges égales de chaque côté : recompte-les.", erreur: "électrons non égalisés" },
      ];
      const demifaux3 = A.ox["H_3O^+"] && a !== "h3o"
        ? { t: `$${side({ ...A.ox, "H_3O^+": 0 })}+${A.n}e^-\\rightleftarrows ${side(A.rd)}$`, fb: "Il manque les ions $\\mathrm{H_3O^+}$ du milieu acide pour équilibrer les atomes d’hydrogène.", erreur: "H₃O⁺ oublié" }
        : { t: `$${side(A.ox)}+${A.n}e^-\\rightleftarrows ${side(Object.fromEntries(Object.entries(A.rd).map(([s, c]) => [s, c + 1])))}$`, fb: "Un coefficient est faux : les éléments ne sont pas conservés de chaque côté.", erreur: "coefficient stœchiométrique oublié" };
      return {
        enonce: `<p>Dans un bécher, l’oxydant du couple ${A.nom} réagit avec le réducteur du couple ${B.nom}. ${[a, b].some((c) => c === "h2o2" || c === "mno4") ? "Le milieu est acidifié." : ""}</p>`,
        questions: [
          qcm(h, `Quelle est la demi-équation du couple ${A.nom} ?`, `$${demiok}$`, [...demifaux, demifaux3], "la demi-équation d’un couple"),
          qcm(h, "Quelle est l’équation de la réaction ?", `$${bonne}$`, ok2, "l’équation bilan à partir de deux demi-équations"),
        ],
        correction: [
          { tex: demi(A), r: `demi-équation du couple ${A.nom}` },
          { tex: demi(B, "rd"), r: `demi-équation du couple ${B.nom}, écrite dans le sens où il réagit` },
          { tex: bonne, r: "on multiplie pour égaliser les électrons, puis on les annule : ils n’apparaissent pas dans l’équation" },
        ],
      };
    },
  },

  /* 2 : facteurs cinétiques */
  {
    id: "cin-facteurs",
    titre: "Isoler un facteur cinétique",
    niveau: 1,
    capacites: [...CAP11(2), ...CAP(6), "pc-svt 2.1.2.6", "pc-svt 2.1.2.12"],
    erreurs: ["variable non isolée", "facteur confondu", "facteur actionné dans le mauvais sens", "facteur sans effet", "x_max d’une transformation totale changé par la température"],
    gen(h) {
      const T0 = h.pick([20, 25]), T1 = T0 + h.pick([15, 20]);
      const k = (T, f) => f * 3 ** ((T - 20) / 20);
      const d = (T, f) => Math.round(90 / k(T, f));
      const bigC = h.pick([2, 3]);
      const lignes = [["A", T0, 1], ["B", T0, bigC], ["C", T1, bigC]].map(([n, T, f]) => ({ n, T, f, dur: d(T, f) }));
      const fcs = (f) => (f === 1 ? "$C$" : `$${f}C$`);
      const tab = `<table class="tbl"><thead><tr><th style="padding:2px 3px">Bécher</th><th style="padding:2px 3px">Température</th><th style="padding:2px 3px">$[\\mathrm{H_2O_2}]_0$</th><th style="padding:2px 3px">Durée</th></tr></thead><tbody>${lignes.map((l) => `<tr><td style="padding:2px 3px">${l.n}</td><td style="padding:2px 3px">${l.T} °C</td><td style="padding:2px 3px">${fcs(l.f)}</td><td style="padding:2px 3px">${l.dur} s</td></tr>`).join("")}</tbody></table>`;
      const [A, B, C] = lignes;
      return {
        enonce: `<p>Dans trois béchers (A, B, C), on mélange de l’eau oxygénée, des ions iodure et un acide, avec quelques gouttes d’empois d’amidon et la même goutte de thiosulfate. La durée avant le premier bleu est mesurée. Les durées sont celles d’un modèle, pour l’exercice.</p>${tab}`,
        questions: [
          qcm(h, "Pour voir l’effet de la température seule, quelles expériences compares-tu ?", "B et C",
            [{ t: "A et C", fb: "Dans A et C, la température et la concentration changent ensemble : tu ne sais pas laquelle agit.", erreur: "variable non isolée" },
              { t: "A et B", fb: "Dans A et B, c’est la concentration qui change, pas la température.", erreur: "facteur confondu" }], "isoler un facteur cinétique"),
          qcm(h, "Que conclus-tu en comparant B et C ?", `À ${T1} °C, la transformation va plus vite : la température est un facteur cinétique.`,
            [{ t: `À ${T1} °C, la transformation va plus lentement : la température est un facteur cinétique.`, fb: `La durée est plus courte (${C.dur} s contre ${B.dur} s) : la transformation va plus vite quand la température monte.`, erreur: "facteur actionné dans le mauvais sens" },
              { t: `À ${T1} °C, il se forme plus de diiode au final : la température est un facteur cinétique.`, fb: "La quantité maximale de diiode dépend du réactif limitant : pour une transformation totale, la température ne la change pas.", erreur: "x_max d’une transformation totale changé par la température" }], "le sens d’un facteur cinétique"),
          qcm(h, "Entre A et B, la concentration est multipliée. Qu’écris-tu ?", `La durée passe de ${A.dur} s à ${B.dur} s : la concentration est un facteur cinétique, la transformation va plus vite.`,
            [{ t: `La durée passe de ${A.dur} s à ${B.dur} s : la concentration n’a pas d’effet, la transformation va aussi vite.`, fb: "Une durée qui change quand seule la concentration change prouve son effet.", erreur: "facteur sans effet" },
              { t: `La durée passe de ${A.dur} s à ${B.dur} s : la concentration est un facteur cinétique, la transformation va plus lentement.`, fb: "Une durée plus courte, c’est une transformation plus rapide.", erreur: "facteur actionné dans le mauvais sens" }], "isoler un facteur cinétique"),
        ],
        correction: [
          { t: `B et C ont la même concentration (${fcs(bigC)}) ; seule la température change, de ${T0} °C à ${T1} °C.` },
          { t: `La durée passe de ${B.dur} s à ${C.dur} s : plus chaud, plus vite.` },
          { t: `De A à B, plus concentré : ${A.dur} s → ${B.dur} s.` },
        ],
      };
    },
  },

  /* 3 : suivi par prélèvement et dosage */
  {
    id: "cin-suivi",
    titre: "Doser un prélèvement : n(I₂), puis l’avancement",
    niveau: 2,
    capacites: CAP(1, 2, 4),
    erreurs: ["le froid détruit les réactifs", "lente prise pour arrêtée", "½ du thiosulfate oublié", "½ du thiosulfate inversé", "volumes en mL non convertis", "rapport $V/V_p$ oublié ou inversé"],
    gen(h) {
      const t = tire(() => {
        const V = h.pick([100, 200, 250, 500]), Vp = h.pick([5, 10, 20]), C2 = h.pick([1, 2, 5]) * 1e-2, VE = h.pick([6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18]);
        const n = (C2 * VE * 1e-3) / 2, x = (n * V) / Vp;
        return { V, Vp, C2, VE, n, x };
      }, (s) => s.x > 5e-4);
      const { V, Vp, C2, VE, n, x } = t;
      const xm = x * 1e3;
      const nT = pieges(n, TOL, [
        { v: 2 * n, fb: "Tu as oublié le facteur ½ : il faut deux $\\mathrm{S_2O_3^{2-}}$ pour un $\\mathrm{I_2}$.", erreur: "½ du thiosulfate oublié" },
        { v: 4 * n, fb: "Tu as multiplié par 2 au lieu de diviser : $n(\\mathrm{I_2})$ est la moitié de $n(\\mathrm{S_2O_3^{2-}})$ versé.", erreur: "½ du thiosulfate inversé" },
        { v: n * 1e3, fb: "Le volume $V_E$ est en mL : convertis-le en litres avant de multiplier par la concentration.", erreur: "volumes en mL non convertis" },
      ]);
      const xT = pieges(xm, TOL, [
        { v: n * 1e3, fb: "Le prélèvement n’est qu’une partie du mélange : multiplie par $V/V_p$.", erreur: "rapport $V/V_p$ oublié ou inversé" },
        { v: ((n * Vp) / V) * 1e3, fb: "Tu as inversé le rapport : c’est $V/V_p$, pas $V_p/V$.", erreur: "rapport $V/V_p$ oublié ou inversé" },
        { v: 2 * xm, fb: "Le facteur ½ du thiosulfate est oublié dans $n(\\mathrm{I_2})$ : le résultat est deux fois trop grand.", erreur: "½ du thiosulfate oublié" },
      ]);
      return {
        enonce: `<p>On suit la formation du diiode $\\mathrm{I_2}$ dans un mélange de volume $V=${V}\\ \\mathrm{mL}$, par la réaction d’équation $\\mathrm{H_2O_2}+2\\,\\mathrm{I^-}+2\\,\\mathrm{H_3O^+}\\longrightarrow \\mathrm{I_2}+4\\,\\mathrm{H_2O}$ ; à l’état initial, $x=0$. À une date $t$, on prélève $V_p=${frTex(Vp, 1)}\\ \\mathrm{mL}$ de ce mélange, qu’on verse dans de l’eau glacée, puis on dose le diiode par du thiosulfate de sodium de concentration $C_2=${num(C2, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$. L’équivalence est atteinte pour $V_E=${frTex(VE, 1)}\\ \\mathrm{mL}$.</p><p>$\\mathrm{I_2}+2\\,\\mathrm{S_2O_3^{2-}}\\longrightarrow 2\\,\\mathrm{I^-}+\\mathrm{S_4O_6^{2-}}$</p>`,
        questions: [
          qcm(h, "Pourquoi verse-t-on le prélèvement dans l’eau glacée ?", "Pour ralentir la réaction pendant le dosage",
            [{ t: "Pour détruire l’eau oxygénée encore présente", fb: "Le froid ne détruit pas les réactifs : il ralentit seulement la réaction.", erreur: "le froid détruit les réactifs" },
              { t: "Pour arrêter la réaction de façon définitive", fb: "Une réaction lente n’est pas arrêtée : elle continue, assez lentement pour qu’on puisse doser.", erreur: "lente prise pour arrêtée" }], "le rôle de la trempe"),
          { type: "nombre", q: "Quelle est la quantité de diiode $n(\\mathrm{I_2})$ dans le prélèvement ?", reponse: n, tol: TOL, unite: "mol", indice: "À l’équivalence, $n(\\mathrm{S_2O_3^{2-}})_{\\text{versé}}=2\\,n(\\mathrm{I_2})$.", pieges: nT, sujet: "n(I₂) à l’équivalence" },
          { type: "nombre", q: "Quel est l’avancement $x$ à la date du prélèvement, dans tout le mélange ?", reponse: xm, tol: TOL, unite: "mmol", indice: "$x=n(\\mathrm{I_2})$ dans le mélange entier.", pieges: xT, sujet: "x = n(I₂) dans tout le mélange" },
        ],
        correction: [
          { tex: `n(${m("I_2")})=\\dfrac{C_2\\,V_E}{2}=\\dfrac{${num(C2, 2)}\\times ${frTex(VE, 1)}\\times 10^{-3}}{2}=${num(n, 3)}\\ ${m("mol")}`, r: "le thiosulfate versé vaut deux fois $n(\\mathrm{I_2})$, et $V_E$ est converti en litres" },
          { tex: `x=n(${m("I_2")})\\times\\dfrac{V}{V_p}=${num(n, 3)}\\times\\dfrac{${V}}{${frTex(Vp, 1)}}=${num(x, 3)}\\ ${m("mol")}=${num(xm, 3)}\\ ${m("mmol")}`, r: "le prélèvement est une fraction $V_p/V$ du mélange, et l’équation donne $x=n(\\mathrm{I_2})$ : le coefficient de $\\mathrm{I_2}$ est 1" },
        ],
      };
    },
  },

  /* 4 : vitesse volumique */
  {
    id: "cin-vitesse",
    titre: "Vitesse volumique de réaction à partir de la tangente",
    niveau: 2,
    capacites: CAP(5, 7, 8),
    erreurs: ["1/V oublié", "vitesse moyenne prise pour la vitesse à t₁", "v(0) rendue pour v(t₁)", "vitesse maximale placée plus tard", "tangente tracée prise pour la plus pentue", "min et h confondues", "ralentissement attribué au temps", "ralentissement attribué aux produits"],
    gen(h) {
      const heure = h.int(0, 1) === 1;
      const xf = h.pick([0.5, 1, 2, 4, 5]), tau = heure ? h.pick([20, 30, 40, 60]) : h.pick([5, 8, 10, 15, 20]), V = h.pick([50, 200, 250, 500]), a = h.pick([0.5, 1, 1.5]);
      const t1 = a * tau, u = heure ? "h" : "min", U = heure ? "min" : "h";
      const VL = V / 1000, x1 = xf * (1 - Math.exp(-t1 / tau)), s = (xf * Math.exp(-t1 / tau)) / tau, v = s / VL;
      const fn = (t) => xf * (1 - Math.exp(-t / tau));
      const fig = svgCourbe({ fn, tmax: 6 * tau, ymax: xf * 1.1, tl: { l: "t", u }, yl: { l: "x", u: "mmol" }, aria: "Courbe de l’avancement x en fonction du temps, avec sa tangente", tang: { t: t1, y: x1, s }, pts: [{ t: t1, y: x1 }, { t: t1 + tau, y: xf }] });
      const unit = `mmol·L⁻¹·${u}⁻¹`;
      const vT = pieges(v, LU, [
        { v: s, fb: "C’est $\\mathrm{d}x/\\mathrm{d}t$ : il manque la division par le volume $V$, exprimé en litres.", erreur: "1/V oublié" },
        { v: x1 / t1 / VL, fb: "Tu as divisé $x(t_1)$ par $t_1$ : c’est une vitesse moyenne depuis l’origine, pas la pente de la tangente.", erreur: "vitesse moyenne prise pour la vitesse à t₁" },
        { v: xf / tau / VL, fb: "Cette valeur est la vitesse à $t=0$ : la tangente en $t_1$ est moins pentue.", erreur: "v(0) rendue pour v(t₁)" },
        { v: heure ? v / 60 : v * 60, fb: `Tu as mélangé minutes et heures : l’unité demandée est en ${u}⁻¹.`, erreur: "min et h confondues" },
      ]);
      return {
        enonce: `<p>On suit un avancement $x$ au cours du temps dans un mélange de volume $V=${V}\\ \\mathrm{mL}$. La tangente à la courbe en $t_1=${num(t1, 3)}\\ \\mathrm{${u}}$ est tracée en tirets ; les deux points marqués sont des points de la tangente.</p>${fig}`,
        questions: [
          { type: "nombre", q: `Calcule la vitesse volumique de réaction à $t_1$, en $\\mathrm{mmol\\cdot L^{-1}\\cdot ${u}^{-1}}$.`, reponse: v, tol: LU, unite: unit, indice: "Lis les coordonnées des deux points de la tangente : sa pente est $\\mathrm{d}x/\\mathrm{d}t$.", pieges: vT, sujet: "v = (1/V)·dx/dt à un instant" },
          qcm(h, "À quel instant la vitesse volumique est-elle la plus grande ?", "Au début : c’est là que la courbe est la plus pentue",
            [{ t: "À la fin : c’est là que $x$ est le plus grand", fb: "À la fin, la courbe est presque horizontale : sa pente, donc la vitesse, est la plus faible. Une grande valeur de $x$ n’est pas une grande vitesse.", erreur: "vitesse maximale placée plus tard" },
              { t: "À $t_1$ : c’est là que la tangente est tracée", fb: "Une tangente se trace en tout point de la courbe. En $t_1$, elle est moins pentue qu’au début : la vitesse y est déjà plus faible.", erreur: "tangente tracée prise pour la plus pentue" }], "où la vitesse est maximale"),
          qcm(h, "Qu’est-ce qui fait varier la vitesse volumique au cours de la transformation ?", "la concentration du réactif limitant, qui baisse",
            [{ t: "la durée écoulée, qui augmente", fb: "Le temps n’est pas une cause : c’est la baisse de la concentration d’un réactif qui ralentit la transformation.", erreur: "ralentissement attribué au temps" },
              { t: "la quantité de produits formés, qui augmente", fb: "Les produits formés ne gênent pas la réaction : c’est la consommation d’un réactif qui la ralentit.", erreur: "ralentissement attribué aux produits" }], "pourquoi la vitesse baisse"),
        ],
        correction: [
          { tex: `\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=\\dfrac{${num(xf, 3)}-${num(x1, 3)}}{${num(t1 + tau, 3)}-${num(t1, 3)}}=${num(s, 3)}\\ ${m(`mmol\\cdot ${u}^{-1}`)}`, r: "pente de la tangente, entre ses deux points marqués" },
          { tex: `v=\\dfrac{1}{V}\\,\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=\\dfrac{${num(s, 3)}}{${frTex(VL, 3)}}=${num(v, 3)}\\ ${m(`mmol\\cdot L^{-1}\\cdot ${u}^{-1}`)}`, r: "V est converti en litres" },
          { t: "La vitesse est la plus grande à $t=0$ : la courbe y est la plus pentue. Elle baisse ensuite, car la concentration du réactif limitant diminue." },
        ],
      };
    },
  },

  /* 5 : temps de demi-réaction */
  {
    id: "cin-demi",
    titre: "Lire le temps de demi-réaction",
    niveau: 2,
    capacites: CAP(9, 10),
    erreurs: ["moitié de la fenêtre", "moitié de l’axe vertical", "n₀/2 pour un réactif en excès", "coefficient oublié", "transformation jugée terminée à 2 t½", "avancement à 2 t½ pris pour 50 %"],
    gen(h) {
      const heure = h.int(0, 1) === 1, u = heure ? "h" : "min";
      const variante = h.int(0, 2);   // 0 : x(t) ; 1 : n du réactif en excès, coefficient 1 ; 2 : coefficient 2
      const xf = h.pick([1, 2, 4, 5]), tau = heure ? h.pick([20, 30, 40, 60]) : h.pick([5, 8, 10, 15, 20]);
      const td = tau * Math.LN2;
      const p2 = Math.round(100 * (1 - 2 ** -2)), coef = variante === 2 ? 2 : 1, nE0 = variante === 0 ? 0 : (variante === 1 ? 1.5 : 2.5) * xf;
      const X = (t) => xf * (1 - Math.exp(-t / tau));
      const fn = variante === 0 ? X : (t) => nE0 - coef * X(t);
      const ymax = variante === 0 ? xf * 1.1 : nE0 * 1.1, tmax = 6 * tau;
      const cherche = (g, cible, decroit) => { let lo = 0, hi = 60 * tau; for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (decroit ? g(mid) > cible : g(mid) < cible) lo = mid; else hi = mid; } return lo; };
      const piegeT = [{ v: tmax / 2, fb: "C’est la moitié de la fenêtre : la première moitié de $x$ se forme vite, la seconde lentement.", erreur: "moitié de la fenêtre" }];
      if (variante === 0) {
        const ystep = nice(ymax / 6), ya = ystep * Math.ceil(ymax / ystep - 1e-9);
        piegeT.push({ v: cherche(X, ya / 2, false), fb: "Tu as lu la moitié de l’axe vertical, pas la moitié de la valeur finale $x_f$.", erreur: "moitié de l’axe vertical" });
      } else {
        if (nE0 / 2 > nE0 - coef * xf + 1e-9) piegeT.push({ v: cherche(fn, nE0 / 2, true), fb: "Tu as lu l’instant où la quantité du réactif en excès est divisée par deux. $t_{1/2}$ se définit avec l’avancement : $x=x_f/2$.", erreur: "n₀/2 pour un réactif en excès" });
        if (coef === 2) piegeT.push({ v: cherche(fn, nE0 - xf / 2, true), fb: "Chaque unité d’avancement consomme 2 mol du réactif : sa quantité à $t_{1/2}$ n’est pas $n_0-x_f/2$.", erreur: "coefficient oublié" });
      }
      const fig = svgCourbe({ fn, tmax, ymax, tl: { l: "t", u }, yl: variante === 0 ? { l: "x", u: "mmol" } : { l: "n", u: "mmol" }, aria: variante === 0 ? "Courbe de l’avancement x en fonction du temps" : "Courbe de la quantité de matière du réactif en excès en fonction du temps" });
      const enonce = variante === 0
        ? `<p>La courbe donne l’avancement $x$ d’une transformation totale au cours du temps.</p>${fig}`
        : `<p>Une transformation totale consomme un réactif en excès B : $n(\\mathrm{B})=n_0-${coef === 2 ? "2" : ""}x$ (coefficient ${coef}). La courbe donne $n(\\mathrm{B})$ au cours du temps. L’avancement final est $x_f=${frTex(xf, 1)}\\ \\mathrm{mmol}$.</p>${fig}`;
      return {
        enonce,
        questions: [
          { type: "nombre", q: `Lis le temps de demi-réaction $t_{1/2}$, en ${u}.`, reponse: td, tol: LU, unite: u, indice: variante === 0 ? "Que vaut $x_f$ ? Cherche l’abscisse du point de la courbe où $x$ vaut la moitié." : "À $t_{1/2}$, $x=x_f/2$ : calcule alors $n(\\mathrm{B})$ et cherche cette ordonnée.", pieges: pieges(td, LU, piegeT), sujet: "t_{1/2} se lit à x_f/2" },
          qcm(h, "Au bout de $2\\,t_{1/2}$, la transformation est-elle terminée ?", `Non : sur cette courbe, $x$ n’atteint que ${p2} % de $x_f$`,
            [{ t: "Non : sur cette courbe, $x$ n’atteint que 50 % de $x_f$", fb: "À $t_{1/2}$, $x$ vaut déjà 50 % de $x_f$ : à $2\\,t_{1/2}$, il est plus grand.", erreur: "avancement à 2 t½ pris pour 50 %" },
              { t: "Oui : sur cette courbe, $x$ atteint 100 % de $x_f$", fb: `La seconde moitié ne dure pas $t_{1/2}$ : la vitesse diminue. Sur cette courbe, $x$ vaut ${p2} % de $x_f$ à $2\\,t_{1/2}$.`, erreur: "transformation jugée terminée à 2 t½" }], "t_{1/2} n’est pas la durée de la transformation"),
        ],
        correction: [
          { t: variante === 0 ? `$x_f=${frTex(xf, 1)}\\ \\mathrm{mmol}$ ; $x_f/2=${frTex(xf / 2, 2)}\\ \\mathrm{mmol}$ est atteint à $t_{1/2}\\approx ${num(td, 2)}\\ \\mathrm{${u}}$.` : `À $t_{1/2}$, $x=x_f/2=${frTex(xf / 2, 2)}\\ \\mathrm{mmol}$, donc $n(\\mathrm{B})=${frTex(nE0 - (coef * xf) / 2, 2)}\\ \\mathrm{mmol}$ : on lit $t_{1/2}\\approx ${num(td, 2)}\\ \\mathrm{${u}}$.` },
          { t: `À $2\\,t_{1/2}$, sur cette courbe, $x$ vaut ${p2} % de $x_f$ : il reste le quart de la transformation à faire, elle n’est pas terminée.` },
        ],
      };
    },
  },

  /* 6 : grandeur physique (PC, SM) */
  {
    id: "cin-grandeur",
    titre: "Suivre par la conductivité : σ(t½) et la vitesse",
    niveau: 3,
    filieres: ["PC", "SM"],
    capacites: CAPPCSM(3, 5, 8, 10),
    erreurs: ["σ₀/2 lu à la place de σ(t½)", "variation seule prise pour σ", "V₀ oublié", "L et m³ confondus", "conductance liée au seul nombre d’ions", "x_f pris à la place de x_f/2", "volume supposé variable"],
    gen(h) {
      const tt = tire(() => {
        const s0 = h.pick([0.18, 0.22, 0.25, 0.3]), k = h.pick([100, 120, 160, 200]), n0 = h.pick([0.5, 1, 1.5]) * 1e-3, V0 = h.pick([50, 100, 200]), tau = h.pick([5, 8, 10, 12]);
        return { s0, k, n0, V0, tau };
      }, (s) => s.s0 - s.k * s.n0 > 0.02 && !(s.s0 === S21.s0 && s.k === S21.k));   // la loi du sujet 2021, que l’élève démontre dans la leçon (`bac-redige`)
      const { s0, k, n0, V0, tau } = tt;
      const xf = n0, sf = s0 - k * xf, sd = s0 - (k * xf) / 2, VL = V0 * 1e-6;
      const sg = (t) => s0 - k * xf * (1 - Math.exp(-t / tau));
      const t1 = tau;
      const slope = (k * xf * Math.exp(-t1 / tau)) / tau;   // −dσ/dt > 0
      const v = slope / (k * VL);                          // mol·m⁻³·min⁻¹
      const fig = svgCourbe({ fn: sg, tmax: 6 * tau, ymax: s0 + 0.1 * k * xf, ymin: Math.max(0, sf - 0.45 * k * xf), tl: { l: "t", u: "min" }, yl: { l: "σ", u: "S·m⁻¹" }, aria: "Courbe de la conductivité σ en fonction du temps, avec sa tangente", tang: { t: t1, y: sg(t1), s: -slope }, pts: [{ t: t1, y: sg(t1) }, { t: t1 + tau, y: sf }] });
      const vT = pieges(v, LU, [
        { v: slope / k, fb: "Tu as oublié de diviser par le volume $V_0$ (en $\\mathrm{m^3}$).", erreur: "V₀ oublié" },
        { v: v / 1000, fb: "Le volume $V_0$ doit être converti en mètres cubes : $1\\ \\mathrm{L}=10^{-3}\\ \\mathrm{m^3}$.", erreur: "L et m³ confondus" },
        { v: v * 1000, fb: `$V_0=${V0}\\ \\mathrm{mL}=${num(VL, 3)}\\ \\mathrm{m^3}$ : tu as pris un volume mille fois trop petit ($1\\ \\mathrm{mL}=10^{-6}\\ \\mathrm{m^3}$).`, erreur: "L et m³ confondus" },
      ]);
      const sdT = pieges(sd, TOL, [
        { v: s0 / 2, fb: "Tu as pris $\\sigma_0/2$. $\\sigma$ ne tombe pas à zéro : $t_{1/2}$ se lit à mi-chemin entre $\\sigma_0$ et $\\sigma_f$.", erreur: "σ₀/2 lu à la place de σ(t½)" },
        { v: (k * xf) / 2, fb: `Tu as calculé $${k}\\,x$ seulement : c’est la variation de $\\sigma$, pas $\\sigma$.`, erreur: "variation seule prise pour σ" },
        { v: sf, fb: "Tu as mis $x_f$ dans la formule. À $t_{1/2}$, $x$ vaut seulement $x_f/2$.", erreur: "x_f pris à la place de x_f/2" },
      ]);
      return {
        enonce: `<p>On suit l’hydrolyse basique d’un ester, transformation totale : $\\mathrm{CH_3COOC_2H_5}+\\mathrm{HO^-}\\longrightarrow \\mathrm{CH_3COO^-}+\\mathrm{C_2H_5OH}$. Le volume est $V_0=${V0}\\ \\mathrm{mL}$ ; on mesure la conductivité $\\sigma$ de la solution. Avec $x$ en mol, $\\sigma=${frTex(s0, 2)}-${k}\\,x$ (en $\\mathrm{S\\cdot m^{-1}}$). L’avancement final est $x_f=${num(xf, 2)}\\ \\mathrm{mol}$. La tangente à la courbe $\\sigma(t)$ en $t_1=${tau}\\ \\mathrm{min}$ est tracée en tirets ; les deux points marqués sont des points de la tangente.</p>${fig}`,
        questions: [
          { type: "nombre", q: "Quelle est la valeur de $\\sigma(t_{1/2})$ ?", reponse: sd, tol: TOL, unite: "S·m⁻¹", indice: "À $t_{1/2}$, $x=x_f/2$.", pieges: sdT, sujet: "σ(t_{1/2}) à mi-chemin entre σ₀ et σ_f" },
          { type: "nombre", q: "Calcule la vitesse volumique de réaction à $t_1$, en $\\mathrm{mol\\cdot m^{-3}\\cdot min^{-1}}$.", reponse: v, tol: LU, unite: "mol·m⁻³·min⁻¹", indice: `$v=\\dfrac{1}{V_0}\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=-\\dfrac{1}{${k}\\,V_0}\\dfrac{\\mathrm{d}\\sigma}{\\mathrm{d}t}$ ; lis la pente de la tangente.`, pieges: vT, sujet: "v par la tangente à σ(t)" },
          qcm(h, "Au cours de la transformation, $\\sigma$ diminue. Pourquoi ?", "Un ion conducteur est remplacé par un ion moins conducteur",
            [{ t: "Le nombre d’ions de la solution diminue peu à peu", fb: "Ici le nombre d’ions ne change pas : un ion $\\mathrm{HO^-}$ disparaît, un ion $\\mathrm{CH_3COO^-}$ apparaît. La conductivité dépend de la nature des ions, pas seulement de leur nombre.", erreur: "conductance liée au seul nombre d’ions" },
              { t: "Le volume de la solution diminue à mesure qu’elle réagit", fb: "Le volume $V_0$ ne change pas : il est donné comme constant.", erreur: "volume supposé variable" }], "pourquoi σ varie"),
        ],
        correction: [
          { tex: `\\sigma(t_{1/2})=\\sigma_0-${k}\\times\\dfrac{x_f}{2}=${frTex(s0, 2)}-${k}\\times ${num(xf / 2, 2)}=${num(sd, 3)}\\ ${m("S\\cdot m^{-1}")}`, r: "à $t_{1/2}$, $x$ vaut $x_f/2$" },
          { tex: `v=-\\dfrac{1}{${k}\\,V_0}\\dfrac{\\mathrm{d}\\sigma}{\\mathrm{d}t}=\\dfrac{${num(slope, 3)}}{${k}\\times ${num(VL, 3)}}=${num(v, 3)}\\ ${m("mol\\cdot m^{-3}\\cdot min^{-1}")}`, r: "la pente de la tangente est négative ; V₀ est en mètres cubes" },
        ],
      };
    },
  },

  /* 7 : un problème complet, forme 2024 N partie 1 */
  {
    id: "cin-probleme",
    titre: "Un sujet complet : vrai ou faux, t½, vitesse",
    niveau: 3,
    capacites: [...CAP11(2), ...CAP(5, 6, 8, 10)],
    erreurs: ["transformation jugée terminée à 2 t½", "concentration niée comme facteur cinétique", "température niée comme facteur cinétique", "point marqué de la tangente pris pour un repère", "moitié de la fenêtre", "1/V oublié", "vitesse moyenne prise pour la vitesse à t₁", "t½ lu au double"],
    gen(h) {
      const sujet = h.int(0, 2) === 0;
      const xf = sujet ? S24.xf : h.pick([0.4, 0.5, 0.6, 0.8, 1.0]), td = sujet ? S24.tdemi : h.pick([12, 16, 20, 24, 30]), V = sujet ? S24.V : h.pick([100, 200, 250, 500]);
      const t1 = sujet ? S24.t1 : h.pick([40, 48, 60]);
      const tau = td / Math.LN2, VL = V / 1000, fn = (t) => xf * (1 - Math.exp(-t / tau)), x1 = fn(t1), s = (xf / tau) * Math.exp(-t1 / tau), v = s / VL;
      const tmax = 10 * td, p2 = Math.round(100 * (1 - 2 ** -2));
      const fig = svgCourbe({ fn, tmax, ymax: xf * 1.1, tl: { l: "t", u: "h" }, yl: { l: "x", u: "mmol" }, aria: "Courbe de l’avancement x en fonction du temps, avec la tangente (T) au point marqué", tang: { t: t1, y: x1, s }, pts: [{ t: t1, y: x1 }] });
      const L = (a, b, c) => `a : ${a} ; b : ${b} ; c : ${c}`;
      const tT = pieges(td, LU, [
        { v: t1, fb: "Le point marqué est celui de la tangente, en $t_1$ : ce n’est pas un repère de $t_{1/2}$.", erreur: "point marqué de la tangente pris pour un repère" },
        { v: tmax / 2, fb: "C’est la moitié de l’axe des temps, pas l’instant où $x=x_f/2$.", erreur: "moitié de la fenêtre" },
        { v: td * 2, fb: "Cette durée est le double de $t_{1/2}$ : relis l’abscisse du point où $x=x_f/2$.", erreur: "t½ lu au double" },
      ]);
      const vT = pieges(v, LU, [
        { v: s, fb: "C’est $\\mathrm{d}x/\\mathrm{d}t$ : il manque la division par $V$ en litres.", erreur: "1/V oublié" },
        { v: x1 / t1 / VL, fb: "Tu as divisé $x(t_1)$ par $t_1$ : c’est une vitesse moyenne, pas la pente de la tangente.", erreur: "vitesse moyenne prise pour la vitesse à t₁" },
      ]);
      return {
        enonce: `<p>On suit la dégradation d’une substance dans un volume $V=${V}\\ \\mathrm{mL}$. La droite (T) est la tangente à la courbe $x(t)$ en $t_1=${t1}\\ \\mathrm{h}$ ; le point marqué est son point de contact. La transformation est totale.</p>${fig}<p>a- La concentration initiale des réactifs est un facteur cinétique.<br>b- L’évolution d’un système est toujours terminée au bout de $2\\,t_{1/2}$.<br>c- La température est un facteur cinétique.</p>`,
        questions: [
          qcm(h, "Quelle ligne donne les bonnes réponses (vrai ou faux) pour a, b et c ?", L("vrai", "faux", "vrai"),
            [{ t: L("vrai", "vrai", "faux"), fb: `L’affirmation b est fausse : sur cette courbe, à $2\\,t_{1/2}$, $x$ n’atteint que ${p2} % de $x_f$. L’affirmation c est vraie : la température est un facteur cinétique.`, erreur: "transformation jugée terminée à 2 t½" },
              { t: L("faux", "vrai", "vrai"), fb: `L’affirmation a est vraie : la concentration des réactifs est un facteur cinétique. L’affirmation b est fausse : à $2\\,t_{1/2}$, $x$ n’atteint que ${p2} % de $x_f$.`, erreur: "concentration niée comme facteur cinétique" },
              { t: L("faux", "faux", "faux"), fb: "Les affirmations a et c sont vraies : la concentration des réactifs et la température sont des facteurs cinétiques.", erreur: "température niée comme facteur cinétique" }], "vrai ou faux sur les facteurs et t_{1/2}"),
          { type: "nombre", q: "Détermine graphiquement $t_{1/2}$, en heures.", reponse: td, tol: LU, unite: "h", indice: "Lis d’abord $x_f$ sur le palier, puis l’abscisse du point de la courbe où $x=x_f/2$.", pieges: tT, sujet: "lire t_{1/2}" },
          { type: "nombre", q: "Détermine la vitesse volumique de réaction à $t_1$, en $\\mathrm{mmol\\cdot L^{-1}\\cdot h^{-1}}$.", reponse: v, tol: LU, unite: "mmol·L⁻¹·h⁻¹", indice: "$v=\\dfrac{1}{V}\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}$ : choisis deux points éloignés de la droite (T), lis leurs coordonnées ; la pente vaut $\\Delta x/\\Delta t$ ; divise par $V$ en litres.", pieges: vT, sujet: "v à t₁" },
        ],
        correction: [
          { t: `a : vrai ; b : faux ; sur cette courbe, à $2\\,t_{1/2}$, $x$ ne vaut que ${p2} % de $x_f$ ; c : vrai.` },
          { t: `$x_f=${frTex(xf, 2)}\\ \\mathrm{mmol}$ se lit sur le palier ; $x_f/2=${frTex(xf / 2, 2)}\\ \\mathrm{mmol}$ est atteint à $t_{1/2}\\approx ${num(td, 2)}\\ \\mathrm{h}$.` },
          { tex: `v=\\dfrac{1}{V}\\left(\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}\\right)_{t_1}=\\dfrac{${num(s, 3)}}{${frTex(VL, 3)}}=${num(v, 3)}\\ ${m("mmol\\cdot L^{-1}\\cdot h^{-1}")}`, r: "la pente de la tangente, divisée par V en litres" },
        ],
      };
    },
  },

  /* 8 : chocs efficaces (PC, SM) */
  {
    id: "cin-chocs",
    titre: "Chocs efficaces et facteurs cinétiques",
    niveau: 1,
    filieres: ["PC", "SM"],
    capacites: CAPPCSM(6, 11),
    erreurs: ["température et concentration confondues", "tout choc fait réagir", "trop rapides, les entités ne réagiraient plus", "choc efficace lié au froid"],
    gen(h) {
      const mode = h.int(0, 1) === 0 ? "T" : "C";
      const q1 = mode === "T"
        ? qcm(h, "À concentration égale, on chauffe le mélange. Que deviennent les chocs efficaces par seconde ?", "Ils sont plus nombreux : les entités sont plus agitées",
          [{ t: "Ils sont aussi nombreux : seul compte le nombre d’entités", fb: "À température plus haute, les entités ont plus d’énergie : une plus grande part des chocs est efficace.", erreur: "température et concentration confondues" },
            { t: "Ils sont moins nombreux : trop rapides, les entités ne réagissent plus", fb: "Plus d’énergie, c’est plus de chocs efficaces, pas moins.", erreur: "trop rapides, les entités ne réagiraient plus" }], "chocs efficaces et température")
        : qcm(h, "À température égale, on double la concentration d’un réactif. Que deviennent les chocs efficaces par seconde ?", "Ils sont plus nombreux : les entités se rencontrent plus souvent",
          [{ t: "Ils sont aussi nombreux : la part de chocs efficaces ne change pas", fb: "La part efficace ne change pas, mais il y a plus de chocs en tout : les chocs efficaces sont plus nombreux.", erreur: "température et concentration confondues" },
            { t: "Chaque choc a plus d’énergie : les chocs efficaces sont plus nombreux", fb: "La concentration ne change pas l’énergie de chaque choc : elle change le nombre de rencontres.", erreur: "température et concentration confondues" }], "chocs efficaces et concentration");
      const q2 = qcm(h, "Qu’est-ce qui rend efficace un choc entre deux entités réactives ?", "Les entités qui se heurtent ont assez d’énergie",
        [{ t: "Les entités qui se heurtent sont toutes deux réactives", fb: "La plupart des chocs entre entités réactives ne sont pas efficaces : il faut assez d’énergie.", erreur: "tout choc fait réagir" },
          { t: "Les entités qui se heurtent sont à basse température", fb: "C’est à température élevée qu’il y a le plus de chocs efficaces : les entités ont plus d’énergie.", erreur: "choc efficace lié au froid" }], "tous les chocs ne sont pas efficaces");
      return {
        enonce: "<p>Dans un mélange de réactifs, une réaction se fait par des chocs entre entités. Un choc qui fait réagir les entités est un choc efficace.</p>",
        questions: [q1, q2],
        correction: [
          { t: mode === "T" ? "Chauffer donne plus d’énergie aux entités : une plus grande part des chocs est efficace." : "Plus d’entités par litre : plus de rencontres, donc plus de chocs efficaces par seconde, avec la même part efficace." },
          { t: "La plupart des chocs ne font pas réagir : il faut assez d’énergie." },
        ],
      };
    },
  },
];
