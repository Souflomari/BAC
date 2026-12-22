// @ts-nocheck
/**
 * Les exercices de la leçon « Le circuit RLC série : oscillations libres » (V3), sept gabarits. Format : voir modele.js.
 * Chaque réponse est calculée ici, à partir des fonctions de rlc-libre-outils.js ; le vérificateur
 * (scripts/pilotes-exercices.mjs) rejoue des centaines de tirages. Un leurre calculé qui retombe sur la bonne réponse
 * (à deux tolérances près) est retiré du tirage (`pieges`), et les tirages où deux grandeurs de natures différentes ont
 * le même chiffre sont REJETÉS (`tire`) : la règle B3, « un leurre mène toujours à un résultat faux ».
 *
 * Capacités : les mêmes identifiants (1.3.3.1 à 1.3.3.14) en PC, SM et SVT ; aucun gabarit n'est filtré par filière.
 * Le champ `cadre` donne le niveau du cadre (docs/bible/00-reussir-le-bac.md §4) : R ressources, E démarche expérimentale,
 * P problème ; les poids de tirage par filière (PC 50/15/35, SM 45/15/40, SVT 60/15/25) sont ceux du plan, sans
 * mécanisme de pondération dans la page d'exercices : aucun gabarit n'est exclu d'une filière.
 * Tirage : L de 10 mH à 1 H, C de 0,1 µF à 50 µF, U₀ de 4 à 12 V ; régimes selon le garde-fou : pseudo-périodique
 * seulement si R + r ≤ 0,2·√(L/C), apériodique seulement si R + r ≥ 4·√(L/C), jamais entre les deux. Une fois sur
 * deux, « On prend π² = 10 », comme les sujets 2019 à 2023.
 */
import { frTex, sciTex } from "./nombre.js";
import { energie, loi, PI2_SUJET } from "../rlc-libre-outils.js";

const CAP = (...ids) => ids.flatMap((id) => [`pc-pc ${id}`, `pc-sm ${id}`, `pc-svt ${id}`]);

/** retire les pièges qui tombent dans la tolérance de la bonne réponse (ou qui se répètent) */
function pieges(rep, tol, liste) {
  const seuil = tol.abs != null ? tol.abs : Math.abs(rep) * tol.rel;
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v)) continue;
    if (Math.abs(p.v - rep) <= 2 * seuil) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= (tol.abs != null ? tol.abs : Math.abs(q.v) * tol.rel))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) { let t = f(); for (let i = 0; i < 80 && !ok(t); i++) t = f(); return t; }
const sci = (x, c = 2) => sciTex(x, c);
const num = (x, n = 3) => {
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e5 || a < 1e-3)) return sci(x, n);
  const e = Math.floor(Math.log10(a || 1));
  return frTex(x, Math.max(0, n - 1 - e));
};
const prox = (a, b, rel = 0.03) => Math.abs(a - b) <= rel * Math.max(Math.abs(a), Math.abs(b));
const f1 = (v) => v.toFixed(1);
const encre = "var(--color-text-primary)", gris = "var(--color-text-secondary)", accent = "var(--color-signal)";
const LS = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1], CS = [0.1e-6, 0.5e-6, 1e-6, 2.5e-6, 5e-6, 10e-6, 12e-6, 50e-6], US = [4, 5, 6, 8, 10, 12];
const T0de = (L, C, pi2) => 2 * Math.sqrt(pi2 * L * C);
const PIV = (h) => (h.r() < 0.5 ? { pi2: PI2_SUJET, note: "On prend $\\pi^2 = 10$." } : { pi2: Math.PI ** 2, note: "" });
const unite = (x, [a, ua], [b, ub], [c, uc]) => (Math.abs(x) >= a ? [x / a, ua] : Math.abs(x) >= b ? [x / b, ub] : [x / c, uc]);
const tTex = (t) => { const [v, u] = unite(t, [1, "\\text{s}"], [1e-3, "\\text{ms}"], [1e-6, "\\mu\\text{s}"]); return `${num(v, 3)}\\ ${u}`; };
const tU = (t) => (Math.abs(t) >= 1 ? ["s", 1] : Math.abs(t) >= 1e-3 ? ["ms", 1e-3] : ["µs", 1e-6]);
const cTex = (c) => { const [v, u] = unite(c, [1e-3, "\\text{mF}"], [1e-6, "\\mu\\text{F}"], [1e-9, "\\text{nF}"]); return `${num(v, 3)}\\ ${u}`; };
const lTex = (l) => (l >= 1 ? `${num(l, 3)}\\ \\text{H}` : `${num(l * 1e3, 3)}\\ \\text{mH}`);
/** le préfixe affiché pour C : [facteur vers le farad, nom] (les mêmes seuils que cTex) */
const cF = (c) => (Math.abs(c) >= 1e-3 ? [1e-3, "mF"] : Math.abs(c) >= 1e-6 ? [1e-6, "µF"] : [1e-9, "nF"]);
/** l'indice d'une étiquette d'axe : u_C, E_e (un tspan abaissé) */
const et = (t) => String(t).replace(/_([A-Za-z]+)/g, '<tspan dy="4" font-size="10">$1</tspan><tspan dy="-4">​</tspan>');

/* ---------- les figures : une courbe sur quadrillage, des jetons de couleur seulement ---------- */
/** axeBas : l'axe zéro est le trait du bas (une grandeur positive, comme une énergie) ; sinon, le trait du milieu */
function figureU({ nx, ny, dxTxt, dyTxt, f, nbX = nx, aria, extra = "", axeBas = false }) {
  const L = 40, T = 20, W = 560, H = 36 * ny, dx = W / nx, dy = H / ny;
  let g = "";
  for (let i = 0; i <= nx; i++) g += `<line x1="${f1(L + i * dx)}" x2="${f1(L + i * dx)}" y1="${T}" y2="${T + H}" stroke="${gris}" stroke-width="${i === 0 ? 1.6 : 0.8}"/>`;
  for (let j = 0; j <= ny; j++) g += `<line x1="${L}" x2="${L + W}" y1="${f1(T + j * dy)}" y2="${f1(T + j * dy)}" stroke="${gris}" stroke-width="${j === (axeBas ? ny : ny / 2) ? 1.6 : 0.8}"/>`;
  let d = "";
  for (let i = 0; i <= 200; i++) { const x = (nbX * i) / 200; d += `${i ? "L" : "M"}${f1(L + x * dx)} ${f1((axeBas ? T + H : T + H / 2) - f(x) * dy)}`; }
  g += `<path d="${d}" fill="none" stroke="${encre}" stroke-width="2.5"/>`;
  g += `<text x="${L + W}" y="${T + H + 22}" text-anchor="end" font-size="14" fill="${encre}">${dxTxt}</text><text x="${L + 6}" y="${T - 6}" font-size="14" fill="${encre}">${dyTxt}</text>${extra}`;
  return `<svg viewBox="0 0 ${L + W + 20} ${T + H + 34}" role="img" aria-label="${aria}">${g}</svg>`;
}
/** trois petits schémas côte à côte : le montage de charge et de décharge, et ses variantes fautives */
function schemas(variantes) {
  const wire = (d) => `<path d="${d}" fill="none" stroke="${encre}" stroke-width="2"/>`;
  const txt = (x, y, s, a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="13" fill="${encre}">${s}</text>`;
  const un = (v, ox) => {
    const X = (x) => ox + x, y0 = 40, y1 = 130;
    let g = txt(X(95), 16, `(${"abc"[variantes.indexOf(v)]})`) ;
    g += `<circle cx="${X(10)}" cy="85" r="13" fill="none" stroke="${encre}" stroke-width="2"/>` + txt(X(10), 90, "G");
    g += wire(`M${X(10)} 72V${y0}H${X(46)}M${X(10)} 98V${y1}H${X(180)}`);
    if (v === "K1") {
      g += wire(`M${X(46)} ${y0}L${X(66)} ${y0 - 12}`) + txt(X(56), y0 - 18, "K") + wire(`M${X(72)} ${y0}H${X(105)}`);
    } else {
      g += `<circle cx="${X(46)}" cy="${y0}" r="2.5" fill="${encre}"/><circle cx="${X(46)}" cy="${y0 + 16}" r="2.5" fill="${encre}"/><circle cx="${X(66)}" cy="${y0}" r="2.5" fill="${encre}"/>` + wire(`M${X(66)} ${y0}L${X(47)} ${y0 - 7}`) + txt(X(58), y0 - 14, "K");
      g += wire(`M${X(46)} ${y0 + 16}H${X(30)}V${y1}`) + wire(`M${X(66)} ${y0}H${X(105)}`);
    }
    // le condensateur : en série avec R et la bobine, sauf dans le schéma « para » où il est en parallèle de la bobine
    if (v === "para") g += wire(`M${X(105)} ${y0}H${X(136)}`);
    else g += wire(`M${X(105)} ${y0}H${X(112)}`) + `<path d="M${X(112)} ${y0 - 10}V${y0 + 10}M${X(120)} ${y0 - 10}V${y0 + 10}" stroke="${encre}" stroke-width="2.5"/>` + wire(`M${X(120)} ${y0}H${X(136)}`) + txt(X(116), y0 - 16, "C");
    g += `<rect x="${X(136)}" y="${y0 - 6}" width="22" height="12" fill="none" stroke="${encre}" stroke-width="2"/>` + wire(`M${X(158)} ${y0}H${X(172)}`) + txt(X(147), y0 + 22, "R");
    g += wire(`M${X(172)} ${y0}V${y0 + 14}`) + `<path d="M${X(172)} ${y0 + 14}q9 6 0 12q9 6 0 12q9 6 0 12" fill="none" stroke="${encre}" stroke-width="2"/>` + wire(`M${X(172)} ${y0 + 50}V${y1}`);
    if (v === "para") {
      // le condensateur est branché aux bornes de la bobine, entre le haut du circuit et le fil du bas
      g += wire(`M${X(172)} ${y0}H${X(192)}V${y0 + 34}M${X(192)} ${y0 + 42}V${y1}H${X(172)}`) + `<path d="M${X(184)} ${y0 + 34}H${X(200)}M${X(184)} ${y0 + 42}H${X(200)}" stroke="${encre}" stroke-width="2.5"/>` + txt(X(206), y0 + 42, "C", "start");
      g += txt(X(164), y0 + 40, "(L, r)", "end");
    } else if (v === "court") {
      // un fil aux bornes de la bobine : elle est court-circuitée
      g += wire(`M${X(172)} ${y0 + 14}H${X(192)}V${y0 + 50}H${X(172)}`) + `<circle cx="${X(172)}" cy="${y0 + 14}" r="2.5" fill="${encre}"/><circle cx="${X(172)}" cy="${y0 + 50}" r="2.5" fill="${encre}"/>`;
      g += txt(X(164), y0 + 40, "(L, r)", "end");
    } else g += txt(X(164), y0 + 40, "(L, r)", "end");
    return g;
  };
  // un svg par schéma, dans une rangée qui passe à la ligne : côte à côte sur un grand écran, l'un sous l'autre au téléphone (lisibles)
  return `<div class="exos-rang" role="group" aria-label="Trois schémas de montage, a, b et c">${variantes.map((v, k) => `<svg viewBox="0 0 262 150" role="img" aria-label="Le schéma (${"abc"[k]})">${un(v, 4)}</svg>`).join("")}</div>`;
}

const qcm = (h, q, bonne, leurres) => ({ type: "qcm", q, options: h.melange([{ t: bonne, ok: true }, ...leurres.map(([t, fb, erreur]) => ({ t, fb, erreur }))]) });

export const EXERCICES = [
  /* 1 : la période propre, T₀ = 2π√(LC) */
  {
    id: "rlc-periode", titre: "La période propre d’un circuit LC", niveau: 1, cadre: "R",
    capacites: CAP("1.3.3.5", "1.3.3.12"),
    erreurs: ["√(L/C) pris pour √(LC)", "T₀ formée comme τ = RC", "préfixe non converti", "étalon de l’axe pris pour la période"],
    gen(h) {
      const { pi2, note } = PIV(h);
      const T = tire(() => ({ L: h.pick(LS), C: h.pick(CS) }), (t) => { const p = T0de(t.L, t.C, pi2); return p >= 2e-4 && p <= 0.1; });
      const T0 = T0de(T.L, T.C, pi2), [tu, tf] = tU(T0), tol = { rel: 0.02 };
      // un second circuit, annoncé comme tel : la même bobine, un autre condensateur C′, lu sur la figure
      const m = tire(() => { const nT = h.pick([3, 4, 5]), div = h.pick([0.1, 0.2, 0.5, 1, 2, 5]) * 1e-3, Tlu = nT * div; return { nT, div, Tlu, Cl: (Tlu * Tlu) / (4 * pi2 * T.L) }; }, (x) => !prox(x.Cl, T.C, 0.15) && x.Cl >= 0.1e-6 && x.Cl <= 50e-6);
      const { nT, div, Tlu, Cl } = m;
      const [fC1, uC1] = cF(T.C), [fC2, uC2] = cF(Cl);
      const f = (x) => 1.8 * Math.cos((2 * Math.PI * x) / nT);
      return {
        enonce: `<p>Un condensateur de capacité $C = ${cTex(T.C)}$ se décharge dans une bobine d’inductance $L = ${lTex(T.L)}$, de résistance négligeable. On remplace ensuite ce condensateur par un autre, de capacité inconnue $C'$, en gardant la bobine : la figure montre la tension $u_C$ de ce second circuit. ${note}</p>`,
        questions: [
          { type: "nombre", q: `Calcule la période propre $T_0$ du premier circuit, en ${tu}.`, reponse: T0 / tf, tol, unite: tu, indice: "$T_0 = 2\\pi\\sqrt{LC}$ : convertis $L$ en henrys et $C$ en farads avant de calculer.",
            pieges: pieges(T0 / tf, tol, [{ v: (2 * Math.sqrt(pi2 * T.L / T.C)) / tf, fb: "Tu as pris $2\\pi\\sqrt{L/C}$ : $\\sqrt{L/C}$ n’est pas une durée. C’est le produit $L\\,C$ qui fixe la période.", erreur: "√(L/C) pris pour √(LC)" }, { v: (T.L * T.C) / tf, fb: "Tu as formé $T_0 = L\\,C$, comme $\\tau = RC$. La période propre est $2\\pi\\sqrt{LC}$.", erreur: "T₀ formée comme τ = RC" }, { v: (2 * Math.sqrt(pi2 * T.L * (T.C / fC1))) / tf, fb: `Tu as utilisé la valeur de $C$ en ${uC1} comme si elle était en farads. Convertis $C$ en farads avant de calculer.`, erreur: "préfixe non converti" }]) },
          { type: "nombre", q: `Second circuit : le condensateur de capacité $C'$ et la même bobine ($L = ${lTex(T.L)}$). Sur la figure, la tension $u_C$ de ce circuit : une division vaut $${num(div * 1e3, 3)}\\ \\text{ms}$ en abscisse. Calcule $C'$, en ${uC2}.`, reponse: Cl / fC2, tol: { rel: 0.1 }, unite: uC2, indice: "Lis la période sur la courbe, entre deux maxima successifs, puis applique $T'_0 = 2\\pi\\sqrt{LC'}$.",
            pieges: pieges(Cl / fC2, { rel: 0.1 }, [{ v: (div * div) / (4 * pi2 * T.L) / fC2, fb: "Tu as pris l’échelle de l’axe, une division, pour la période. La période se compte sur la courbe.", erreur: "étalon de l’axe pris pour la période" }, { v: Cl, fb: `Tu as donné $C'$ en farads : la réponse est demandée en ${uC2}. Convertis avant de répondre.`, erreur: "préfixe non converti" }, ...(T.L < 1 ? [{ v: (Cl * 1e-3) / fC2, fb: "Tu as gardé $L$ en millihenrys. Convertis $L$ en henrys avant de calculer.", erreur: "préfixe non converti" }] : [])]) },
        ],
        figure: figureU({ nx: 10, ny: 4, dxTxt: "t", dyTxt: et("u_C"), f, nbX: 10, aria: "Une tension sinusoïdale sur un quadrillage, dix divisions en abscisse" }).replace("</svg>", `<text x="40" y="190" font-size="13" fill="${gris}">1 division = ${(div * 1e3).toLocaleString("fr-FR")} ms</text></svg>`),
        correction: [
          { tex: `T_0 = 2\\pi\\sqrt{LC} = ${tTex(T0)}`, r: "$L$ en henrys, $C$ en farads : le résultat est en secondes." },
          { tex: `C' = \\dfrac{T'^2_0}{4\\pi^2 L} = \\dfrac{(${num(Tlu * 1e3, 3)}\\times 10^{-3}\\ \\text{s})^2}{4\\pi^2 \\times ${num(T.L, 3)}} = ${cTex(Cl)}`, r: "On lit la période sur la courbe, puis on isole $C'$ dans $T'_0 = 2\\pi\\sqrt{LC'}$." },
        ],
      };
    },
  },

  /* 2 : le montage et les courbes (démarche expérimentale) */
  {
    id: "rlc-montage", titre: "Le montage, les courbes et l’oscilloscope", niveau: 2, cadre: "E",
    capacites: CAP("1.3.3.1", "1.3.3.2", "1.3.3.12", "1.3.3.13", "1.3.3.14"),
    erreurs: ["u_C comme en RC : une seule descente", "amortissement non reconnu", "u_L ou u_C prise pour l’image de i", "montage sans deuxième position de K", "bobine court-circuitée", "condensateur en parallèle de la bobine"],
    gen(h) {
      const lures = h.melange(["K1", "court", "para"]).slice(0, 2), vars = h.melange(["ok", ...lures]), bon = "abc"[vars.indexOf("ok")];
      const L = 0.1, C = 10e-6, Z = Math.sqrt(L / C), U = h.pick(US);
      const regs = h.melange([0, 0.15 * Z, 5 * Z]);
      const f = (Rt) => { const l = loi(Rt, L, C, U); const tmax = 3.2 * 2 * Math.PI * Math.sqrt(L * C); return (x) => (l.u(x * tmax / 6) / U) * 2.6; };
      const trois = `<div class="exos-rang" role="group" aria-label="Trois courbes de tension, a, b et c">${regs.map((Rt, k) => { const ox = 4, g = f(Rt); let d = ""; for (let i = 0; i <= 120; i++) { const x = (6 * i) / 120; d += `${i ? "L" : "M"}${f1(ox + 20 + x * 38)} ${f1(75 - g(x) * 22)}`; } return `<svg viewBox="0 0 262 150" role="img" aria-label="La courbe (${"abc"[k]})"><text x="${ox + 125}" y="16" text-anchor="middle" font-size="13" fill="${encre}">(${"abc"[k]})</text><line x1="${ox + 20}" x2="${ox + 250}" y1="75" y2="75" stroke="${gris}"/><line x1="${ox + 20}" x2="${ox + 20}" y1="20" y2="135" stroke="${gris}"/><path d="${d}" fill="none" stroke="${encre}" stroke-width="2.5"/></svg>`; }).join("")}</div>`;
      const iLC = "abc"[regs.indexOf(0)], iApe = "abc"[regs.indexOf(5 * Z)], iPse = "abc"[regs.indexOf(0.15 * Z)];
      const fausses = (bon0) => "abc".split("").filter((x) => x !== bon0);
      return {
        enonce: `<p>On étudie les oscillations libres d’un circuit : un générateur charge un condensateur $C$, puis un interrupteur $K$ à deux positions relie $C$ à une bobine $(L, r)$ et à un conducteur ohmique $R$ en série. Trois schémas sont proposés.</p>`,
        figure: schemas(vars) + trois,
        questions: [
          qcm(h, "Quel schéma, parmi (a), (b) et (c), convient à ces oscillations libres ?", `le schéma (${bon})`, fausses(bon).map((x) => { const v = vars["abc".indexOf(x)]; return [`le schéma (${x})`, v === "K1" ? `Dans le schéma (${x}), $K$ n’a qu’une position : le générateur reste dans la maille et $C$ ne se décharge pas seul dans la bobine.` : v === "court" ? `Dans le schéma (${x}), un fil court-circuite la bobine : $C$ se décharge dans $R$ seul, sans oscillation.` : `Dans le schéma (${x}), $C$ est en parallèle de la bobine : il doit être en série avec elle et avec $R$.`, v === "K1" ? "montage sans deuxième position de K" : v === "court" ? "bobine court-circuitée" : "condensateur en parallèle de la bobine"]; })),
          qcm(h, "Les trois courbes, sous les schémas, représentent $u_C(t)$ pour trois valeurs de $R$. Quelle courbe correspond à une résistance totale négligeable ?", `la courbe (${iLC})`, fausses(iLC).map((x) => [`la courbe (${x})`, x === iApe ? "Tu as choisi une courbe sans oscillation : $u_C$ décroît vers zéro comme en RC. Sans résistance, l’amplitude ne baisse pas." : "Tu as choisi une courbe dont l’amplitude baisse : la résistance dissipe de l’énergie. Sans résistance, l’amplitude reste constante.", x === iApe ? "u_C comme en RC : une seule descente" : "amortissement non reconnu"])),
          qcm(h, "On visualise $i(t)$ à l’oscilloscope : la voie $Y_2$ doit être branchée aux bornes…", "du conducteur ohmique", [["de la bobine", "$u_L = r\\,i + L\\,\\text{d}i/\\text{d}t$ n’est pas proportionnelle à $i$.", "u_L ou u_C prise pour l’image de i"], ["du condensateur", "$i = C\\,\\text{d}u_C/\\text{d}t$ : $u_C$ n’est pas proportionnelle à $i$.", "u_L ou u_C prise pour l’image de i"]]),
        ],
        correction: [{ t: `Le montage (${bon}) : $K$ à deux positions, $C$, $R$ et la bobine en série pour la décharge.` }, { t: `Sans résistance, l’amplitude de $u_C$ reste constante : courbe (${iLC}). La courbe (${iPse}) est pseudo-périodique, la courbe (${iApe}) apériodique.` }, { t: "$u_R = R\\,i$ est l’image de $i$, à $R$ près : la voie $Y_2$ est aux bornes du conducteur ohmique." }],
      };
    },
  },

  /* 3 : l'équation différentielle (LC, RLC, entretenu) */
  {
    id: "rlc-equation", titre: "L’équation différentielle de la décharge", niveau: 2, cadre: "R",
    capacites: CAP("1.3.3.3", "1.3.3.9", "1.3.3.11"),
    erreurs: ["signe perdu", "r oubliée dans l’équation", "équation du premier ordre, comme en RC", "(R + r)·C au lieu de (R + r)/L", "multiplié par L au lieu de diviser", "u_G oubliée dans l’équation", "signe de u_G perdu", "racine prise pour le coefficient", "préfixe non converti"],
    gen(h) {
      const cas = h.pick(["lc", "rlc", "ent"]), x = h.pick(["u_C", "q"]), X = x === "q" ? "q" : "u_C";
      const d2 = `\\dfrac{\\text{d}^2${X}}{\\text{d}t^2}`, d1 = `\\dfrac{\\text{d}${X}}{\\text{d}t}`;
      const bon = cas === "lc" ? `$${d2} + \\dfrac{1}{LC}\\,${X} = 0$` : cas === "rlc" ? `$${d2} + \\dfrac{R + r}{L}\\,${d1} + \\dfrac{1}{LC}\\,${X} = 0$` : `$${d2} + \\dfrac{R + r - k}{L}\\,${d1} + \\dfrac{1}{LC}\\,${X} = 0$`;
      const mk = (a, b) => `$${d2} + ${a}${b ? `${d1} + ` : ""}${b}$`;
      const lur = cas === "lc" ? [[`$${d2} - \\dfrac{1}{LC}\\,${X} = 0$`, "Tu as perdu un signe : les deux termes de la maille $u_C + u_L = 0$ sont de même signe.", "signe perdu"], [`$${d1} + \\dfrac{1}{LC}\\,${X} = 0$`, "Tu as écrit une équation du premier ordre, comme en RC. Ici $u_L$ dérive $i$, qui dérive $u_C$ : deux dérivées.", "équation du premier ordre, comme en RC"]]
        : cas === "rlc" ? [[`$${d2} + \\dfrac{R}{L}\\,${d1} + \\dfrac{1}{LC}\\,${X} = 0$`, "Tu as oublié $r$, qui est dans la bobine : la résistance totale est $R + r$.", "r oubliée dans l’équation"], [`$${d2} + (R + r)\\,C\\,${d1} + \\dfrac{1}{LC}\\,${X} = 0$`, "Tu as groupé $(R + r)\\,C$, comme dans RC. Ici le coefficient est $(R + r)/L$.", "(R + r)·C au lieu de (R + r)/L"]]
          : [[`$${d2} + \\dfrac{R + r + k}{L}\\,${d1} + \\dfrac{1}{LC}\\,${X} = 0$`, "Tu as perdu un signe : $u_G = k\\,i$ est dans le second membre de la maille, il passe à gauche avec un signe moins.", "signe de u_G perdu"], [`$${d2} + \\dfrac{R + r}{L}\\,${d1} + \\dfrac{1}{LC}\\,${X} = 0$`, "Tu as oublié $u_G$ : le générateur d’entretien est dans la maille.", "u_G oubliée dans l’équation"]];
      const T = tire(() => ({ L: h.pick(LS), C: h.pick(CS), R: h.pick([10, 20, 50, 100]), r: h.pick([5, 10, 20]) }), (t) => t.L / t.C > 100);
      const tol = { rel: 0.02 }, a1 = 1 / (T.L * T.C), a2 = (T.R + T.r) / T.L;
      const [fC, uC] = cF(T.C);
      const qs = [qcm(h, cas === "ent" ? `Quelle équation vérifie $${X}$ ?` : `On bascule $K$ en position 2. Quelle équation vérifie $${X}$ ?`, bon, lur)];
      qs.push({ type: "nombre", q: "Calcule le coefficient $1/(LC)$, en s⁻².", reponse: a1, tol, unite: "s⁻²", indice: "$L$ en henrys, $C$ en farads : $1/(LC)$ s’exprime en s⁻².",
        pieges: pieges(a1, tol, [{ v: 1 / Math.sqrt(T.L * T.C), fb: "Tu as pris $1/\\sqrt{LC}$, qui est $\\omega_0$. Le coefficient de l’équation est $1/(LC)$.", erreur: "racine prise pour le coefficient" }, { v: a1 * fC, fb: `Tu as utilisé la valeur de $C$ en ${uC} comme si elle était en farads. Convertis $C$ en farads avant de calculer.`, erreur: "préfixe non converti" }]) });
      if (cas !== "lc") qs.push({ type: "nombre", q: `On donne $R = ${num(T.R, 3)}\\ \\Omega$ et $r = ${num(T.r, 3)}\\ \\Omega$. Calcule le coefficient $(R + r)/L$, en s⁻¹.`, reponse: a2, tol, unite: "s⁻¹", indice: "Additionne $R$ et $r$ avant de diviser par $L$ en henrys.",
        pieges: pieges(a2, tol, [{ v: T.R / T.L, fb: "Tu as oublié $r$ : la résistance totale est $R + r$.", erreur: "r oubliée dans l’équation" }, { v: (T.R + T.r) * T.L, fb: "Tu as multiplié par $L$ au lieu de diviser. L’unité tranche : $(R + r)/L$ est en s⁻¹.", erreur: "multiplié par L au lieu de diviser" }]) });
      const eqTex = cas === "lc" ? `${d2} + \\dfrac{1}{LC}\\,${X} = 0` : cas === "rlc" ? `${d2} + \\dfrac{R + r}{L}\\,${d1} + \\dfrac{1}{LC}\\,${X} = 0` : `${d2} + \\dfrac{R + r - k}{L}\\,${d1} + \\dfrac{1}{LC}\\,${X} = 0`;
      const enonce = cas === "lc" ? `<p>Un condensateur $C = ${cTex(T.C)}$, préalablement chargé, est relié par un interrupteur $K$ à une bobine d’inductance $L = ${lTex(T.L)}$, de résistance négligeable. En position 2, $K$ ferme la maille sur le condensateur et la bobine.</p>`
        : cas === "rlc" ? `<p>Un condensateur $C = ${cTex(T.C)}$, préalablement chargé, est relié par un interrupteur $K$ à un conducteur ohmique $R$ et à une bobine $(L = ${lTex(T.L)},\\ r)$ en série. En position 2, $K$ ferme la maille sur ces trois dipôles.</p>`
          : `<p>Un condensateur $C = ${cTex(T.C)}$, un conducteur ohmique $R$ et une bobine $(L = ${lTex(T.L)},\\ r)$ sont en série avec un dispositif d’entretien qui impose la tension $u_G = k\\,i$.</p>`;
      return {
        enonce,
        questions: qs,
        correction: [{ tex: cas === "lc" ? `u_C + u_L = 0` : cas === "rlc" ? `u_C + R\\,i + r\\,i + L\\,\\dfrac{\\text{d}i}{\\text{d}t} = 0` : `u_C + (R + r)\\,i + L\\,\\dfrac{\\text{d}i}{\\text{d}t} = k\\,i`, r: "La maille, avec les flèches du schéma." }, { tex: x === "q" ? `u_C = \\dfrac{q}{C}\\quad\\text{et}\\quad i = \\dfrac{\\text{d}q}{\\text{d}t}` : `i = C\\,\\dfrac{\\text{d}u_C}{\\text{d}t}`, r: `${x === "q" ? "On remplace $u_C$ et $i$ pour obtenir une équation en $q$" : "On remplace $i$ (et donc $\\text{d}i/\\text{d}t$) pour obtenir une équation en $u_C$"} ; on divise par $L$.` }, { tex: eqTex, r: "L’équation différentielle." }, { tex: `\\dfrac{1}{LC} = ${num(a1, 3)}\\ \\text{s}^{-2}`, r: "$L$ en henrys, $C$ en farads." }, ...(cas !== "lc" ? [{ tex: `\\dfrac{R + r}{L} = ${num(a2, 3)}\\ \\text{s}^{-1}`, r: "$R$ et $r$ en ohms, $L$ en henrys." }] : [])],
      };
    },
  },

  /* 4 : la solution u_C = U₀ cos(2πt/T₀ + φ) et i(t) */
  {
    id: "rlc-solution", titre: "La solution : amplitude, phase et intensité", niveau: 1, cadre: "R",
    capacites: CAP("1.3.3.3", "1.3.3.4", "1.3.3.5"),
    erreurs: ["phase mal déterminée", "amplitude lue de crête à crête", "facteur 2π/T₀ oublié", "signe perdu en dérivant"],
    gen(h) {
      const { pi2, note } = PIV(h);
      const T = tire(() => ({ L: h.pick(LS), C: h.pick(CS), U: h.pick(US), cas: h.pick(["max", "min", "bas"]) }), (t) => { const p = T0de(t.L, t.C, pi2); return p >= 2e-4 && p <= 0.1; });
      const T0 = T0de(T.L, T.C, pi2), Im = ((2 * Math.PI) / T0) * T.C * T.U, tol = { rel: 0.02 };
      const phi = { max: "0", min: "\\pi", bas: "\\dfrac{\\pi}{2}" }[T.cas];
      const dec = { max: `$u_C(0) = ${num(T.U, 3)}\\ \\text{V}$, valeur maximale`, min: `$u_C(0) = -${num(T.U, 3)}\\ \\text{V}$, valeur minimale`, bas: "$u_C(0) = 0$, puis $u_C$ décroît" }[T.cas];
      const cand = ["0", "\\pi", "\\dfrac{\\pi}{2}", "-\\dfrac{\\pi}{2}"].filter((p) => p !== phi).slice(0, 3);
      return {
        enonce: `<p>Un circuit $LC$ de période propre $T_0 = ${tTex(T0)}$ oscille avec une amplitude $U_0 = ${num(T.U, 3)}\\ \\text{V}$ ; sa capacité est $C = ${cTex(T.C)}$. On écrit $u_C(t) = U_0\\cos\\left(\\dfrac{2\\pi t}{T_0} + \\varphi\\right)$. À l’instant initial : ${dec}. ${note}</p>`,
        questions: [
          qcm(h, "La phase initiale $\\varphi$ vaut…", `$${phi}$`, cand.map((p) => [`$${p}$`, "Tu as mal déterminé la phase : cherche $\\cos\\varphi$ à partir de la valeur de $u_C(0)$, puis le sens de variation.", "phase mal déterminée"])),
          { type: "nombre", q: "Calcule l’amplitude $I_m$ de l’intensité, en mA.", reponse: Im * 1e3, tol, unite: "mA", indice: "Dérive $q = C\\,u_C$ : $i = \\text{d}q/\\text{d}t$.",
            pieges: pieges(Im * 1e3, tol, [{ v: T.C * T.U * 1e3, fb: "Tu as oublié le facteur $2\\pi/T_0$ : la dérivée de $\\cos(at)$ contient $a$.", erreur: "facteur 2π/T₀ oublié" }, { v: 2 * T.U * ((2 * Math.PI) / T0) * T.C * 1e3, fb: "Tu as pris l’amplitude de crête à crête, $2\\,U_0$. $U_0$ est la valeur maximale de $u_C$.", erreur: "amplitude lue de crête à crête" }]) },
          qcm(h, "L’intensité $i(t)$ s’écrit…", `$i = -\\dfrac{2\\pi}{T_0}\\,C\\,U_0\\sin\\left(\\dfrac{2\\pi t}{T_0} + \\varphi\\right)$`, [[`$i = +\\dfrac{2\\pi}{T_0}\\,C\\,U_0\\sin\\left(\\dfrac{2\\pi t}{T_0} + \\varphi\\right)$`, "Tu as perdu un signe : la dérivée de $\\cos(u)$ est $-u'\\sin(u)$.", "signe perdu en dérivant"], [`$i = -C\\,U_0\\sin\\left(\\dfrac{2\\pi t}{T_0} + \\varphi\\right)$`, "Tu as oublié le facteur $2\\pi/T_0$ : la dérivée de $\\cos(at)$ contient $a$.", "facteur 2π/T₀ oublié"]]),
        ],
        correction: [{ tex: `\\varphi = ${phi}`, r: { max: "$u_C(0) = U_0$ donne $\\cos\\varphi = 1$ : $\\varphi = 0$.", min: "$u_C(0) = -U_0$ donne $\\cos\\varphi = -1$ : $\\varphi = \\pi$.", bas: "$u_C(0) = 0$ donne $\\cos\\varphi = 0$, donc $\\varphi = \\pm\\dfrac{\\pi}{2}$. Comme $u_C$ décroît, $\\dfrac{\\text{d}u_C}{\\text{d}t}(0) = -\\dfrac{2\\pi}{T_0}U_0\\sin\\varphi < 0$ : $\\sin\\varphi > 0$ et $\\varphi = \\dfrac{\\pi}{2}$." }[T.cas] }, { tex: `i = C\\,\\dfrac{\\text{d}u_C}{\\text{d}t} = -\\dfrac{2\\pi}{T_0}\\,C\\,U_0\\sin\\left(\\dfrac{2\\pi t}{T_0} + \\varphi\\right)`, r: "$i = \\text{d}q/\\text{d}t$ avec $q = C\\,u_C$ : on dérive $u_C$." }, { tex: `I_m = \\dfrac{2\\pi}{T_0}\\,C\\,U_0 = ${num(Im * 1e3, 3)}\\ \\text{mA}`, r: "L’amplitude de $i$ est le facteur devant le sinus." }],
      };
    },
  },

  /* 5 : l'énergie, enchaînée (problème) */
  {
    id: "rlc-energie", titre: "L’énergie : de T₀ à l’énergie dissipée", niveau: 3, cadre: "P",
    capacites: CAP("1.3.3.6", "1.3.3.7", "1.3.3.8"),
    erreurs: ["période lue entre deux maxima d’énergie", "E_m et E_e maximales ensemble", "énergies partagées à égalité", "½·C·(ΔU)² au lieu de l’écart des énergies", "½ oublié", "U₀ au lieu de U₀²", "E_t prise pour E_m", "E_e prise pour E_m"],
    gen(h) {
      const { pi2, note } = PIV(h);
      const T = tire(() => ({ L: h.pick(LS), C: h.pick(CS), U: h.pick([6, 8, 10, 12]), U2f: h.pick([0.85, 0.9, 0.95]), nom: h.pick(["\\Delta E", "E_j = |\\Delta E_t|", "|E_{th}|"]) }), (t) => { const p = T0de(t.L, t.C, pi2); return p >= 2e-4 && p <= 0.1; });
      const T0 = T0de(T.L, T.C, pi2), Et = energie(T.C, T.U), U2 = T.U * T.U2f, dE = energie(T.C, T.U) - energie(T.C, U2), tol = { rel: 0.02 };
      const [tu, tf] = tU(T0 / 2);
      const nx = 8, div = (T0 / 2) / 2, fE = (x) => 3.6 * Math.cos((Math.PI * x) / 2) ** 2;
      return {
        enonce: `<p>Un circuit $RLC$ peu amorti, de capacité $C = ${cTex(T.C)}$, est assimilé à un circuit $LC$ pour la première oscillation. L’énergie du condensateur $E_e(t)$ est tracée ci-dessous : deux maxima successifs sont séparés de $${tTex(T0 / 2)}$. La tension maximale est $U_0 = ${num(T.U, 3)}\\ \\text{V}$. ${note}</p>`,
        figure: figureU({ nx, ny: 4, dxTxt: "t", dyTxt: et("E_e"), f: fE, axeBas: true, nbX: nx, aria: "L’énergie du condensateur au cours du temps, deux maxima successifs séparés de deux divisions" }),
        questions: [
          { type: "nombre", q: `Déduis-en la période propre $T_0$ du circuit, en ${tu}.`, reponse: (T0) / tf, tol, unite: tu, indice: "$u_C$ change de signe, mais $E_e$ dépend de $u_C^2$.",
            pieges: pieges(T0 / tf, tol, [{ v: T0 / 2 / tf, fb: "Tu as lu la période de $E_e$ comme celle de $u_C$. $E_e$ est maximale deux fois par période : $T_0$ vaut le double.", erreur: "période lue entre deux maxima d’énergie" }]) },
          { type: "nombre", q: "Calcule l’inductance $L$ de la bobine, en mH.", reponse: T.L * 1e3, tol, unite: "mH", indice: "$L = T_0^2/(4\\pi^2 C)$, avec $C$ en farads.",
            pieges: pieges(T.L * 1e3, tol, [{ v: ((T0 / 2) ** 2 / (4 * pi2 * T.C)) * 1e3, fb: "Tu as utilisé la période de $E_e$ au lieu de $T_0$ : elle vaut $T_0/2$.", erreur: "période lue entre deux maxima d’énergie" }]) },
          { type: "nombre", q: "Calcule l’énergie totale $E_t$ du circuit, en µJ.", reponse: Et * 1e6, tol, unite: "µJ", indice: "Quand $u_C = U_0$, le courant est nul : $E_t = \\dfrac12\\,C\\,U_0^2$.",
            pieges: pieges(Et * 1e6, tol, [{ v: T.C * T.U * T.U * 1e6, fb: "Tu as oublié le ½ de l’énergie du condensateur.", erreur: "½ oublié" }, { v: 0.5 * T.C * T.U * 1e6, fb: "Tu as mis $U_0$ au lieu de $U_0^2$ : l’énergie suit le carré.", erreur: "U₀ au lieu de U₀²" }]) },
          { type: "nombre", q: `Après une oscillation, le maximum suivant de $u_C$, noté $u_2$, vaut $${num(U2, 3)}\\ \\text{V}$ : le circuit a dissipé de l’énergie. Calcule l’énergie dissipée entre les deux maxima, notée $${T.nom}$, en µJ.`, reponse: dE * 1e6, tol, unite: "µJ", indice: "À chaque maximum de $u_C$, $i = 0$ : $E_t = \\dfrac12\\,C\\,u_C^2$. Fais l’écart des énergies.",
            pieges: pieges(dE * 1e6, tol, [{ v: energie(T.C, T.U - U2) * 1e6, fb: "Tu as calculé $\\dfrac12\\,C\\,(\\Delta U)^2$. L’énergie suit le carré : on fait l’écart des énergies, pas celui des tensions.", erreur: "½·C·(ΔU)² au lieu de l’écart des énergies" }, { v: 2 * dE * 1e6, fb: "Tu as oublié le ½ dans l’énergie de chaque maximum.", erreur: "½ oublié" }]) },
          qcm(h, "Quand $E_m$ est maximale, $E_e$ est…", "nulle", [["maximale aussi", "Tu as cru que les deux énergies sont maximales ensemble. Quand $u_C$ est extrémale, $i = 0$ : $E_m$ est nulle.", "E_m et E_e maximales ensemble"], ["égale à la moitié de $E_t$", "À cet instant, le condensateur est vide : toute l’énergie est dans la bobine.", "énergies partagées à égalité"]]),
        ],
        correction: [{ tex: `T_0 = 2 \\times ${tTex(T0 / 2)} = ${tTex(T0)}`, r: "La période de $E_e$ est $T_0/2$." }, { tex: `L = \\dfrac{T_0^2}{4\\pi^2 C} = ${lTex(T.L)}`, r: "On isole $L$." }, { tex: `E_t = \\dfrac12 C U_0^2 = ${num(Et * 1e6, 3)}\\ \\mu\\text{J}`, r: "$i = 0$ quand $u_C$ est maximale." }, { tex: `${T.nom} = \\dfrac12 C \\left(U_0^2 - u_2^2\\right) = ${num(dE * 1e6, 3)}\\ \\mu\\text{J}`, r: "L’écart des énergies entre deux maxima de $u_C$, où $i = 0$ ; $u_2$ est le maximum suivant." }, { t: "Quand $E_m$ est maximale, $i$ est maximale et $u_C = 0$ : $E_e$ est nulle, toute l’énergie est dans la bobine." }],
      };
    },
  },

  /* 6 : l'entretien */
  {
    id: "rlc-entretien", titre: "L’entretien des oscillations", niveau: 3, cadre: "P",
    capacites: CAP("1.3.3.10", "1.3.3.11"),
    erreurs: ["R seule dans k", "k pris pour r", "R ajoutée au lieu de retranchée", "u_G oubliée dans l’équation", "signe de u_G perdu", "√(L/C) pris pour √(LC)", "k pris pour R + r au carré", "période imposée par le générateur d’entretien", "période raccourcie par l’entretien"],
    gen(h) {
      const { pi2, note } = PIV(h);
      const T = tire(() => ({ L: h.pick(LS), C: h.pick(CS), R: h.pick([5, 10, 20, 50]), r: h.pick([2, 5, 10, 20]), forme: h.pick(["k", "r"]) }), (t) => { const p = T0de(t.L, t.C, pi2); return p >= 2e-4 && p <= 0.1 && Math.sqrt(t.L / t.C) > 8 * (t.R + t.r); });
      const k0 = T.R + T.r, T0 = T0de(T.L, T.C, pi2), [tu, tf] = tU(T0), tol = { rel: 0.02 };
      const qs = [T.forme === "k"
        ? { type: "nombre", q: "Les oscillations sont entretenues : calcule la valeur de $k$, en Ω.", reponse: k0, tol, unite: "Ω", indice: "Que doit valoir le coefficient de $\\dfrac{\\text{d}u_C}{\\text{d}t}$ pour que l’amortissement disparaisse ?", pieges: pieges(k0, tol, [{ v: T.R, fb: "Tu as oublié $r$ : la résistance totale est $R + r$.", erreur: "R seule dans k" }, { v: k0 * k0, fb: "Tu as élevé au carré : $k$ égale $R + r$, sans carré.", erreur: "k pris pour R + r au carré" }]) }
        : { type: "nombre", q: `Le dispositif d’entretien a pour coefficient $k = ${num(k0, 3)}\\ \\Omega$ et $R = ${num(T.R, 3)}\\ \\Omega$. Calcule la résistance $r$ de la bobine, en Ω.`, reponse: T.r, tol, unite: "Ω", indice: "Oscillations entretenues : $k = R + r$.", pieges: pieges(T.r, tol, [{ v: k0, fb: "Tu as pris $k$ pour $r$ : $k = R + r$, il faut retrancher $R$.", erreur: "k pris pour r" }, { v: k0 + T.R, fb: "Tu as ajouté $R$ au lieu de la retrancher : $r = k - R$.", erreur: "R ajoutée au lieu de retranchée" }]) },
      qcm(h, "Avec $u_G = k\\,i$, le coefficient de $\\dfrac{\\text{d}u_C}{\\text{d}t}$ dans l’équation de $u_C$ vaut…", "$\\dfrac{R + r - k}{L}$", [["$\\dfrac{R + r + k}{L}$", "Tu as perdu un signe : $k\\,i$ passe du second membre au premier, avec un signe moins.", "signe de u_G perdu"], ["$\\dfrac{R + r}{L}$", "Tu as oublié $u_G$ : le générateur d’entretien est dans la maille.", "u_G oubliée dans l’équation"]]),
      qcm(h, "Une fois l’entretien réglé, la période des oscillations est…", "la période propre $T_0$ du circuit $LC$", [["la période que le générateur impose au circuit", "Tu as cru que le générateur impose sa période. Il compense seulement l’énergie dissipée : le circuit garde sa période propre.", "période imposée par le générateur d’entretien"], ["plus courte que $T_0$, à cause de l’entretien", "Tu as cru que l’entretien change la période. Il rend l’énergie perdue sans modifier le rythme du circuit.", "période raccourcie par l’entretien"]]),
      { type: "nombre", q: `Calcule cette période, en ${tu}.`, reponse: T0 / tf, tol, unite: tu, indice: "L’équation redevient celle du circuit $LC$ : $T_0 = 2\\pi\\sqrt{LC}$.", pieges: pieges(T0 / tf, tol, [{ v: (2 * Math.sqrt(pi2 * T.L / T.C)) / tf, fb: "Tu as pris $2\\pi\\sqrt{L/C}$ : $\\sqrt{L/C}$ n’est pas une durée. C’est le produit $L\\,C$ qui fixe la période.", erreur: "√(L/C) pris pour √(LC)" }]) }];
      return {
        enonce: `<p>Un circuit série : condensateur $C = ${cTex(T.C)}$, bobine $(L = ${lTex(T.L)},\\ r)$, conducteur ohmique $R$ et un générateur d’entretien de tension $u_G = k\\,i$. ${T.forme === "k" ? `$R = ${num(T.R, 3)}\\ \\Omega$ et $r = ${num(T.r, 3)}\\ \\Omega$.` : ""} ${note}</p>`,
        questions: qs,
        correction: [{ tex: `u_C + (R + r)\\,i + L\\,\\dfrac{\\text{d}i}{\\text{d}t} = k\\,i`, r: "La maille, avec $u_G = k\\,i$." }, { tex: T.forme === "k" ? `k = R + r = ${num(k0, 3)}\\ \\Omega` : `r = k - R = ${num(T.r, 3)}\\ \\Omega`, r: "Le terme en $\\text{d}u_C/\\text{d}t$ disparaît quand $R + r - k = 0$ : les oscillations sont entretenues." }, { tex: `T_0 = 2\\pi\\sqrt{LC} = ${tTex(T0)}`, r: "L’équation est celle du circuit $LC$." }],
      };
    },
  },

  /* 7 : un problème complet, forme 2020 N II puis III */
  {
    id: "rlc-probleme", titre: "Un problème complet : oscillations libres puis entretenues", niveau: 3, cadre: "P",
    capacites: CAP("1.3.3.1", "1.3.3.5", "1.3.3.8", "1.3.3.11", "1.3.3.12"),
    erreurs: ["u_C comme en RC : une seule descente", "étalon de l’axe pris pour la période", "demi-période lue pour la période", "C = T₀²·L au lieu de T₀²/(4π²L)", "½ oublié", "R seule dans k", "amortissement non reconnu", "pseudo-période prise nettement plus courte que T₀", "pseudo-période prise nettement plus longue que T₀"],
    gen(h) {
      const { pi2, note } = PIV(h);
      const T = tire(() => ({ L: h.pick([0.05, 0.1, 0.2, 0.5, 1]), n: h.pick([3, 4, 5]), div: h.pick([0.5, 1, 2]) * 1e-3, U: h.pick([6, 8, 10, 12]), R: h.pick([5, 10, 20]), r: h.pick([2, 5, 10]) }), (t) => {
        // le garde-fou du régime : pseudo-périodique seulement si R + r ≤ 0,2·√(L/C), et un amortissement qui se voit sur la figure
        const tp = t.n * t.div, c = (tp * tp) / (4 * pi2 * t.L);
        return t.R + t.r <= 0.2 * Math.sqrt(t.L / c) && Math.exp(-((t.R + t.r) / (2 * t.L)) * tp) <= 0.85;
      });
      const Tp = T.n * T.div, C = (Tp * Tp) / (4 * pi2 * T.L), tol = { rel: 0.02 }, Et = energie(C, T.U), k0 = T.R + T.r;
      const lam = (T.R + T.r) / (2 * T.L), om = (2 * Math.PI) / Tp, f = (x) => { const t = x * T.div; return 1.9 * Math.exp(-lam * t) * (Math.cos(om * t) + (lam / om) * Math.sin(om * t)); };
      return {
        enonce: `<p>On étudie un circuit $RLC$ série avec une bobine $L = ${lTex(T.L)}$. Le condensateur, chargé sous $U_0 = ${num(T.U, 3)}\\ \\text{V}$, se décharge ; on enregistre $u_C(t)$ (figure : une division vaut $${num(T.div * 1e3, 3)}\\ \\text{ms}$). ${note}</p>`,
        figure: figureU({ nx: 10, ny: 4, dxTxt: "t", dyTxt: et("u_C"), f, aria: "Une tension qui oscille en perdant de l’amplitude, dix divisions en abscisse" }),
        questions: [
          qcm(h, "Le régime observé est…", "pseudo-périodique", [["apériodique", "Tu as vu une décroissance sans oscillation, comme en RC. Ici $u_C$ oscille en perdant de l’amplitude.", "u_C comme en RC : une seule descente"], ["périodique", "L’amplitude diminue : ce n’est pas le circuit sans résistance. Il y a amortissement.", "amortissement non reconnu"]]),
          { type: "nombre", q: "Détermine la capacité $C$, en µF.", reponse: C * 1e6, tol, unite: "µF", indice: "La pseudo-période se lit entre deux maxima successifs ; on la prend égale à la période propre $T_0$.",
            pieges: pieges(C * 1e6, tol, [{ v: ((T.div ** 2) / (4 * pi2 * T.L)) * 1e6, fb: "Tu as pris l’échelle de l’axe, une division, pour la période.", erreur: "étalon de l’axe pris pour la période" }, { v: (((Tp / 2) ** 2) / (4 * pi2 * T.L)) * 1e6, fb: "Tu as lu la demi-pseudo-période pour la période.", erreur: "demi-période lue pour la période" }, { v: (Tp * Tp * T.L) / (4 * pi2) * 1e6, fb: "Tu as multiplié par $L$ au lieu de diviser : $C = T_0^2/(4\\pi^2 L)$.", erreur: "C = T₀²·L au lieu de T₀²/(4π²L)" }]) },
          { type: "nombre", q: "Calcule l’énergie totale initiale $E_t$, en µJ.", reponse: Et * 1e6, tol, unite: "µJ", indice: "Au départ, $i = 0$ : $E_t = \\dfrac12\\,C\\,U_0^2$.", pieges: pieges(Et * 1e6, tol, [{ v: energie(C, T.U) * 2e6, fb: "Tu as oublié le ½ de l’énergie du condensateur.", erreur: "½ oublié" }]) },
          { type: "nombre", q: `La résistance totale de la maille vaut $R + r$ avec $R = ${num(T.R, 3)}\\ \\Omega$ et $r = ${num(T.r, 3)}\\ \\Omega$. Pour entretenir les oscillations, calcule le coefficient $k$ du dispositif $u_G = k\\,i$, en Ω.`, reponse: k0, tol, unite: "Ω", indice: "Le générateur doit compenser quelle perte ?", pieges: pieges(k0, tol, [{ v: T.R, fb: "Tu as oublié $r$ : la résistance totale est $R + r$.", erreur: "R seule dans k" }]) },
          qcm(h, "On double la résistance totale $R + r$ de la maille, sans changer $L$ ni $C$ ; elle reste petite devant $\\sqrt{L/C}$. La période des oscillations est alors…", "voisine de la période propre $T_0$ du circuit $LC$", [["nettement plus courte que la période propre $T_0$ du circuit $LC$", "Tu as cru que plus $R$ est grande, plus ça oscille vite. Tant que le régime reste pseudo-périodique, $R$ ne change presque pas le rythme.", "pseudo-période prise nettement plus courte que T₀"], ["nettement plus longue que la période propre $T_0$ du circuit $LC$", "Tu as cru que $R$ ralentit nettement les oscillations. Elle diminue leur amplitude, mais la pseudo-période reste voisine de $T_0$.", "pseudo-période prise nettement plus longue que T₀"]]),
        ],
        correction: [{ tex: `T \\approx T_0 = ${T.n} \\times ${num(T.div * 1e3, 3)}\\ \\text{ms} = ${tTex(Tp)}`, r: "La pseudo-période se lit sur la courbe, entre deux maxima." }, { tex: `C = \\dfrac{T_0^2}{4\\pi^2 L} = ${cTex(C)}`, r: "On isole $C$." }, { tex: `E_t = \\dfrac12 C U_0^2 = ${num(Et * 1e6, 3)}\\ \\mu\\text{J}`, r: "$i = 0$ au départ." }, { tex: `k = R + r = ${num(k0, 3)}\\ \\Omega`, r: "Le générateur compense l’effet Joule." }, { t: "Doubler $R + r$ ne change presque pas la période : tant que $R + r$ reste petite devant $\\sqrt{L/C}$, la pseudo-période reste voisine de $T_0$. $R$ agit sur l’amplitude, pas sur le rythme." }],
      };
    },
  },
];
