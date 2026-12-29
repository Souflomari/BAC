/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Diviser, Bézout, Gauss » : les nombres et l'écriture des formules dans la scène.
 *
 * `V` porte les nombres calculés que la leçon affiche. Les calculs écrits dans les textes sont refaits ici, un par un :
 * la leçon refuse de se charger si l'un d'eux est faux. Écriture : *x* en italique, ^{…} et _{…}, ~133~ avec un trait
 * au-dessus (l'écriture en base b ; la notation à barre et (b) en indice, vue dans un cours marocain de 2ᵉ Bac SM).
 */
export const mod = (a, n) => ((a % n) + n) % n;
export const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
/** au + bv = a ∧ b : [pgcd, u, v] */
export const bezout = (a, b) => { let [r, r2, u, u2, v, v2] = [a, b, 1, 0, 0, 1]; while (r2) { const q = Math.floor(r / r2); [r, r2, u, u2, v, v2] = [r2, r - q * r2, u2, u - q * u2, v2, v - q * v2]; } return [r, u, v]; };
export const inverse = (a, n) => { for (let u = 1; u < n; u++) if (mod(a * u, n) === 1) return u; return null; };
export const enBase = (n, b) => n.toString(b);
export const deBase = (s, b) => parseInt(s, b);
/** les divisions d'Euclide : [a, b, q, r] */
export const divisions = (a, b) => { const L = []; while (b) { const q = Math.floor(a / b), r = a - b * q; L.push([a, b, q, r]); [a, b] = [b, r]; } return L; };
/** une étape de l'astuce : barrer le dernier chiffre, l'ajouter k fois */
export const astuce = (m, k) => Math.floor(m / 10) + k * (m % 10);

const vrai = (quoi, c) => { if (!c) throw new Error(`arithmetique-bezout : calcul faux (${quoi})`); };
const eg = (quoi, a, b) => { vrai(`${quoi} : ${a} et ${b}`, a === b); return a; };

export const V = {
  resteNeg: eg("reste de −17 par 5", mod(-17, 5), 3),
  b43: Number(eg("43 en base 5", enBase(43, 5), "133")), b214: eg("214 en base 5", deBase("214", 5), 59),
  somme: Number(eg("133 + 24 en base 5", enBase(deBase("133", 5) + deBase("24", 5), 5), "212")), produit: Number(eg("24 × 3 en base 5", enBase(deBase("24", 5) * 3, 5), "132")),
  crit: eg("1243 en base 5, reste par 4", deBase("1243", 5) % 4, 2),
  pgcd: eg("126 et 45", pgcd(126, 45), 9), v50: eg("50 et 18", bezout(50, 18)[2], -11),
  inv7: eg("inverse de 7 modulo 17", inverse(7, 17), 5), inv10: eg("inverse de 10 modulo 19", inverse(10, 19), 2), inv23: eg("inverse de 10 modulo 23", inverse(10, 23), 7),
  copie: eg("la copie avec k et j", 14 * 3 + 5 * 6, 72), petit: eg("le plus petit x de (S)", [...Array(500).keys()].find((x) => x % 23 === 1 && x % 10 === 2), 162),
};
vrai("l’astuce", astuce(1387, 2) === 152 && astuce(152, 2) === 19 && astuce(1386, 2) === 150 && astuce(150, 2) === 15 && 1387 === 19 * 73 && astuce(46, 2) === 16 && astuce(1541, 7) === 161 && astuce(161, 7) === 23);
for (let m = 1; m < 600; m++) { vrai(`astuce pour 19, ${m}`, (m % 19 === 0) === (astuce(m, 2) % 19 === 0)); vrai(`astuce pour 23, ${m}`, (m % 23 === 0) === (astuce(m, 7) % 23 === 0)); }
vrai("Bézout de 84 et 30", pgcd(84, 30) === 6 && 3 * 30 - 84 === 6);
vrai("Bézout de 50 et 18", 4 * 14 - 3 * 18 === 2 && 4 * 50 - 11 * 18 === 2);
vrai("les inverses", mod(10 * 19, 21) === 1 && mod(5 * 11, 18) === 1 && mod(11 * 10, 18) === 2 && mod(7 * 3, 17) === 4);
for (let k = -4; k < 5; k++) {
  vrai("84x + 30y = 12", 84 * (-2 + 5 * k) + 30 * (6 - 14 * k) === 12); vrai("(E) de 2021", 47 * (11 + 43 * k) - 43 * (12 + 47 * k) === 1);
  vrai("(E) de 2012", 143 * (-1 + 15 * k) - 195 * (-1 + 11 * k) === 52); vrai("2n + 1 et 3n + 2", 2 * (3 * k + 2) - 3 * (2 * k + 1) === 1);
}
vrai("contre-exemple de avant-gauss", 84 * 3 + 30 * -8 === 12); vrai("143 et 195", pgcd(143, 195) === 13 && 52 === 4 * 13);

export function outilsAb(ctx) {
  const { E } = ctx;
  const ty = (s) => ctx.ty(s);
  function fill(t, str) {
    const fs = t.__fs; t.__s = str; t.textContent = ""; let shift = 0; const items = [];
    const ital = (txt, dy, small) => String(txt).split(/(\*[^*\s][^*]*\*|~[^~]+~)/).forEach((q) => {
      if (!q) return;
      const it = q[0] === "*" && q.length > 2 && q.endsWith("*"), ba = q[0] === "~" && q.length > 2 && q.endsWith("~");
      items.push({ txt: it || ba ? q.slice(1, -1) : q, dy, small, it, ba });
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
    items.forEach(({ txt, dy, small, it, ba, dx }) => {
      const a = { text: txt };
      if (ba) a["text-decoration"] = "overline";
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
