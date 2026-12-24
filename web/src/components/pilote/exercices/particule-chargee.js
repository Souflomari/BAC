// @ts-nocheck
/**
 * Les 7 gabarits d'exercices de la leçon « La particule chargée dans un champ uniforme » (plan : docs/refonte/specs/particule-chargee.md §7).
 * Chaque réponse est calculée par le code ; un piège à moins de deux tolérances de la réponse, ou d'un autre piège, est
 * rejeté. Tolérance : 2 % pour un calcul depuis des valeurs imprimées, 12 % pour ce qui se lit sur une figure (elle porte un
 * quadrillage et les points utiles tombent sur des nœuds) et pour ce qui se calcule depuis cette lecture.
 *
 * Capacités : les identifiants se croisent entre filières (1.4.2.13 est F = qE en SM, la force de Lorentz en PC) : chaque
 * gabarit les porte préfixés. Le champ électrique (gabarits 1, 2 et 5) est hors examen PC : `filieres: ["SM"]`.
 * Les vitesses restent sous 3,1·10⁷ m·s⁻¹ : la deuxième loi de Newton y vaut.
 */
import { frTex, sciTex } from "./nombre.js";

const QE = 1.6e-19;
const P = {
  electron: { un: "un électron", le: "l’électron", q: -1, m: 9.11e-31, c: 3 },
  proton: { un: "un proton", le: "le proton", q: 1, m: 1.67e-27, c: 3 },
  alpha: { un: "un noyau d’hélium $\\mathrm{He^{2+}}$", le: "le noyau d’hélium", q: 2, m: 6.64e-27, c: 3 },
};
const donnee = (p) => `${p.un} (charge $${p.q < 0 ? "-e" : p.q === 1 ? "+e" : "+2e"}$, masse $m=${sciTex(p.m, p.c)}\\ \\mathrm{kg}$)`;
const TOL = { rel: 0.02 }, LU = { rel: 0.12 };
const ECRIRE = "Pour une puissance de dix, écris par exemple 3,2 × 10^-5.";
const CHARGE = "On donne $e=1{,}6\\times 10^{-19}\\ \\mathrm{C}$.", DONE = `${CHARGE} Le poids est négligé.`;
const rad = (d) => (d * Math.PI) / 180;

const u = (s) => `\\ \\mathrm{${s}}`;
const nb = (x, c = 3) => { const a = Math.abs(x); if (a !== 0 && (a >= 1e4 || a < 1e-2)) return sciTex(x, c); const d = Math.max(0, c - 1 - Math.floor(Math.log10(a || 1))); return frTex(x, d); };
const ent = (x) => frTex(x, 0);

function pieges(rep, tol, liste) {
  const seuil = Math.abs(rep) * tol.rel, garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v) || Math.abs(p.v - rep) <= 2 * seuil) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= 2 * tol.rel * Math.abs(q.v))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) { let t = f(); for (let i = 0; i < 600 && !ok(t); i++) t = f(); return t; }
const qcm = (h, q, ok, faux, sujet) => ({ type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map((f) => ({ t: f.t, fb: f.fb, erreur: f.erreur }))]) });
const nombre = (q, reponse, tol, unite, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, unite, indice, pieges: pieges(reponse, tol, pg), sujet });

/* ---------- les figures ---------- */
const ENC = "var(--color-text-primary)", GRIS = "var(--color-text-secondary)", ACC = "var(--color-signal)";
const ln = (x1, y1, x2, y2, c = ENC, w = 2.5, plus = "") => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}"${plus}/>`;
const txt = (x, y, s, a = "middle", c = ENC, t = 19) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" font-size="${t}" fill="${c}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
function fl(x1, y1, x2, y2, c = ENC, w = 3.5) {
  const l = Math.hypot(x2 - x1, y2 - y1), a = (x2 - x1) / l, b = (y2 - y1) / l, X = x2 - a * 14, Y = y2 - b * 14;
  return `${ln(x1, y1, X, Y, c, w)}<path d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${(X - b * 6).toFixed(1)} ${(Y + a * 6).toFixed(1)}L${(X + b * 6).toFixed(1)} ${(Y - a * 6).toFixed(1)}Z" fill="${c}"/>`;
}
/** un vecteur nommé : la lettre et sa petite flèche */
const vec = (x, y, s, c = ENC) => `${txt(x, y, it(s), "middle", c, 21)}${fl(x - 8, y - 20, x + 11, y - 20, c, 1.6)}`;
const rond = (x, y, s, r = 8, c = GRIS) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="1.6"/>${s > 0 ? `<circle cx="${x}" cy="${y}" r="${(r * 0.35).toFixed(1)}" fill="${c}"/>` : s < 0 ? ln(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, c, 1.6) + ln(x - r * 0.7, y + r * 0.7, x + r * 0.7, y - r * 0.7, c, 1.6) : ""}`;
const svg = (W, H, alt, g) => `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${alt}" style="max-width:${W}px;display:block;margin:8px 0">${g}</svg>`;

const DIRS = [{ n: "vers la droite", x: 1, y: 0 }, { n: "vers le haut", x: 0, y: 1 }, { n: "vers la gauche", x: -1, y: 0 }, { n: "vers le bas", x: 0, y: -1 }];
const dir = (x, y) => DIRS.find((d) => Math.abs(d.x - x) + Math.abs(d.y - y) < 0.1);
/** v ∧ B dans le plan de la figure ; b = +1 : ⊙, −1 : ⊗ */
const vB = (v, b) => dir(v.y * b, -v.x * b);
const opp = (d) => dir(-d.x, -d.y);

function figLorentz(v, b, q, F) {
  const x = 190, y = 130; let g = "";
  if (b) [40, 115, 265, 340].forEach((X) => [22, 66, 194, 238].forEach((Y) => (g += rond(X, Y, b))));
  g += fl(x, y, x + v.x * 105, y - v.y * 105) + vec(x + v.x * 105 + (v.x ? 0 : 26), y - v.y * 98 - (v.x ? 14 : 0), "v");
  if (F) g += fl(x, y, x + F.x * 85, y - F.y * 85, ACC) + vec(x + F.x * 85 + (F.x ? 0 : -26), y - F.y * 78 - (F.x ? 14 : 0), "F", ACC);
  g += `<circle cx="${x}" cy="${y}" r="13" fill="${ENC}"/>${q ? txt(x, y + 7, q > 0 ? "+" : "−", "middle", "var(--color-surface-base)", 22) : ""}`;
  return svg(380, 260, `Une particule de vitesse dirigée ${v.n}${b ? `, dans un champ magnétique dirigé vers ${b > 0 ? "l’avant" : "l’arrière"}` : ""}${F ? `, soumise à une force dirigée ${F.n}` : ""}`, g);
}
/** deux demi-cercles sur un axe gradué ; s = 1 : vers la droite */
function figIons(dA, dX, s, nA) {
  const k = 34, W = 12 * k + 70, x = s > 0 ? 45 : W - 45, y = Math.max(dA, dX) * k / 2 + 40; let g = "";
  for (let i = 0; i <= 12; i++) { const X = x + s * i * k; g += ln(X, y, X, 20, GRIS, 0.6, ' stroke-opacity="0.5"') + txt(X, y + 24, String(i), "middle", GRIS, 17); }
  for (let j = 0; y - j * k > 18; j++) g += ln(x, y - j * k, x + s * 12 * k, y - j * k, GRIS, j ? 0.6 : 2, j ? ' stroke-opacity="0.5"' : "");
  const demi = (d, t) => `<path d="M${x} ${y}A${(d * k) / 2} ${(d * k) / 2} 0 0 ${s > 0 ? 1 : 0} ${x + s * d * k} ${y}" fill="none" stroke="${ENC}" stroke-width="3"${t ? ' stroke-dasharray="9 7"' : ""}/>`;
  g += demi(dA, true) + demi(dX, false) + fl(x, y, x, y - 62) + vec(x - s * 24, y - 46, "V") + txt(x - s * 20, y + 2, "O");
  g += `<g>${ln(20, y + 46, 62, y + 46, ENC, 3, ' stroke-dasharray="9 7"')}${txt(70, y + 52, nA, "start")}${ln(210, y + 46, 252, y + 46, ENC, 3)}${txt(260, y + 52, "X²⁺", "start")}</g>`;
  return svg(W, y + 66, `Deux trajectoires en demi-cercle partant de O, sur un axe gradué en centimètres : vers la ${s > 0 ? "droite" : "gauche"} ; en tirets, ${nA}, jusqu’à ${dA} ; en trait plein, X²⁺, jusqu’à ${dX}`, g);
}
/** un quart de cercle sur quadrillage, entrée à gauche */
function figTrace(n, s, b) {
  const k = 36, N = 9, W = N * k + 90, x = 60, H = N * k + 50, y = s > 0 ? H - 30 - k : 20 + k; let g = "";
  for (let i = 0; i <= N; i++) g += ln(x + i * k, 20, x + i * k, 20 + N * k, GRIS, 0.8, ' stroke-opacity="0.55"') + ln(x, 20 + i * k, x + N * k, 20 + i * k, GRIS, 0.8, ' stroke-opacity="0.55"');
  g += `<path d="M${x} ${y}A${n * k} ${n * k} 0 0 ${s > 0 ? 0 : 1} ${x + n * k} ${y - s * n * k}" fill="none" stroke="${ENC}" stroke-width="3.5"/>`;
  g += fl(6, y, x - 2, y) + `<circle cx="${x}" cy="${y}" r="5" fill="${ENC}"/><circle cx="${x + n * k}" cy="${y - s * n * k}" r="5" fill="${ENC}"/>`;
  g += vec(28, y + (s > 0 ? -14 : 40), "v") + rond(x + (N - 0.5) * k, s > 0 ? 20 + (N - 0.5) * k : 20 + 0.5 * k, b, 13, ENC) + vec(x + (N - 1.5) * k, (s > 0 ? 20 + (N - 0.5) * k : 20 + 0.5 * k) + 9, "B");
  return svg(W, H, `Une trace en quart de cercle sur un quadrillage ; la particule entre à gauche ; ${n} carreaux plus loin, la trace va vers le ${s > 0 ? "haut" : "bas"}. Champ magnétique vers l’${b > 0 ? "avant" : "arrière"}`, g);
}

/** une cote : une double flèche fine et sa lettre */
const cot = (x1, y1, x2, y2, s, tx, ty) => fl(x1, y1, x2, y2, GRIS, 1.6) + fl(x2, y2, x1, y1, GRIS, 1.6) + txt(tx, ty, it(s));
const TIRETS = ' stroke-dasharray="6 7"';
const signesP = (x1, x2, y, s) => [0, 1, 2, 3].map((i) => txt(x1 + ((x2 - x1) * (i + 0.5)) / 4, y, s, "middle", ENC, 20)).join("");
/** des plaques, ou un couloir magnétique, puis un écran : le montage seul, sans la trajectoire ni les réponses */
function figBanc(plaques) {
  const x = 62, w = 120, xf = x + w, xm = x + w / 2, xe = 360, y = 112; let g = "";
  g += ln(x, y, xe, y, GRIS, 1.6, TIRETS) + fl(8, y, x - 4, y) + ln(xe, 20, xe, 200, ENC, 5) + txt(xe - 12, 34, "écran", "end");
  if (plaques) g += ln(x, y - 44, xf, y - 44, ENC, 7) + ln(x, y + 44, xf, y + 44, ENC, 7) + signesP(x, xf, y - 56, "+") + signesP(x, xf, y + 69, "−") + cot(xf + 14, y - 42, xf + 14, y + 42, "d", xf + 28, y - 14) + vec(26, y - 14, "V") + txt(38, y - 9, "0", "middle", ENC, 13) + txt(x + 12, y + 23, "O");
  else g += `<rect x="${x}" y="${y - 74}" width="${w}" height="148" fill="none" stroke="${GRIS}" stroke-width="2" stroke-dasharray="4 6"/>` + txt(xm, y - 40, "champ", "middle", GRIS, 18) + vec(26, y - 14, "V");
  g += ln(xm, y, xm, 246, GRIS, 1.4, TIRETS) + `<circle cx="${xm}" cy="${y}" r="4" fill="${ENC}"/>` + cot(x, 208, xf, 208, "ℓ", x + 26, 202) + cot(xm, 244, xe, 244, "L", (xm + xe) / 2, 236);
  return svg(400, 256, `Schéma, sans échelle : ${plaques ? "deux plaques horizontales de longueur ℓ, distantes de d, celle du haut positive ; la particule entre en O, au milieu" : "un couloir de largeur ℓ où règne le champ ; la particule entre perpendiculairement au bord"} ; un écran est à la distance L du milieu ${plaques ? "des plaques" : "du couloir"}`, g);
}
/** l'entrée oblique entre deux plaques : V₀, α, O et S, sans la trajectoire */
function figOblique() {
  const x = 50, xf = 330, y = 112, a = rad(32); let g = ln(x, y - 62, xf, y - 62, ENC, 7) + ln(x, y + 62, xf, y + 62, ENC, 7);
  g += fl(x, y, xf + 50, y, GRIS, 1.6) + txt(xf + 46, y + 24, it("x")) + fl(x, y + 40, x, 14, GRIS, 1.6) + txt(x - 16, 24, it("y"));
  g += fl(x, y, x + 88 * Math.cos(a), y - 88 * Math.sin(a)) + vec(x + 96, y - 24, "V") + txt(x + 108, y - 19, "0", "middle", ENC, 13);
  g += `<path d="M${x + 44} ${y}A44 44 0 0 0 ${(x + 44 * Math.cos(a)).toFixed(1)} ${(y - 44 * Math.sin(a)).toFixed(1)}" fill="none" stroke="${ENC}" stroke-width="1.8"/>` + txt(x + 60, y - 9, it("α"));
  g += txt(x - 16, y + 7, "O") + `<circle cx="${xf}" cy="${y}" r="5" fill="${ENC}"/>` + txt(xf - 4, y + 26, "S") + cot(xf - 60, y - 58, xf - 60, y + 58, "d", xf - 74, y - 22) + cot(x, y + 92, xf, y + 92, "L", (x + xf) / 2, y + 85);
  return svg(400, 214, "Schéma, sans échelle : deux plaques horizontales de longueur L, distantes de d ; le proton entre en O, au milieu, avec une vitesse V₀ qui fait un angle α avec l’axe Ox ; S est au bout des plaques, à la hauteur de O", g);
}

/** une donnée chiffrée de l'énoncé ne se coupe pas en fin de ligne */
const insecable = (s) => s.replace(/\$([^$]+)\$/g, (_, f) => "${" + f + "}$");
const GABARITS = [
  /* 1 : le champ entre deux plaques */
  {
    id: "pc-champ-e",
    titre: "Une particule entre deux plaques",
    niveau: 1,
    filieres: ["SM"],
    capacites: ["pc-sm 1.4.2.13"],
    erreurs: ["E = U·d", "cm non convertis", "charge négative vers la plaque −", "charge positive vers la plaque +", "force le long de la vitesse", "charge 2e prise pour e", "d oublié dans la force", "poids jugé important"],
    gen(h) {
      const p = P[h.pick(["electron", "proton", "alpha"])], U = 50 * h.int(1, 20), d = h.int(3, 19) / 2, haut = h.pick(["+", "−"]);
      const E = U / (d / 100), F = Math.abs(p.q) * QE * E, versA = (p.q > 0) === (haut === "−");
      const attire = p.q > 0 ? "−" : "+";
      return {
        enonce: `<p>Deux plaques horizontales, (A) en haut et (B) en bas, sont distantes de $d=${nb(d, d >= 10 ? 3 : 2)}${u("cm")}$. La tension entre elles est $U=${U}${u("V")}$. La plaque (A) porte les charges « ${haut} ».</p><p>Entre à l’horizontale, au milieu, ${donnee(p)}. ${CHARGE} ${ECRIRE}</p>`,
        questions: [
          nombre("Calculer la valeur $E$ du champ entre les plaques.", E, TOL, "V·m⁻¹", "Quelle opération, sur des volts et des mètres, donne des volts par mètre ?", [
            { v: (U * d) / 100, fb: "Tu as multiplié $U$ par $d$. Des volts par mètre viennent d’une division : $E=\\dfrac{U}{d}$.", erreur: "E = U·d" },
            { v: U * d, fb: "Tu as multiplié $U$ par $d$. Des volts par mètre viennent d’une division : $E=\\dfrac{U}{d}$.", erreur: "E = U·d" },
            { v: U / d, fb: "Tu as gardé $d$ en centimètres : il faut des mètres.", erreur: "cm non convertis" }], "E = U/d"),
          qcm(h, "La force électrique est dirigée…", versA ? "vers la plaque (A)" : "vers la plaque (B)", [
            { t: versA ? "vers la plaque (B)" : "vers la plaque (A)", fb: `La charge est ${p.q > 0 ? "positive" : "négative"} : elle est attirée par la plaque chargée « ${attire} ».`, erreur: p.q > 0 ? "charge positive vers la plaque +" : "charge négative vers la plaque −" },
            { t: "vers la sortie", fb: "La force électrique suit le champ $\\vec E$, perpendiculaire aux plaques. Elle ne suit pas la vitesse.", erreur: "force le long de la vitesse" }], "le sens de F⃗ = q·E⃗"),
          nombre("Calculer l’intensité $F$ de la force électrique.", F, TOL, "N", "$F=|q|\\,E$ : quelle est la charge de cette particule ?", [
            { v: Math.abs(p.q) * QE * U, fb: "Tu as oublié la distance $d$ : la force dépend de $E$, pas de $U$ seule.", erreur: "d oublié dans la force" },
            { v: (F * d * d) / 1e4, fb: "Tu es parti de $E=U\\times d$. Le champ est $E=\\dfrac{U}{d}$.", erreur: "E = U·d" },
            { v: F / 100, fb: "Tu as gardé $d$ en centimètres dans $E$.", erreur: "cm non convertis" },
            ...(p.q === 2 ? [{ v: QE * E, fb: "La charge de cet ion est $2e$, pas $e$.", erreur: "charge 2e prise pour e" }] : [])], "F = |q|·E"),
          qcm(h, `On prend $g=10${u("m\\cdot s^{-2}")}$. Comparé à $F$, le poids de la particule est…`, "beaucoup plus petit", [
            { t: "beaucoup plus grand", fb: "Tu as inversé le rapport. Compare les exposants de $P=m\\,g$ et de $F$.", erreur: "poids jugé important" },
            { t: "du même ordre", fb: "Calcule $P=m\\,g$ : la masse de la particule est minuscule.", erreur: "poids jugé important" }], "le poids est négligeable"),
        ],
        correction: [
          { tex: `E=\\dfrac{U}{d}=\\dfrac{${U}}{${nb(d / 100, 2)}}=${nb(E)}${u("V\\cdot m^{-1}")}`, r: "$d$ en mètres" },
          { t: `$\\vec F=q\\,\\vec E$, et $\\vec E$ va de la plaque + vers la plaque −. Ici la charge est ${p.q > 0 ? "positive" : "négative"} : la force va vers la plaque « ${attire} », donc vers (${versA ? "A" : "B"}).` },
          { tex: `F=|q|\\,E=${nb(F)}${u("N")}`, r: `$|q|=${Math.abs(p.q) === 2 ? "2e" : "e"}$` },
          { tex: `P=m\\,g=${nb(p.m * 10)}${u("N")}`, r: "très petit devant $F$ : on le néglige" },
        ],
      };
    },
  },

  /* 2 : équations et trajectoire */
  {
    id: "pc-horaires-e",
    titre: "Équations et trajectoire entre deux plaques",
    niveau: 2,
    filieres: ["SM"],
    capacites: ["pc-sm 1.4.2.14", "pc-sm 1.4.2.13"],
    erreurs: ["signe de la coordonnée de a⃗", "axes permutés", "½ oublié", "½ oublié dans v²", "montée en ligne droite", "carré perdu", "masse oubliée", "force constante, vitesse constante", "cercle dans E⃗", "V₀ non projetée", "½ perdu dans U₀"],
    gen(h) {
      const forme = h.pick(["parallele", "parallele", "repos", "oblique"]);
      if (forme === "parallele") {
        const nom = h.pick(["electron", "proton"]), p = P[nom], jPlus = h.pick([true, false]);
        const t = tire(() => {
          const E = 500 * h.int(1, 40), v0 = nom === "electron" ? h.int(10, 30) * 1e6 : h.int(3, 20) * 1e5, l = h.int(3, 12);
          return { E, v0, l, y: (QE * E * (l / 100) ** 2) / (2 * p.m * v0 * v0) };
        }, (s) => s.y > 0.001 && s.y < 0.03);
        const pos = (p.q > 0) !== jPlus, s = pos ? "" : "-", o = pos ? "-" : "", a = "\\dfrac{e\\,E}{m}";
        const eq = (x, y) => `$\\dfrac{\\mathrm{d}v_x}{\\mathrm{d}t}=${x}$ et $\\dfrac{\\mathrm{d}v_y}{\\mathrm{d}t}=${y}$`;
        return {
          enonce: `<p>Entre deux plaques horizontales règne un champ uniforme $E=${nb(t.E, 3)}${u("V\\cdot m^{-1}")}$. À $t=0$ entre en O ${donnee(p)}, avec $\\vec v_0$ parallèle aux plaques et $v_0=${nb(t.v0, 2)}${u("m\\cdot s^{-1}")}$.</p><p>Dans le repère $(O,\\vec i,\\vec j)$, $\\vec i$ a le sens de $\\vec v_0$ et $\\vec j$ est dirigé vers la plaque « ${jPlus ? "+" : "−"} ». ${DONE}</p>`,
          questions: [
            qcm(h, "Les équations différentielles du mouvement sont…", eq("0", s + a), [
              { t: eq("0", o + a), fb: `La force va vers la plaque « ${p.q > 0 ? "−" : "+"} ». Compare ce sens à celui de $\\vec j$.`, erreur: "signe de la coordonnée de a⃗" },
              { t: eq(s + a, "0"), fb: "Tu as permuté les axes. La force est perpendiculaire aux plaques, donc portée par $\\vec j$.", erreur: "axes permutés" }], "les équations différentielles"),
            qcm(h, "On note $a_y$ la coordonnée de l’accélération sur $Oy$. L’équation de la trajectoire est…", "$y=\\dfrac{a_y\\,x^2}{2\\,v_0^2}$", [
              { t: "$y=\\dfrac{a_y\\,x^2}{v_0^2}$", fb: "Tu as perdu le ½ de la primitive de $t$.", erreur: "½ oublié" },
              { t: "$y=\\dfrac{a_y\\,x^2}{2\\,v_0}$", fb: "$t^2=\\dfrac{x^2}{v_0^2}$ : le carré porte aussi sur $v_0$.", erreur: "carré perdu" }], "l’équation de la trajectoire"),
            nombre(`De combien de millimètres la particule est-elle déviée quand elle a avancé de $x=${t.l}${u("cm")}$ ? Donner une distance positive.`, 1000 * t.y, TOL, "mm", "Mets $x$ en mètres, calcule l’accélération, puis la déviation.", [
              { v: 2000 * t.y, fb: "Tu as oublié le ½.", erreur: "½ oublié" }], "la déviation entre les plaques"),
          ],
          correction: [
            { tex: `q\\,\\vec E=m\\,\\vec a`, r: "deuxième loi de Newton, référentiel terrestre supposé galiléen" },
            { tex: `a_x=0\\ ;\\ a_y=${s}${a}`, r: `la force va ${pos ? "dans le sens de" : "en sens contraire de"} $\\vec j$` },
            { tex: `x=v_0\\,t\\ ;\\ y=\\dfrac{1}{2}\\,a_y\\,t^2`, r: "départ en O, vitesse initiale sur $Ox$" },
            { tex: `|y|=\\dfrac{e\\,E\\,x^2}{2\\,m\\,v_0^2}=${nb(1000 * t.y)}${u("mm")}`, r: `on remplace $t$ par $x/v_0$, avec $x=${nb(t.l / 100, 2)}${u("m")}$` },
          ],
        };
      }
      if (forme === "repos") {
        const p = P[h.pick(["electron", "proton"])], t = tire(() => { const E = 1000 * h.int(2, 40), D = h.int(1, 6); return { E, D, v: Math.sqrt((2 * QE * E * D) / 100 / p.m) }; }, (s) => s.v < 3e7);
        const a = (QE * t.E) / p.m;
        return {
          enonce: `<p>Dans un champ électrique uniforme $E=${nb(t.E, 3)}${u("V\\cdot m^{-1}")}$, on lâche sans vitesse, à $t=0$, ${donnee(p)}. ${DONE} ${ECRIRE}</p>`,
          questions: [
            qcm(h, "Le mouvement de la particule est…", "rectiligne accéléré", [
              { t: "rectiligne uniforme", fb: "La force est constante, donc c’est l’accélération qui est constante, pas la vitesse.", erreur: "force constante, vitesse constante" },
              { t: "circulaire uniforme", fb: "Un cercle demande une force qui tourne avec la vitesse. Dans $\\vec E$ uniforme, la force garde sa direction.", erreur: "cercle dans E⃗" }], "départ sans vitesse"),
            nombre("Calculer la valeur de l’accélération.", a, TOL, "m·s⁻²", "Écris la deuxième loi : $e\\,E=m\\,a$.", [{ v: QE * t.E, fb: "C’est la force, en newtons. Il reste à diviser par la masse.", erreur: "masse oubliée" }], "a = |q|·E/m"),
            nombre(`Calculer la vitesse après un parcours de $${t.D}${u("cm")}$.`, t.v, TOL, "m·s⁻¹", "Élimine $t$ entre $v=a\\,t$ et la distance parcourue.", [{ v: t.v / Math.SQRT2, fb: "Le ½ de $x=\\frac{1}{2}a\\,t^2$ a disparu : il donne $v^2=2\\,a\\,x$.", erreur: "½ oublié dans v²" }], "v² = 2·a·x"),
          ],
          correction: [
            { tex: `a=\\dfrac{e\\,E}{m}=${nb(a)}${u("m\\cdot s^{-2}")}`, r: "la force est constante, donc l’accélération aussi" },
            { tex: `v=a\\,t\\ ;\\ x=\\dfrac{1}{2}\\,a\\,t^2\\ \\Rightarrow\\ v^2=2\\,a\\,x`, r: "départ sans vitesse : le mouvement se fait le long de $\\vec E$" },
            { tex: `v=\\sqrt{2\\,a\\,x}=${nb(t.v)}${u("m\\cdot s^{-1}")}`, r: "$x$ en mètres" },
          ],
        };
      }
      const p = P.proton, t = tire(() => {
        const L = h.int(8, 30), al = h.pick([20, 25, 30, 35, 40, 45]), d = h.int(4, 16), V0 = h.int(20, 70) * 1e4, k = (V0 * V0 * Math.sin(rad(2 * al))) / (L / 100);
        return { L, al, d, V0, U0: (p.m * d * k) / 100 / QE, ym: (L * Math.tan(rad(al))) / 4 };
      }, (s) => s.ym < 0.42 * s.d && s.L >= 1.5 * s.d);
      return {
        enonce: `<p>Deux plaques horizontales de longueur $L=${t.L}${u("cm")}$ sont distantes de $d=${t.d}${u("cm")}$. En O, au milieu, entre ${donnee(p)}. Sa vitesse, $V_0=${nb(t.V0, 2)}${u("m\\cdot s^{-1}")}$, fait un angle $\\alpha=${t.al}^\\circ$ avec l’axe $Ox$, vers le haut. $Ox$ est parallèle aux plaques, $Oy$ est vertical et monte.</p><p>La tension $U_0$ est réglée pour que le proton sorte en S, au bout des plaques, à la même hauteur que O. ${DONE}</p>`,
        figure: figOblique(),
        questions: [
          qcm(h, "L’équation horaire $x(t)$ est…", "$x=V_0\\cos\\alpha\\;t$", [
            { t: "$x=V_0\\sin\\alpha\\;t$", fb: "Le sinus donne la coordonnée verticale de $\\vec V_0$.", erreur: "V₀ non projetée" },
            { t: "$x=V_0\\;t$", fb: "$\\vec V_0$ n’est pas horizontale : il faut la projeter sur $Ox$.", erreur: "V₀ non projetée" }], "projeter V⃗₀"),
          nombre("Calculer la tension $U_0$.", t.U0, TOL, "V", "En S, $y=0$ et $x=L$. L’accélération vaut $\\dfrac{e\\,U_0}{m\\,d}$, vers le bas.", [
            { v: t.U0 / 2, fb: "Tu as perdu le ½ de $y(t)$ en résolvant $y=0$.", erreur: "½ perdu dans U₀" },
            { v: t.U0 / Math.cos(rad(t.al)), fb: "Tu as écrit $L=V_0\\,t$ : sur $Ox$, la vitesse est $V_0\\cos\\alpha$.", erreur: "V₀ non projetée" }], "la tension pour sortir en S"),
          nombre("À quelle hauteur maximale au-dessus de O le proton monte-t-il ?", t.ym, TOL, "cm", "Au plus haut, $V_y=0$ : c’est à la moitié du trajet.", [
            { v: 2 * t.ym, fb: "C’est la hauteur en ligne droite, sans force. La force ramène le proton vers le bas.", erreur: "montée en ligne droite" }], "la hauteur maximale"),
        ],
        correction: [
          { tex: `x=V_0\\cos\\alpha\\;t`, r: "aucune force sur $Ox$" },
          { tex: `y=-\\dfrac{1}{2}\\dfrac{e\\,U_0}{m\\,d}\\,t^2+V_0\\sin\\alpha\\;t`, r: "le proton redescend : la force est vers le bas" },
          { tex: `U_0=\\dfrac{m\\,d\\,V_0^2\\sin 2\\alpha}{e\\,L}=${nb(t.U0)}${u("V")}`, r: "$y=0$ et $x=L$ en S" },
          { tex: `y_{max}=\\dfrac{L\\tan\\alpha}{4}=${nb(t.ym)}${u("cm")}`, r: "au milieu, $x=\\dfrac{L}{2}$" },
        ],
      };
    },
  },

  /* 3 : la force de Lorentz */
  {
    id: "pc-lorentz",
    titre: "La force de Lorentz, sens et intensité",
    niveau: 1,
    capacites: ["pc-sm 1.4.2.15", "pc-pc 1.4.2.13"],
    erreurs: ["signe de q oublié", "main retournée", "F⃗ le long de B⃗", "F⃗ le long de v⃗", "v oublié dans F", "charge 2e prise pour e", "charge nulle déviée", "B⃗ agit sur une charge au repos"],
    gen(h) {
      const p = P[h.pick(["electron", "proton", "alpha", "electron"])], v = h.pick(DIRS), b = h.pick([1, -1]), w = vB(v, b), F = p.q > 0 ? w : opp(w);
      const V = p.q < 0 ? h.int(5, 28) * 1e6 : h.int(2, 90) * 1e5, B = h.int(2, 60) / 100, I = Math.abs(p.q) * QE * V * B, mot = p.q < 0 ? "sur l’électron" : p.q === 1 ? "sur le proton" : "sur l’ion";
      const forme = h.pick(["sens", "sens", "sens", "signe", "signe", "champ", "champ", "repos"]);
      const err = p.q > 0 ? "main retournée" : "signe de q oublié";
      const qI = nombre("Calculer l’intensité $F$ de la force.", I, TOL, "N", "$\\vec v$ est perpendiculaire à $\\vec B$ : $F=|q|\\,v\\,B$.", [
        { v: Math.abs(p.q) * QE * B, fb: "Tu as oublié la vitesse : $F=|q|\\,v\\,B$.", erreur: "v oublié dans F" },
        ...(p.q === 2 ? [{ v: I / 2, fb: "La charge de cet ion est $2e$.", erreur: "charge 2e prise pour e" }] : [])], "F = |q|·v·B");
      const cor = { tex: `F=|q|\\,v\\,B=${nb(I)}${u("N")}`, r: "$\\vec v\\perp\\vec B$" };
      const val = `$v=${nb(V, 2)}${u("m\\cdot s^{-1}")}$ et $B=${nb(B, 2)}${u("T")}$`;
      const sym = "$\\otimes$ : vers l’arrière de la figure ; $\\odot$ : vers l’avant.";
      if (forme === "repos") return {
        enonce: `<p>Dans un champ magnétique uniforme, $B=${nb(B, 2)}${u("T")}$, on pose sans vitesse ${donnee(p)}. ${DONE} ${ECRIRE}</p>`,
        questions: [
          qcm(h, "La force magnétique sur la particule posée est…", "nulle", [
            { t: "parallèle à $\\vec B$", fb: "C’est le champ électrique qui agit sur une charge au repos, le long du champ. Ici $v=0$, donc $F=|q|\\,v\\,B=0$.", erreur: "F⃗ le long de B⃗" },
            { t: "perpendiculaire à $\\vec B$", fb: "Une force magnétique est bien perpendiculaire à $\\vec B$, mais il faut une vitesse. Ici $v=0$.", erreur: "B⃗ agit sur une charge au repos" }], "une charge au repos"),
          { ...qI, q: `On lance maintenant la particule à $v=${nb(V, 2)}${u("m\\cdot s^{-1}")}$, perpendiculairement à $\\vec B$. Calculer l’intensité $F$ de la force.` },
        ],
        correction: [{ t: "La force de Lorentz est $\\vec F=q\\,\\vec v\\wedge\\vec B$ : si $\\vec v=\\vec 0$, elle est nulle." }, cor],
      };
      if (forme === "signe") return {
        enonce: `<p>Une particule de charge inconnue passe dans un champ magnétique uniforme. La figure montre $\\vec v$, $\\vec B$ et la force $\\vec F$. ${sym}</p>`,
        figure: figLorentz(v, b, 0, F),
        questions: [
          qcm(h, "Le produit $\\vec v\\wedge\\vec B$ est dirigé…", w.n, [
            { t: opp(w).n, fb: "Main droite : doigts le long de $\\vec v$, paume tournée vers où va $\\vec B$. Le pouce donne $\\vec v\\wedge\\vec B$.", erreur: "main retournée" },
            { t: v.n, fb: "$\\vec v\\wedge\\vec B$ est perpendiculaire à $\\vec v$.", erreur: "F⃗ le long de v⃗" }], "le sens de v⃗ ∧ B⃗"),
          qcm(h, "La charge de la particule est…", p.q > 0 ? "positive" : "négative", [
            { t: p.q > 0 ? "négative" : "positive", fb: "Compare $\\vec F$ à $\\vec v\\wedge\\vec B$ : même sens si $q>0$, sens opposés si $q<0$.", erreur: "signe de q oublié" },
            { t: "nulle", fb: "Sans charge, la force magnétique serait nulle. Or $\\vec F$ est dessinée.", erreur: "charge nulle déviée" }], "le signe de la charge"),
        ],
        correction: [{ t: `$\\vec v$ va ${v.n}, $\\vec B$ vers ${b > 0 ? "l’avant" : "l’arrière"} : $\\vec v\\wedge\\vec B$ va ${w.n}.` }, { t: `$\\vec F$ va ${F.n} : ${p.q > 0 ? "même sens, donc $q>0$" : "sens opposé, donc $q<0$"}.` }],
      };
      if (forme === "champ") return {
        enonce: `<p>Dans un champ magnétique uniforme, perpendiculaire à $\\vec v$, passe ${donnee(p)}, avec ${val}. La figure montre $\\vec v$ et la force $\\vec F$. ${DONE} ${ECRIRE}</p>`,
        figure: figLorentz(v, 0, p.q, F),
        questions: [
          qcm(h, "Le champ $\\vec B$ est dirigé…", b > 0 ? "vers l’avant" : "vers l’arrière", [
            { t: b > 0 ? "vers l’arrière" : "vers l’avant", fb: p.q > 0 ? "Refais le geste : doigts le long de $\\vec v$, pouce le long de $\\vec F$. La paume regarde vers où va $\\vec B$." : "La charge est négative : $\\vec v\\wedge\\vec B$ est opposé à $\\vec F$. C’est ce sens-là que donne le pouce.", erreur: err },
            { t: F.n, fb: "C’est la direction de la force. $\\vec F$ est toujours perpendiculaire à $\\vec B$.", erreur: "F⃗ le long de B⃗" }], "le sens de B⃗"),
          qI,
        ],
        correction: [{ t: `$q${p.q > 0 ? ">" : "<"}0$ : $\\vec v\\wedge\\vec B$ va ${w.n}. Avec $\\vec v$ ${v.n}, $\\vec B$ est dirigé vers ${b > 0 ? "l’avant ($\\odot$)" : "l’arrière ($\\otimes$)"}.` }, cor],
      };
      return {
        enonce: `<p>Dans un champ magnétique uniforme passe ${donnee(p)}, avec ${val}. ${sym} ${DONE} ${ECRIRE}</p>`,
        figure: figLorentz(v, b, p.q, null),
        questions: [
          qcm(h, `La force magnétique ${mot} est dirigée…`, F.n, [
            { t: opp(F).n, fb: p.q > 0 ? "Refais le geste de la main droite : la paume se tourne vers où va $\\vec B$." : "C’est le sens de $\\vec v\\wedge\\vec B$. La charge est négative : la force est opposée.", erreur: err },
            { t: v.n, fb: "La force magnétique est perpendiculaire à $\\vec v$ : elle ne pousse pas vers l’avant.", erreur: "F⃗ le long de v⃗" }], "le sens de F⃗"),
          qI,
        ],
        correction: [{ t: `$\\vec v\\wedge\\vec B$ va ${w.n}. La charge est ${p.q > 0 ? "positive : $\\vec F$ a le même sens" : "négative : $\\vec F$ a le sens opposé"}, ${F.n}.` }, cor],
      };
    },
  },

  /* 4 : le mouvement dans B */
  {
    id: "pc-rayon",
    titre: "Le mouvement dans un champ magnétique",
    niveau: 2,
    capacites: ["pc-sm 1.4.2.16", "pc-pc 1.4.2.14"],
    erreurs: ["trajectoire parabolique dans B⃗", "la force de Lorentz accélère", "diamètre pris pour rayon", "charge 2e prise pour e", "mètres au lieu de centimètres", "v₀ non simplifiée", "champ plus grand, cercle plus grand", "le rayon ne dépend pas de B", "vitesse plus grande, cercle plus petit", "le rayon ne dépend pas de v₀"],
    gen(h) {
      const nom = h.pick(["electron", "proton", "alpha"]), p = P[nom], k = h.pick([2, 3, 4]), surB = h.pick([true, false]);
      const t = tire(() => {
        const v = nom === "electron" ? h.int(4, 28) * 1e6 : h.int(2, 60) * 1e5, B = nom === "electron" ? h.int(4, 60) / 1e4 : h.int(5, 80) / 100;
        return { v, B, R: (p.m * v) / (Math.abs(p.q) * QE * B) };
      }, (s) => s.R > 0.01 && s.R < 1);
      const Bt = t.B < 0.05 ? `${nb(1000 * t.B, 2)}${u("mT")}` : `${nb(t.B, 2)}${u("T")}`;
      return {
        enonce: `<p>Dans un champ magnétique uniforme, $B=${Bt}$, entre ${donnee(p)}. Sa vitesse, $v_0=${nb(t.v, 2)}${u("m\\cdot s^{-1}")}$, est perpendiculaire à $\\vec B$. ${DONE}</p>`,
        questions: [
          qcm(h, "Dans le champ, le mouvement est…", "circulaire, à vitesse constante", [
            { t: "circulaire, de plus en plus rapide", fb: "$\\vec F$ est perpendiculaire à $\\vec v$ : sur la tangente, $m\\dfrac{\\mathrm{d}v}{\\mathrm{d}t}=0$. La vitesse garde sa valeur.", erreur: "la force de Lorentz accélère" },
            { t: "parabolique, de plus en plus rapide", fb: "Une parabole demande une force constante. Ici, la force tourne avec la vitesse.", erreur: "trajectoire parabolique dans B⃗" }], "la nature du mouvement"),
          nombre("Calculer le rayon de courbure de la trajectoire.", 100 * t.R, TOL, "cm", "Projette la deuxième loi sur la normale : $m\\dfrac{v_0^2}{\\rho}=|q|\\,v_0\\,B$.", [
            { v: 200 * t.R, fb: p.q === 2 ? "C’est deux fois trop grand. As-tu pris $e$ au lieu de $2e$, ou donné le diamètre ?" : "C’est le diamètre. Le rayon est deux fois plus petit.", erreur: p.q === 2 ? "charge 2e prise pour e" : "diamètre pris pour rayon" },
            { v: t.R, fb: "Ta valeur est en mètres : la question la demande en centimètres.", erreur: "mètres au lieu de centimètres" },
            { v: 100 * t.R * t.v, fb: "Il reste une vitesse en trop : $v_0$ se simplifie une fois.", erreur: "v₀ non simplifiée" }], "R = m·v₀/(|q|·B)"),
          qcm(h, surB ? `On multiplie $B$ par ${k}. Le rayon est…` : `On divise $v_0$ par ${k}. Le rayon est…`, `divisé par ${k}`, [
            { t: `multiplié par ${k}`, fb: surB ? "Une force plus grande courbe davantage : le cercle se resserre." : "$v_0$ est au numérateur de $R$. Une particule plus lente tourne plus serré.", erreur: surB ? "champ plus grand, cercle plus grand" : "vitesse plus grande, cercle plus petit" },
            { t: "le même", fb: surB ? "$B$ est au dénominateur de $R$ : il compte." : "$v_0$ est au numérateur de $R$ : elle compte.", erreur: surB ? "le rayon ne dépend pas de B" : "le rayon ne dépend pas de v₀" }], "l’effet de B et de v₀ sur le rayon"),
        ],
        correction: [
          { t: "La force de Lorentz agit seule. Elle est perpendiculaire à $\\vec v$ : sur la tangente, $\\dfrac{\\mathrm{d}v}{\\mathrm{d}t}=0$, donc $v=v_0$. Le mouvement est uniforme." },
          { tex: `m\\,\\dfrac{v_0^2}{\\rho}=|q|\\,v_0\\,B\\ \\Rightarrow\\ \\rho=\\dfrac{m\\,v_0}{|q|\\,B}`, r: "sur la normale ; $\\rho$ est constant, la trajectoire est un cercle" },
          { tex: `R=${nb(100 * t.R)}${u("cm")}`, r: `$|q|=${Math.abs(p.q) === 2 ? "2e" : "e"}$ et $B=${nb(t.B, 2)}${u("T")}$ ; en mètres, $R=${nb(t.R)}${u("m")}$` },
          { t: surB ? `$B$ est au dénominateur de $R$ : le rayon est divisé par ${k}.` : `$v_0$ est au numérateur de $R$ : le rayon est divisé par ${k}.` },
        ],
      };
    },
  },

  /* 5 : des plaques à l'écran */
  {
    id: "pc-ecran",
    titre: "Des plaques à l’écran",
    niveau: 3,
    filieres: ["SM"],
    capacites: ["pc-sm 1.4.2.14", "pc-sm 1.4.2.13"],
    erreurs: ["½ oublié", "comparer à d au lieu de d/2", "comparer à la longueur des plaques", "la parabole continue", "la vitesse reprend sa direction", "ℓ pris pour L", "déviation arrêtée à la sortie", "V₀ non élevée au carré", "sens de variation inversé", "comparer à d dans V₀ minimale", "carré pris pour U"],
    gen(h) {
      const m = P.electron.m, fin = h.pick(["U", "V", "min"]), k = fin === "V" ? 2 : h.pick([2, 3]), t = tire(() => {
        const U = 10 * h.int(5, 60), d = h.int(2, 6), l = h.int(4, 12), L = h.int(20, 50), V0 = (fin === "V" ? h.int(10, 15) : h.int(12, 30)) * 1e6, a = (QE * U) / (m * (d / 100)), y = (a * (l / 100) ** 2) / (2 * V0 * V0);
        return { U, d, l, L, V0, y, D: (a * (l / 100) * (L / 100)) / (V0 * V0), vm: (l / d) * Math.sqrt((QE * U) / m) };
      }, (s) => 100 * s.y < 0.42 * s.d && s.y > 0.001 && s.D < 0.2 && s.l > s.d && s.l < 0.5 * s.L && s.vm > 1e6);
      const q5 = fin === "min"
        ? nombre("Calculer la plus petite vitesse $V_0$ pour laquelle l’électron sort encore des plaques. " + ECRIRE, t.vm, TOL, "m·s⁻¹", "À la limite, l’électron frôle le bord de la plaque : combien vaut alors $y(\\ell)$ ?", [
          { v: t.vm / Math.SQRT2, fb: "Tu as pris $y(\\ell)=d$. L’électron part du milieu.", erreur: "comparer à d dans V₀ minimale" }], "la vitesse minimale pour sortir")
        : qcm(h, fin === "U" ? `On divise $U$ par ${k}. La distance $D$ est…` : `On multiplie $V_0$ par ${k}. La distance $D$ est…`, fin === "U" ? `divisée par ${k}` : `divisée par ${k * k}`, [
          { t: fin === "U" ? `divisée par ${k * k}` : `divisée par ${k}`, fb: fin === "U" ? "$U$ n’est pas au carré dans $D$. C’est $V_0$ qui l’est." : "$V_0$ est au carré, au dénominateur de $D$.", erreur: fin === "U" ? "carré pris pour U" : "V₀ non élevée au carré" },
          { t: fin === "U" ? `multipliée par ${k}` : `multipliée par ${k * k}`, fb: fin === "U" ? "$U$ est au numérateur : la force diminue avec elle." : "Un électron plus rapide reste moins longtemps dans le champ : il est moins dévié.", erreur: "sens de variation inversé" }], "les variations de D");
      return {
        enonce: `<p>Un électron entre en O avec la vitesse $V_0=${nb(t.V0, 2)}${u("m\\cdot s^{-1}")}$, parallèle à deux plaques et à égale distance des deux. Longueur des plaques : $\\ell=${t.l}${u("cm")}$. Écart : $d=${t.d}${u("cm")}$. Tension : $U=${t.U}${u("V")}$.</p><p>Un écran est placé à $L=${t.L}${u("cm")}$ du <b>milieu</b> des plaques. $m=9{,}11\\times 10^{-31}${u("kg")}$. ${DONE}</p>`,
        figure: figBanc(true),
        questions: [
          nombre("Calculer la déviation $y(\\ell)$ à la sortie des plaques.", 1000 * t.y, TOL, "mm", "$y=\\dfrac{e\\,U\\,x^2}{2\\,m\\,d\\,V_0^2}$, avec toutes les longueurs en mètres.", [{ v: 2000 * t.y, fb: "Tu as oublié le ½.", erreur: "½ oublié" }], "la déviation à la sortie"),
          qcm(h, "Pour savoir si l’électron touche une plaque, on compare $y(\\ell)$ à…", `$${nb(5 * t.d, 2)}${u("mm")}$`, [
            { t: `$${ent(10 * t.d)}${u("mm")}$`, fb: "C’est l’écart entier. L’électron part du milieu : la plaque est à $\\dfrac{d}{2}$.", erreur: "comparer à d au lieu de d/2" },
            { t: `$${ent(10 * t.l)}${u("mm")}$`, fb: "C’est la longueur des plaques. $y$ se mesure vers une plaque.", erreur: "comparer à la longueur des plaques" }], "la condition de sortie"),
          qcm(h, "Entre les plaques et l’écran, la trajectoire de l’électron est…", "une droite inclinée", [
            { t: "une parabole", fb: "Hors des plaques, il n’y a plus de force : rien ne courbe la trajectoire.", erreur: "la parabole continue" },
            { t: "une droite parallèle à $\\vec V_0$", fb: "La vitesse garde la direction qu’elle a à la sortie. Rien ne la ramène à celle du départ.", erreur: "la vitesse reprend sa direction" }], "le mouvement après les plaques"),
          nombre("Calculer la distance $D$, sur l’écran, entre les points touchés sans tension et avec la tension $U$.", 100 * t.D, TOL, "cm", "La droite de sortie, prolongée, passe par le milieu des plaques.", [
            { v: (100 * t.D * t.l) / t.L, fb: "Tu as pris la longueur des plaques à la place de $L$.", erreur: "ℓ pris pour L" },
            { v: 100 * t.y, fb: "C’est la déviation à la sortie. L’électron continue de s’écarter jusqu’à l’écran.", erreur: "déviation arrêtée à la sortie" }], "la déflexion sur l’écran"),
          q5,
        ],
        correction: [
          { tex: `y(\\ell)=\\dfrac{e\\,U\\,\\ell^2}{2\\,m\\,d\\,V_0^2}=${nb(1000 * t.y)}${u("mm")}`, r: `avec $\\ell=${nb(t.l / 100, 2)}${u("m")}$ et $d=${nb(t.d / 100, 2)}${u("m")}$ ; moins que $d/2=${nb(5 * t.d, 2)}${u("mm")}$ : l’électron sort` },
          { t: "Après les plaques, plus de force : le mouvement est rectiligne uniforme, dans la direction de la vitesse de sortie." },
          { tex: `\\tan\\theta=\\dfrac{e\\,U\\,\\ell}{m\\,d\\,V_0^2}`, r: "la pente à la sortie" },
          { tex: `D=L\\tan\\theta=${nb(100 * t.D)}${u("cm")}`, r: "$L$ part du milieu des plaques" },
          fin === "min" ? { tex: `V_{0,min}=\\dfrac{\\ell}{d}\\sqrt{\\dfrac{e\\,U}{m}}=${nb(t.vm)}${u("m\\cdot s^{-1}")}`, r: "à la limite, $y(\\ell)=\\dfrac{d}{2}$" } : { tex: `D=\\dfrac{e\\,U\\,\\ell\\,L}{m\\,d\\,V_0^2}`, r: `$D$ est proportionnelle à $U$ et à $\\dfrac{1}{V_0^2}$ : elle est divisée par ${fin === "U" ? k : k * k}` },
        ],
      };
    },
  },

  /* 6 : deux ions, ou un couloir */
  {
    id: "pc-ions",
    titre: "Des ions dans un champ magnétique",
    niveau: 3,
    capacites: ["pc-sm 1.4.2.16", "pc-sm 1.4.2.15", "pc-pc 1.4.2.14", "pc-pc 1.4.2.13"],
    erreurs: ["diamètre pris pour rayon", "rapport inversé", "charge 2e oubliée", "masse mal déduite du rapport", "main retournée", "F⃗ le long de B⃗", "la force de Lorentz accélère", "la force de Lorentz freine", "cos au lieu de sin", "ℓ pris pour L", "R en mètres"],
    gen(h) {
      if (h.int(0, 2) > 0) {
        const T = [["Li", 6.015, "Mg", 23.985, 2], ["Li", 6.015, "Ti", 47.948, 4], ["Li", 7.016, "Ca", 41.959, 3], ["Li", 7.016, "Fe", 55.935, 4], ["Be", 9.012, "Fe", 53.94, 3], ["C", 12.0, "Ti", 47.948, 2], ["Ne", 19.992, "Ni", 59.931, 1.5]];
        const DEUX = [["Be", 9.012], ["Mg", 23.985], ["Ca", 39.963], ["Ti", 47.948], ["Zn", 63.929], ["Sr", 87.906], ["Cd", 113.903], ["Ba", 137.905]];
        const [A, mA, X, mX, r] = h.pick(T), dA = h.pick(r === 1.5 ? [4, 6, 8] : r === 4 ? [2, 3] : r === 3 ? [2, 3, 4] : [2, 3, 4, 5, 6]), dX = dA * r, s = h.pick([1, -1]);
        const loin = DEUX.filter(([n, m]) => n !== X && Math.abs(m / mX - 1) > 0.25), oubli = r * mA;
        const f1 = [...loin].sort((a, b) => Math.abs(a[1] - oubli) - Math.abs(b[1] - oubli))[0], f2 = h.pick(loin.filter((z) => z !== f1 && Math.abs(z[1] / f1[1] - 1) > 0.25));
        const ion = ([n, m]) => `$\\mathrm{${n}^{2+}}$, de masse $${frTex(m, 3)}${u("u")}$`;
        const fbM = (m) => `Avec cette masse et la charge $2e$, le rapport $\\dfrac{R_X}{R_{${A}}}$ vaudrait ${frTex(m / (2 * mA), 1).replace("{,}", ",")}. Compare à la figure.`;
        return {
          enonce: `<p>Deux ions, $\\mathrm{${A}^{+}}$ et $\\mathrm{X^{2+}}$, entrent en O avec la même vitesse $\\vec V$, dans un champ magnétique uniforme $\\vec B$ perpendiculaire à $\\vec V$. L’axe est gradué en centimètres. La masse de $\\mathrm{${A}^{+}}$ est $m=${frTex(mA, 3)}${u("u")}$. Le poids est négligé.</p>`,
          figure: figIons(dA, dX, s, `${A}⁺`),
          questions: [
            qcm(h, "Le champ $\\vec B$ est dirigé…", s > 0 ? "vers l’avant ($\\odot$)" : "vers l’arrière ($\\otimes$)", [
              { t: s > 0 ? "vers l’arrière ($\\otimes$)" : "vers l’avant ($\\odot$)", fb: "Les charges sont positives : $\\vec V\\wedge\\vec B$ va vers le centre des cercles. Refais le geste de la main droite.", erreur: "main retournée" },
              { t: `vers la ${s > 0 ? "droite" : "gauche"} (→)`.replace("(→)", s > 0 ? "(→)" : "(←)"), fb: "C’est la direction de la force en O. $\\vec B$ lui est perpendiculaire.", erreur: "F⃗ le long de B⃗" }], "le sens de B⃗"),
            nombre(`Lire le rayon $R_{${A}}$ de la trajectoire de $\\mathrm{${A}^{+}}$.`, dA / 2, LU, "cm", "De O au point d’arrivée, le demi-cercle a parcouru quelle longueur du cercle ?", [{ v: dA, fb: "C’est le diamètre : la distance de O au point d’arrivée.", erreur: "diamètre pris pour rayon" }], "lire un rayon"),
            nombre(`Déterminer le rapport $\\dfrac{R_X}{R_{${A}}}$.`, r, LU, "", "Lis les deux trajectoires de la même façon.", [{ v: 1 / r, fb: "Tu as inversé : $R_X$ est au numérateur.", erreur: "rapport inversé" }], "le rapport des rayons"),
            qcm(h, "L’ion $\\mathrm{X^{2+}}$ est…", ion([X, mX]), [
              { t: ion(f1), fb: `${fbM(f1[1])} As-tu compté la charge $2e$ ?`, erreur: "charge 2e oubliée" },
              { t: ion(f2), fb: fbM(f2[1]), erreur: "masse mal déduite du rapport" }], "identifier un ion"),
          ],
          correction: [
            { t: `En O, la force va vers le centre des cercles, donc vers la ${s > 0 ? "droite" : "gauche"}. Les charges sont positives : $\\vec V\\wedge\\vec B$ a ce sens, et $\\vec B$ est dirigé vers ${s > 0 ? "l’avant ($\\odot$)" : "l’arrière ($\\otimes$)"}.` },
            { tex: `R_{${A}}=\\dfrac{${dA}}{2}=${frTex(dA / 2, 1)}${u("cm")}\\ ;\\ R_X=\\dfrac{${ent(dX)}}{2}=${frTex(dX / 2, 1)}${u("cm")}`, r: "le demi-cercle donne le diamètre" },
            { tex: `\\dfrac{R_X}{R_{${A}}}=\\dfrac{m_X}{2\\,m}`, r: "$R=\\dfrac{m\\,V}{|q|\\,B}$, avec les charges $2e$ et $e$" },
            { tex: `m_X=2\\times ${frTex(r, r % 1 ? 1 : 0)}\\times ${frTex(mA, 3)}=${frTex(2 * r * mA, 1)}${u("u")}`, r: `c’est $\\mathrm{${X}^{2+}}$` },
          ],
        };
      }
      const nom = h.pick(["electron", "proton"]), p = P[nom], t = tire(() => {
        const V = nom === "electron" ? h.int(8, 28) * 1e6 : h.int(4, 28) * 1e5, B = nom === "electron" ? h.int(5, 60) / 1e5 : h.int(1, 40) / 100, l = h.int(2, 10), L = h.int(20, 60), R = (p.m * V) / (QE * B);
        return { V, B, l, L, R, s: l / 100 / R };
      }, (s) => s.s > 0.05 && s.s < 0.19 && s.R < 2);
      const Bt = t.B < 0.05 ? `${nb(1000 * t.B, 2)}${u("mT")}` : `${nb(t.B, 2)}${u("T")}`, th = (Math.asin(t.s) * 180) / Math.PI, D = t.L * Math.tan(Math.asin(t.s));
      return {
        enonce: `<p>Un champ magnétique uniforme, $B=${Bt}$, règne dans un couloir de largeur $\\ell=${t.l}${u("cm")}$. Il est nul ailleurs. Entre perpendiculairement au bord et au champ ${donnee(p)}, avec $V=${nb(t.V, 2)}${u("m\\cdot s^{-1}")}$. ${DONE}</p>`,
        figure: figBanc(false),
        questions: [
          nombre("Calculer le rayon $R$ de la trajectoire dans le couloir.", 100 * t.R, TOL, "cm", "$R=\\dfrac{m\\,V}{|q|\\,B}$, avec $B$ en teslas.", [{ v: t.R, fb: "Ta valeur est en mètres : la question la demande en centimètres.", erreur: "R en mètres" }], "R = m·V/(|q|·B)"),
          qcm(h, "À la sortie du couloir, la vitesse de la particule est…", "égale à $V$", [
            { t: "supérieure à $V$", fb: "La force magnétique est perpendiculaire à $\\vec V$ : elle fait tourner la vitesse sans en changer la valeur.", erreur: "la force de Lorentz accélère" },
            { t: "inférieure à $V$", fb: "Rien ne freine la particule. La force magnétique est perpendiculaire à $\\vec V$.", erreur: "la force de Lorentz freine" }], "la valeur de la vitesse"),
          nombre("Calculer l’angle $\\theta$, en degrés, entre $\\vec V$ à l’entrée et $\\vec V$ à la sortie.", th, { rel: 0.03 }, "°", "Dessine les deux rayons, à l’entrée et à la sortie : l’angle au centre est aussi $\\theta$.", [{ v: 90 - th, fb: "Tu as pris le cosinus : $\\ell$ est le côté opposé à $\\theta$.", erreur: "cos au lieu de sin" }], "sin θ = ℓ/R"),
          nombre(`Un écran est à $L=${t.L}${u("cm")}$ du milieu du couloir. L’angle est petit : on admet que la droite de sortie passe par ce milieu. Calculer la distance $D$, sur l’écran, entre les points touchés sans champ et avec le champ.`, D, { rel: 0.035 }, "cm", "Dans le grand triangle, $D$ est le côté opposé à $\\theta$.", [{ v: (D * t.l) / t.L, fb: "Tu as pris la largeur du couloir à la place de $L$.", erreur: "ℓ pris pour L" }], "la déflexion magnétique"),
        ],
        correction: [
          { tex: `R=\\dfrac{m\\,V}{e\\,B}=${nb(100 * t.R)}${u("cm")}`, r: `deuxième loi, projetée sur la normale ; $B=${nb(t.B, 2)}${u("T")}$, en mètres $R=${nb(t.R)}${u("m")}$` },
          { t: "La force est perpendiculaire à la vitesse : dans le couloir, sa valeur ne change pas. Hors du champ, plus de force : la particule va tout droit." },
          { tex: `\\sin\\theta=\\dfrac{\\ell}{R}\\ \\Rightarrow\\ \\theta=${nb(th)}^\\circ`, r: "les rayons tournent du même angle que la vitesse" },
          { tex: `D=L\\tan\\theta=${nb(D)}${u("cm")}`, r: "l’angle est petit : $D\\approx\\dfrac{L\\,\\ell}{R}$ convient aussi" },
        ],
      };
    },
  },

  /* 7 : lire une trace */
  {
    id: "pc-trace",
    titre: "Lire une trace",
    niveau: 3,
    capacites: ["pc-sm 1.4.2.16", "pc-sm 1.4.2.15", "pc-pc 1.4.2.14", "pc-pc 1.4.2.13"],
    erreurs: ["la force de Lorentz accélère", "la force de Lorentz freine", "signe de q oublié", "charge nulle déviée", "diamètre pris pour rayon", "carreau pris pour 1 cm", "rapport q/m donné", "cm non convertis"],
    gen(h) {
      const n = h.int(3, 8), c = h.pick([2, 3, 4, 5]), s = h.pick([1, -1]), b = h.pick([1, -1]), R = (n * c) / 100;
      const neg = (b > 0) === (s > 0); // $\\odot$ et v⃗ vers la droite : v⃗ ∧ B⃗ vers le bas
      const mq = neg ? P.electron.m / QE : h.pick([1.67e-27, 3.32e-27, 1.17e-26]) / QE;
      const { v, B } = tire(() => { const w = neg ? h.int(8, 28) * 1e6 : h.int(4, 40) * 1e5; return { v: w, B: Number(((mq * w) / R).toPrecision(3)) }; }, (z) => z.B < 2), rep = (R * B) / v;
      const Bt = B < 0.05 ? `${nb(1000 * B)}${u("mT")}` : `${nb(B)}${u("T")}`;
      return {
        enonce: `<p>Une particule entre dans une région où règne un champ magnétique uniforme, perpendiculaire à la figure. La figure montre sa trace dans le champ. Un carreau représente $${c}${u("cm")}$.</p><p>On donne $v=${nb(v, 2)}${u("m\\cdot s^{-1}")}$ et $B=${Bt}$. $\\otimes$ : vers l’arrière ; $\\odot$ : vers l’avant. Le poids est négligé. ${ECRIRE}</p>`,
        figure: figTrace(n, s, b),
        questions: [
          qcm(h, "Au bout de la trace, la vitesse de la particule est…", `égale à $v$`, [
            { t: "supérieure à $v$", fb: "La force magnétique est perpendiculaire à $\\vec v$ : elle fait tourner la vitesse sans en changer la valeur.", erreur: "la force de Lorentz accélère" },
            { t: "inférieure à $v$", fb: "Rien ne freine la particule. La force magnétique est perpendiculaire à $\\vec v$.", erreur: "la force de Lorentz freine" }], "la valeur de la vitesse"),
          qcm(h, "La charge de la particule est…", neg ? "négative" : "positive", [
            { t: neg ? "positive" : "négative", fb: "Compare la force, du côté où la trace se courbe, au sens de $\\vec v\\wedge\\vec B$ à l’entrée.", erreur: "signe de q oublié" },
            { t: "nulle", fb: "Sans charge, pas de force magnétique : la trace serait droite.", erreur: "charge nulle déviée" }], "le signe de la charge"),
          nombre("Déterminer le rayon $R$ de la trace.", 100 * R, LU, "cm", "À l’entrée, le rayon est vertical. Au bout de la trace, la vitesse a tourné d’un quart de tour. Où est le centre ?", [
            { v: 200 * R, fb: "C’est le diamètre. Le centre est à la verticale du point d’entrée.", erreur: "diamètre pris pour rayon" },
            { v: n, fb: `Tu as compté les carreaux. Un carreau représente ${c} cm.`, erreur: "carreau pris pour 1 cm" }], "lire un rayon"),
          nombre("En déduire le rapport $\\dfrac{m}{|q|}$.", rep, LU, "kg·C⁻¹", "Isole $\\dfrac{m}{|q|}$ dans $R=\\dfrac{m\\,v}{|q|\\,B}$.", [
            { v: 1 / rep, fb: "Tu as donné $\\dfrac{|q|}{m}$, l’inverse.", erreur: "rapport q/m donné" },
            { v: 100 * rep, fb: "Tu as gardé $R$ en centimètres.", erreur: "cm non convertis" }], "m/|q| = R·B/v"),
        ],
        correction: [
          { t: "La force de Lorentz est perpendiculaire à $\\vec v$ : le mouvement est uniforme." },
          { t: `La trace se courbe vers le ${s > 0 ? "haut" : "bas"} : la force aussi. À l’entrée, $\\vec v\\wedge\\vec B$ va vers le ${b > 0 ? "bas" : "haut"}. ${neg ? "Sens opposés : $q<0$." : "Même sens : $q>0$."}` },
          { tex: `R=${n}\\times ${c}=${n * c}${u("cm")}`, r: "un quart de cercle : le centre est à la verticale de l’entrée, à la hauteur du bout de la trace" },
          { tex: `\\dfrac{m}{|q|}=\\dfrac{R\\,B}{v}=${nb(rep)}${u("kg\\cdot C^{-1}")}`, r: "$R$ en mètres, $B$ en teslas" },
        ],
      };
    },
  },
];

export const EXERCICES = GABARITS.map((e) => ({ ...e, gen(h) { const x = e.gen(h); return { ...x, enonce: insecable(x.enonce) }; } }));
