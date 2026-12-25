// @ts-nocheck
/**
 * Les exercices de la leçon « Compléments pour les SM » (probabilités). Format : voir modele.js.
 * Chaque réponse est calculée deux fois, par la formule et en écrivant tous les cas un à un : un tirage où les deux ne
 * s'accordent pas s'arrête.
 *
 * Dans l'ordre de la leçon : la fonction de répartition ; la loi lue sur un escalier ; compter avec n ; le rang de la dernière boule
 * attendue (SM 2019 rattrapage, avec des nombres) ; une fréquence (SM 2018 rattrapage, jamais dix lancers).
 * Rejets : deux marches égales ; deux réponses trop proches ; une valeur de contrôle où un leurre tombe juste.
 * Les questions d'un exercice sont à l'écran ensemble : aucune ne porte la valeur demandée par une autre.
 * Capacités : cadre 2025, maths-sm 2.3.1, 2.3.5, 2.3.6 et 2.3.7. La fonction de répartition est F(x) = p(X ≤ x) : chaque énoncé le dit.
 */
import { binom, comb, depuis, loi, memes, pareil, prob, red, tirages } from "../variable-aleatoire-outils.js";
import { rep } from "../probabilites-sm-outils.js";

const E = {
  fp: "F(x) prise pour p(X = x)", pente: "F tracée en pente", cote: "le saut compté du mauvais côté", marche: "la marche et la hauteur confondues", bornes: "une borne mal traduite",
  remise: "la boule sortie, oubliée", bloc: "un bloc mal compté", ordre: "l’ordre des boules mal compté", rang: "le rang de la dernière boule mal traduit",
  valeurs: "une valeur oubliée, ou de trop", freq: "la fréquence prise pour le nombre de succès", chemins: "le nombre de chemins oublié", egal: "des valeurs crues également probables",
};
const rd = ([a, b]) => { const s = a < 0 ? -1 : 1, [x, y] = red([Math.abs(a), b]); return [s * x, y]; };
const fr = ([a, b]) => (b === 1 ? String(a) : `\\dfrac{${a}}{${b}}`);
const frS = (f) => { const r = rd(f); return r[1] === f[1] ? fr(f) : `${fr(f)}=${fr(r)}`; };
const v = ([a, b]) => a / b;
const virg = (x) => String(Math.round(x * 1000) / 1000).replace(".", "{,}");
const nom = (x) => (x < 0 ? `-${-x}` : String(x));
const tirer = (f, bon = () => true) => { for (let i = 0; i < 6000; i++) { const r = f(); if (r && bon(r)) return r; } throw new Error("probabilites-sm : aucun tirage valide"); };
const loin = (...L) => L.every((x, i) => L.every((y, j) => j <= i || Math.abs(x - y) > 0.012));
const qcm = (h, q, bonne, fautes, indice) => ({ type: "qcm", q, options: h.melange([{ t: bonne, ok: true }, ...fautes.map(([t, fb, erreur]) => ({ t, fb, erreur }))]), indice });
const LIRE = " (une fraction, ou une valeur à $0{,}001$ près)";
/** une probabilité à écrire : [valeur, retour, erreur] pour chaque erreur visée ; les pièges se distinguent de la réponse et entre eux */
const proba = (q, f, L, indice, unite = LIRE) => ({
  type: "nombre", q: q + unite, reponse: f, tol: { abs: 0.001 }, indice,
  pieges: L.reduce((a, [x, fb, erreur]) => (Math.abs(x - f) > 0.002 && a.every((y) => Math.abs(y.v - x) > 0.002) ? [...a, { v: x, fb: x > 1 ? `${fb} Et une probabilité ne dépasse jamais 1.` : fb, erreur }] : a), []),
});
const entier = (q, n, L, indice) => ({ type: "nombre", q, reponse: n, tol: { abs: 0.01 }, indice, pieges: L.reduce((a, [x, fb, erreur]) => (x !== n && a.every((y) => y.v !== x) ? [...a, { v: x, fb, erreur }] : a), []) });
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const C = (n, k) => `C_{${n}}^{${k}}`;
const mot = (k) => ["zéro", "une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"][k];
const memo = (f) => { const M = {}; return (...a) => (M[a.join()] ??= f(...a)); };
/** parmi tous les ordres de n boules, ceux où 1, 2, …, r sortent à la suite et dans l'ordre ; dans l'ordre, sans se suivre forcément */
const comptes = memo((n, r) => {
  let bloc = 0, ordre = 0;
  for (const t of tirages(n, n, "successif")) { const P = Array.from({ length: r }, (_, i) => t.indexOf(i)); if (P.every((x, i) => !i || x > P[i - 1])) { ordre++; if (P.every((x, i) => !i || x === P[i - 1] + 1)) bloc++; } }
  if (bloc !== fact(n - r + 1) || ordre !== fact(n) / fact(r)) throw new Error("probabilites-sm : un compte d’ordres est faux");
  return { bloc, ordre };
});
/** le rang de la dernière de r boules attendues, parmi n */
const loiRang = memo((n, r) => { const K = Array.from({ length: n - r + 1 }, (_, i) => i + r); return pareil(loi(K, K.map((k) => comb(k - 1, r - 1)), comb(n, r)), depuis(tirages(n, r, "simultane").map((t) => Math.max(...t) + 1))); });
const liste = (r) => (r === 2 ? "1 et 2" : r === 3 ? "1, 2 et 3" : "1, 2, 3 et 4");

const TD = "border:1px solid var(--color-border-soft);padding:6px 8px;text-align:center";
const tableau = (L) => `<table style="border-collapse:collapse;margin:8px 0;width:100%;font-size:.9375rem;font-variant-numeric:tabular-nums"><tbody><tr><th scope="row" style="${TD};text-align:left;font-weight:700">$X=x_i$</th>${L.x.map((x) => `<td style="${TD}">$${nom(x)}$</td>`).join("")}</tr><tr><th scope="row" style="${TD};text-align:left;font-weight:700">$p(X=x_i)$</th>${L.n.map((n) => `<td style="${TD}">$\\dfrac{${n}}{${L.d}}$</td>`).join("")}</tr></tbody></table>`;
const DEF = "<p>$F$ est la fonction de répartition de $X$ : $F(x)=p(X\\leq x)$.</p>";
/** F par morceaux, une rangée par palier ; h écrit une hauteur */
const morceaux = (L, h) => `F(x)=\\begin{cases}0&\\text{si }x<${nom(L.x[0])}\\\\[3pt]${L.x.map((x, i) => `${h(rep(L, x))}&\\text{si }${i < L.x.length - 1 ? `${nom(x)}\\le x<${nom(L.x[i + 1])}` : `x\\ge${nom(x)}`}`).join("\\\\[3pt]")}\\end{cases}`;
/** l'escalier, avec ses points ; haut : la hauteur écrite sur chaque palier */
function escalier(L, haut = true) {
  const a = L.x[0] - 1, b = L.x[L.x.length - 1] + 1, W = 340, X = (x) => 26 + ((x - a) * (W - 40)) / (b - a), Y = (y) => 196 - 160 * y, T = 'font-size="15" font-weight="600" fill="currentColor"';
  let s = `<line x1="26" y1="196" x2="${W - 6}" y2="196" stroke="currentColor" stroke-width="1.5"/><line x1="26" y1="196" x2="26" y2="26" stroke="currentColor" stroke-width="1.5"/><line x1="26" y1="36" x2="${W - 6}" y2="36" stroke="currentColor" stroke-width="1" stroke-dasharray="2 5" opacity=".6"/><text x="18" y="201" text-anchor="end" ${T}>0</text><text x="18" y="41" text-anchor="end" ${T}>1</text>`;
  const H = [0, ...L.x.map((x) => v(rep(L, x)))], B = [a, ...L.x, b];
  H.forEach((y, i) => { s += `<line x1="${X(B[i]).toFixed(1)}" y1="${Y(y).toFixed(1)}" x2="${X(B[i + 1]).toFixed(1)}" y2="${Y(y).toFixed(1)}" stroke="currentColor" stroke-width="4"/>`; if (i && haut) s += `<text x="${((X(B[i]) + X(B[i + 1])) / 2).toFixed(1)}" y="${(Y(y) - 9).toFixed(1)}" text-anchor="middle" ${T}>${String(Math.round(y * 100) / 100).replace(".", ",")}</text>`; });
  L.x.forEach((x, i) => { const cx = X(x).toFixed(1); s += `<line x1="${cx}" y1="${Y(H[i]).toFixed(1)}" x2="${cx}" y2="${Y(H[i + 1]).toFixed(1)}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 4" opacity=".7"/><circle cx="${cx}" cy="${Y(H[i]).toFixed(1)}" r="5" fill="var(--color-surface-base)" stroke="currentColor" stroke-width="2.5"/><circle cx="${cx}" cy="${Y(H[i + 1]).toFixed(1)}" r="6" fill="currentColor"/><text x="${cx}" y="218" text-anchor="middle" ${T}>${x < 0 ? `−${-x}` : x}</text>`; });
  return `<svg viewBox="0 0 ${W} 226" width="100%" style="max-width:460px;display:block" role="img" aria-label="Un escalier. ${L.x.map((x, i) => `À partir de ${x}, hauteur ${String(H[i + 1]).replace(".", ",")}`).join(". ")}.">${s}</svg>`;
}
/** la hauteur d’un palier court ne touche pas le point de la marche suivante, quand cette marche est petite */
const lisible = ({ x, n, d }) => [1, 2, 3].every((i) => n[i] / d > 0.16 || ((x[i] - x[i - 1]) * 300) / (x[3] - x[0] + 2) >= 62);
/** quatre valeurs, à écarts inégaux, quatre marches différentes */
const loiAuHasard = (h, d, min) => tirer(() => {
  const x = [h.int(-2, 1)]; for (let i = 0; i < 3; i++) x.push(x[i] + h.int(1, 3));
  const n = [h.int(min, d / 2), h.int(min, d / 2), h.int(min, d / 2)]; n.push(d - n[0] - n[1] - n[2]);
  return { x, n, d };
}, ({ x, n }) => n[3] >= min && new Set(n).size === 4 && x[3] - x[2] >= 2 && new Set([x[1] - x[0], x[2] - x[1], x[3] - x[2]]).size > 1);

export const EXERCICES = [
  /* 1 — la fonction de répartition */
  {
    id: "repartition", titre: "La fonction de répartition", niveau: 1, filieres: ["SM"], capacites: ["maths-sm 2.3.6"],
    erreurs: [E.fp, E.pente, E.cote, E.marche],
    gen(h) {
      const { x, n, d } = tirer(() => { const d = h.pick([10, 16, 18, 20]); return loiAuHasard(h, d, d === 10 ? 1 : 2); }, ({ n, d }) => loin((n[0] + n[1]) / d, n[1] / d, n[0] / d) && loin((d - n[3]) / d, n[2] / d, 1, (d - n[3] / 2) / d));
      const L = loi(x, n, d), m = x[2] + 1, f1 = v(rep(L, x[1])), f2 = v(rep(L, m)), pente = f2 + ((m - x[2]) / (x[3] - x[2])) * (n[3] / d);
      return {
        enonce: `<p>Voici la loi de $X$.</p>${tableau(L)}${DEF}`,
        questions: [
          proba(`Que vaut $F(${nom(x[1])})$ ?`, f1, [[n[1] / d, `C’est $p(X=${nom(x[1])})$. $F$ compte aussi la valeur plus petite.`, E.fp], [n[0] / d, `C’est la hauteur juste avant. En $${nom(x[1])}$, la valeur $${nom(x[1])}$ compte.`, E.cote]], "Quelles valeurs de $X$ sont au plus égales à ce nombre ?"),
          proba(`Que vaut $F(${nom(m)})$ ?`, f2, [[0, `C’est $p(X=${nom(m)})$. $F(${nom(m)})$ compte toutes les valeurs déjà dépassées.`, E.fp], [pente, "Entre deux valeurs de $X$, rien ne s’ajoute : $F$ ne monte pas.", E.pente], [n[2] / d, "C’est la hauteur d’une marche. $F$ est la somme de toutes les marches montées.", E.marche], [1, "La dernière valeur n’est pas encore atteinte.", E.cote]], `$X$ ne prend pas la valeur $${nom(m)}$. Quelles valeurs a-t-on déjà dépassées ?`),
          qcm(h, `Pour quels $x$ a-t-on $F(x)=${fr([n[0], d])}$ ?`, `$${nom(x[0])}\\le x<${nom(x[1])}$`, [[`$${nom(x[0])}<x\\le${nom(x[1])}$`, `En $${nom(x[1])}$, $F$ a déjà sauté. Et en $${nom(x[0])}$, $F$ vaut déjà $${fr([n[0], d])}$.`, E.cote], [`$${nom(x[0])}\\le x\\le${nom(x[1])}$`, `En $${nom(x[1])}$, $F$ a déjà sauté.`, E.cote]], "À quel bout du palier est le point plein ?"),
        ],
        correction: [
          { tex: `F(${nom(x[1])})=${fr([n[0], d])}+${fr([n[1], d])}=${frS(rep(L, x[1]))}`, r: `Les valeurs au plus égales à $${nom(x[1])}$.` },
          { tex: `F(${nom(m)})=${n.slice(0, 3).map((k) => fr([k, d])).join("+")}=${frS(rep(L, m))}`, r: `Les valeurs $${x.slice(0, 3).map(nom).join("$, $")}$ sont dépassées, pas $${nom(x[3])}$.` },
          { tex: morceaux(L, ([a, b]) => (a === b ? "1" : `\\tfrac{${a}}{${b}}`)), r: "Une ligne par palier. Chaque palier contient son bout gauche, pas son bout droit." },
          { t: escalier(L, false), r: "Pour représenter $F$ : un trait par palier, un point plein à son bout gauche, un cercle vide à son bout droit." },
        ],
      };
    },
  },

  /* 2 — la loi lue sur un escalier */
  {
    id: "escalier-loi", titre: "De l’escalier à la loi", niveau: 2, filieres: ["SM"], capacites: ["maths-sm 2.3.6", "maths-sm 2.3.5"],
    erreurs: [E.marche, E.bornes],
    gen(h) {
      const { x, n, d } = tirer(() => loiAuHasard(h, 20, 3), (T) => { const { n, d } = T; if (!lisible(T)) return false; const H = [n[0], n[0] + n[1], d - n[3], d]; return loin(n[1], H[1], n[0], n[2]) && loin(n[1] + n[2], n[2], H[2], n[1]) && loin(n[2] + n[3], n[3], H[1], H[2], d - n[0]); });
      const L = loi(x, n, d), H = x.map((k) => rep(L, k)[0]), q = (k) => k / d, D = (k) => virg(k / d);
      return {
        enonce: `<p>On ne connaît pas la loi de $X$. Voici sa fonction de répartition $F$ : $F(x)=p(X\\leq x)$.</p>`,
        figure: escalier(L),
        questions: [
          proba(`Que vaut $p(X=${nom(x[1])})$ ?`, q(n[1]), [[q(H[1]), `C’est la hauteur $F(${nom(x[1])})$. Mesure la marche.`, E.marche], [q(H[0]), "C’est la hauteur du palier d’avant. Mesure la marche.", E.marche], [q(n[2]), "C’est la marche suivante.", E.marche]], "De quelle hauteur à quelle hauteur monte-t-on ?", ""),
          proba(`Que vaut $p(${nom(x[0])}<X\\leq ${nom(x[2])})$ ?`, q(n[1] + n[2]), [[q(H[2]), `Tu as gardé la valeur $${nom(x[0])}$. Ici, $X$ est strictement plus grand.`, E.bornes], [q(n[2]), `Tu as gardé $${nom(x[2])}$ seulement. La valeur $${nom(x[1])}$ convient aussi.`, E.bornes], [q(n[1]), `La valeur $${nom(x[2])}$ convient aussi.`, E.bornes]], "Quelles valeurs de $X$ conviennent ? Une soustraction suffit.", ""),
          proba(`Que vaut $p(X>${nom(x[1])})$ ?`, q(n[2] + n[3]), [[q(H[1]), "C’est la probabilité du contraire.", E.bornes], [q(n[1] + n[2] + n[3]), `Tu as gardé la valeur $${nom(x[1])}$. Ici, $X$ est strictement plus grand.`, E.bornes], [q(n[3]), `La valeur $${nom(x[2])}$ convient aussi.`, E.bornes]], `Le contraire de $X>${nom(x[1])}$ se lit sur l’escalier.`, ""),
        ],
        correction: [
          { tex: `p(X=${nom(x[1])})=${D(H[1])}-${D(H[0])}=${D(n[1])}`, r: "La marche : la hauteur après, moins la hauteur avant." },
          { tex: `p(${nom(x[0])}<X\\leq ${nom(x[2])})=F(${nom(x[2])})-F(${nom(x[0])})=${D(H[2])}-${D(H[0])}=${D(n[1] + n[2])}`, r: `On retire tout ce qui est au plus égal à $${nom(x[0])}$.` },
          { tex: `p(X>${nom(x[1])})=1-F(${nom(x[1])})=1-${D(H[1])}=${D(n[2] + n[3])}`, r: "L’événement contraire." },
        ],
      };
    },
  },

  /* 3 — compter avec n */
  {
    id: "avec-n", titre: "Compter avec un paramètre", niveau: 2, filieres: ["SM"], capacites: ["maths-sm 2.3.1"],
    erreurs: [E.remise, E.bloc, E.ordre],
    gen(h) {
      const forme = h.pick(["urne", "bloc", "ordre"]);
      if (forme === "urne") {
        // deux blanches, avec trois blanches et deux noires : c’est la leçon
        const [k, m, mixte] = tirer(() => [h.pick([2, 3, 4]), h.int(3, 7), h.pick([true, false])], ([a, b, c]) => c || a !== 2 || b !== 3), T = m + k, tir = tirages(T, 2, "successif");
        const s = (c) => (c < 0 ? `n-${-c}` : c ? `n+${c}` : "n"), haut = mixte ? `${k}n` : "n(n-1)";
        const f = memes([mixte ? m * k : m * (m - 1), T * (T - 1)], [tir.filter(([a, b]) => a < m && (mixte ? b >= m : b < m)).length, tir.length]);
        const evt = mixte ? "une blanche, puis une noire" : "deux blanches", non = mixte ? [m * k, T * T] : [m * m, T * T];
        return {
          enonce: `<p>Une urne contient $n$ boules blanches ($n\\ge2$) et ${mot(k)} boules noires, indiscernables au toucher.</p><p>On tire deux boules, l’une après l’autre et sans remise. On veut ${evt}.</p>`,
          questions: [
            qcm(h, "Quelle est la probabilité cherchée ?", `$\\dfrac{${haut}}{(${s(k)})(${s(k - 1)})}$`, mixte
              ? [[`$\\dfrac{${haut}}{(${s(k)})(${s(k)})}$`, "La première boule n’est pas remise : il en reste une de moins.", E.remise], [`$\\dfrac{${2 * k}n}{(${s(k)})(${s(k - 1)})}$`, "Tu as compté aussi « noire, puis blanche ». L’ordre est imposé ici.", E.ordre]]
              : [[`$\\dfrac{${haut}}{(${s(k)})(${s(k)})}$`, "La boule sortie manque aussi dans le total.", E.remise], [`$\\dfrac{n\\times n}{(${s(k)})(${s(k)})}$`, "C’est avec remise.", E.remise]], "Combien de boules reste-t-il au second tirage ?"),
            proba(`Avec $n=${m}$, que vaut-elle ?`, v(f), [[v(non), "C’est avec remise.", E.remise], [(mixte ? m * k : m * (m - 1)) / (T * T), "La boule sortie manque aussi dans le total.", E.remise], ...(mixte ? [[(2 * m * k) / (T * (T - 1)), "Tu as compté aussi « noire, puis blanche ». L’ordre est imposé ici.", E.ordre]] : [])], "Refais le calcul avec les vrais nombres de boules."),
          ],
          correction: [
            { tex: `\\dfrac{n}{${s(k)}}\\times\\dfrac{${mixte ? k : "n-1"}}{${s(k - 1)}}=\\dfrac{${haut}}{(${s(k)})(${s(k - 1)})}`, r: `Au second tirage, il reste $${s(k - 1)}$ boules${mixte ? "" : `, dont $n-1$ blanches`}.` },
            { tex: `\\dfrac{${m}}{${T}}\\times\\dfrac{${mixte ? k : m - 1}}{${T - 1}}=${frS(f)}`, r: `Avec $n=${m}$.` },
          ],
        };
      }
      // jamais trois boules sur six (la leçon), ni quatre sur cinq (compter les places y tombe juste), ni l’ordre de deux boules (1/2 dans tous les cas)
      const bloc = forme === "bloc", r = h.pick(bloc ? [2, 3, 4] : [3, 4]), m = h.pick({ 2: [5, 6, 7], 3: bloc ? [5, 7] : [5, 7, 8], 4: bloc ? [6, 7] : [6, 7, 8] }[r]), K = comptes(m, r), nR = fact(r), nb = bloc ? K.bloc : K.ordre;
      const enonce = `<p>Une urne contient $n$ boules numérotées de 1 à $n$ ($n\\ge${r + 1}$), indiscernables au toucher. On les tire toutes, l’une après l’autre et sans remise.</p>`;
      if (bloc) {
        const moins = (c) => (c ? `(n-${c})!` : "n!");
        return {
          enonce: `${enonce}<p>On veut que les boules ${liste(r)} sortent à la suite, dans cet ordre.</p>`,
          questions: [
            qcm(h, "Combien d’ordres de sortie conviennent ?", `$${moins(r - 1)}$`, [[`$${moins(r)}$`, "Tu ranges les autres boules seulement. Le bloc aussi peut changer de place.", E.bloc], [`$${nR}\\times${moins(r - 1)}$`, "Tu laisses les boules changer d’ordre dans le bloc. Leur ordre est imposé.", E.bloc]], "Le bloc compte pour un seul objet. Combien d’objets ranges-tu ?"),
            entier(`Avec $n=${m}$, combien cela fait-il d’ordres ?`, nb, [[fact(m - r), "Le bloc aussi peut changer de place.", E.bloc], [nR * nb, "L’ordre est imposé dans le bloc.", E.bloc], [m - r + 1, "Ce sont les places du bloc. Les autres boules changent aussi d’ordre.", E.bloc], [fact(m), "Ce sont tous les ordres possibles.", E.bloc]], "Remplace $n$ dans ta formule, puis calcule la factorielle."),
            proba(`Avec $n=${m}$, quelle est la probabilité cherchée ?`, nb / fact(m), [[fact(m - r) / fact(m), "Le bloc aussi peut changer de place.", E.bloc], [(nR * nb) / fact(m), "L’ordre est imposé dans le bloc.", E.bloc], [1 / nR, "Ici, les boules doivent en plus se suivre.", E.ordre]], "Divise par le nombre de tous les ordres."),
          ],
          correction: [
            { t: `Un bloc et $n-${r}$ autres boules : $n-${r - 1}$ objets à ranger, donc $${moins(r - 1)}$ ordres.` },
            { tex: `(${m}-${r - 1})!=${m - r + 1}!=${nb}`, r: `Avec $n=${m}$.` },
            { tex: `p=\\dfrac{${nb}}{${m}!}=${frS([nb, fact(m)])}`, r: `Sur $${m}!=${fact(m)}$ ordres, de même chance.` },
          ],
        };
      }
      return {
        enonce: `${enonce}<p>On veut que les boules ${liste(r)} sortent dans cet ordre, à la suite ou non.</p>`,
        questions: [
          qcm(h, "Quand $n$ grandit, que fait la probabilité cherchée ?", "Elle reste la même", [["Elle diminue", "Les autres boules ne changent rien à l’ordre de celles-ci.", E.ordre], ["Elle augmente", "Les autres boules ne changent rien à l’ordre de celles-ci.", E.ordre]], "Garde les places de ces boules. Que peuvent faire les autres ?"),
          proba(`Avec $n=${m}$, que vaut-elle ?`, 1 / nR, [[1 / r, `Il y a ${mot(r)} boules, mais plus de ${mot(r)} ordres.`, E.ordre], [1 / 2, "Écris tous les ordres de ces boules, et compte-les.", E.ordre], [1 / r ** r, "Une boule sortie ne revient pas : les numéros sont différents.", E.ordre]], "À places fixées, combien d’ordres pour ces boules ?"),
          entier(`Avec $n=${m}$, combien d’ordres de sortie conviennent ?`, nb, [[K.bloc, "C’est quand les boules se suivent. Ici, d’autres boules peuvent être entre elles.", E.bloc], [fact(m), "Ce sont tous les ordres possibles.", E.ordre], [fact(m) / r, `Il y a ${mot(r)} boules, mais plus de ${mot(r)} ordres.`, E.ordre], [comb(m, r), "Ce sont les choix de places. Les autres boules se rangent aussi.", E.ordre]], "Prends la probabilité, et le nombre de tous les ordres."),
        ],
        correction: [
          { t: `À places fixées, les boules ${liste(r)} se rangent de $${r}!=${nR}$ façons, de même chance. Une seule convient, quel que soit $n$.` },
          { tex: `p=\\dfrac{1}{${r}!}=${fr([1, nR])}`, r: "Le nombre de boules dans l’urne ne compte pas." },
          { tex: `\\dfrac{${m}!}{${r}!}=\\dfrac{${fact(m)}}{${nR}}=${nb}`, r: `Avec $n=${m}$.` },
        ],
      };
    },
  },

  /* 4 — le rang de la dernière boule attendue */
  {
    id: "derniere-boule", titre: "Attendre plusieurs boules", niveau: 3, filieres: ["SM"], capacites: ["maths-sm 2.3.1", "maths-sm 2.3.5", "maths-sm 2.3.6"],
    erreurs: [E.valeurs, E.rang, E.fp, E.cote, E.egal],
    gen(h) {
      const [n, r, k, j] = tirer(() => { const r = h.pick([2, 3]), n = h.int(r + 3, 9); return [n, r, h.int(r + 1, n - 1), h.int(r + 1, n - 1)]; }, ([n, r, k, j]) => { const T = comb(n, r); return k !== j && !(n === 6 && k === 5 && r === 3) && loin(comb(k - 1, r - 1) / T, comb(k, r) / T, comb(k - 1, r) / T, 1 / (n - r + 1)) && loin(comb(j, r) / T, comb(j - 1, r - 1) / T, comb(j - 1, r) / T, j / n); });
      const L = loiRang(n, r), T = comb(n, r), F = rep(L, j), p = prob(L, k), les = `les boules ${liste(r)}`;
      return {
        enonce: `<p>Une urne contient ${mot(n)} boules numérotées de 1 à ${n}, indiscernables au toucher. On les tire toutes, l’une après l’autre et sans remise.</p><p>$X$ est le nombre de tirages nécessaires pour avoir ${les}. $F$ est sa fonction de répartition : $F(x)=p(X\\leq x)$.</p>`,
        questions: [
          qcm(h, "Quelles valeurs $X$ peut-elle prendre ?", `Les entiers de ${r} à ${n}`, [[`Les entiers de 1 à ${n}`, `En un seul tirage, on n’a qu’une boule. Il en faut ${mot(r)}.`, E.valeurs], [`Les entiers de 0 à ${r}`, "C’est le nombre de boules obtenues. $X$ compte les tirages.", E.valeurs]], "Imagine le tirage le plus chanceux, puis le plus malchanceux."),
          proba(`Que vaut $p(X=${k})$ ?`, v(p), [[comb(k, r) / T, `C’est $p(X\\leq ${k})$ : on a pu finir plus tôt.`, E.rang], [comb(k - 1, r) / T, `Tes places sont toutes avant ${k} : on aurait fini plus tôt.`, E.rang], [1 / (n - r + 1), "Les valeurs de $X$ n’ont pas la même chance.", E.egal]], `La dernière boule attendue sort au tirage ${k}. Où ${r === 2 ? "est l’autre" : "sont les autres"} ?`),
          proba(`Que vaut $F(${j})$ ?`, v(F), [[comb(j - 1, r - 1) / T, `C’est $p(X=${j})$. $F$ compte aussi les tirages plus rapides.`, E.fp], [comb(j - 1, r) / T, `Le tirage ${j} compte aussi.`, E.cote], [j / n, `C’est la chance d’une seule boule. Il en faut ${mot(r)}.`, E.rang]], `${r === 2 ? "Les deux" : "Les trois"} boules sont sorties en ${j} tirages au plus. Parmi combien de places choisis-tu les leurs ?`),
        ],
        correction: [
          { t: `Au plus tôt, ${mot(r)} tirages ; au pire, tous : $X$ prend les valeurs de ${r} à ${n}.` },
          { tex: `${C(n, r)}=${T}`, r: `Les places ${r === 2 ? "des deux" : "des trois"} boules parmi les ${n} tirages : des choix de même chance.` },
          { tex: `p(X=${k})=\\dfrac{${C(k - 1, r - 1)}}{${C(n, r)}}=${frS(p)}`, r: `Le tirage ${k} est pris. ${r === 2 ? "L’autre place est" : "Les deux autres sont"} parmi les ${k - 1} d’avant.` },
          { tex: `F(${j})=\\dfrac{${C(j, r)}}{${C(n, r)}}=${frS(F)}`, r: `${r === 2 ? "Les deux" : "Les trois"} places sont parmi les ${j} premières.` },
        ],
      };
    },
  },

  /* 5 — une fréquence */
  {
    id: "frequence", titre: "Une fréquence au hasard", niveau: 2, filieres: ["SM"], capacites: ["maths-sm 2.3.7", "maths-sm 2.3.5"],
    erreurs: [E.valeurs, E.freq, E.chemins, E.bornes, E.egal],
    gen(h) {
      const [N, q, k, haut] = tirer(() => { const q = h.pick([[1, 2], [1, 2], [1, 3], [2, 3]]), N = h.int(4, 6); return [N, q, h.int(2, N - 2), h.pick([true, false])]; }, ([N, q, k, haut]) => { const B = binom(N, q), u = B.n[k] / B.d, i = haut ? N : 0, z = haut ? N - 1 : 1; return loin(u, u / comb(N, k), 1 / (N + 1), k / N) && (B.n[i] + B.n[z]) / B.d > 0.012 && loin((B.n[i] + B.n[z]) / B.d, B.n[z] / B.d, B.n[i] / B.d); });
      const B = binom(N, q), piece = q[1] === 2, bord = haut ? N - 1 : 1, ext = haut ? N : 0, s = [B.n[bord] + B.n[ext], B.d], vx = (i) => fr(rd([i, N]));
      const dit = piece ? `On lance ${mot(N)} fois une pièce équilibrée.` : `On lance ${mot(N)} fois un dé équilibré. On appelle succès : « le dé donne ${q[0] === 1 ? "5 ou 6" : "4 ou moins"} ».`, su = piece ? "« pile »" : "succès", F1 = fr(q), F2 = fr([q[1] - q[0], q[1]]);
      const exp = (k) => (k > 1 ? `^{${k}}` : "");
      const ligne = (i) => `${C(N, i)}${i ? `\\left(${F1}\\right)${exp(i)}` : ""}${N - i ? `\\left(${F2}\\right)${exp(N - i)}` : ""}`;
      return {
        enonce: `<p>${dit}</p><p>$X$ est la fréquence ${piece ? "de « pile »" : "des succès"} : le nombre de ${su}, divisé par ${N}.</p>`,
        questions: [
          qcm(h, "Quelles valeurs $X$ peut-elle prendre ?", `$0$ ; $\\frac{1}{${N}}$ ; … ; $1$`, [[`$0$ ; $1$ ; … ; $${N}$`, `C’est le nombre de ${su}. $X$ est ce nombre divisé par ${N}.`, E.freq], [`$\\frac{1}{${N}}$ ; $\\frac{2}{${N}}$ ; … ; $1$`, `Il peut n’y avoir aucun ${su}.`, E.valeurs]], "Le pire des cas, puis le meilleur."),
          proba(`Que vaut $p\\left(X=${vx(k)}\\right)$ ?`, B.n[k] / B.d, [[B.n[k] / B.d / comb(N, k), `C’est un seul chemin. Les ${su} peuvent tomber à d’autres rangs.`, E.chemins], [1 / (N + 1), "Les valeurs de $X$ n’ont pas la même chance.", E.egal], [k / N, "C’est la valeur de $X$, pas sa probabilité.", E.freq]], `Combien de ${su} cela fait-il sur ${N} ?`),
          proba(haut ? `Que vaut $p\\left(X\\geq ${vx(bord)}\\right)$ ?` : `Que vaut $p\\left(X\\leq ${vx(bord)}\\right)$ ?`, v(s), [[B.n[bord] / B.d, `${haut ? "$X=1$" : "$X=0$"} convient aussi.`, E.bornes], [B.n[ext] / B.d, `$X=${vx(bord)}$ convient aussi.`, E.bornes]], `Traduis en nombre de ${su}. Deux nombres conviennent.`),
        ],
        correction: [
          { t: `Les ${mot(N)} lancers sont identiques et indépendants. Le nombre de ${su} suit la loi binomiale de paramètres $${N}$ et $${F1}$. $X$ est ce nombre divisé par ${N} : elle va de $0$ à $1$, de $${fr([1, N])}$ en $${fr([1, N])}$.` },
          { tex: `p\\left(X=${vx(k)}\\right)=${ligne(k)}=${frS([B.n[k], B.d])}`, r: `$X=${vx(k)}$, c’est ${k} ${su} sur ${N}.` },
          { tex: `${haut ? `${ligne(N - 1)}+${ligne(N)}` : `${ligne(0)}+${ligne(1)}`}=${frS(s)}`, r: `$X${haut ? "\\geq" : "\\leq"} ${vx(bord)}$, c’est ${haut ? `${N - 1} ou ${N}` : "0 ou 1"} ${su}.` },
        ],
      };
    },
  },
];
