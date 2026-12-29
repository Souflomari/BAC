// @ts-nocheck
/**
 * Les exercices de la leçon « Nombres complexes : tourner et agrandir » (V3).
 * Format : voir modele.js. Chaque réponse est calculée ici, en arithmétique exacte (le corps a + b√2 + c√3 + d√6 de
 * complexes-2-corps.js) : aucune tolérance numérique, les options sont des expressions exactes. Un tirage est refait
 * tant qu'un leurre égale la bonne réponse ou un autre leurre ; le vérificateur (scripts/pilotes-exercices.mjs) rejoue
 * des centaines de tirages. Les angles tirés sont des multiples de π/12, les modules de la forme p√q.
 *
 * Sept gabarits, dans l'ordre de la leçon : argument et formes trigonométrique et exponentielle (dans les deux sens),
 * produit, quotient et puissance, écrire une transformation, reconnaître une transformation et son centre, angle et
 * alignement par un quotient, un problème de bac enchaîné (forme « z′ = ½az »), propriétés de l'argument.
 * Le fichier est autonome : il ne lit qu'un module avec son extension (le corps de calcul), parce qu'on le lance
 * directement avec Node.
 * Capacités : cadre 2025, maths-sexp 2.4.1, 2.4.2, 2.4.4 à 2.4.7 et maths-sm 2.2.1, 2.2.2, 2.2.3, 2.2.8 à 2.2.10.
 */
import {
  Q, R, C, cadd, csub, cneg, cconj, cmul, cscal, cdiv, ceq, cnum, mod2Q, fromPolar, argK, angStr, angRed,
  zStr, rStr, modStr, polStr, rneg, radd, rnum, qdiv, cosSin, rzero, sqrtInt,
} from "../complexes-2-corps.js";

const PI12 = Math.PI / 12;
const D = (s) => `$${s}$`;
const T = (z) => zStr(z, "tex");
const dz = (z) => D(T(z));
const K = (k) => angRed(k);                                   // ramené dans ]−12 ; 12], soit ]−π ; π]
const A = (k) => D(angStr(K(k), "tex"));
const MD = (r2) => D(modStr(r2, "tex"));
const POL = (r2, k) => D(polStr(r2, K(k), "tex"));
const mod24 = (k) => ((k % 24) + 24) % 24;
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
/** un tirage valide, ou une erreur : le vérificateur la voit */
const tirer = (h, f, bon) => {
  for (let i = 0; i < 600; i++) { let r = null; try { r = f(); } catch { r = null; } if (r && bon(r)) return r; }
  throw new Error("complexes-2 : aucun tirage valide");
};
/** les options d'un QCM sont toutes distinctes ; sinon le tirage est refait */
const valide = (t) => t.questions.every((q) => q.type !== "qcm" || new Set(q.options.map((o) => o.t)).size === q.options.length);
const qcm = (h, q, bonne, fautes) => ({ type: "qcm", q, options: h.melange([{ t: bonne, ok: true }, ...fautes]) });
const faute = (t, fb, erreur) => ({ t, fb, erreur });
const gauss = (h, m = 3) => C(h.int(-m, m), h.int(-m, m));
const gaussNonNul = (h, m = 3) => { let z; do z = gauss(h, m); while (ceq(z, C(0))); return z; };
const habs = (x) => (rnum(x) < 0 ? rneg(x) : x);
/** le module √(r2) dans le corps : f√m */
const POS = { 1: 0, 2: 1, 3: 2, 6: 3 };
const rmod = (r2) => { const [f, m] = sqrtInt(r2); const x = R(); x[POS[m]] = Q(f); return x; };
/** une écriture complexe z' = (a) z + b, sans signes qui se touchent */
const simple = (s) => /^(\d+|i|\d*\\sqrt\{\d+\}|\\dfrac\{\d+\}\{\d+\}|\d*i)$/.test(s);
/** des parenthèses à la hauteur du contenu quand il porte une fraction */
const par = (s) => (/\\d?frac/.test(s) ? `\\left(${s}\\right)` : `(${s})`);
/** une écriture complexe longue, coupée à son premier signe + ou − hors parenthèses (dans un \begin{aligned}, après « &= ») */
const coupe = (s) => { let d = 0; if (s.length < 50) return s; for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === "(" || c === "{") d++; else if (c === ")" || c === "}") d--; else if (!d && i > 0 && c === " " && (s[i + 1] === "+" || s[i + 1] === "-") && s[i + 2] === " ") return `${s.slice(0, i)}\\\\ &\\quad ${s.slice(i + 1)}`; } return s; };
const fact = (a) => { const s = T(a); return simple(s) ? s : par(s); };
const cste = (b) => { const s = T(b), o = T(cneg(b)); if (/ [+-] /.test(s)) return s.startsWith("-") ? ` - ${s.slice(1)}` : ` + ${s}`; return s.startsWith("-") && simple(o) ? ` - ${o}` : simple(s) ? ` + ${s}` : ` + ${par(s)}`; };
/** le coefficient en tête d'une écriture : « −2z », « (…)z » */
const tete = (a) => { const s = T(a); return /^-?(\d+|i|\d*i|\\dfrac\{\d+\}\{\d+\})$/.test(s) ? s : fact(a); };
/** z − ω, écrit comme on l'écrit à la main : « − (3 + 3i) », « + 2 » */
const moins = (o) => { const s = T(o); if (s.startsWith("-") && simple(T(cneg(o)))) return ` + ${T(cneg(o))}`; return simple(s) ? ` - ${s}` : ` - ${par(s)}`; };
const eqz = (a, b) => `z' = ${ceq(a, C(1)) ? "" : tete(a)}z${rzero(b.re) && rzero(b.im) ? "" : cste(b)}`;
const cosK = (k) => { const [c, s] = cosSin(k); return { c: rStr(c, "tex"), s: rStr(s, "tex") }; };
const R2S = [1, 2, 4, 3, 8, 12, 16, 6];
const KS = [2, 3, 4, 8, 9, 10, -2, -3, -4, -8, -9, -10];
const KH = [C(-3), C(-2), C(Q(-1, 2)), C(Q(1, 2)), C(2), C(3)];
const clamp1 = (v) => Math.max(-1, Math.min(1, v));
/** les arguments faux que donnent les méthodes courantes pour z = x + iy d'argument k : [k', libellé, retour] */
function mauvaisArgs(x, y, r, k, nm = { a: "a", b: "b", t: "\\theta" }) {
  const { a: na, b: nb, t } = nm;
  const kc = Math.round(Math.acos(clamp1(x / r)) / PI12), ks = Math.round(Math.asin(clamp1(y / r)) / PI12), kt = x ? Math.round(Math.atan(y / x) / PI12) : kc;
  const cand = [
    [kc, "argument lu sur le cosinus seul", `Tu as lu le cosinus seul : $\\arccos(${na}/r)$ ne donne pas le signe de $\\sin ${t}$. Les deux signes placent le point dans son quadrant.`],
    [ks, "argument lu sur le sinus seul", `Tu as lu le sinus seul : $\\arcsin(${nb}/r)$ ne donne pas le signe de $\\cos ${t}$. Les deux signes placent le point dans son quadrant.`],
    [kt, "θ tiré de tan θ = b/a sans le quadrant", `$\\tan ${t}$ ne voit pas le quadrant : le point et son symétrique par $O$ ont la même tangente. Regarde les signes de $\\cos ${t}$ et $\\sin ${t}$.`],
    [6 - k, "cos et sin intervertis", `Tu as pris le sinus pour le cosinus : $${na} = r\\cos ${t}$ est la partie réelle, $${nb} = r\\sin ${t}$ la partie imaginaire.`],
    [k + 12, "argument décalé de π", "Tu as ajouté $\\pi$ : l'argument est celui du point opposé, pas du point lui-même."],
    [-k, "argument de signe perdu", `Tu as changé le signe de l'argument : c'est celui du conjugué. Le signe de $\\sin ${t}$ donne le sens.`],
  ];
  const fa = [];
  for (const c of cand) if (mod24(c[0]) !== mod24(k) && !fa.some((f) => mod24(f[0]) === mod24(c[0]))) fa.push(c);
  return fa;
}

export const EXERCICES = [
  /* 1 — argument, forme trigonométrique et exponentielle, et le retour à la forme algébrique */
  {
    id: "forme-trigo",
    titre: "Argument, forme trigonométrique et forme exponentielle",
    niveau: 1,
    capacites: ["maths-sexp 2.4.1", "maths-sexp 2.4.2", "maths-sm 2.2.1"],
    erreurs: ["module sans la racine", "module lu comme |a| + |b|", "argument lu sur le cosinus seul", "argument lu sur le sinus seul", "θ tiré de tan θ = b/a sans le quadrant", "cos et sin intervertis", "argument décalé de π", "argument de signe perdu", "signe du quadrant perdu", "module sans la racine et argument lu sur le cosinus seul", "module sans la racine et argument lu sur le sinus seul", "module sans la racine et cos et sin intervertis", "module sans la racine et argument décalé de π"],
    gen(h) {
      return tirer(h, () => {
        const r2 = h.pick(R2S), k = h.pick(KS), z = fromPolar(r2, k), { x, y } = cnum(z), r = Math.sqrt(r2);
        const [f1, f2] = mauvaisArgs(x, y, r, k);
        // le sens réciproque : z′ = r′e^{iθ′}, à écrire sous forme algébrique
        const r2b = h.pick(R2S), kb = h.pick([8, 9, 10, -8, -9, -10, -2, -3, -4]), zb = fromPolar(r2b, kb);
        const sw = C(zb.im, zb.re), ab = C(habs(zb.re), habs(zb.im)), cs = cosK(kb), cm = cosK(k);
        return {
          enonce: `<p>On donne $z = ${T(z)}$.</p>`,
          questions: [
            qcm(h, "Quel est le module de $z$ ?", MD(r2), [
              faute(D(String(r2)), "Tu as oublié la racine : $a^2 + b^2$ est le carré du module. Le module est $\\sqrt{a^2 + b^2}$.", "module sans la racine"),
              faute(D(rStr(radd(habs(z.re), habs(z.im)), "tex")), "Tu as additionné les valeurs absolues de $a$ et de $b$. Le module est une racine de somme de carrés, comme dans le théorème de Pythagore.", "module lu comme |a| + |b|")]),
            qcm(h, "Quel est un argument de $z$ ?", A(k), [f1, f2].map(([kk, e, fb]) => faute(A(kk), fb, e))),
            qcm(h, "Quelle est la forme exponentielle de $z$ ?", POL(r2, k), [
              faute(POL(r2 * r2, f1[0]), `Deux erreurs. Tu as pris le carré du module : $r = \\sqrt{a^2 + b^2}$, pas $a^2 + b^2$. Et ${f1[2].replace(/^Tu as /, "tu as ")}`, `module sans la racine et ${f1[1]}`),
              faute(POL(r2, f1[0]), f1[2], f1[1])]),
            qcm(h, `Quelle est la forme algébrique de $z' = ${polStr(r2b, kb, "tex")}$ ?`, dz(zb), [
              faute(dz(sw), "Tu as pris le sinus pour la partie réelle. Dans $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$, le cosinus est la partie réelle.", "cos et sin intervertis"),
              faute(dz(ab), "Tu as pris les valeurs remarquables sans le signe du quadrant : $\\theta'$ est hors du premier quadrant, au moins un des deux signes est négatif.", "signe du quadrant perdu")]),
          ],
          correction: [
            { tex: `|z| = \\sqrt{${par(rStr(z.re, "tex"))}^2 + ${par(rStr(z.im, "tex"))}^2} = ${modStr(r2, "tex")}`, r: "Le module est la distance de $O$ au point." },
            { tex: `\\begin{aligned} \\cos\\theta &= ${cm.c}, \\quad \\sin\\theta = ${cm.s} \\\\ \\Rightarrow\\quad \\theta &= ${angStr(K(k), "tex")} \\end{aligned}`, r: "Les deux signes placent le point dans son quadrant." },
            { tex: `z = ${polStr(r2, K(k), "tex")}`, r: "Forme exponentielle : $z = re^{i\\theta}$, avec $r > 0$." },
            { tex: `z' = r'(\\cos\\theta' + i\\sin\\theta') = ${T(zb)}`, r: `Avec $\\cos\\theta' = ${cs.c}$ et $\\sin\\theta' = ${cs.s}$ : la partie réelle est $r'\\cos\\theta'$.` },
          ],
        };
      }, valide);
    },
  },

  /* 2 — produit, quotient, puissance, et le plus petit n tel que zⁿ soit réel */
  {
    id: "produit-puissance",
    titre: "Produit, quotient et puissance sous forme exponentielle",
    niveau: 2,
    capacites: ["maths-sexp 2.4.1", "maths-sm 2.2.1", "maths-sm 2.2.3"],
    erreurs: ["modules additionnés dans un produit", "produit lu comme un quotient", "arguments ajoutés dans un quotient", "arguments retranchés dans l'ordre inverse", "argument inchangé dans une puissance", "argument réduit modulo π dans une puissance", "n minimal pour un réel positif", "z^n imaginaire pur pris pour réel", "n réel mais pas le plus petit", "n voisin de la bonne valeur sans vérifier nθ ≡ 0 [π]", "module multiplié par n et argument inchangé", "module multiplié par n et argument réduit modulo π"],
    gen(h) {
      return tirer(h, () => {
        const ra = h.pick(R2S), rb = h.pick(R2S), ka = h.pick([2, 3, 4, 6, 8, 9, -2, -3, -4, -6, -8, -9]), kb = h.pick([2, 3, 4, 6, 8, 9, -2, -3, -4, -6, -8, -9]);
        const n = h.pick([3, 4, 5, 6, 7, 8]);
        const kmin = 12 / pgcd(12, mod24(ka) % 12 || 12), k24 = 24 / pgcd(24, mod24(ka)), kim = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].find((m) => mod24(m * ka) % 12 === 6);
        const autres = [k24, kim, 2 * kmin, kmin + 1].filter((v) => v && v !== kmin);
        const fn = [];
        for (const v of autres) if (!fn.includes(v) && fn.length < 2) fn.push(v);
        const redPi = (v) => ((v % 12) + 12) % 12;
        // l'argument est faux dans les deux leurres, le module n'est faux que dans le second : l'erreur d'argument est isolée dans le premier
        const AR = h.pick([[ka, "argument inchangé dans une puissance", "Tu as laissé l'argument tel quel : il est multiplié par $n$.", "module multiplié par n et argument inchangé", "Deux erreurs. Tu as multiplié le module par $n$ : il est élevé à la puissance $n$. Et tu as laissé l'argument tel quel : il est multiplié par $n$."], [redPi(ka * n), "argument réduit modulo π dans une puissance", "Tu as réduit l'argument modulo $\\pi$ : $n\\theta$ se réduit modulo $2\\pi$.", "module multiplié par n et argument réduit modulo π", "Deux erreurs. Tu as multiplié le module par $n$ : il est élevé à la puissance $n$. Et tu as réduit l'argument modulo $\\pi$ : $n\\theta$ se réduit modulo $2\\pi$."]]);
        const M1 = [POL(ra ** n, AR[0]), AR[1], AR[2]];
        const M2 = [POL(ra * n * n, AR[0]), AR[3], AR[4]];
        const puiss = [M1, M2].filter((p) => p[0] !== POL(ra ** n, ka * n)).filter((p, i, a) => a.findIndex((q) => q[0] === p[0]) === i);
        return {
          enonce: `<p>On donne $z_1 = ${polStr(ra, ka, "tex")}$ et $z_2 = ${polStr(rb, kb, "tex")}$.</p>`,
          questions: [
            qcm(h, "Quel est le module de $z_1 z_2$ ?", MD(ra * rb), [
              faute(D(rStr(radd(rmod(ra), rmod(rb)), "tex")), "Tu as additionné les modules. Dans un produit, les modules se multiplient.", "modules additionnés dans un produit"),
              faute(D(modStr(qdiv(ra, rb), "tex")), "Tu as divisé les modules : c'est le module d'un quotient. Pour un produit, on multiplie.", "produit lu comme un quotient")]),
            qcm(h, "Quel est un argument de $\\dfrac{z_1}{z_2}$ ?", A(ka - kb), [
              faute(A(ka + kb), "Tu as ajouté les arguments : c'est la règle du produit. Un quotient retranche l'argument du dénominateur.", "arguments ajoutés dans un quotient"),
              faute(A(kb - ka), "Tu as retranché dans l'ordre inverse. Le numérateur est $z_1$ : $\\arg z_1 - \\arg z_2$.", "arguments retranchés dans l'ordre inverse")]),
            qcm(h, `Quelle est la forme exponentielle de $z_1^{${n}}$ ?`, POL(ra ** n, ka * n), puiss.map(([t, e, fb]) => faute(t, fb, e))),
            qcm(h, "Quel est le plus petit entier $n \\geq 1$ tel que $z_1^n$ soit réel ?", D(String(kmin)), fn.map((v) => (v === k24 ? faute(D(String(v)), "Tu as cherché $n\\theta \\equiv 0\\ [2\\pi]$ : un réel positif. Un réel, positif ou négatif, demande $n\\theta \\equiv 0\\ [\\pi]$.", "n minimal pour un réel positif") : v === kim ? faute(D(String(v)), "Tu as cherché $n\\theta \\equiv \\pi/2\\ [\\pi]$ : un imaginaire pur. Un réel demande $n\\theta \\equiv 0\\ [\\pi]$.", "z^n imaginaire pur pris pour réel") : v === 2 * kmin ? faute(D(String(v)), "Ce $n$ donne bien un réel, mais pas le plus petit : cherche le premier $n$ tel que $n\\theta \\equiv 0\\ [\\pi]$.", "n réel mais pas le plus petit") : faute(D(String(v)), `Pour $n = ${v}$, $n\\theta$ n'est pas un multiple de $\\pi$ : $z_1^{${v}}$ n'est pas réel. Cherche le premier $n$ tel que $n\\theta \\equiv 0\\ [\\pi]$.`, "n voisin de la bonne valeur sans vérifier nθ ≡ 0 [π]")))),
          ],
          correction: [
            { tex: `|z_1 z_2| = |z_1||z_2| = ${modStr(ra * rb, "tex")}`, r: "Les modules se multiplient." },
            { tex: `\\arg\\dfrac{z_1}{z_2} \\equiv ${angStr(K(ka - kb), "tex")}\\ [2\\pi]`, r: "Un quotient retranche l'argument du dénominateur." },
            { tex: `|z_1|^{${n}} = ${par(modStr(ra, "tex"))}^{${n}} = ${modStr(ra ** n, "tex")}`, r: "Le module à la puissance $n$." },
            { tex: `${n}\\arg z_1 = ${angStr(ka * n, "tex")}${ka * n !== K(ka * n) ? ` \\equiv ${angStr(K(ka * n), "tex")}\\ [2\\pi]` : ""}`, r: "Moivre : l'argument fois $n$, réduit modulo $2\\pi$." },
            { tex: `z_1^{${n}} = ${polStr(ra ** n, K(ka * n), "tex")}`, r: "On écrit le résultat avec l'argument réduit." },
            { tex: `${kmin}\\theta = ${angStr(ka * kmin, "tex")} \\equiv 0\\ [\\pi], \\quad n = ${kmin}`, r: "$z_1^n$ est réel quand $n\\theta \\equiv 0\\ [\\pi]$ : on cherche le plus petit $n$." },
          ],
        };
      }, (t) => valide(t) && t.questions[2].options.length === 3 && t.questions[3].options.length === 3);
    },
  },


  /* 3 — écrire l'expression complexe d'une translation, d'une homothétie, d'une rotation */
  {
    id: "ecrire-transformation",
    titre: "Écrire l'expression complexe d'une transformation",
    niveau: 2,
    capacites: ["maths-sexp 2.4.5", "maths-sm 2.2.8", "maths-sm 2.2.9"],
    erreurs: ["translation de sens inversé", "translation prise pour une multiplication", "centre oublié : z' = az", "+ ω oublié : z' = a(z − ω)", "angle de signe perdu : e^{-iθ}", "signe du rapport négatif perdu", "centre d'affixe opposée : −ω"],
    gen(h) {
      return tirer(h, () => {
        const type = h.pick(["translation", "homothetie", "rotation"]), m = gaussNonNul(h, 3);
        const imgDe = (aa, oo) => cadd(cmul(aa, csub(m, oo)), oo);
        let enonce, bon, img, fausses, corr;
        if (type === "translation") {
          const b = gaussNonNul(h, 4);
          enonce = `<p>Soit $t$ la translation de vecteur $\\vec{w}$ d'affixe $b = ${T(b)}$.</p>`;
          bon = `z' = z${cste(b)}`; img = cadd(m, b);
          fausses = [
            [`z' = z${cste(cneg(b))}`, "Tu as pris le vecteur opposé : la translation de vecteur d'affixe $b$ ajoute $b$.", "translation de sens inversé", cadd(m, cneg(b))],
            [`z' = ${fact(b)}z`, "Tu as multiplié par $b$ : une translation ajoute $b$, elle ne multiplie pas.", "translation prise pour une multiplication", cmul(b, m)]];
          corr = [{ tex: `z' = z + b = z${cste(b)}`, r: "La translation de vecteur d'affixe $b$ ajoute $b$." }, { tex: `m' = m${cste(b)} = ${T(img)}`, r: "On applique l'écriture au point $M$." }];
        } else {
          const om = gaussNonNul(h, 3), kk = h.pick([6, -6, 12]);
          if (ceq(m, om)) throw new Error("M = Ω");
          const a = type === "rotation" ? fromPolar(1, kk) : h.pick(KH), b = cmul(om, csub(C(1), a));
          enonce = type === "rotation"
            ? `<p>Soit $R$ la rotation de centre $\\Omega$ d'affixe $\\omega = ${T(om)}$ et d'angle $\\theta = ${angStr(K(kk), "tex")}$.</p>`
            : `<p>Soit $h$ l'homothétie de centre $\\Omega$ d'affixe $\\omega = ${T(om)}$ et de rapport $k = ${T(a)}$.</p>`;
          bon = eqz(a, b); img = imgDe(a, om);
          const cle = type === "rotation" ? "e^{i\\theta}" : "k";
          const f1 = [eqz(a, C(0)), `Tu as oublié le centre : $z' = ${cle}z$ est la transformation de centre $O$. Pour le centre $\\Omega$, $z' - \\omega = ${cle}(z - \\omega)$.`, "centre oublié : z' = az", cmul(a, m)];
          const f2 = [`z' = ${tete(a)}(z${moins(om)})`, `Tu as oublié d'ajouter $\\omega$ : $z' - \\omega = ${cle}(z - \\omega)$ donne $z' = ${cle}(z - \\omega) + \\omega$.`, "+ ω oublié : z' = a(z − ω)", cmul(a, csub(m, om))];
          let f3 = null;
          if (type === "rotation") { const ac = cconj(a); if (!ceq(ac, a)) f3 = [eqz(ac, cmul(om, csub(C(1), ac))), "Tu as pris $e^{-i\\theta}$ : un angle de $\\theta$ se compte dans le sens direct, le coefficient est $e^{i\\theta}$.", "angle de signe perdu : e^{-iθ}", imgDe(ac, om)]; }
          else if (cnum(a).x < 0) { const ap = cneg(a); f3 = [eqz(ap, cmul(om, csub(C(1), ap))), "Tu as pris $|k|$ : le rapport est négatif, il garde son signe. L'image est de l'autre côté du centre.", "signe du rapport négatif perdu", imgDe(ap, om)]; }
          const f4 = [eqz(a, cmul(cneg(om), csub(C(1), a))), `Tu as pris $-\\omega$ pour centre : le centre $\\Omega$ a pour affixe $\\omega$, et $z' - \\omega = ${cle}(z - \\omega)$.`, "centre d'affixe opposée : −ω", imgDe(a, cneg(om))];
          fausses = [f3 || f4, h.pick([f1, f2])];
          corr = [{ tex: `z' - \\omega = ${cle}(z - \\omega)`, r: type === "rotation" ? "La rotation de centre $\\Omega$ et d'angle $\\theta$ multiplie le vecteur $\\overrightarrow{\\Omega M}$ par $e^{i\\theta}$." : "L'homothétie de centre $\\Omega$ et de rapport $k$ multiplie le vecteur $\\overrightarrow{\\Omega M}$ par $k$." },
            { tex: `${bon}`, r: "On développe : $z' = az + b$ avec $b = \\omega(1 - a)$." }, { tex: `m' = ${T(img)}`, r: "On applique l'écriture au point $M$." }];
        }
        return {
          enonce,
          questions: [
            qcm(h, "Quelle est l'écriture complexe de cette transformation ?", D(bon), fausses.map((f) => faute(D(f[0]), f[1], f[2]))),
            qcm(h, `Quelle est l'affixe de l'image du point $M$ d'affixe $m = ${T(m)}$ ?`, dz(img), fausses.map((f) => faute(dz(f[3]), `Tu as appliqué l'écriture fausse. ${f[1]}`, f[2]))),
          ],
          correction: corr,
        };
      }, valide);
    },
  },

  /* 4 — reconnaître une transformation à son écriture, et son centre */
  {
    id: "reconnaitre-transformation",
    titre: "Reconnaître une transformation et son centre",
    niveau: 2,
    capacites: ["maths-sexp 2.4.6", "maths-sm 2.2.8", "maths-sm 2.2.9"],
    erreurs: ["coefficient complexe lu comme un rapport", "rotation inventée pour un coefficient réel", "translation confondue avec une autre transformation", "angle de signe perdu", "cos et sin intervertis", "angle décalé de π", "signe du rapport perdu", "rapport inversé", "vecteur de la translation de sens inversé", "vecteur conjugué pris pour le vecteur", "centre lu sur b", "centre au signe perdu : b/(a − 1)", "image par la translation de sens inversé", "b − m au lieu de m + b", "coefficient différent de 1 lu comme une translation"],
    gen(h) {
      return tirer(h, () => {
        const type = h.pick(["translation", "homothetie", "rotation"]), m = gauss(h, 3);
        let a, b, om;
        if (type === "translation") { a = C(1); b = gaussNonNul(h, 4); }
        else {
          // une rotation d'angle π/2 se lit avec un centre quelconque ; les autres angles ont leur centre en O (les nombres restent lisibles)
          const kk = type === "rotation" ? h.pick([6, -6, 6, -6, 4, -4, 8, -8, 3, -3]) : 0;
          a = type === "rotation" ? fromPolar(1, kk) : h.pick(KH);
          om = type === "rotation" && Math.abs(kk) !== 6 ? C(0) : gaussNonNul(h, 3);
          b = cmul(om, csub(C(1), a));
        }
        const noms = { translation: "une translation", homothetie: "une homothétie", rotation: "une rotation" };
        const retour = {
          rotation: { homothetie: ["Tu as lu le coefficient comme un rapport. Le coefficient d'une rotation est de module 1 et porte un angle : un rapport est un réel.", "coefficient complexe lu comme un rapport"], translation: ["Une translation a pour coefficient 1. Ici le coefficient de $z$ n'est pas 1.", "coefficient différent de 1 lu comme une translation"] },
          homothetie: { rotation: ["Ici le coefficient est un réel différent de $\\pm 1$ : il change les distances, ce n'est pas une rotation. Une rotation a un coefficient de module 1.", "rotation inventée pour un coefficient réel"], translation: ["Une translation a pour coefficient 1. Ici le coefficient de $z$ n'est pas 1.", "coefficient différent de 1 lu comme une translation"] },
          translation: { homothetie: ["Le coefficient est 1 : il n'y a ni rapport ni angle, le terme constant déplace tous les points d'un même vecteur.", "translation confondue avec une autre transformation"], rotation: ["Le coefficient est 1 : il n'y a ni rapport ni angle, le terme constant déplace tous les points d'un même vecteur.", "translation confondue avec une autre transformation"] },
        }[type];
        const q1 = qcm(h, "Quelle est la nature de cette transformation ?", noms[type], Object.keys(retour).map((t) => faute(noms[t], retour[t][0], retour[t][1])));
        let q2, q3, corr;
        if (type === "rotation") {
          const k = Math.round(Math.atan2(cnum(a).y, cnum(a).x) / PI12);
          // pour π/4, le cosinus et le sinus sont égaux : l'inversion donne la bonne réponse, on la remplace par l'angle de la direction opposée
          const inv = K(6 - k) !== K(k) ? faute(A(6 - k), "Tu as pris le sinus pour le cosinus : la partie réelle de $a$ est $\\cos\\theta$, la partie imaginaire $\\sin\\theta$.", "cos et sin intervertis") : faute(A(k + 12), "Tu as ajouté $\\pi$ : l'angle de la rotation est celui de $a$, pas celui de $-a$.", "angle décalé de π");
          q2 = qcm(h, "Quel est l'angle de cette rotation ?", A(k), [faute(A(-k), "Tu as perdu le signe de l'angle : les signes de $\\cos\\theta$ et de $\\sin\\theta$ le donnent.", "angle de signe perdu"), inv]);
          corr = [{ tex: `a = ${T(a)} = ${polStr(1, K(k), "tex")}`, r: "Le coefficient est de module 1 : c'est une rotation, d'angle son argument." }];
        } else if (type === "homothetie") {
          q2 = qcm(h, "Quel est le rapport de cette homothétie ?", dz(a), [faute(dz(cneg(a)), "Tu as pris l'opposé : le rapport est le coefficient de $z$, avec son signe.", "signe du rapport perdu"), faute(dz(cdiv(C(1), a)), "Tu as pris l'inverse : le rapport est le coefficient de $z$, pas son inverse.", "rapport inversé")]);
          corr = [{ tex: `a = ${T(a)} \\in \\mathbb{R} \\setminus \\{0,1\\}`, r: "Le coefficient est réel : c'est une homothétie, de rapport $a$." }];
        } else {
          q2 = qcm(h, "Quelle est l'affixe du vecteur de cette translation ?", dz(b), [faute(dz(cneg(b)), "Tu as pris le vecteur opposé : la translation ajoute $b$.", "vecteur de la translation de sens inversé"), faute(dz(cconj(b)), "Tu as pris le conjugué : le vecteur a pour affixe $b$ lui-même.", "vecteur conjugué pris pour le vecteur")]);
          corr = [{ tex: `z' = z + b, \\quad b = ${T(b)}`, r: "Le coefficient est 1 : c'est une translation, de vecteur d'affixe $b$." }];
        }
        if (type !== "translation" && ceq(om, C(0))) {
          q3 = qcm(h, `Quelle est l'affixe de l'image du point $M$ d'affixe $m = ${T(m)}$ ?`, dz(cmul(a, m)), [faute(dz(cmul(cconj(a), m)), "Tu as pris le conjugué du coefficient : un angle se compte dans le sens direct, avec $a$ lui-même.", "angle de signe perdu"), faute(dz(cadd(m, a)), "Tu as ajouté $a$ : le coefficient de $z$ multiplie, il n'ajoute pas.", "translation confondue avec une autre transformation")]);
          corr.push({ tex: `\\begin{aligned}m' &= am\\\\ &= ${T(cmul(a, m))}\\end{aligned}`, r: "Le centre est $O$ : $z' = az$ s'applique au point $M$." });
        } else if (type === "translation") {
          q3 = qcm(h, `Quelle est l'affixe de l'image du point $M$ d'affixe $m = ${T(m)}$ ?`, dz(cadd(m, b)), [faute(dz(csub(m, b)), "Tu as retranché $b$ : la translation ajoute $b$.", "image par la translation de sens inversé"), faute(dz(csub(b, m)), "Tu as retranché $m$ de $b$ : l'image est $m + b$.", "b − m au lieu de m + b")]);
          corr.push({ tex: `m' = m + b = ${T(cadd(m, b))}`, r: "On applique l'écriture au point $M$." });
        } else {
          q3 = qcm(h, "Quelle est l'affixe du centre ?", dz(om), [faute(dz(b), "Tu as lu le centre sur $b$. Le centre est le point fixe : il vérifie $\\omega = a\\omega + b$, donc $\\omega = b/(1 - a)$.", "centre lu sur b"), faute(dz(cneg(om)), "Tu as perdu un signe en isolant $\\omega$ : $\\omega(1 - a) = b$, donc $\\omega = b/(1 - a)$, pas $b/(a - 1)$.", "centre au signe perdu : b/(a − 1)")]);
          corr.push({ tex: `\\begin{aligned} \\omega = a\\omega + b &\\iff \\omega(1 - a) = b \\\\ &\\iff \\omega = ${T(om)} \\end{aligned}`, r: "Le centre est le seul point fixe." });
        }
        return { enonce: `<p>Soit $f$ la transformation d'écriture complexe $${eqz(a, b)}$.</p>`, questions: [q1, q2, q3], correction: corr };
      }, valide);
    },
  },

  /* 5 — angle, alignement, orthogonalité : le quotient (c − a)/(b − a) */
  {
    id: "angle-alignement",
    titre: "Angle, alignement et nature d'un triangle",
    niveau: 3,
    capacites: ["maths-sexp 2.4.4", "maths-sexp 2.4.7", "maths-sm 2.2.2", "maths-sm 2.2.3", "maths-sm 2.2.10"],
    erreurs: ["rapport pris depuis O : c/b", "quotient renversé", "réel et imaginaire pur confondus", "réel lu comme un module égal à 1", "mauvais sommet pour l'angle droit", "module du quotient oublié", "argument du quotient oublié", "argument π/3 lu comme π/2", "angle de sens inverse", "angle lu depuis l'axe au lieu d'un écart"],
    gen(h) {
      return tirer(h, () => {
        const kind = h.pick(["reel", "ki", "pmi", "equi"]);
        const dirs = [C(1), C(0, 1), C(-1), C(0, -1), C(1, 1), C(-1, 1), C(-1, -1), C(1, -1)];
        const u = cscal(h.pick([1, 2, 3]), h.pick(dirs)), a = gaussNonNul(h, 3), b = cadd(a, u);
        const q = kind === "reel" ? h.pick([C(-3), C(-2), C(2), C(3), C(Q(1, 2)), C(Q(-1, 2))]) : kind === "ki" ? h.pick([C(0, 2), C(0, 3), C(0, -2), C(0, -3), C(0, Q(1, 2))]) : kind === "pmi" ? h.pick([C(0, 1), C(0, -1)]) : fromPolar(1, h.pick([4, -4]));
        const c = cadd(a, cmul(q, u)), cu = csub(c, a);
        const conc = {
          reel: ["A, B et C sont alignés", ["le triangle ABC est rectangle en A", "réel et imaginaire pur confondus"], ["le triangle ABC est isocèle en A", "réel lu comme un module égal à 1"]],
          ki: ["le triangle ABC est rectangle en A", ["A, B et C sont alignés", "réel et imaginaire pur confondus"], ["le triangle ABC est rectangle en B", "mauvais sommet pour l'angle droit"]],
          pmi: ["le triangle ABC est rectangle et isocèle en A", ["le triangle ABC est rectangle en A, sans être isocèle", "module du quotient oublié"], ["le triangle ABC est rectangle et isocèle en B", "mauvais sommet pour l'angle droit"]],
          equi: ["le triangle ABC est équilatéral", ["le triangle ABC est isocèle en A, sans être équilatéral", "argument du quotient oublié"], ["le triangle ABC est rectangle en A", "argument π/3 lu comme π/2"]],
        }[kind];
        const fbConc = { "réel et imaginaire pur confondus": "Tu as confondu réel et imaginaire pur : un réel donne un angle nul ou plat (alignés), un imaginaire pur un angle droit.", "réel lu comme un module égal à 1": "Ce réel n'est pas de module 1 : le module du quotient donne $AC/AB$, qui ne vaut pas 1 ici.", "argument du quotient oublié": "L'argument du quotient donne l'angle en $A$ : ici il vaut $\\pm\\pi/3$, ce qui fait un triangle équilatéral et pas seulement isocèle.", "argument π/3 lu comme π/2": "L'argument du quotient vaut $\\pm\\pi/3$, pas $\\pm\\pi/2$ : l'angle en $A$ n'est pas droit.", "mauvais sommet pour l'angle droit": "L'angle se lit au sommet A, celui du quotient $(c - a)/(b - a)$ : pas en B.", "module du quotient oublié": "Le module du quotient donne $AC/AB$ : il faut le lire aussi, pas seulement l'argument." };
        const ka = argK(q), qs = [
          qcm(h, "Que vaut le quotient $\\dfrac{c - a}{b - a}$ ?", dz(q), [faute(dz(cdiv(c, b)), "Tu as pris les vecteurs depuis $O$ : le quotient est celui de $c - a$ par $b - a$, le sommet est $A$.", "rapport pris depuis O : c/b"), faute(dz(cdiv(u, cu)), "Tu as renversé la fraction : $(b - a)/(c - a)$ est l'inverse du quotient demandé.", "quotient renversé")]),
          qcm(h, "Que peut-on conclure ?", conc[0], conc.slice(1).map(([t, e]) => faute(t, fbConc[e], e))),
        ];
        if (kind !== "reel") qs.push(qcm(h, "Quelle est la mesure de l'angle orienté $(\\overrightarrow{AB}, \\overrightarrow{AC})$ ?", A(ka), [faute(A(-ka), "Tu as pris l'angle de $\\overrightarrow{AC}$ vers $\\overrightarrow{AB}$ : l'ordre des vecteurs compte, c'est l'argument de $(c - a)/(b - a)$.", "angle de sens inverse"), faute(A(argK(cu)), "Tu as lu l'argument de $c - a$ seul : c'est l'angle depuis l'axe des réels. L'angle de $\\overrightarrow{AB}$ à $\\overrightarrow{AC}$ est un écart.", "angle lu depuis l'axe au lieu d'un écart")]));
        return {
          enonce: `<p>Dans le plan complexe, on considère les points $A$, $B$ et $C$ d'affixes $a = ${T(a)}$, $b = ${T(b)}$ et $c = ${T(c)}$.</p>`,
          questions: qs,
          correction: [
            { tex: `\\begin{aligned}c - a &= ${coupe(T(cu))}\\\\ b - a &= ${coupe(T(u))}\\end{aligned}`, r: "Les affixes de $\\overrightarrow{AC}$ et de $\\overrightarrow{AB}$ : l'extrémité moins l'origine." },
            { tex: `\\dfrac{c - a}{b - a} = ${T(q)}`, r: "On calcule le quotient." },
            { t: conc[0] + "." },
            ...(kind !== "reel" ? [{ tex: `(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\arg\\dfrac{c - a}{b - a} \\equiv ${angStr(K(ka), "tex")}\\ [2\\pi]`, r: "L'argument du quotient est l'angle orienté en $A$." }] : []),
          ],
        };
      }, valide);
    },
  },

  /* 6 — un problème de bac enchaîné : forme de a, rotation z′ = ½az, argument de l'image, nature du triangle */
  {
    id: "probleme-rotation",
    titre: "Un problème de bac : une rotation de centre O",
    niveau: 3,
    capacites: ["maths-sexp 2.4.1", "maths-sexp 2.4.2", "maths-sexp 2.4.5", "maths-sexp 2.4.7", "maths-sm 2.2.1", "maths-sm 2.2.9", "maths-sm 2.2.10"],
    erreurs: ["argument lu sur le cosinus seul", "argument lu sur le sinus seul", "θ tiré de tan θ = b/a sans le quadrant", "cos et sin intervertis", "argument décalé de π", "argument de signe perdu", "angle de signe perdu : e^{-iθ}", "facteur oublié et angle de signe perdu", "argument de a oublié", "triangle isocèle pris pour équilatéral", "équilatéral pris pour seulement isocèle", "angle |θ| lu comme un angle droit"],
    gen(h) {
      return tirer(h, () => {
        const r2 = h.pick([1, 2, 4, 3]), ka = h.pick([2, 3, 4, 8, -2, -3, -4, -8]), a = fromPolar(r2, ka), { x, y } = cnum(a);
        const kt = h.pick([2, -2, 3, -3, 4, -4, 8, -8]), mm = Math.abs(kt) === 3 ? 4 : 2, e = fromPolar(1, kt), c = cscal(mm, e);
        const [f1, f2] = mauvaisArgs(x, y, Math.sqrt(r2), ka, { a: "x", b: "y", t: "\\alpha" });
        const equi = Math.abs(kt) === 4;
        // trois options de même forme : « OAA′ est X, Y » ; l'angle en O vaut |θ|, les côtés OA et OA′ sont égaux
        const nat = equi
          ? ["OAA′ est équilatéral, donc isocèle en O", ["OAA′ est isocèle en O, sans être équilatéral", "équilatéral pris pour seulement isocèle", "Un triangle isocèle d'angle au sommet $\\pi/3$ est équilatéral : les deux autres angles valent aussi $\\pi/3$."], ["OAA′ est rectangle et isocèle en O", "angle |θ| lu comme un angle droit", "L'angle en $O$ vaut $|\\theta|$, pas $\\pi/2$ : le triangle n'est pas rectangle."]]
          : ["OAA′ est isocèle en O, sans être équilatéral", ["OAA′ est équilatéral, donc isocèle en O", "triangle isocèle pris pour équilatéral", "L'angle en $O$ vaut $|\\theta|$ : il ne vaut pas $\\pi/3$, le triangle n'est pas équilatéral."], ["OAA′ est rectangle et isocèle en O", "angle |θ| lu comme un angle droit", "L'angle en $O$ vaut $|\\theta|$, pas $\\pi/2$ : le triangle n'est pas rectangle."]];
        return {
          enonce: `<p>On considère le point $A$ d'affixe $a = ${T(a)}$ et la rotation $R$ de centre $O$ et d'angle $\\theta = ${angStr(K(kt), "tex")}$. On note $A'$ l'image de $A$ par $R$ et $a'$ son affixe.</p>`,
          questions: [
            qcm(h, "Quelle est la forme exponentielle de $a$ ?", POL(r2, ka), [f1, f2].map(([kk, er, fb]) => faute(POL(r2, kk), fb, er))),
            qcm(h, `On écrit $z' = e^{i\\theta}z$ sous la forme $z' = \\dfrac{1}{${mm}}\\,c\\,z$. Que vaut $c$ ?`, dz(c), [faute(dz(cscal(mm, cconj(e))), `Tu as pris $e^{-i\\theta}$ : un angle de $\\theta$ se compte dans le sens direct, le coefficient est $e^{i\\theta}$. Et $e^{i\\theta} = \\dfrac{c}{${mm}}$ donne $c = ${mm}e^{i\\theta}$.`, "angle de signe perdu : e^{-iθ}"), faute(dz(cconj(e)), `Deux erreurs. Tu as oublié le facteur $${mm}$ : $e^{i\\theta} = \\dfrac{c}{${mm}}$ donne $c = ${mm}e^{i\\theta}$, pas $e^{i\\theta}$. Et tu as pris $e^{-i\\theta}$ : un angle de $\\theta$ se compte dans le sens direct.`, "facteur oublié et angle de signe perdu")]),
            qcm(h, "Quel est un argument de $a'$ ?", A(ka + kt), [faute(A(ka - kt), "Tu as retranché l'angle de la rotation : $\\arg(a') \\equiv \\arg a + \\theta$.", "angle de signe perdu : e^{-iθ}"), faute(A(kt), "Tu as oublié l'argument de $a$ : $a' = e^{i\\theta}a$, les arguments s'ajoutent.", "argument de a oublié")]),
            qcm(h, "Que peut-on dire du triangle $OAA'$ ?", nat[0], nat.slice(1).map(([t, er, fb]) => faute(t, fb, er))),
          ],
          correction: [
            { tex: `a = ${polStr(r2, K(ka), "tex")}`, r: "Avec $\\alpha$ un argument de $a$, les deux signes de $\\cos\\alpha$ et de $\\sin\\alpha$ placent $A$ dans son quadrant." },
            { tex: `e^{i\\theta} = ${T(e)}`, r: "La rotation de centre $O$ et d'angle $\\theta$ multiplie par $e^{i\\theta}$." },
            { tex: `e^{i\\theta} = \\dfrac{${T(c)}}{${mm}}, \\quad c = ${T(c)}`, r: `On met $e^{i\\theta}$ sur le dénominateur ${mm}.` },
            { tex: `a' = e^{i\\theta}a = ${polStr(r2, K(ka + kt), "tex")}`, r: "Les modules se multiplient, les arguments s'ajoutent : $|a'| = |a|$, $\\arg a' \\equiv \\arg a + \\theta$." },
            { t: `${nat[0]} : $OA = OA'$ et l'angle en $O$ vaut $|\\theta|$.` },
          ],
        };
      }, valide);
    },
  },

  /* 7 — propriétés de l'argument : conjugué, opposé, produit par un réel, inverse, somme */
  {
    id: "proprietes-argument",
    titre: "Propriétés de l'argument : conjugué, opposé, inverse, somme",
    niveau: 2,
    capacites: ["maths-sexp 2.4.1", "maths-sexp 2.4.4", "maths-sm 2.2.1", "maths-sm 2.2.3"],
    erreurs: ["opposé seul : θ + π", "conjugué seul : −θ", "réel positif qui ajoute π", "réel négatif sans effet", "argument changé de signe pour un produit par un réel", "arg(1/z) pris pour 1/θ", "module inversé sans l'argument", "arguments ajoutés pour une somme", "moyenne des arguments"],
    gen(h) {
      return tirer(h, () => {
        const r2 = h.pick(R2S), k = h.pick([2, 3, 4, 8, 9, 10, -2, -3, -4, -8, -9, -10]), lam = h.pick([-3, -2, 2, 3, -5, 5]);
        const sg = (v) => (v < 0 ? "-" : "");
        const g = pgcd(12, Math.abs(k)), inv = `\\dfrac{${sg(k)}${12 / g}}{${Math.abs(k) / g === 1 ? "" : Math.abs(k) / g}\\pi}`;
        const [u, v] = h.pick([[C(R(0, 0, 1)), C(0, 1)], [C(1), C(0, R(0, 0, 1))], [C(R(0, 0, 1)), C(0, -1)]]);
        const sum = cadd(u, v), ku = argK(u), kv = argK(v), kok = argK(sum);
        const moy = (ku + kv) / 2;
        const lamPos = lam > 0;
        return {
          enonce: `<p>Soit $z = ${polStr(r2, k, "tex")}$, avec $\\theta = ${angStr(K(k), "tex")}$.</p>`,
          questions: [
            qcm(h, "Quel est un argument de $-\\bar z$ ?", A(12 - k), [faute(A(k + 12), "Tu as fait le demi-tour seul : $\\arg(-z) \\equiv \\theta + \\pi$, mais $-\\bar z$ est l'opposé du conjugué.", "opposé seul : θ + π"), faute(A(-k), "Tu as pris le conjugué seul : $\\arg\\bar z \\equiv -\\theta$. Il reste le signe moins, un demi-tour.", "conjugué seul : −θ")]),
            qcm(h, `Quel est un argument de $${lam}z$ ?`, A(lamPos ? k : k + 12), lamPos
              ? [faute(A(k + 12), "Tu as ajouté $\\pi$ pour un réel positif : multiplier par un réel positif ne change pas la direction.", "réel positif qui ajoute π"), faute(A(-k), "Tu as changé le signe de l'argument : multiplier par un réel ne prend pas le conjugué.", "argument changé de signe pour un produit par un réel")]
              : [faute(A(k), "Tu as ignoré le signe du réel : multiplier par un réel négatif retourne la direction, il ajoute $\\pi$.", "réel négatif sans effet"), faute(A(-k), "Tu as changé le signe de l'argument : multiplier par un réel ne prend pas le conjugué.", "argument changé de signe pour un produit par un réel")]),
            qcm(h, "Quel est un argument de $\\dfrac{1}{z}$ ?", A(-k), [faute(D(inv), "Tu as inversé l'angle : $\\arg(1/z) \\equiv -\\arg z$, pas son inverse.", "arg(1/z) pris pour 1/θ"), faute(A(k), "Tu as inversé le module sans l'argument : $1/z$ a l'argument opposé.", "module inversé sans l'argument")]),
            qcm(h, `On pose $u = ${T(u)}$ et $v = ${T(v)}$. Quel est un argument de $u + v$ ?`, A(kok), [faute(A(ku + kv), "Tu as ajouté les arguments : cette règle vaut pour un produit, pas pour une somme.", "arguments ajoutés pour une somme"), faute(A(moy), "Tu as pris la moyenne des arguments : elle ne vaut que si les deux modules sont égaux.", "moyenne des arguments")]),
          ],
          correction: [
            { tex: `\\arg(-\\bar z) \\equiv -\\theta + \\pi = ${angStr(12 - k, "tex")}${12 - k !== K(12 - k) ? ` \\equiv ${angStr(K(12 - k), "tex")}\\ [2\\pi]` : ""}`, r: "Le conjugué change le signe de l'argument, l'opposé ajoute $\\pi$." },
            { tex: `\\arg(${lam}z) \\equiv ${angStr(K(lamPos ? k : k + 12), "tex")}`, r: lamPos ? "Un réel positif ne change pas la direction." : "Un réel négatif ajoute $\\pi$." },
            { tex: `\\arg\\dfrac{1}{z} \\equiv ${angStr(K(-k), "tex")}`, r: "$1/z = \\dfrac{1}{r}e^{-i\\theta}$." },
            { tex: `u + v = ${T(sum)}, \\quad \\arg(u + v) \\equiv ${angStr(K(kok), "tex")}`, r: "Pour une somme, on repasse par la forme algébrique." },
          ],
        };
      }, valide);
    },
  },
];
