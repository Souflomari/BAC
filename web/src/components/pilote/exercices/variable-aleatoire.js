// @ts-nocheck
/**
 * Les exercices de la leçon « Un nombre au hasard » (variable aléatoire et loi binomiale). Format : voir modele.js.
 * Chaque loi est calculée deux fois, par la formule et en écrivant tous les cas un à un (`pareil`, `depuis`,
 * variable-aleatoire-outils.js) : un tirage où les deux ne s'accordent pas s'arrête.
 *
 * Dans l'ordre de la leçon : la loi d'un nombre de boules ; l'espérance d'un gain, ou d'une loi à compléter ; la variance ; la loi
 * binomiale ; la reconnaître ; la forme du bac (2017 et 2023 rattrapages, 2018 et 2023 normales) ; sa variante SM (2010 et 2013 rattrapages).
 * Rejets : l'espérance entière, égale à la moyenne simple des valeurs ou à la valeur la plus probable ; E(X²) − E(X) égale à V ou à σ ;
 * deux réponses trop proches pour que le retour soit sûr.
 * Les questions d'un exercice sont à l'écran ensemble : aucune ne porte la valeur demandée par une autre.
 * Capacités : cadre 2025, maths-sexp 2.5.5 et 2.5.6, maths-sm 2.3.5 et 2.3.7.
 */
import { bin, binom, comb, depuis, esp, esp2, fois, loi, memes, pareil, plus, prob, red, tirages, varr } from "../variable-aleatoire-outils.js";

const LOI = ["maths-sexp 2.5.5", "maths-sm 2.3.5"], BIN = ["maths-sexp 2.5.6", "maths-sm 2.3.7"];
const E = {
  egal: "des valeurs crues également probables", valeur: "une valeur oubliée, ou de trop", melange: "valeur et probabilité confondues", signe: "une perte comptée positive", simple: "l’espérance prise pour la moyenne simple",
  carre: "le carré mal placé", signeV: "la variance à l’envers", echecs: "les échecs oubliés", chemins: "le nombre de chemins oublié", np: "les paramètres confondus", faux: "loi binomiale mal reconnue", evt: "un événement mal traduit", compte: "un tirage mal compté", somme: "la somme non contrôlée", urne: "l’urne qui change, oubliée", ajout: "des probabilités ajoutées à tort", court: "un chemin arrêté trop tôt", fv: "la formule de V(X) incomplète",
};
const nTex = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
const fr = ([a, b]) => (b === 1 ? nTex(a) : a < 0 ? `-\\dfrac{${nTex(-a)}}{${nTex(b)}}` : `\\dfrac{${nTex(a)}}{${nTex(b)}}`);
const rd = ([a, b]) => { const [x, y] = red([Math.abs(a), b]); return [a < 0 ? -x : x, y]; };
/** a/b = c/d, ou a/b seul quand la fraction est déjà simplifiée */
const frS = (f) => { const r = rd(f); return r[1] === f[1] ? fr(f) : `${fr(f)}=${fr(r)}`; };
const dec = (x, n = 4) => String(Math.round(x * 10 ** n) / 10 ** n).replace(".", "{,}");
const val = ([a, b]) => a / b;
const tirer = (f, bon = () => true) => { for (let i = 0; i < 6000; i++) { const r = f(); if (r && bon(r)) return r; } throw new Error("variable-aleatoire : aucun tirage valide"); };
const loin = (...F) => F.every((f, i) => F.every((g, j) => j <= i || Math.abs(val(f) - val(g)) > 0.012));
const qcm = (h, q, bonne, fautes, indice) => ({ type: "qcm", q, options: h.melange([{ t: bonne, ok: true }, ...fautes.map(([t, fb, erreur]) => ({ t, fb, erreur }))]), indice });
const LIRE = " (une fraction, ou une valeur à $0{,}001$ près)";
/** un nombre à écrire : [valeur, retour, erreur] pour chaque erreur visée ; les pièges se distinguent de la réponse et entre eux */
const nombre = (q, f, L, indice, { unite = LIRE, tol = 0.001, p = false } = {}) => ({
  type: "nombre", q: q + unite, reponse: val(f), tol: { abs: tol }, indice,
  pieges: L.reduce((a, [g, fb, erreur]) => { const v = val(g); return Number.isFinite(v) && v !== 0 && Math.abs(v - val(f)) > 2 * tol && a.every((x) => Math.abs(x.v - v) > 2 * tol) ? [...a, { v, fb: p && v > 1 ? `${fb} Et une probabilité ne dépasse jamais 1.` : fb, erreur }] : a; }, []),
});
const proba = (q, f, L, indice) => nombre(q, f, L, indice, { p: true });
const reste = (k) => (k === 1 ? "l’autre" : "les autres");
const mot = (k) => ["zéro", "une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"][k];
const bl = (k, c) => `${mot(k)} boule${k > 1 ? "s" : ""} ${c}${k > 1 ? "s" : ""}`;
const Maj = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const suiteDe = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const liste = (L) => (L.length > 1 ? `$${L.slice(0, -1).join("$, $")}$ et $${L[L.length - 1]}$` : `$${L[0]}$`);
const C = (n, k) => `C_{${n}}^{${k}}`;
const TD = "border:1px solid var(--color-border-soft);padding:6px 8px;text-align:center";
/** le tableau d'une loi ; une case vide : null */
const tableau = (x, f, X = "X") => `<table style="border-collapse:collapse;margin:8px 0;width:100%;font-size:.9375rem;font-variant-numeric:tabular-nums"><tbody><tr><th scope="row" style="${TD};text-align:left;font-weight:700">$${X}=x_i$</th>${x.map((v) => `<td style="${TD}">$${v}$</td>`).join("")}</tr><tr><th scope="row" style="${TD};text-align:left;font-weight:700">$p(${X}=x_i)$</th>${f.map((g) => `<td style="${TD}">${g ? `$\\dfrac{${g[0]}}{${g[1]}}$` : ""}</td>`).join("")}</tr></tbody></table>`;
const produits = (L) => L.x.map((x, i) => `${x < 0 ? `(${x})` : x}\\times\\dfrac{${L.n[i]}}{${L.d}}`).join("+");
const simple = (L) => [L.x.reduce((a, b) => a + b, 0), L.x.length];
const mode = (L) => L.x[L.n.indexOf(Math.max(...L.n))];
/** X = nombre de boules de la première couleur dans un tirage simultané de m boules */
const loiUrne = (r, b, m) => { const lo = Math.max(0, m - b), hi = Math.min(m, r), K = suiteDe(lo, hi); return pareil(loi(K, K.map((k) => comb(r, k) * comb(b, m - k)), comb(r + b, m)), depuis(tirages(r + b, m, "simultane").map((t) => t.filter((i) => i < r).length))); };
/** X = rang de la première blanche : w blanches, k noires, sans remise */
const loiArret = (w, k) => {
  const n = w + k, K = suiteDe(1, k + 1), F = K.map((j) => { let f = [1, 1]; for (let i = 0; i < j - 1; i++) f = fois(f, [k - i, n - i]); return fois(f, [w, n - j + 1]); }), d = tirages(n, k + 1, "successif").length;
  return pareil(loi(K, F.map(([a, b]) => (a * d) / b), d), depuis(tirages(n, k + 1, "successif").map((t) => t.findIndex((i) => i < w) + 1)));
};
const COUL = [["rouge", "bleue"], ["verte", "noire"], ["blanche", "rouge"], ["jaune", "verte"]];
/** p et q d'une binomiale, écrits */
const pq = ([a, b]) => [`\\left(\\dfrac{${a}}{${b}}\\right)`, `\\left(\\dfrac{${b - a}}{${b}}\\right)`];
const pui = (x, k) => (k === 0 ? "" : k === 1 ? x : `${x}^{${k}}`);
const ligne = (n, f, k, { c = true, e = k, q = n - k } = {}) => { const [P, Q] = pq(f); return `$${[c ? C(n, k) : "", pui(P, e), pui(Q, q)].filter(Boolean).join("\\times ")}$`; };

/** ce que l'on répète n fois, de probabilité p : l'énoncé, le succès */
const REPETER = [
  (h) => { const k = h.pick([1, 2, 4]); return { p: [k, 6], dit: (n) => `On lance ${mot(n)} fois un dé équilibré.`, succes: k === 1 ? "le dé donne 6" : k === 2 ? "le dé donne 5 ou 6" : "le dé donne 4 ou moins", compte: k === 1 ? "de 6 obtenus" : k === 2 ? "de 5 et de 6 obtenus" : "de lancers qui donnent 4 ou moins" }; },
  (h) => { const [a, b] = tirer(() => [h.int(1, 4), h.int(2, 5)], ([a, b]) => a !== b && a + b >= 4 && a + b <= 7); const [c, d] = h.pick(COUL); return { p: [a, a + b], dit: (n) => `Une urne contient ${bl(a, c)} et ${bl(b, d)}, indiscernables au toucher. On tire au hasard ${mot(n)} boules, successivement et avec remise.`, succes: `la boule est ${c}`, compte: `de boules ${c}s tirées` }; },
  (h) => { const [a, b] = h.pick([[1, 4], [3, 4], [1, 5], [2, 5], [3, 5]]); return { p: [a, b], dit: (n) => `Une roue a ${mot(b)} secteurs égaux, dont ${a === 1 ? "un gagnant" : `${mot(a)} gagnants`}. On la fait tourner ${mot(n)} fois.`, succes: "la roue s’arrête sur un secteur gagnant", compte: "de tours gagnants" }; },
];

export const EXERCICES = [
  /* 1 — la loi d'un nombre de boules */
  {
    id: "loi-urne", titre: "La loi d’un nombre de boules", niveau: 1, capacites: LOI,
    erreurs: [E.valeur, E.egal, E.compte, E.evt],
    gen(h) {
      const [c, d] = h.pick(COUL);
      const [r, b, m, k] = tirer(() => { const r = h.int(2, 5), b = h.int(2, 5), m = h.pick([2, 3]); return [r, b, m, h.int(1, 2)]; }, ([r, b, m, k]) => {
        if (r === m || r + b < 5 || r + b > 9 || k > Math.min(r, m) || m - k > b) return false; const L = loiUrne(r, b, m), T = L.d;
        return L.x.length >= 3 && L.x[0] === 0 && k !== L.x[0] && loin(prob(L, k), [1, L.x.length], [comb(r, k), T], [comb(r, k) + comb(b, m - k), T]) && loin([T - L.n[0], T], prob(L, 1), prob(L, 0), [1, 2]);
      });
      const L = loiUrne(r, b, m), T = L.d, n = r + b, hi = L.x[L.x.length - 1], au = [T - L.n[0], T], trop = suiteDe(0, hi + 1);
      return {
        enonce: `<p>Une urne contient ${bl(r, c)} et ${bl(b, d)}, indiscernables au toucher. On tire au hasard et simultanément ${mot(m)} boules.</p><p>$X$ est le nombre de boules ${c}s tirées.</p>`,
        questions: [
          qcm(h, "Quelles valeurs $X$ peut-elle prendre ?", liste(L.x), [
            [liste(suiteDe(1, hi)), `On peut tirer ${mot(m)} boules ${d}s : la valeur $0$ existe.`, E.valeur],
            [liste(trop), r > m ? `Il y a ${mot(r)} boules ${c}s, mais on n’en tire que ${mot(m)} en tout.` : `On tire ${mot(m)} boules, mais l’urne n’a que ${mot(r)} boules ${c}s.`, E.valeur],
            [liste(suiteDe(1, hi + 1)), `Deux choses à revoir : la valeur $0$ existe, et la valeur $${hi + 1}$ est impossible.`, E.valeur]], `Combien de boules ${c}s au minimum ? Et au maximum ?`),
          proba(`Que vaut $p(X=${k})$ ?`, prob(L, k), [
            [[1, L.x.length], "Les valeurs de $X$ n’ont pas la même chance. Ce sont les tirages qui ont la même chance.", E.egal],
            [[comb(r, k), T], `Tu as choisi ${k > 1 ? `les ${c}s` : `la ${c}`} seulement. Il faut aussi choisir ${m - k > 1 ? "les autres boules" : "l’autre boule"}.`, E.compte],
            [[comb(r, k) + comb(b, m - k), T], "Les unes, puis les autres : on multiplie, on n’ajoute pas.", E.compte]], `Choisis d’abord ${k > 1 ? `les ${mot(k)} boules ${c}s` : `la boule ${c}`}, puis ${reste(m - k)}.`),
          proba(`Quelle est la probabilité de tirer au moins une boule ${c} ?`, au, [
            [prob(L, 1), "C’est « exactement une ». Deux ou plus conviennent aussi.", E.evt], [prob(L, 0), "C’est le contraire : aucune.", E.evt]], `Le contraire est plus court : aucune boule ${c}.`),
        ],
        correction: [
          { t: `$X$ prend les valeurs ${liste(L.x)} : on peut ne tirer que des ${d}s, et ${r > m ? `on ne tire que ${mot(m)} boules` : `il n’y a que ${mot(r)} ${c}s`}.` },
          { tex: `p(X=${k})=\\dfrac{${C(r, k)}\\times ${C(b, m - k)}}{${C(n, m)}}=${frS(prob(L, k))}`, r: "Tirage simultané, boules indiscernables : tous les tirages ont la même chance." },
          { tex: `p(X\\geq 1)=1-p(X=0)=1-${fr(prob(L, 0))}=${frS(au)}`, r: `Aucune boule ${c} : ${mot(m)} boules ${d}s.` },
          { tex: L.x.map((x, i) => `\\dfrac{${L.n[i]}}{${T}}`).join("+") + "=1", r: "Contrôle : la somme de toutes les probabilités de la loi." },
        ],
      };
    },
  },

  /* 2 — l'espérance : un jeu, ou une loi à compléter */
  {
    id: "esperance", titre: "L’espérance", niveau: 1, capacites: LOI,
    erreurs: [E.egal, E.signe, E.simple, E.melange, E.somme, E.evt, E.compte],
    gen(h) {
      if (h.pick([true, false])) {
        const [k, a, c] = tirer(() => [h.pick([1, 2]), h.int(4, 30), h.int(2, 9)], ([k, a, c]) => { const e = [k * a - (6 - k) * c, 6], z = (c * (6 - k)) / k; return Number.isInteger(z) && z !== a && a !== c && e[0] % 6 !== 0 && loin(e, [a - c, 2], [k * a + (6 - k) * c, 6], [k, 6], [k * a - k * c, 6], [(6 - k) * a - k * c, 6]); });
        const G = depuis(suiteDe(1, 6).map((f) => (f > 6 - k ? a : -c))), e = esp(G), z = (c * (6 - k)) / k, faces = k === 1 ? "6" : "5 ou 6";
        const o = (u, v, s) => `$p(G=${a})=\\frac{${u}}{6}$ et ${"$"}{p(G=${s < 0 ? "-" : ""}${c})=\\frac{${v}}{6}}$`;
        return {
          enonce: `<p>On lance un dé équilibré. Si l’on obtient ${faces}, on gagne ${a} points. Sinon, on perd ${c} points.</p><p>$G$ est le nombre de points gagnés en une partie. Une perte se compte avec un signe moins.</p>`,
          questions: [
            qcm(h, "Quelle est la loi de $G$ ?", o(k, 6 - k, -1), [[o(3, 3, -1), `Deux valeurs, mais pas la même chance : ${k === 1 ? "une seule face fait" : "deux faces font"} gagner.`, E.egal], [o(6 - k, k, -1), "Les deux probabilités sont échangées. Compte les faces qui font gagner.", E.evt]], "Compte les faces qui font gagner, puis celles qui font perdre."),
            nombre("Que vaut l’espérance $E(G)$ ?", e, [[[a - c, 2], "C’est la moyenne simple des deux valeurs. Elles n’ont pas la même chance.", E.simple], [[k * a + (6 - k) * c, 6], "Tu as compté la perte comme un gain. Garde le signe moins.", E.signe], [[k * a - k * c, 6], `Compte les faces qui font perdre : il y en a ${mot(6 - k)}.`, E.egal], [[(6 - k) * a - k * c, 6], "Les deux probabilités sont échangées. On gagne moins souvent que l’on perd.", E.evt]], "Chaque valeur est multipliée par sa probabilité, puis on ajoute."),
            nombre("On garde la même perte. Combien de points faudrait-il gagner pour que l’espérance soit nulle ?", [z, 1], [[[c, 1], "Gagner et perdre n’arrivent pas aussi souvent. Le gain doit payer toutes les pertes.", E.simple], [[(6 * c) / k, 1], `Tu as compté six faces perdantes. Il y en a ${mot(6 - k)}.`, E.compte]], "Imagine six parties, une par face. Combien de points perds-tu en tout ?", { unite: "", tol: 0.01 }),
          ],
          correction: [
            { tex: `p(G=${a})=\\dfrac{${k}}{6}\\qquad p(G=-${c})=\\dfrac{${6 - k}}{6}`, r: `Le dé donne ${faces} dans ${k} cas sur 6.` },
            { tex: `E(G)=${a}\\times\\dfrac{${k}}{6}+(-${c})\\times\\dfrac{${6 - k}}{6}=${frS(e)}`, r: "Chaque valeur fois sa probabilité." },
            { tex: `${k === 1 ? "x" : `${k}x`}=${6 - k}\\times ${c}\\quad\\text{donc}\\quad x=${z}`, r: "$x$ est le gain cherché. Sur six faces, le total gagné doit être égal au total perdu." },
          ],
        };
      }
      const S = h.pick([["le nombre de buts d’une équipe en un match", "Ces nombres sont inventés."], ["le nombre d’enfants d’une famille prise au hasard dans un village", "Ces nombres sont inventés."], ["le nombre de pannes d’une machine en un mois", "Ces nombres sont inventés."]]);
      const [L, j, s] = tirer(() => { const d = h.pick([10, 20]), n = [0, 0, 0, 0].map(() => h.int(1, d / 2)); return [n.reduce((a, b) => a + b, 0) === d ? loi([0, 1, 2, 3], n, d) : null, h.int(1, 3), h.int(1, 2)]; }, ([L, j, s]) => { if (!L) return false; const e = esp(L), q = L.x.filter((x) => x >= s).reduce((a, x) => a + L.n[x], 0); return j !== s && e[0] % L.d !== 0 && new Set(L.n).size >= 3 && loin(e, simple(L), [mode(L), 1], [1, 1]) && loin([L.n[j], L.d], [1, 4], [L.d - L.n[j], L.d]) && loin([q, L.d], [L.n[s], L.d], [q - L.n[s], L.d], [L.d - q, L.d], [L.d - q + L.n[s], L.d]) && L.n.filter((x) => x === Math.max(...L.n)).length === 1; });
      const e = esp(L), q = L.x.filter((x) => x >= s).reduce((a, x) => a + L.n[x], 0);
      return {
        enonce: `<p>$X$ est ${S[0]}. ${S[1]} Voici sa loi, avec une case vide.</p>${tableau(L.x, L.n.map((n, i) => (i === j ? null : [n, L.d])))}`,
        questions: [
          proba(`Que vaut $p(X=${j})$ ?`, [L.n[j], L.d], [[[1, 4], "Quatre valeurs, mais pas la même chance pour chacune.", E.egal], [[L.d - L.n[j], L.d], "C’est la somme des trois autres. Il faut ce qui manque pour aller à 1.", E.somme]], "Toutes les probabilités d’une loi, ajoutées, font 1."),
          proba(`Que vaut $p(X\\geq ${s})$ ?`, [q, L.d], [[[L.n[s], L.d], `C’est $X=${s}$ seulement. Les valeurs plus grandes conviennent aussi.`, E.evt], [[q - L.n[s], L.d], `Tu as oublié la valeur $${s}$ elle-même.`, E.evt], [[L.d - q, L.d], "C’est le contraire : les valeurs plus petites.", E.evt], [[L.d - q + L.n[s], L.d], `C’est $X\\leq ${s}$ : le signe est lu à l’envers.`, E.evt]], `Quelles valeurs de $X$ sont égales à ${s}, ou plus grandes ?`),
          nombre("Que vaut l’espérance $E(X)$ ?", e, [[simple(L), "C’est la moyenne de 0, 1, 2 et 3, sans leurs probabilités.", E.simple], [[mode(L), 1], "C’est la valeur la plus probable, pas la moyenne.", E.simple], [[1, 1], "C’est la somme des probabilités. Multiplie chacune par sa valeur.", E.melange], [[e[0], 4 * L.d], "On ne divise pas par 4 : les probabilités font déjà la moyenne.", E.simple]], "Remplis d’abord la case vide. Puis multiplie chaque valeur par sa probabilité."),
        ],
        correction: [
          { tex: `p(X=${j})=1-${fr([L.d - L.n[j], L.d])}=${frS([L.n[j], L.d])}`, r: "La somme de la loi vaut 1." },
          { tex: `p(X\\geq ${s})=${L.x.filter((x) => x >= s).map((x) => `\\dfrac{${L.n[x]}}{${L.d}}`).join("+")}=${frS([q, L.d])}`, r: `La valeur ${s} compte aussi.` },
          { tex: `E(X)=${produits(L)}=${frS(e)}`, r: "Chaque valeur fois sa probabilité." },
        ],
      };
    },
  },

  /* 3 — la variance et l'écart type */
  {
    id: "variance", titre: "La variance et l’écart type", niveau: 2, capacites: LOI,
    erreurs: [E.carre, E.signeV, E.simple],
    gen(h) {
      const carre = h.pick([true, false]), quatre = h.pick([true, false]);
      const L = tirer(() => { const x = quatre ? [0, 1, 2, 3] : h.pick([[0, 1, 2], [-1, 0, 2], [0, 1, 3], [-1, 1, 2], [1, 2, 4]]), n = x.map(() => h.int(1, 6)); return n.reduce((a, b) => a + b, 0) === 10 ? loi(x, n, 10) : null; }, (L) => {
        const e = esp(L), f = esp2(L), v = varr(L), s = Math.sqrt(val(v));
        return e[0] % 10 !== 0 && f[0] !== e[0] && (Math.abs(s * 10 - Math.round(s * 10)) < 1e-9) === (carre && quatre) && Math.abs(val(v) - s) > 0.025 && loin(e, simple(L), f) && loin([e[0] ** 2, 100], [L.x.reduce((a, x, i) => a + x * L.n[i] ** 2, 0), 100]) && loin(f, [e[0] ** 2, 100]) && loin(v, plus(f, [-e[0], 10]), [Math.round(s * 1e4), 1e4], f, [1, 1]) && loin([Math.round(s * 1e4), 1e4], plus(f, [-e[0], 10]), fois(v, [1, 2]));
      });
      const e = esp(L), f = esp2(L), v = varr(L), s = Math.sqrt(val(v)), S = [s, 1], exact = Math.abs(s * 10 - Math.round(s * 10)) < 1e-9;
      return {
        enonce: `<p>Voici la loi d’une variable aléatoire $X$.</p>${tableau(L.x, L.n.map((n) => [n, 10]))}`,
        questions: [
          nombre("Que vaut $E(X)$ ?", e, [[simple(L), "C’est la moyenne simple des valeurs, sans leurs probabilités.", E.simple], [f, "Tu as pris les carrés des valeurs. Pour $E(X)$, garde les valeurs.", E.carre]], "Chaque valeur est multipliée par sa probabilité."),
          nombre("Que vaut $E(X^2)$ ?", f, [[[e[0] ** 2, 100], "C’est le carré de $E(X)$. Élève d’abord chaque valeur au carré, puis fais la moyenne.", E.carre], [[L.x.reduce((a, x, i) => a + x * L.n[i] ** 2, 0), 100], "Tu as élevé les probabilités au carré. Ce sont les valeurs qui vont au carré.", E.carre], [e, "C’est $E(X)$. Il manque les carrés des valeurs.", E.carre]], "Remplace chaque valeur par son carré. Les probabilités ne changent pas."),
          nombre("Que vaut la variance $V(X)$ ?", v, [[plus(f, [-e[0], 10]), "Tu as calculé $E(X^2)-E(X)$. Il manque un carré sur $E(X)$.", E.carre], [[-v[0], v[1]], "Les deux termes sont échangés. Une variance n’est jamais négative.", E.signeV], [f, "C’est $E(X^2)$. Il reste à retirer le carré de $E(X)$.", E.carre]], "La moyenne des carrés, moins le carré de la moyenne."),
          nombre("Que vaut l’écart type $\\sigma(X)$ ?", S, [[v, "C’est la variance. L’écart type est sa racine carrée.", E.carre], [fois(v, [1, 2]), "La racine carrée n’est pas la moitié.", E.carre]], "C’est la racine carrée de la variance.", { unite: exact ? "" : " (à $0{,}01$ près)", tol: exact ? 0.002 : 0.01 }),
        ],
        correction: [
          { tex: `E(X)=${produits(L)}=${dec(val(e))}`, r: "Chaque valeur fois sa probabilité." },
          { tex: `E(X^2)=${produits({ ...L, x: L.x.map((x) => x * x) })}=${dec(val(f))}`, r: "Les valeurs au carré, les mêmes probabilités." },
          { tex: `V(X)=${dec(val(f))}-${e[0] < 0 ? `(${dec(val(e))})` : dec(val(e))}^2=${dec(val(v))}`, r: "La moyenne des carrés, moins le carré de la moyenne." },
          { tex: `\\sigma(X)=\\sqrt{${dec(val(v))}}${exact ? "=" : "\\approx "}${dec(s, 2)}`, r: "La racine carrée de la variance." },
        ],
      };
    },
  },

  /* 4 — la loi binomiale */
  {
    id: "binomiale", titre: "Compter des succès", niveau: 2, capacites: BIN,
    erreurs: [E.echecs, E.chemins, E.evt, E.egal, E.np, E.melange, E.ajout, E.fv],
    gen(h) {
      const [R, n, k] = tirer(() => [h.pick(REPETER)(h), h.int(3, 5), h.int(1, 3)], ([R, n, k]) => { const p = red(R.p), [a, b] = p, q = [b - a, b]; return k < n && 2 * k !== n && 2 * a !== b && b ** n <= 20000 && n * a % b !== 0 && loin([b ** n - (b - a) ** n, b ** n], [(b - a) ** n, b ** n], [b ** n - a ** n, b ** n], bin(n, p, 1)) && loin([n * a, b], p, [n, 2], fois([n, 1], q)) && loin([n * a * (b - a), b * b], [n * a, b], fois(p, q), [n * a * a, b * b]); });
      const p = red(R.p), [a, b] = p, q = [b - a, b], B = binom(n, p), au = [b ** n - (b - a) ** n, b ** n], ex = memes([n * a, b], esp(B)), v = memes([n * a * (b - a), b * b], varr(B)), [P, Q] = pq(p);
      return {
        enonce: `<p>${R.dit(n)}</p><p>$X$ est le nombre ${R.compte}. Succès : « ${R.succes} ».</p>`,
        questions: [
          qcm(h, `Quelle ligne donne $p(X=${k})$ ?`, ligne(n, p, k), [
            [ligne(n, p, k, { q: 0 }), `Il manque ${n - k > 1 ? `les ${mot(n - k)} échecs` : "l’échec"}. ${n - k > 1 ? "Ils doivent" : "Il doit"} arriver aussi.`, E.echecs],
            [ligne(n, p, k, { c: false }), "C’est un seul chemin. Les succès peuvent venir à d’autres rangs.", E.chemins],
            [ligne(n, p, k, { e: n - k, q: k }), "Les succès et les échecs sont échangés.", E.np]], "Trois choses à écrire : le nombre de chemins, les succès, les échecs."),
          proba("Quelle est la probabilité d’avoir au moins un succès ?", au, [[[(b - a) ** n, b ** n], "C’est la probabilité de n’avoir aucun succès : le contraire.", E.evt], [[b ** n - a ** n, b ** n], "Tu as retiré « que des succès ». Le contraire de « au moins un succès », c’est « aucun succès ».", E.evt], [bin(n, p, 1), "C’est « exactement un ». Deux ou plus conviennent aussi.", E.evt], [[n * a, b], "Tu as ajouté les probabilités. Des chemins sont comptés plusieurs fois.", E.ajout]], "Passe par le contraire : aucun succès."),
          nombre("Que vaut $E(X)$ ?", ex, [[p, "C’est la probabilité d’un succès, pour une seule fois.", E.melange], [[n, 2], "Succès ou échec, mais pas une chance sur deux.", E.egal], [fois([n, 1], q), "C’est le nombre d’échecs que l’on attend.", E.np]], "Un nombre de répétitions, fois la chance d’un succès."),
          nombre("Que vaut $V(X)$ ?", v, [[ex, "C’est l’espérance. Il manque un facteur.", E.fv], [fois(p, q), "Il manque le nombre de répétitions.", E.fv], [[n * a * a, b * b], "Le second facteur est la probabilité d’un échec.", E.echecs]], "$V(X)=np(1-p)$ pour une loi binomiale."),
        ],
        correction: [
          { tex: `p=${frS(R.p)}`, r: `Succès : ${R.succes}.` },
          { t: `La même expérience, ${mot(n)} fois, sans influence d’une fois sur l’autre : $X$ suit la loi binomiale de paramètres $${n}$ et $${fr(p)}$.` },
          { tex: `p(X=${k})=${ligne(n, p, k).slice(1, -1)}=${frS(bin(n, p, k))}`, r: `${comb(n, k)} chemins, de même probabilité.` },
          { tex: `p(X\\geq 1)=1-${pui(Q, n)}=${frS(au)}`, r: "Le contraire : que des échecs." },
          { tex: `E(X)=${n}\\times${fr(p)}=${frS(ex)}`, r: "$E(X)=np$." },
          { tex: `V(X)=${n}\\times${fr(p)}\\times${fr(q)}=${frS(v)}`, r: "$V(X)=np(1-p)$." },
        ],
      };
    },
  },

  /* 5 — binomiale, ou non ? */
  {
    id: "binomiale-ou-non", titre: "Binomiale, ou non ?", niveau: 2, capacites: BIN,
    erreurs: [E.faux, E.np],
    gen(h) {
      const OUI = "Oui, rien ne change d’une fois à l’autre", DEP = "Non, les chances changent en route", NBF = "Non, le nombre de fois n’est pas fixé";
      const CAS = {
        oui: () => h.pick([
          () => { const n = h.int(4, 9); return `On lance ${mot(n)} fois un dé équilibré. $X$ est le nombre de 6.`; },
          // pas d'urne avec remise ici : la dernière question en décrit une, et la dit binomiale
          () => { const b = h.int(4, 6); return `Une roue a ${mot(b)} secteurs égaux, dont ${mot(h.int(2, b - 2))} gagnants. On la fait tourner ${mot(h.int(3, 8))} fois. $X$ est le nombre de tours gagnants.`; },
          () => `Un questionnaire a ${mot(h.int(5, 10))} questions, avec trois réponses proposées à chaque fois, dont une seule est juste. On répond au hasard partout. $X$ est le nombre de bonnes réponses.`,
        ])(),
        dep: () => h.pick([
          () => { const [c, d] = h.pick(COUL); return `Une urne contient ${bl(h.int(4, 6), c)} et ${bl(h.int(4, 6), d)}. On tire au hasard ${mot(h.int(3, 4))} boules, successivement et sans remise. $X$ est le nombre de boules ${c}s.`; },
          () => `Une classe a ${h.int(12, 16)} filles et ${h.int(12, 16)} garçons. On choisit au hasard ${mot(h.int(3, 5))} élèves différents. $X$ est le nombre de filles choisies.`,
          () => `On prend au hasard ${mot(h.int(4, 5))} cartes, l’une après l’autre et sans les remettre, dans un jeu de 32 cartes. $X$ est le nombre de rois.`,
        ])(),
        arret: () => h.pick([
          () => "On lance un dé équilibré jusqu’au premier 6. $X$ est le nombre de lancers.",
          () => { const [c, d] = h.pick(COUL); return `Une urne contient ${bl(h.int(2, 4), c)} et ${bl(h.int(4, 6), d)}. On tire une boule au hasard, on la remet, et on recommence jusqu’à la première boule ${c}. $X$ est le nombre de tirages.`; },
          () => "On lance une pièce équilibrée jusqu’à obtenir pile pour la première fois. $X$ est le nombre de lancers.",
        ])(),
      };
      const T = tirer(() => [0, 1, 2].map(() => h.pick(["oui", "dep", "arret"])), (T) => T.includes("oui") && new Set(T).size === 2 || new Set(T).size === 3), D = T.map((t) => CAS[t]()), bon = { oui: OUI, dep: DEP, arret: NBF };
      if (new Set(D).size < 3) return this.gen(h);
      const FB = {
        oui: { [DEP]: "Chaque fois, on repart de la même situation. Le début ne change rien.", [NBF]: "Le nombre de fois est écrit dans l’énoncé." },
        dep: { [OUI]: "Ce qui est pris n’est pas remis : les chances changent.", [NBF]: "Le nombre de fois est écrit dans l’énoncé. Cherche ce qui change." },
        arret: { [OUI]: "On s’arrête quand un événement arrive. On ne sait pas d’avance combien de fois.", [DEP]: "Chaque fois, on repart de la même situation. Regarde plutôt quand on s’arrête." },
      };
      const q = (t, i) => qcm(h, `Expérience ${i + 1} : $X$ suit-elle une loi binomiale ?`, bon[t], [OUI, DEP, NBF].filter((x) => x !== bon[t]).map((x) => [x, FB[t][x], E.faux]), "Deux questions : sait-on d’avance combien de fois ? Les chances restent-elles les mêmes ?");
      // une dernière expérience, dite binomiale : ses paramètres
      const [N, K, m] = tirer(() => [h.int(6, 12), h.int(2, 5), h.int(3, 8)], ([N, K, m]) => K < N && 2 * K !== N && m !== N && m !== K), [c] = h.pick(COUL), par = (n, f) => `$${n}$ et $${fr(red(f))}$`;
      return {
        enonce: `<p>Trois expériences. Chaque fois, demande-toi si $X$ suit une loi binomiale.</p>${D.map((x, i) => `<p><b>Expérience ${i + 1} :</b> ${x}</p>`).join("")}<p><b>Pour la dernière question :</b> une urne contient ${mot(N) === undefined ? N : mot(N)} boules, dont ${mot(K)} ${c}s. On en tire une au hasard, on note sa couleur, on la remet. On fait cela ${mot(m)} fois. $Y$ est le nombre de boules ${c}s.</p>`,
        questions: [
          ...T.map(q),
          qcm(h, "$Y$ suit une loi binomiale. Quels sont ses paramètres ?", par(m, [K, N]), [[par(N, [K, N]), "C’est le nombre de boules dans l’urne. Le premier paramètre est le nombre de tirages.", E.np], [par(m, [N - K, N]), `C’est la probabilité de ne pas tirer une boule ${c}.`, E.np], [par(N, [N - K, N]), "Le premier paramètre est le nombre de tirages. Le second est la probabilité de ce que $Y$ compte.", E.np]], "Combien de fois recommence-t-on ? Et que compte $Y$ ?"),
        ],
        correction: [
          ...T.map((t, i) => ({ t: `Expérience ${i + 1} : ${t === "oui" ? "binomiale. La même expérience, un nombre fixé de fois." : t === "dep" ? "pas binomiale. Rien n’est remis, donc les chances changent." : "pas binomiale. On ne sait pas d’avance quand on s’arrête."}` })),
          { t: `$Y$ suit la loi binomiale de paramètres ${par(m, [K, N])} : ${mot(m)} tirages, et ${mot(K)} boules ${c}s sur ${N}${red([K, N])[1] === N ? "" : `, soit $${frS([K, N])}$`}.` },
        ],
      };
    },
  },

  /* 6 — la forme du bac */
  {
    id: "type-bac", titre: "Un sujet complet", niveau: 3, capacites: [...LOI, ...BIN],
    erreurs: [E.compte, E.egal, E.simple, E.chemins, E.echecs, E.urne, E.evt, E.faux, E.somme, E.melange, E.ajout, E.court],
    gen(h) {
      const forme = h.pick(["urne", "arret", "repete", "produit"]);
      if (forme === "urne") { // 2017 rattrapage : quatre boules, trois couleurs, deux de la couleur comptée
        const [v, x, y, m] = tirer(() => [2, h.int(2, 5), h.int(2, 5), h.pick([3, 4])], ([v, x, y, m]) => { const n = v + x + y; if (n < 7 || n > 10 || x === y) return false; const L = loiUrne(v, x + y, m), e = esp(L); return e[0] % L.d !== 0 && loin(prob(L, 2), [comb(n, m - 2), L.d], [comb(x, m - 2), L.d], [1, 3]) && loin(prob(L, 0), prob(L, 1), [1, 3], [comb(x, m), L.d], [L.d - L.n[2], L.d]); });
        const n = v + x + y, L = loiUrne(v, x + y, m), e = esp(L), a = x + y;
        return {
          enonce: `<p>Une urne contient ${bl(x, "blanche")}, ${bl(y, "rouge")} et deux boules vertes, indiscernables au toucher. On tire au hasard, simultanément, ${mot(m)} boules.</p><p>$X$ est le nombre de boules vertes tirées.</p>`,
          questions: [
            proba("Que vaut $p(X=2)$ ?", prob(L, 2), [[[comb(n, m - 2), L.d], "Les deux vertes sont déjà prises. Choisis le reste parmi les autres boules.", E.compte], [[comb(x, m - 2), L.d], "Tu as choisi le reste parmi les blanches. Les rouges conviennent aussi.", E.compte], [[1, 3], "Les trois valeurs n’ont pas la même chance.", E.egal]], `Prends les deux vertes, puis choisis ${m > 3 ? "les autres boules" : "l’autre boule"}.`),
            proba("Que vaut $p(X=0)$ ?", prob(L, 0), [[[comb(x, m), L.d], "Tu n’as pris que des blanches. Les rouges ne sont pas vertes non plus.", E.compte], [[comb(y, m), L.d], "Tu n’as pris que des rouges. Les blanches ne sont pas vertes non plus.", E.compte], [[L.d - L.n[2], L.d], "Tu as retiré les tirages à deux vertes. Il reste ceux qui en ont une.", E.evt], [[1, 3], "Les trois valeurs n’ont pas la même chance.", E.egal]], "Combien de boules ne sont pas vertes ?"),
            nombre("Que vaut $E(X)$ ?", e, [[simple(L), "C’est la moyenne de 0, 1 et 2, sans leurs probabilités. C’est aussi la valeur la plus probable, pas l’espérance.", E.simple], [[e[0], 3 * L.d], "On ne divise pas par 3 : les probabilités font déjà la moyenne.", E.simple]], "Écris d’abord toute la loi, et contrôle que sa somme fait 1."),
          ],
          correction: [
            { tex: `\\text{Card}\\,\\Omega=${C(n, m)}=${nTex(L.d)}`, r: "Tirage simultané, boules indiscernables : tous les tirages ont la même chance." },
            { tex: `p(X=2)=\\dfrac{${C(2, 2)}\\times ${C(a, m - 2)}}{${L.d}}=${frS(prob(L, 2))}`, r: `Les deux vertes, puis ${mot(m - 2)} boule${m > 3 ? "s" : ""} parmi les ${mot(a)} autres.` },
            { tex: `p(X=0)=\\dfrac{${C(a, m)}}{${L.d}}=${frS(prob(L, 0))}`, r: `${Maj(mot(m))} boules parmi les ${mot(a)} qui ne sont pas vertes.` },
            { tex: `p(X=1)=\\dfrac{2\\times ${C(a, m - 1)}}{${L.d}}=${frS(prob(L, 1))}`, r: `Contrôle : ${L.n.join(" + ")} = ${L.d}.` },
            { tex: `E(X)=${produits(L)}=${frS(e)}`, r: "Chaque valeur fois sa probabilité." },
          ],
        };
      }
      if (forme === "arret") { // 2023 rattrapage : sans remise, jusqu'à la première blanche
        const w = h.pick([3, 5, 6, 7, 8]), L = loiArret(w, 2), n = w + 2, e = esp(L), p2 = prob(L, 2), p3 = prob(L, 3), noir = [2, n];
        return {
          enonce: `<p>Une urne contient ${bl(w, "blanche")} et deux boules noires, indiscernables au toucher. On tire des boules une par une, sans remise. On s’arrête à la première boule blanche.</p><p>$X$ est le nombre de tirages effectués.</p>`,
          questions: [
            proba("Que vaut $p(X=2)$ ?", p2, [[fois([2, n], [w, n]), "La première boule n’est pas remise : il en reste une de moins.", E.urne], [fois([2, 1], fois([2, n], [w, n])), "C’est la formule binomiale. Ici, un seul ordre convient, et l’urne change.", E.faux], [[1, 3], "Les trois valeurs n’ont pas la même chance.", E.egal], [plus([2, n], [w, n - 1]), "Le long d’un chemin, on multiplie.", E.ajout]], "Un seul chemin : une noire, puis une blanche."),
            proba("Que vaut $p(X=3)$ ?", p3, [[plus([1, 1], [-p2[0], p2[1]]), "Tu as retiré $p(X=2)$ de 1. Il faut retirer aussi $p(X=1)$.", E.somme], [[2, n], "Une première noire ne suffit pas. Il en faut une seconde.", E.court], [fois([2, n], [2, n]), "La seconde noire est tirée dans une urne qui a changé.", E.urne]], "Que doit-il se passer aux deux premiers tirages ?"),
            proba("Quelle est la probabilité de tirer au moins une boule noire ?", noir, [[p3, "$X=2$ commence aussi par une noire.", E.evt], [plus([1, 1], [-p3[0], p3[1]]), "Tu as retiré $X=3$. Aucune noire, c’est $X=1$.", E.evt], [p2, "$X=3$ contient aussi des noires.", E.evt]], "Pour quelle valeur de $X$ n’y a-t-il aucune noire ?"),
            nombre("Que vaut $E(X)$ ?", e, [[[2, 1], "C’est la moyenne de 1, 2 et 3, sans leurs probabilités.", E.simple], [[1, 1], "C’est la valeur la plus probable, pas la moyenne.", E.simple]], "Écris toute la loi, puis multiplie chaque valeur par sa probabilité."),
          ],
          correction: [
            { tex: `p(X=1)=${frS([w, n])}`, r: "Blanche tout de suite." },
            { tex: `p(X=2)=\\dfrac{2}{${n}}\\times\\dfrac{${w}}{${n - 1}}=${fr(red(p2))}`, r: "Noire, puis blanche : la première n’est pas remise." },
            { tex: `p(X=3)=\\dfrac{2}{${n}}\\times\\dfrac{1}{${n - 1}}\\times 1=${fr(red(p3))}`, r: "Noire, noire, puis forcément blanche. La somme des trois fait 1." },
            { tex: `p(X\\geq 2)=1-p(X=1)=${frS(noir)}`, r: "Aucune noire, c’est « blanche tout de suite »." },
            { tex: `E(X)=1\\times${fr(red([w, n]))}+2\\times${fr(red(p2))}+3\\times${fr(red(p3))}=${fr(red(e))}`, r: "Chaque valeur fois sa probabilité." },
          ],
        };
      }
      if (forme === "repete") { // 2018 normale : un tirage de deux boules, répété
        const [r, b, n] = tirer(() => [h.int(2, 5), h.int(2, 5), h.pick([3, 4])], ([r, b, n]) => { const T = comb(r + b, 2), a = comb(r, 2) + comb(b, 2), p = red([a, T]); return r !== b && r + b <= 8 && p[1] <= 21 && 2 * p[0] !== p[1] && (n * p[0]) % p[1] !== 0 && loin(p, red([r * b, T]), red([comb(r, 2), T]), red([comb(b, 2), T])) && loin(bin(n, p, 2), fois(p, p), [bin(n, p, 2)[0], bin(n, p, 2)[1] * comb(n, 2)], fois([comb(n, 2), 1], fois(p, p))) && loin([n * p[0], p[1]], p, [n, 2]); });
        const N = r + b, T = comb(N, 2), A = [comb(r, 2) + comb(b, 2), T], U = [...Array(r).fill("r"), ...Array(b).fill("b")]; memes(A, [tirages(N, 2, "simultane").filter(([i, j]) => U[i] === U[j]).length, T]);
        const p = red(A), B = binom(n, p), un = [bin(n, p, 2)[0], bin(n, p, 2)[1] * comb(n, 2)];
        return {
          enonce: `<p>Une urne contient ${bl(r, "rouge")} et ${bl(b, "verte")}, indiscernables au toucher. On tire au hasard et simultanément deux boules. $A$ : « les deux boules sont de même couleur ».</p><p>On répète cette expérience ${mot(n)} fois. On remet les deux boules dans l’urne après chaque tirage. $X$ est le nombre de fois où $A$ est réalisé.</p>`,
          questions: [
            proba("Que vaut $p(A)$ ?", A, [[[comb(r, 2), T], "Tu as compté les paires rouges. Les paires vertes conviennent aussi.", E.compte], [[comb(b, 2), T], "Tu as compté les paires vertes. Les paires rouges conviennent aussi.", E.compte], [[r * b, T], "C’est le contraire : deux couleurs différentes.", E.evt]], "Deux rouges, ou bien deux vertes."),
            proba("Que vaut $p(X=2)$ ?", bin(n, p, 2), [[un, "C’est un seul chemin. $A$ peut se réaliser à d’autres rangs.", E.chemins], [fois([comb(n, 2), 1], fois(p, p)), "Il manque les fois où $A$ ne se réalise pas.", E.echecs], [fois(p, p), "Il manque les fois où $A$ ne se réalise pas, et le nombre de chemins.", E.echecs]], "Le nombre de chemins, les réalisations de $A$, puis les fois où $A$ ne se réalise pas."),
            nombre("Que vaut $E(X)$ ?", memes([n * p[0], p[1]], esp(B)), [[p, "C’est $p(A)$, pour une seule fois.", E.melange], [[n, 2], "C’est la moyenne simple des valeurs de $X$.", E.simple]], "$X$ suit une loi binomiale. Quels sont ses paramètres ?"),
          ],
          correction: [
            { tex: `p(A)=\\dfrac{${C(r, 2)}+${C(b, 2)}}{${C(N, 2)}}=${frS(A)}`, r: "Deux rouges, ou deux vertes." },
            { t: `La même expérience, ${mot(n)} fois, sans influence d’une fois sur l’autre : $X$ suit la loi binomiale de paramètres $${n}$ et $${fr(p)}$.` },
            { tex: `p(X=2)=${ligne(n, p, 2).slice(1, -1)}=${frS(bin(n, p, 2))}`, r: `${comb(n, 2)} chemins, de même probabilité.` },
            { tex: `E(X)=${n}\\times${fr(p)}=${frS([n * p[0], p[1]])}`, r: "$E(X)=np$." },
          ],
        };
      }
      // 2023 normale : la boule de U passe dans V, X est le produit
      const [u, v] = tirer(() => [[h.int(1, 3), h.int(1, 3), h.int(1, 3)], [h.int(1, 4), h.int(1, 4)]], ([u, v]) => { const m = v[0] + v[1] + 1, n = u[0] + u[1] + u[2]; if (n < 4 || n > 7 || m < 4 || m > 7 || u[1] === u[2]) return false; const p4 = fois([u[2], n], [v[1] + 1, m]), p1 = fois([u[1], n], [v[0] + 1, m]), p2 = plus(fois([u[1], n], [v[1], m]), fois([u[2], n], [v[0], m])); const U = [0, 1, 2].flatMap((x, i) => Array(u[i]).fill(x)), W = [1, 2].flatMap((x, i) => Array(v[i]).fill(x)), L = depuis(U.flatMap((a) => [...W, a].map((b) => a * b))), sans = depuis(U.flatMap((a) => W.map((b) => a * b)));
        return loin(esp(L), simple(L), esp(sans)) && loin([1, 4], plus(fois([u[1], n], [v[1], m - 1]), fois([u[2], n], [v[0], m - 1]))) && loin(p4, fois([u[2], n], [v[1], m - 1]), fois([u[2], n], [v[1], m]), [1, 4], [u[2], n]) && loin(p2, fois([u[1], n], [v[1], m]), fois([u[2], n], [v[0], m]), [1, 4], p1) && loin(p2, plus(fois([u[1], n], [v[1], m - 1]), fois([u[2], n], [v[0], m - 1]))); });
      const n = u[0] + u[1] + u[2], m = v[0] + v[1] + 1, U = [0, 1, 2].flatMap((x, i) => Array(u[i]).fill(x)), W = [1, 2].flatMap((x, i) => Array(v[i]).fill(x));
      const L = depuis(U.flatMap((a) => [...W, a].map((b) => a * b))), c12 = fois([u[1], n], [v[1], m]), c21 = fois([u[2], n], [v[0], m]), p2 = memes(plus(c12, c21), prob(L, 2)), p4 = memes(fois([u[2], n], [v[1] + 1, m]), prob(L, 4)), p1 = memes(fois([u[1], n], [v[0] + 1, m]), prob(L, 1)), p0 = memes([u[0], n], prob(L, 0)), e = esp(L);
      return {
        enonce: `<p>L’urne $U$ contient ${mot(n)} boules, qui portent les nombres $${U.join("\\,;\\ ")}$. L’urne $V$ contient ${mot(m - 1)} boules, qui portent les nombres $${W.join("\\,;\\ ")}$. Les boules sont indiscernables au toucher.</p><p>On tire une boule de $U$ et on note son nombre $a$. On la met dans $V$. Puis on tire une boule de $V$ et on note son nombre $b$. $X$ est le produit $ab$.</p>`,
        questions: [
          proba("Que vaut $p(X=4)$ ?", p4, [[fois([u[2], n], [v[1], m - 1]), "$V$ a reçu une boule, et elle porte un 2.", E.urne], [fois([u[2], n], [v[1], m]), "La boule reçue porte un 2 : elle compte aussi en haut.", E.urne], [[1, 4], "Quatre valeurs, mais pas la même chance.", E.egal], [[u[2], n], "C’est la première boule seule. La seconde doit porter un 2 aussi.", E.court]], "Un seul chemin : 2, puis 2. Écris ce que contient alors $V$."),
          proba("Que vaut $p(X=2)$ ?", p2, [[c12, "Tu as suivi un seul chemin. 2 puis 1 convient aussi.", E.chemins], [c21, "Tu as suivi un seul chemin. 1 puis 2 convient aussi.", E.chemins], [plus(fois([u[1], n], [v[1], m - 1]), fois([u[2], n], [v[0], m - 1])), "$V$ a reçu une boule. Elle en contient une de plus.", E.urne], [[1, 4], "Quatre valeurs, mais pas la même chance.", E.egal]], "Deux chemins donnent un produit égal à 2."),
          nombre("Que vaut $E(X)$ ?", e, [[simple(L), "C’est la moyenne de 0, 1, 2 et 4, sans leurs probabilités.", E.simple], [[e[0], 4 * L.d], "On ne divise pas par 4 : les probabilités font déjà la moyenne.", E.simple]], "Écris toute la loi : les valeurs 0, 1, 2 et 4. Contrôle que la somme fait 1."),
        ],
        correction: [
          { tex: `p(X=0)=${frS(p0)}`, r: "Dès que $a=0$, le produit est nul. $V$ ne contient aucun 0 au départ." },
          { tex: `p(X=1)=${fr([u[1], n])}\\times${fr([v[0] + 1, m])}=${fr(red(p1))}`, r: "1, puis 1. $V$ a reçu un 1." },
          { tex: `p(X=2)=${fr([u[1], n])}\\times${fr([v[1], m])}+${fr([u[2], n])}\\times${fr([v[0], m])}=${fr(red(p2))}`, r: "1 puis 2, ou bien 2 puis 1." },
          { tex: `p(X=4)=${fr([u[2], n])}\\times${fr([v[1] + 1, m])}=${fr(red(p4))}`, r: "2, puis 2. $V$ a reçu un 2. La somme des quatre fait 1." },
          { tex: `E(X)=${[[1, p1], [2, p2], [4, p4]].map(([x, f]) => `${x}\\times${fr(red(f))}`).join("+")}=${fr(red(e))}`, r: "La valeur 0 n’ajoute rien." },
        ],
      };
    },
  },

  /* 7 — la forme du bac SM : 2010 et 2013 rattrapages */
  {
    id: "type-bac-sm", titre: "Un sujet de sciences mathématiques", niveau: 3, filieres: ["SM"], capacites: ["maths-sm 2.3.5", "maths-sm 2.3.7"],
    erreurs: [E.urne, E.carre, E.signeV, E.simple, E.echecs, E.chemins, E.np, E.egal, E.melange, E.fv],
    gen(h) {
      if (h.pick([true, false])) { // 2010 : sans remise, jusqu'à la première blanche ; loi, E, E(X²), V
        const w = h.pick([5, 6, 7, 8, 9, 10]), n = w + 2, L = loiArret(w, 2), e = esp(L), f = esp2(L), v = varr(L), p2 = prob(L, 2);
        return {
          enonce: `<p>Une urne contient ${bl(w, "blanche")} et deux boules rouges, indiscernables au toucher. On extrait les boules l’une après l’autre et sans remise. On s’arrête à la première boule blanche.</p><p>$X$ est le nombre de boules tirées.</p>`,
          questions: [
            proba("Que vaut $p(X=2)$ ?", p2, [[fois([2, n], [w, n]), "La première boule n’est pas remise : il en reste une de moins.", E.urne], [[1, 3], "Les trois valeurs n’ont pas la même chance.", E.egal]], "Un seul chemin : une rouge, puis une blanche."),
            nombre("Que vaut $E(X)$ ?", e, [[[2, 1], "C’est la moyenne de 1, 2 et 3, sans leurs probabilités.", E.simple]], "Écris toute la loi, et contrôle que sa somme fait 1."),
            nombre("Que vaut $E(X^2)$ ?", f, [[[e[0] ** 2, e[1] ** 2], "C’est le carré de $E(X)$. Élève d’abord chaque valeur au carré.", E.carre], [e, "C’est $E(X)$. Il manque les carrés des valeurs.", E.carre]], "Les valeurs deviennent 1, 4 et 9. Les probabilités ne changent pas."),
            nombre("Que vaut $V(X)$ ?", v, [[plus(f, [-e[0], e[1]]), "Tu as calculé $E(X^2)-E(X)$. Il manque un carré sur $E(X)$.", E.carre], [[-v[0], v[1]], "Les deux termes sont échangés. Une variance n’est jamais négative.", E.signeV]], "La moyenne des carrés, moins le carré de la moyenne."),
          ],
          correction: [
            { tex: `p(X=1)=${frS([w, n])}`, r: "Blanche tout de suite." },
            { tex: `p(X=2)=\\dfrac{2}{${n}}\\times\\dfrac{${w}}{${n - 1}}=${fr(red(p2))}`, r: "Rouge, puis blanche." },
            { tex: `p(X=3)=\\dfrac{2}{${n}}\\times\\dfrac{1}{${n - 1}}=${fr(red(prob(L, 3)))}`, r: "Rouge, rouge, puis forcément blanche. La somme des trois fait 1." },
            { tex: `E(X)=1\\times${fr(red([w, n]))}+2\\times${fr(red(p2))}+3\\times${fr(red(prob(L, 3)))}=${fr(red(e))}`, r: "Chaque valeur fois sa probabilité." },
            { tex: `E(X^2)=1\\times${fr(red([w, n]))}+4\\times${fr(red(p2))}+9\\times${fr(red(prob(L, 3)))}=${fr(red(f))}`, r: "Les valeurs au carré, les mêmes probabilités." },
            { tex: `V(X)=${fr(red(f))}-\\left(${fr(red(e))}\\right)^2=${fr(red(v))}`, r: "La moyenne des carrés, moins le carré de la moyenne." },
          ],
        };
      }
      // 2013, I : quatre tirages avec remise
      const [r, b, k] = tirer(() => [h.int(2, 5), h.int(2, 5), h.int(1, 3)], ([r, b, k]) => { const p = red([b, r + b]); return r !== b && r + b >= 5 && r + b <= 8 && k !== 2 && (4 * p[0]) % p[1] !== 0 && loin(bin(4, p, k), [bin(4, p, k)[0], bin(4, p, k)[1] * 4], [4 * p[0] ** k, p[1] ** k], bin(4, p, 4 - k), [1, 5]) && loin([4 * p[0], p[1]], [2, 1], p); });
      const p = red([b, r + b]), q = [p[1] - p[0], p[1]], B = binom(4, p), pk = bin(4, p, k), ex = memes([4 * p[0], p[1]], esp(B)), v = memes([4 * p[0] * q[0], p[1] ** 2], varr(B));
      return {
        enonce: `<p>Une urne contient ${bl(r, "rouge")} et ${bl(b, "noire")}, indiscernables au toucher. On tire au hasard quatre boules, successivement et avec remise.</p><p>$X$ est le nombre de boules noires tirées.</p>`,
        questions: [
          qcm(h, "Que faut-il écrire en premier ?", `$X$ suit la loi binomiale de paramètres $4$ et $${fr(p)}$`, [[`$X$ suit la loi binomiale de paramètres $${r + b}$ et $${fr(p)}$`, "C’est le nombre de boules dans l’urne. Compte les tirages.", E.np], [`$X$ suit la loi binomiale de paramètres $4$ et $${fr(q)}$`, "C’est la probabilité d’une rouge. $X$ compte les noires.", E.np], [`$X$ suit la loi binomiale de paramètres $${r + b}$ et $${fr(q)}$`, "Le premier paramètre est le nombre de tirages. Le second est la probabilité d’une noire.", E.np]], "Combien de fois répète-t-on ? Et que compte $X$ ?"),
          proba(`Que vaut $p(X=${k})$ ?`, pk, [[[pk[0], pk[1] * 4], "C’est un seul chemin. Les noires peuvent venir à d’autres rangs.", E.chemins], [[4 * p[0] ** k, p[1] ** k], `Il manque ${k === 3 ? "la boule rouge" : "les boules rouges"}.`, E.echecs], [bin(4, p, 4 - k), "Les succès et les échecs sont échangés.", E.np], [[1, 5], "Cinq valeurs, mais pas la même chance.", E.egal]], "Le nombre de chemins, les noires, les rouges."),
          nombre("Que vaut $E(X)$ ?", ex, [[p, "C’est la probabilité d’une noire, pour un seul tirage.", E.melange], [[2, 1], "C’est la moyenne simple de 0, 1, 2, 3 et 4.", E.simple]], "$X$ suit une loi binomiale."),
          nombre("Que vaut $V(X)$ ?", v, [[ex, "C’est l’espérance. Il manque un facteur.", E.fv], [fois(p, q), "Il manque le nombre de répétitions.", E.fv]], "$V(X)=np(1-p)$ pour une loi binomiale."),
        ],
        correction: [
          { tex: `p=${frS([b, r + b])}`, r: "Succès : la boule est noire." },
          { t: `Quatre tirages identiques, avec remise : $X$ suit la loi binomiale de paramètres $4$ et $${fr(p)}$.` },
          { tex: `p(X=${k})=${ligne(4, p, k).slice(1, -1)}=${frS(pk)}`, r: `${comb(4, k)} chemins, de même probabilité.` },
          { tex: `E(X)=4\\times${fr(p)}=${frS(ex)}`, r: "$E(X)=np$." },
          { tex: `V(X)=4\\times${fr(p)}\\times${fr(q)}=${frS(v)}`, r: "$V(X)=np(1-p)$." },
        ],
      };
    },
  },
];
