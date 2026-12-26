/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Compter un tirage » (dénombrement) : les comptes et les outils de scène.
 *
 * Chaque compte affiché est calculé DEUX fois : par la formule, et en écrivant tous les tirages un à un (`tirages`).
 * `deux(a, b)` rend la valeur si les deux s'accordent, et s'arrête sinon : une faute de calcul ne peut pas atteindre l'écran.
 * Les urnes viennent des sujets : docs/sujets/maths/denombrement.md et docs/sujets/_incoming/maths-probabilites-espace-2010-2025.md.
 */
export const NB = "\u00A0";
export const ent = (x) => (x >= 1000 ? String(x).replace(/\B(?=(\d{3})+(?!\d))/g, NB) : String(x));

/* ---------- les trois formules ---------- */
export const puis = (n, p) => n ** p;
export const arr = (n, p) => { let r = 1; for (let i = 0; i < p; i++) r *= n - i; return r; };
export const fact = (n) => arr(n, n);
export const comb = (n, p) => (p < 0 || p > n ? 0 : arr(n, p) / fact(p));

/* ---------- les tirages, écrits un à un ---------- */
/** tous les tirages de p objets parmi n, en indices : « remise », « successif » (sans remise) ou « simultane » */
export function tirages(n, p, mode) {
  const L = [];
  const suite = (t) => {
    if (t.length === p) { L.push(t); return; }
    for (let i = mode === "simultane" && t.length ? t[t.length - 1] + 1 : 0; i < n; i++) if (mode === "remise" || !t.includes(i)) suite([...t, i]);
  };
  suite([]);
  return L;
}
/** le nombre de tirages de p boules de l'urne qui vérifient `test` (qui reçoit les boules tirées) */
export const compte = (urne, p, mode, test = () => true) => tirages(urne.length, p, mode).filter((t) => test(t.map((i) => urne[i]))).length;
export function deux(formule, ecrit) {
  if (formule !== ecrit) throw new Error(`denombrement : la formule donne ${formule}, l'énumération ${ecrit}`);
  return formule;
}
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
/** la fraction simplifiée [numérateur, dénominateur] */
export const simp = (a, b) => { const d = pgcd(a, b); return [a / d, b / d]; };

/* ---------- les urnes : une boule = { c: couleur, n: numéro } ---------- */
const boules = (...L) => L.flatMap(([k, c, n]) => Array.from({ length: k }, () => ({ c, n })));
export const FILS = ["R", "O", "V", "J", "N"];
const S = "simultane", X = "successif", RE = "remise";
export const nb = (t, c) => t.filter((b) => b.c === c).length;
const memeC = (t) => t.every((b) => b.c === t[0].c), memeN = (t) => t.every((b) => b.n === t[0].n);
export const U5 = boules([3, "R"], [2, "B"]);
export const U18 = boules([2, "R", 1], [3, "R", 2], [1, "B", 1], [3, "B", 2]);          // 2018, session normale
export const U24N = boules([4, "", 1], [2, "", 2], [1, "", 3]);                          // 2024, session normale
export const U19 = boules([3, "V"], [6, "R"], [1, "N"]);                                 // 2019, session normale
export const U24R = boules([4, "B"], [3, "N"], [1, "V"]);                                // 2024, rattrapage
export const U22 = boules([3, "B"], [3, "V"], [4, "R"]);                                 // 2022, session normale
export const U6 = boules([2, "B"], [4, "N"]);

/* ---------- les nombres de la leçon ---------- */
const tir = (n, p, m) => tirages(n, p, m).length;
export const V = {
  pleine: deux(puis(5, 2), tir(5, 2, RE)), sansDiag: deux(arr(5, 2), tir(5, 2, X)), pliee: deux(comb(5, 2), tir(5, 2, S)),
  listesR: deux(puis(5, 3), tir(5, 3, RE)), listes: deux(arr(5, 3), tir(5, 3, X)), paquets: deux(comb(5, 3), tir(5, 3, S)), ordres: deux(fact(3), tir(3, 3, X)),
  fils10: deux(arr(10, 3), tir(10, 3, X)), pompons: deux(comb(10, 3), tir(10, 3, S)),
  huit: deux(comb(10, 8), tir(10, 8, S)), sept: fact(7),
  podium: deux(arr(7, 3), tir(7, 3, X)), podiumC: comb(7, 3), podiumR: puis(7, 3),
  // trois rouges, deux blanches, deux boules
  rr: deux(comb(3, 2), compte(U5, 2, S, (t) => nb(t, "R") === 2)), rrO: deux(arr(3, 2), compte(U5, 2, X, (t) => nb(t, "R") === 2)),
  rb: deux(3 * 2, compte(U5, 2, S, (t) => nb(t, "R") === 1)), bb: deux(comb(2, 2), compte(U5, 2, S, (t) => nb(t, "B") === 2)),
  // 2018 N
  t18: deux(comb(9, 3), tir(9, 3, S)), c18: deux(comb(5, 3) + comb(4, 3), compte(U18, 3, S, memeC)), n18: deux(comb(3, 3) + comb(6, 3), compte(U18, 3, S, memeN)),
  cn18: deux(2, compte(U18, 3, S, (t) => memeC(t) && memeN(t))), ou18: compte(U18, 3, S, (t) => memeC(t) || memeN(t)),
  // trois tirages avec remise, deux blanches et quatre noires
  t6: deux(puis(6, 3), tir(6, 3, RE)), bbn: 2 * 2 * 4, deuxB: deux(3 * 2 * 2 * 4, compte(U6, 3, RE, (t) => nb(t, "B") === 2)),
  // 2024 N
  t24: deux(comb(7, 2), tir(7, 2, S)), s4: deux(4 * 1 + comb(2, 2), compte(U24N, 2, S, ([a, b]) => a.n + b.n === 4)),
  // 2019 N
  b19: deux(comb(3, 3) + comb(6, 3), compte(U19, 3, S, memeC)), d19: deux(3 * 6 * 1, compte(U19, 3, S, (t) => new Set(t.map((b) => b.c)).size === 3)),
  e19: compte(U19, 3, S, (t) => new Set(t.map((b) => b.c)).size === 2),
  // 2024 R
  t24r: deux(arr(8, 3), tir(8, 3, X)), a24r: deux(arr(4, 3), compte(U24R, 3, X, (t) => nb(t, "B") === 3)), b24r: deux(arr(4, 3) + arr(3, 3), compte(U24R, 3, X, memeC)),
  // 2022 N, question 3 : exactement une rouge
  c22: deux(4 * comb(6, 2), compte(U22, 3, S, (t) => nb(t, "R") === 1)),
  // 2022 N, question 4
  d22: deux(comb(4, 2) * comb(6, 1) + comb(4, 3), compte(U22, 3, S, (t) => nb(t, "R") >= 2)), d22a: deux(comb(4, 2) * 6, compte(U22, 3, S, (t) => nb(t, "R") === 2)), d22b: comb(4, 3), f22: comb(4, 2) * 8,
};
deux(V.ou18, V.c18 + V.n18 - V.cn18);
deux(V.pompons, V.b19 + V.d19 + V.e19);

export function outilsDn(ctx) {
  const { E } = ctx;
  const ty = (s) => ctx.ty(s).replace(/ %/g, NB + "%");
  function fill(t, str) {
    const fs = t.__fs; t.__s = str; t.textContent = ""; let shift = 0; const items = [];
    const ital = (txt, dy, small) => String(txt).split(/(\*[^*\s][^*]*\*)/).forEach((q) => {
      if (!q) return;
      const it = q[0] === "*" && q.length > 2 && q.endsWith("*");
      items.push({ txt: it ? q.slice(1, -1) : q, dy, small, it });
    });
    let bas = 0; // un exposant qui suit un indice se pose au-dessus de lui, comme dans C_{5}^{3}
    String(str).split(/(\^\{[^}]*\}|_\{[^}]*\})/).forEach((part) => {
      if (!part) return;
      const n = items.length, avant = bas; bas = part.startsWith("_{") ? part.length - 3 : 0;
      if (part.startsWith("^{")) { ital(part.slice(2, -1), (avant ? -0.54 : -0.42) * fs, true); // au-dessus d’un indice : un peu plus haut, ils ne se touchent pas
        if (avant && items[n]) items[n].dx = -0.6 * avant; }
      else if (part.startsWith("_{")) ital(part.slice(2, -1), 0.24 * fs, true);
      else ital(part, 0, false);
    });
    const tel = typeof matchMedia === "function" && matchMedia("(max-width: 639px)").matches, R = 0.82;
    items.forEach(({ txt, dy, small, it, dx }) => {
      const a = { text: txt };
      if (dx) a.dx = `${dx.toFixed(2)}em`;
      if (tel) {
        const s = small ? R : 1, d = (dy - shift) / fs / s;
        if (Math.abs(d) > 0.001) a.dy = `${d.toFixed(3)}em`;
        shift = dy;
        if (small) a["font-size"] = `${R}em`;
        if (it) a["font-style"] = "italic";
        E("tspan", a, t);
        return;
      }
      const d = dy - shift;
      if (Math.abs(d) > 0.01) a.dy = d.toFixed(1);
      shift = dy;
      if (small) a["font-size"] = (0.7 * fs).toFixed(1);
      if (it) a["font-style"] = "italic";
      E("tspan", a, t);
    });
  }
  const TAILLE = { "t-titre": 18, "t-sous": 16, "t-lab": 18, "t-lab2": 20, "t-cle": 26, "t-big": 30, "t-big2": 30, "t-huge": 60, "t-tick": 15 };
  const taille = (cls) => { for (const c of String(cls).split(/\s+/)) if (TAILLE[c]) return TAILLE[c]; return 18; };
  function fx(parent, x, y, str, cls, anchor, size) {
    const t = E("text", { x, y, class: cls, "text-anchor": anchor || "start" }, parent);
    t.__fs = size || taille(cls); if (size) t.style.fontSize = `${size}px`;
    fill(t, ty(str)); return t;
  }
  function setFx(t, str, size) {
    const s = ty(str);
    if (size && t.__fs !== size) { t.__fs = size; t.style.fontSize = `${size}px`; t.__s = null; }
    if (t.__s !== s) fill(t, s);
  }
  function titre(g, t, s, x = 500, anchor = "middle") {
    const T = fx(g, x, 62, t || "", "t-titre s-ink", anchor), S = fx(g, x, 100, s || "", "t-sous", anchor);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { fx, setFx, titre, ty };
}
