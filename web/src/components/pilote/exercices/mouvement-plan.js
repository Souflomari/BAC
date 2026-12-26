// @ts-nocheck
/**
 * Les 7 gabarits d'exercices de la leçon « Mouvement plan : le projectile » (plan : docs/refonte/specs/mouvement-plan.md §8).
 * Chaque réponse est calculée par le code ; les pièges sont comparés en valeur (un piège à moins de deux tolérances de la
 * réponse, ou d'un autre piège, est rejeté). g = 10 m·s⁻². Tolérance : 2 % pour un calcul depuis des valeurs imprimées,
 * 12 % pour ce qui se lit sur une figure (la figure porte un quadrillage, les points utiles tombent sur des nœuds), et une
 * grandeur calculée depuis une lecture reçoit une tolérance propagée. Aucune question ne redonne une valeur qu'une
 * question précédente fait trouver : « Calculer », jamais « Vérifier que ».
 *
 * Capacités : les identifiants du référentiel se croisent entre filières (le 1.4.2.7 de PC et de SM est le MRUV, celui de
 * la SVT est le projectile) : chaque gabarit les porte préfixés par la filière (« pc-pc 1.4.2.12 », « pc-svt 1.4.2.8 »),
 * jamais comparés d'une filière à l'autre. 1.4.2.5 (chute libre verticale) n'est pas déclarée : la leçon ne l'enseigne qu'en outil.
 *
 * Notation : les gabarits de niveau 3 écrivent la vitesse initiale en capitale (V₀), comme les sujets ; les niveaux 1 et 2
 * gardent v₀, comme la leçon. La flèche est la hauteur maximale au-dessus du point de départ ; quand O est au sol, y_S est
 * « l'altitude du sommet », jamais « la flèche ».
 */
import { frTex } from "./nombre.js";

const G = 10;
const rad = (d) => (d * Math.PI) / 180;
const sinD = (d) => Math.sin(rad(d));
const cosD = (d) => Math.cos(rad(d));
const tanD = (d) => Math.tan(rad(d));
const deg = (r) => (r * 180) / Math.PI;

/** capacités : PC et SM ont les mêmes identifiants ; la SVT a les siens (§1.2 du plan) */
const CAP = (pc, svt) => [...pc.flatMap((x) => [`pc-pc ${x}`, `pc-sm ${x}`]), ...svt.map((x) => `pc-svt ${x}`)];
const PROJ = ["1.4.2.11", "1.4.2.12", "1.4.2.7", "1.4.2.8"];            // PC et SM : document, loi de Newton, MRUV, diagramme v(t)

const TOL = { rel: 0.02 }, LU = { rel: 0.12 }, LU4 = { rel: 0.04 };

function pieges(rep, tol, liste) {
  const seuil = tol.abs !== undefined ? tol.abs : Math.abs(rep) * tol.rel;
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v)) continue;
    if (Math.abs(p.v - rep) <= Math.max(2 * seuil, Math.abs(rep) * 0.02, 1e-9)) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= Math.max(seuil, Math.abs(q.v) * 0.02, 1e-9))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) {
  let t = f();
  for (let i = 0; i < 400 && !ok(t); i++) t = f();
  return t;
}
const m = (s) => `\\mathrm{${s}}`;
const fl = (x, d = 1) => frTex(x, d);
const nb = (x, d = 3) => frTex(Number(x.toFixed(d)), Math.min(d, (String(Number(x.toFixed(d))).split(".")[1] || "").length));
const UA = m("m\\cdot s^{-2}"), UV = m("m\\cdot s^{-1}");

/** le tir, repère (O, i, j) avec j vers le haut, O au sol sous le départ (h) */
function T(v0, al, h = 0) {
  const vx = v0 * cosD(al), vy = v0 * sinD(al);
  const tS = vy / G, tVol = (vy + Math.sqrt(vy * vy + 2 * G * h)) / G;
  return { v0, al, h, vx, vy, tS, yS: h + (vy * vy) / (2 * G), xS: vx * tS, tVol, portee: vx * tVol, fleche: (vy * vy) / (2 * G),
    y: (x) => h + x * tanD(al) - (G * x * x) / (2 * v0 * v0 * cosD(al) ** 2) };
}

const qcm = (h, q, ok, faux, sujet) => ({
  type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map((f) => ({ t: f.t, fb: f.fb, erreur: f.erreur }))]),
});
const nombre = (q, reponse, tol, unite, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, unite, indice, pieges: pg, sujet });

export const EXERCICES = [
  /* 1 : les composantes, les équations différentielles, la nature du mouvement */
  {
    id: "tir-composantes",
    titre: "Composantes, équations différentielles, nature du mouvement",
    niveau: 1,
    capacites: CAP(["1.4.2.11", "1.4.2.12", "1.4.2.7"], ["1.4.2.7", "1.4.2.8", "1.4.2.3"]),
    erreurs: ["sin et cos permutés", "signe de g sur un axe montant", "v₀ non projetée", "poids sur l’horizontale", "v_x qui diminue", "a⃗ dans le sens de la vitesse", "a⃗ nulle au sommet", "a⃗ perpendiculaire à la trajectoire", "poids oublié sur l’axe vertical"],
    gen(h) {
      const t = tire(() => {
        const v0 = h.int(5, 30), al = h.pick([15, 20, 30, 37, 45, 53, 60, 70]);
        const tir = T(v0, al), tt = h.int(1, 9) / 10;
        return { v0, al, tir, tt, v: tir.vy - G * tt };
      }, (s) => s.tt < 0.8 * s.tir.tS && Math.abs(s.v) > 0.15 * s.tir.vy);
      const { v0, al, tir, tt } = t;
      const v = t.v;
      const q1 = nombre(`Calculer la coordonnée horizontale $v_{0x}$ de la vitesse initiale.`, tir.vx, TOL, "m·s⁻¹", "$v_{0x}=v_0\\cos\\alpha$ : le cosinus est celui de l’angle avec l’horizontale.",
        pieges(tir.vx, TOL, [
          { v: tir.vy, fb: "Tu as pris le sinus : la composante horizontale est celle du côté de l’angle, donc $v_0\\cos\\alpha$.", erreur: "sin et cos permutés" },
          { v: v0, fb: "Tu as gardé $v_0$ en entier : le vecteur n’est pas horizontal, sa projection est plus courte.", erreur: "v₀ non projetée" },
        ]), "v_0x = v₀·cos α");
      const q2 = nombre(`Calculer la coordonnée verticale $v_y$ de la vitesse à l’instant $t=${fl(tt, 1)}\\ \\mathrm{s}$ (axe $Oy$ vers le haut).`, v, { abs: Math.max(0.05, Math.abs(v) * 0.02) }, "m·s⁻¹", "$v_y=-g\\,t+v_0\\sin\\alpha$.",
        pieges(v, { abs: Math.max(0.05, Math.abs(v) * 0.02) }, [
          { v: tir.vy + G * tt, fb: "Tu as pris $+g\\,t$ : sur un axe montant, $a_y=-g$, la vitesse verticale diminue pendant la montée.", erreur: "signe de g sur un axe montant" },
          { v: tir.vy, fb: "Tu as oublié le poids : sur l’axe vertical, la vitesse change de $-g\\,t$.", erreur: "poids oublié sur l’axe vertical" },
        ]), "v_y = −g·t + v₀·sin α");
      const q3 = qcm(h, "Le mouvement de la projection de G sur l’axe $Ox$ est…", "rectiligne uniforme",
        [{ t: "rectiligne uniformément varié", fb: "Le poids est vertical : $a_x=0$, la vitesse horizontale ne change pas.", erreur: "poids sur l’horizontale" },
          { t: "rectiligne uniformément retardé", fb: "$v_x=v_0\\cos\\alpha$ ne change pas : seule $v_y$ diminue pendant la montée.", erreur: "v_x qui diminue" }], "la vitesse horizontale se conserve");
      const forme = h.int(0, 2);
      const eq = forme === 0
        ? { ok: "$\\dfrac{\\mathrm{d}v_x}{\\mathrm{d}t}=0$ et $\\dfrac{\\mathrm{d}v_y}{\\mathrm{d}t}=-g$", enonce: "L’axe $Oy$ est vers le haut.", f1: "$\\dfrac{\\mathrm{d}v_x}{\\mathrm{d}t}=-g$ et $\\dfrac{\\mathrm{d}v_y}{\\mathrm{d}t}=-g$", f2: "$\\dfrac{\\mathrm{d}v_x}{\\mathrm{d}t}=0$ et $\\dfrac{\\mathrm{d}v_y}{\\mathrm{d}t}=g$" }
        : forme === 1
          ? { ok: "$\\dfrac{\\mathrm{d}v_x}{\\mathrm{d}t}=0$ et $\\dfrac{\\mathrm{d}v_{y'}}{\\mathrm{d}t}=g$", enonce: "On change de repère : $(O,\\vec i,\\vec j\\,')$, avec $\\vec j\\,'$ vers le bas.", f1: "$\\dfrac{\\mathrm{d}v_x}{\\mathrm{d}t}=g$ et $\\dfrac{\\mathrm{d}v_{y'}}{\\mathrm{d}t}=g$", f2: "$\\dfrac{\\mathrm{d}v_x}{\\mathrm{d}t}=0$ et $\\dfrac{\\mathrm{d}v_{y'}}{\\mathrm{d}t}=-g$" }
          : { ok: "$\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=v_0\\cos\\alpha$ et $\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}=-g\\,t+v_0\\sin\\alpha$", enonce: "L’axe $Oy$ est vers le haut ; on écrit les équations avec les coordonnées $x$ et $y$.", f1: "$\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=-g\\,t+v_0\\cos\\alpha$ et $\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}=-g\\,t+v_0\\sin\\alpha$", f2: "$\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=v_0\\cos\\alpha$ et $\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}=g\\,t+v_0\\sin\\alpha$" };
      const q4 = qcm(h, `${eq.enonce} Les équations différentielles du mouvement sont…`, eq.ok,
        [{ t: eq.f1, fb: "Tu as mis le poids sur l’horizontale : $\\vec g$ est vertical, sa coordonnée sur $Ox$ est nulle.", erreur: "poids sur l’horizontale" },
          { t: eq.f2, fb: "Le signe : la coordonnée de $\\vec g$ dépend du sens de l’axe. Elle vaut $-g$ sur un axe montant, $+g$ sur un axe descendant.", erreur: "signe de g sur un axe montant" }], "les équations différentielles");
      const lieu = h.pick(["montée", "sommet", "descente"]);
      const lieuTxt = { montée: "pendant la montée", sommet: "au sommet", descente: "pendant la descente" }[lieu];
      const faux2 = lieu === "sommet" ? { t: "nul, comme $v_y$", fb: "Au sommet, $v_y$ s’annule, mais $\\vec a=\\vec g$ reste : l’accélération ne dépend pas de la position.", erreur: "a⃗ nulle au sommet" }
        : { t: "perpendiculaire à la trajectoire", fb: "$\\vec a=\\vec g$ est vertical : il n’est perpendiculaire à la trajectoire qu’au sommet, où la vitesse est horizontale ; pendant la montée ou la descente, jamais.", erreur: "a⃗ perpendiculaire à la trajectoire" };
      const q5 = qcm(h, `Le projectile est en chute libre. ${lieu === "sommet" ? "Au sommet" : lieu === "montée" ? "Pendant la montée" : "Pendant la descente"}, le vecteur accélération $\\vec a$ est…`, "vertical, vers le bas",
        [{ t: lieu === "sommet" ? "horizontal, vers l’avant" : "tangent à la trajectoire", fb: "Tu associes l’accélération à la vitesse. $\\vec a=\\vec g$ est vertical vers le bas en tout point.", erreur: "a⃗ dans le sens de la vitesse" }, faux2], "a⃗ = g⃗ en tout point");
      void lieuTxt;
      return {
        enonce: `<p>Un projectile est lancé à $t=0$ avec la vitesse $v_0=${v0}\\ ${UV}$, à l’angle $\\alpha=${al}^\\circ$ avec l’horizontale. On néglige l’air. Le repère $(O,\\vec i,\\vec j)$ est lié au référentiel terrestre supposé galiléen ; $g=10\\ ${UA}$.</p>`,
        questions: [q1, q2, q3, q4, q5],
        correction: [
          { tex: `v_{0x}=v_0\\cos\\alpha=${v0}\\times\\cos ${al}^\\circ=${nb(tir.vx, 2)}\\ ${UV}`, r: "le cosinus pour la composante du côté de l’angle" },
          { tex: `v_{0y}=v_0\\sin\\alpha=${v0}\\times\\sin ${al}^\\circ=${nb(tir.vy, 2)}\\ ${UV}`, r: "le sinus pour l’autre composante" },
          { tex: `v_y=-g\\,t+v_{0y}=-${G}\\times${fl(tt, 1)}+${nb(tir.vy, 2)}=${nb(v, 2)}\\ ${UV}`, r: "$a_y=-g$ sur un axe montant" },
          { tex: "m\\,\\vec a=\\vec P=m\\,\\vec g\\ \\Rightarrow\\ \\vec a=\\vec g", r: "le poids est la seule force" },
          { t: "Sur $Ox$, $\\vec g$ n’a pas de coordonnée : $a_x=0$, donc $v_x$ est constante. Le mouvement de la projection sur $Ox$ est rectiligne uniforme." },
          forme === 0
            ? { t: "Sur $Oy$ vers le haut, $\\vec g$ a pour coordonnée $-g$ : $a_y=-g$. Avec $a_x=\\dfrac{\\mathrm{d}v_x}{\\mathrm{d}t}$ et $a_y=\\dfrac{\\mathrm{d}v_y}{\\mathrm{d}t}$, on obtient :" }
            : forme === 1
              ? { t: "Avec $\\vec j\\,'$ vers le bas, $\\vec g=+g\\,\\vec j\\,'$, donc $a_{y'}=+g$. Avec $a_x=\\dfrac{\\mathrm{d}v_x}{\\mathrm{d}t}$ et $a_{y'}=\\dfrac{\\mathrm{d}v_{y'}}{\\mathrm{d}t}$, on obtient :" }
              : { t: "Sur $Oy$ vers le haut, $a_y=-g$. On intègre une fois $a_x=0$ et $a_y=-g$, avec la vitesse initiale : $v_x=v_0\\cos\\alpha$ et $v_y=-g\\,t+v_0\\sin\\alpha$. Avec $v_x=\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}$ et $v_y=\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$, on obtient :" },
          { t: `${eq.ok}.` },
          { t: `${lieu === "sommet" ? "Au sommet" : lieu === "montée" ? "Pendant la montée" : "Pendant la descente"}, comme en tout point, $\\vec a=\\vec g$ : l’accélération est verticale, vers le bas.` },
        ],
      };
    },
  },

  /* 2 : équations horaires et trajectoire */
  {
    id: "tir-horaires-trajectoire",
    titre: "Équations horaires et équation de la trajectoire",
    niveau: 2,
    capacites: CAP(["1.4.2.12"], ["1.4.2.8"]),
    erreurs: ["½ oublié", "cos² oublié", "signe du terme en x²", "h oublié ou soustrait", "tan α remplacé par sin α", "point non vérifié par le calcul"],
    gen(h) {
      const t = tire(() => {
        const v0 = h.int(6, 20), al = h.pick([20, 25, 30, 35, 40, 45, 50, 60]), hh = h.pick([0, 0, 1, 2, 3, 4]), bas = hh === 0 && h.int(0, 3) === 0;
        const tir = T(v0, al, hh), xN = h.int(2, Math.max(3, Math.floor(tir.portee * 0.7)));
        return { v0, al, hh, bas, tir, xN };
      }, (s) => s.xN >= 2 && s.tir.y(s.xN) > 0.3);
      const { v0, al, hh, bas, tir, xN } = t;
      const k2 = G / (2 * v0 * v0 * cosD(al) ** 2), sgn = bas ? 1 : -1;
      /* repère de 2024 R : i dans le sens du tir, j vers le bas, départ vers le bas : y = +k·x² + x·tan α */
      const rep = bas ? k2 * xN * xN + xN * tanD(al) : tir.y(xN);
      const q1 = nombre("Calculer le coefficient numérique de $x^2$ dans l’équation de la trajectoire $y(x)$.", sgn * k2, { rel: 0.02 }, "m⁻¹", "$y=\\mp\\dfrac{g\\,x^2}{2\\,v_0^2\\cos^2\\alpha}+\\dots$ : le signe dépend du sens de l’axe $Oy$.",
        pieges(sgn * k2, { rel: 0.02 }, [
          { v: sgn * 2 * k2, fb: "Tu as oublié le ½ de $\\tfrac12 g\\,t^2$ : le dénominateur est $2\\,v_0^2\\cos^2\\alpha$.", erreur: "½ oublié" },
          { v: sgn * G / (2 * v0 * v0), fb: "Tu as élevé $v_0$ au carré, pas $v_0\\cos\\alpha$ : le $\\cos^2\\alpha$ reste.", erreur: "cos² oublié" },
          { v: -sgn * k2, fb: bas ? "Le signe : l’axe $Oy$ est vers le bas, le terme en $x^2$ est positif." : "Le signe : l’axe $Oy$ est vers le haut, la parabole est tournée vers le bas, le terme en $x^2$ est négatif.", erreur: "signe du terme en x²" },
        ]), "y(x) = ∓g·x²/(2·v₀²·cos²α) + x·tan α");
      const pgY = bas
        ? [{ v: -rep, fb: "Le signe : l’axe $Oy$ est vers le bas, l’ordonnée est positive.", erreur: "signe du terme en x²" },
          { v: k2 * xN * xN + xN * sinD(al), fb: "Tu as remplacé $\\tan\\alpha$ par $\\sin\\alpha$ : le terme en $x$ est $x\\tan\\alpha$.", erreur: "tan α remplacé par sin α" }]
        : [{ v: rep - hh, fb: "Tu as oublié la hauteur du départ : l’origine est au sol, $y(0)=h$.", erreur: "h oublié ou soustrait" },
          { v: rep - 2 * hh, fb: "Tu as retranché $h$ : l’origine est au sol, le départ est au-dessus, $y(0)=+h$.", erreur: "h oublié ou soustrait" },
          { v: k2 * xN * xN + xN * tanD(al) + hh, fb: "Le signe du terme en $x^2$ : la parabole est tournée vers le bas.", erreur: "signe du terme en x²" },
          { v: -k2 * xN * xN + xN * sinD(al) + hh, fb: "Tu as remplacé $\\tan\\alpha$ par $\\sin\\alpha$ : le terme en $x$ est $x\\tan\\alpha$.", erreur: "tan α remplacé par sin α" }].filter((p) => hh > 0 || p.erreur !== "h oublié ou soustrait");
      const q2 = nombre(`Calculer l’ordonnée $y$ du point de la trajectoire d’abscisse $x=${xN}\\ \\mathrm{m}$.`, rep, TOL, "m",
        bas ? "$y=+\\dfrac{g\\,x^2}{2\\,v_0^2\\cos^2\\alpha}+x\\tan\\alpha$ avec $Oy$ vers le bas." : `$y=-\\dfrac{g\\,x^2}{2\\,v_0^2\\cos^2\\alpha}+x\\tan\\alpha${hh > 0 ? "+h" : ""}$.`,
        pieges(rep, TOL, pgY), "y(x_N)");
      const dec = h.pick([-1, 1]) * h.pick([0.4, 0.6, 0.8]);
      const yP = rep + dec;
      /* « plus haut » sur la figure : une ordonnée plus petite quand l'axe est descendant */
      const haut = bas ? rep < yP : rep > yP;
      const q3 = qcm(h, `Le point $N(${xN}\\ \\mathrm{m}\\ ;\\ ${fl(yP, 2)}\\ \\mathrm{m})$ est repéré dans le même repère. La trajectoire passe…`,
        haut ? "au-dessus de N" : "au-dessous de N",
        [{ t: haut ? "au-dessous de N" : "au-dessus de N", fb: `${bas ? "L’axe $Oy$ descend : une ordonnée plus grande est plus bas sur la figure. " : ""}$y(${xN})=${nb(rep, 2)}\\ \\mathrm{m}$ : compare cette valeur à l’ordonnée de $N$.`, erreur: "signe du terme en x²" },
          { t: "exactement par N", fb: `$y(${xN})=${nb(rep, 2)}\\ \\mathrm{m}$ diffère de $${fl(yP, 2)}\\ \\mathrm{m}$ : $N$ n’est pas sur la trajectoire.`, erreur: "point non vérifié par le calcul" }], "passer par un point de la trajectoire");
      const qs = [q1, q2, q3];
      if (hh > 0) {
        qs.push(qcm(h, "Que vaut l’ordonnée $y$ du projectile à $t=0$, l’origine $O$ étant au sol sous le point de départ ?", `$y(0)=${hh}\\ \\mathrm{m}$`,
          [{ t: "$y(0)=0$", fb: "Le départ est à la hauteur $h$ au-dessus de $O$ : $y(0)=h$, pas 0.", erreur: "h oublié ou soustrait" },
            { t: `$y(0)=-${hh}\\ \\mathrm{m}$`, fb: "Le départ est au-dessus de $O$ : $y(0)=+h$.", erreur: "h oublié ou soustrait" }], "O au sol : + h"));
      }
      return {
        enonce: `<p>${bas
          ? `Un projectile est lancé du point $O$ vers le bas, avec $v_0=${v0}\\ ${UV}$ sous l’horizontale ($\\alpha=${al}^\\circ$). Le repère $(O,\\vec i,\\vec j)$ a $\\vec i$ dans le sens du tir et $\\vec j$ vers le bas.`
          : hh === 0
            ? `Un projectile est lancé de $O$ avec $v_0=${v0}\\ ${UV}$, à l’angle $\\alpha=${al}^\\circ$ avec l’horizontale. Le repère $(O,\\vec i,\\vec j)$ a $\\vec j$ vers le haut.`
            : `Un projectile est lancé d’un point A situé à la hauteur $h=${hh}\\ \\mathrm{m}$ au-dessus du sol, avec $v_0=${v0}\\ ${UV}$, à l’angle $\\alpha=${al}^\\circ$ avec l’horizontale. $O$ est au sol, sous A ; $\\vec j$ est vers le haut.`} On néglige l’air ; $g=10\\ ${UA}$.</p>`,
        questions: qs,
        correction: [
          { tex: `y(x)=${bas ? "+" : "-"}\\dfrac{g\\,x^2}{2\\,v_0^2\\cos^2\\alpha}+x\\tan\\alpha${hh > 0 ? "+h" : ""}`, r: "on élimine $t$ entre $x=v_0\\cos\\alpha\\,t$ et $y(t)$" },
          { tex: `\\dfrac{g}{2\\,v_0^2\\cos^2\\alpha}=\\dfrac{${G}}{2\\times${v0}^2\\times\\cos^2 ${al}^\\circ}=${nb(k2, 4)}\\ ;\\ \\text{coefficient de }x^2:\\ ${bas ? "+" : "-"}${nb(k2, 4)}`, r: "le coefficient de $x^2$, avec son signe" },
          { tex: `y(${xN})=${nb(rep, 2)}\\ \\mathrm{m}`, r: "on remplace $x$ par l’abscisse du point" },
        ],
      };
    },
  },

  /* 3 : la flèche, la portée, les angles */
  {
    id: "tir-fleche-portee",
    titre: "Flèche, portée, angle et vitesse initiale",
    niveau: 2,
    capacites: CAP(["1.4.2.12", "1.4.2.7"], ["1.4.2.8", "1.4.2.3"]),
    erreurs: ["v₀²/g pour la flèche", "v₀² sans sin²", "portée prise pour x_S", "sin 2α oublié", "durée de vol prise pour t_S", "même flèche à angles complémentaires", "portée multipliée par k", "angle optimal le plus grand", "angle optimal le plus petit"],
    gen(h) {
      const t = tire(() => ({ v0: h.pick([8, 10, 12, 15, 20, 25]), al: h.pick([15, 20, 25, 30, 35, 40, 55, 60, 65, 70, 75]), k: h.pick([2, 3]) }), (s) => Math.abs(s.al - 45) >= 10);
      const { v0, al, k } = t;
      const tir = T(v0, al), c = T(v0, 90 - al);
      const q1 = nombre("Calculer la flèche, hauteur maximale au-dessus du point de départ, à partir de $v_y^2-v_{0y}^2=-2\\,g\\,y$.", tir.fleche, TOL, "m", "Au sommet, $v_y=0$.",
        pieges(tir.fleche, TOL, [
          { v: (v0 * v0) / G, fb: "Tu as pris $v_0^2/g$ : il manque le facteur $\\sin^2\\alpha$ et le 2 de la relation $v^2-v_0^2=2\\,a\\,\\Delta y$.", erreur: "v₀²/g pour la flèche" },
          { v: (v0 * v0) / (2 * G), fb: "Tu as oublié le $\\sin^2\\alpha$ : c’est la vitesse verticale initiale, $v_0\\sin\\alpha$, qui compte.", erreur: "v₀² sans sin²" },
        ]), "flèche = v₀²·sin²α/(2·g)");
      const q2 = nombre("Calculer la durée du vol entre le départ et le retour au niveau du départ.", 2 * tir.tS, TOL, "s", "La montée et la descente durent autant.",
        pieges(2 * tir.tS, TOL, [{ v: tir.tS, fb: "Tu as donné la durée de la montée seule : le retour au niveau du départ a lieu à $2\\,t_S$.", erreur: "durée de vol prise pour t_S" }]), "durée du vol = 2·t_S");
      const q3 = nombre("Calculer la portée.", tir.portee, TOL, "m", "La portée est l’abscisse à l’instant $2\\,t_S$.",
        pieges(tir.portee, TOL, [
          { v: tir.xS, fb: "Tu as pris l’abscisse du sommet, la moitié de la portée : la balle revient au niveau du départ à $2\\,t_S$.", erreur: "portée prise pour x_S" },
          { v: (v0 * v0) / G, fb: "Tu as oublié $\\sin 2\\alpha$ : la portée vaut $\\dfrac{v_0^2\\sin 2\\alpha}{g}$.", erreur: "sin 2α oublié" },
        ]), "portée = v₀²·sin 2α/g");
      const q4 = nombre(`On multiplie $v_0$ par $${k}$, sans changer $\\alpha$. Par quel nombre la portée est-elle multipliée ?`, k * k, { abs: 0.05 }, "", "La portée varie comme $v_0^2$.",
        pieges(k * k, { abs: 0.05 }, [{ v: k, fb: "Tu as supposé la portée proportionnelle à $v_0$ : elle varie comme $v_0^2$.", erreur: "portée multipliée par k" }]), "la portée varie comme v₀²");
      const q5 = qcm(h, `On tire avec la même $v_0$ sous l’angle $${90 - al}^\\circ$, complémentaire de $${al}^\\circ$. Par rapport au premier tir, on obtient…`, "même portée, autre flèche",
        [{ t: "même portée, même flèche", fb: `$\\sin 2\\alpha$ est le même pour $\\alpha$ et $90^\\circ-\\alpha$, mais la flèche vaut ${nb(tir.fleche, 2)} m contre ${nb(c.fleche, 2)} m : elle dépend de $\\sin^2\\alpha$.`, erreur: "même flèche à angles complémentaires" },
          { t: al < 45 ? "portée plus grande, même flèche" : "portée plus petite, même flèche", fb: "C’est l’inverse. $\\sin 2\\alpha$ a la même valeur pour les deux angles : la portée ne change pas. La flèche dépend de $\\sin^2\\alpha$ : elle change.", erreur: "angle optimal le plus grand" }], "α et 90° − α");
      const q6 = qcm(h, "À vitesse initiale fixée, la portée est la plus grande pour l’angle…", "$45^\\circ$",
        [{ t: "$60^\\circ$", fb: "$\\sin 2\\alpha$ vaut 1 pour $\\alpha=45^\\circ$ : c’est le maximum. À $60^\\circ$, $\\sin 120^\\circ<1$.", erreur: "angle optimal le plus grand" },
          { t: "$30^\\circ$", fb: "$\\sin 2\\alpha$ vaut 1 pour $\\alpha=45^\\circ$ : c’est le maximum. À $30^\\circ$, $\\sin 60^\\circ<1$.", erreur: "angle optimal le plus petit" }], "la portée maximale à 45°");
      return {
        enonce: `<p>Un projectile est lancé du sol avec $v_0=${v0}\\ ${UV}$ sous l’angle $\\alpha=${al}^\\circ$ avec l’horizontale. Il retombe au niveau du départ. On néglige l’air ; $g=10\\ ${UA}$.</p>`,
        questions: [q1, q2, q3, q4, q5, q6],
        correction: [
          { tex: `y_S=\\dfrac{(v_0\\sin\\alpha)^2}{2\\,g}=\\dfrac{${nb(tir.vy, 3)}^2}{20}=${nb(tir.fleche, 2)}\\ \\mathrm{m}`, r: "au sommet $v_y=0$ ; le calcul se fait sur $\\sin^2\\alpha$" },
          { tex: `2\\,t_S=\\dfrac{2\\,v_0\\sin\\alpha}{g}=${nb(2 * tir.tS, 2)}\\ \\mathrm{s}`, r: "la descente dure autant que la montée" },
          { tex: `x_P=v_0\\cos\\alpha\\times2\\,t_S=\\dfrac{v_0^2\\sin 2\\alpha}{g}=${nb(tir.portee, 2)}\\ \\mathrm{m}`, r: "$2\\sin\\alpha\\cos\\alpha=\\sin 2\\alpha$" },
          { tex: `\\sin 2(90^\\circ-\\alpha)=\\sin 2\\alpha\\ ;\\ \\dfrac{v_0^2\\sin^2\\alpha}{2\\,g}:\\ ${nb(tir.fleche, 2)}\\ \\mathrm{m}\\ \\text{contre}\\ ${nb(c.fleche, 2)}\\ \\mathrm{m}`, r: "angles complémentaires : même portée, flèches différentes" },
          { t: `La portée varie comme $v_0^2$ : elle est multipliée par $${k * k}$. Elle est maximale quand $\\sin 2\\alpha=1$, soit $45^\\circ$.` },
        ],
      };
    },
  },

  /* 4 : lire un document (v_x(t) et v_y(t), ou une chronophotographie cotée), ou un protocole */
  {
    id: "tir-graphes",
    titre: "Exploiter un document : graphes de vitesse, chronophotographie, protocole",
    niveau: 3,
    capacites: CAP(["1.4.2.11", "1.4.2.8", "1.4.2.12"], ["1.4.2.7", "1.4.2.4", "1.4.2.8"]),
    erreurs: ["v₀ = v_0x + v_0y", "v_y(0) pris pour v₀", "α = arctan(v_0x/v_0y)", "g lue avec son signe", "Δt = τ au lieu de 2τ", "cm non convertis", "deux facteurs changés ensemble", "la masse change la trajectoire", "vitesse sans sa coordonnée horizontale", "portée proportionnelle à l’angle", "sin α au lieu de sin 2α", "Δt = 2τ au lieu de τ", "τ au lieu de τ²", "vitesse sans sa coordonnée verticale"],
    gen(h) {
      const forme = h.int(0, 3);
      if (forme === 0) {
        /* protocole : les facteurs de la trajectoire (TP 3) */
        const qa = qcm(h, "Pour mettre en évidence l’influence de la vitesse initiale sur la portée, on fait varier…", "$v_0$ seulement, le reste fixe",
          [{ t: "$v_0$ et $\\alpha$ ensemble", fb: "Deux facteurs changés ensemble ne permettent pas d’attribuer l’effet : on en fait varier un seul.", erreur: "deux facteurs changés ensemble" },
            { t: "la masse, qui fixe la portée", fb: "En chute libre, la masse ne change pas la trajectoire : elle se simplifie dans $m\\,\\vec a=m\\,\\vec g$.", erreur: "la masse change la trajectoire" }], "faire varier un seul facteur");
        const qb = qcm(h, "On remplace la balle par une balle dix fois plus lourde, lancée de même. La trajectoire…", "est la même",
          [{ t: "est plus courte", fb: "Tu penses qu’une masse plus grande ralentit. Le poids croît avec la masse comme l’inertie : $\\vec a=\\vec g$ ne dépend pas de $m$.", erreur: "la masse change la trajectoire" },
            { t: "est plus longue", fb: "Tu penses que plus lourd va plus loin. $\\vec a=\\vec g$ ne dépend pas de $m$ : la trajectoire est la même.", erreur: "la masse change la trajectoire" }], "la masse ne change pas la trajectoire");
        const qc = qcm(h, "On double l’angle de tir de $20^\\circ$ à $40^\\circ$, à $v_0$ fixée. La portée est…", "multipliée par $\\dfrac{\\sin 80^\\circ}{\\sin 40^\\circ}$",
          [{ t: "multipliée par $\\dfrac{40^\\circ}{20^\\circ}$", fb: "Tu as supposé la portée proportionnelle à l’angle. Elle varie comme $\\sin 2\\alpha$.", erreur: "portée proportionnelle à l’angle" },
            { t: "multipliée par $\\dfrac{\\sin 40^\\circ}{\\sin 20^\\circ}$", fb: "Tu as pris $\\sin\\alpha$ : la portée varie comme $\\sin 2\\alpha$, soit $\\sin 80^\\circ$ et $\\sin 40^\\circ$.", erreur: "sin α au lieu de sin 2α" }], "la portée dépend de sin 2α");
        return {
          enonce: "<p>On étudie la trajectoire d’un projectile lancé dans le champ de pesanteur uniforme, en négligeant l’air. On souhaite mettre en évidence les facteurs qui influencent la trajectoire.</p>",
          questions: [qa, qb, qc],
          correction: [
            { t: "On fait varier un facteur à la fois, les autres restant fixes." },
            { tex: "m\\,\\vec a=m\\,\\vec g\\ \\Rightarrow\\ \\vec a=\\vec g", r: "la masse se simplifie : elle n’influence pas la trajectoire" },
            { tex: "x_P=\\dfrac{v_0^2\\sin 2\\alpha}{g}", r: "la portée dépend de $v_0$ et de $\\alpha$" },
          ],
        };
      }
      if (forme === 1) {
        /* chronophotographie cotée : v_0x, v_y en M2, g */
        const t = tire(() => {
          const tau = h.pick([40, 50, 100]) / 1000, vx = h.pick([3, 4, 5, 6, 8]), vy0 = h.pick([3, 4, 5, 6, 8]);
          return { tau, vx, vy0 };
        }, () => true);
        const { tau, vx, vy0 } = t, taums = Math.round(tau * 1000);
        const y = (i) => vy0 * i * tau - 0.5 * G * (i * tau) ** 2;
        const dx = vx * tau * 100, d = (i) => 100 * (y(i + 1) - y(i));
        const vM2 = (y(3) - y(1)) / (2 * tau), vM1 = (y(2) - y(0)) / (2 * tau), vM3 = (y(4) - y(2)) / (2 * tau);
        const q1 = nombre("Calculer la valeur de la composante horizontale de la vitesse.", vx, TOL, "m·s⁻¹", "Entre deux points consécutifs, il s’écoule $\\tau$.",
          pieges(vx, TOL, [
            { v: vx * 100, fb: "Tu as gardé l’écart en centimètres : convertis-le en mètres avant de diviser.", erreur: "cm non convertis" },
            { v: vx / 2, fb: "Tu as divisé par $2\\tau$ : l’écart horizontal est celui de deux points consécutifs, donc une durée de $\\tau$.", erreur: "Δt = 2τ au lieu de τ" },
          ]), "v_x = écart horizontal / τ");
        const q2 = nombre("Calculer la coordonnée verticale $v_y$ de la vitesse en $M_2$, par la différence centrée.", vM2, { abs: Math.max(0.05, Math.abs(vM2) * 0.02) }, "m·s⁻¹", "$v_{y2}=\\dfrac{y_3-y_1}{2\\tau}$ : deux intervalles séparent $M_1$ de $M_3$.",
          pieges(vM2, { abs: Math.max(0.05, Math.abs(vM2) * 0.02) }, [{ v: vM2 * 2, fb: "Tu as divisé par $\\tau$ : de $M_1$ à $M_3$, il s’écoule deux intervalles.", erreur: "Δt = τ au lieu de 2τ" }]), "v_y en M₂");
        const aY = ((y(3) - y(2)) - (y(2) - y(1))) / (tau * tau);
        const q3 = nombre("Calculer la coordonnée $a_y$ de l’accélération à partir des variations d’ordonnée $y_2-y_1$ et $y_3-y_2$.", aY, TOL, "m·s⁻²", "Deux intervalles consécutifs : $(y_3-y_2)-(y_2-y_1)=a_y\\,\\tau^2$.",
          pieges(aY, TOL, [
            { v: -aY, fb: "Tu as donné la valeur de $g$ : la coordonnée $a_y$ sur un axe montant est négative, $a_y=-g$.", erreur: "g lue avec son signe" },
            { v: aY * tau, fb: "Tu as divisé par $\\tau$ : l’écart entre deux écarts consécutifs est $a_y\\,\\tau^2$.", erreur: "τ au lieu de τ²" },
            { v: aY * 100, fb: "Tu as gardé les écarts en centimètres : convertis-les en mètres avant de diviser.", erreur: "cm non convertis" },
          ]), "a_y = Δ(écarts)/τ²");
        return {
          enonce: `<p>On étudie la chronophotographie d’une balle lancée, prise toutes les $\\tau=${taums}\\ \\mathrm{ms}$ (points $M_0$ à $M_4$). L’axe $Oy$ est vers le haut. On relève, en distances réelles (l’échelle du document est déjà prise en compte) : écart horizontal entre deux points consécutifs, $${fl(dx, 2)}\\ \\mathrm{cm}$ ; variations d’ordonnée $y_1-y_0=${fl(d(0), 2)}\\ \\mathrm{cm}$, $y_2-y_1=${fl(d(1), 2)}\\ \\mathrm{cm}$, $y_3-y_2=${fl(d(2), 2)}\\ \\mathrm{cm}$, $y_4-y_3=${fl(d(3), 2)}\\ \\mathrm{cm}$.</p>`,
          questions: [q1, q2, q3],
          correction: [
            { tex: `v_x=\\dfrac{${fl(dx / 100, 4)}}{${fl(tau, 3)}}=${nb(vx, 2)}\\ ${UV}`, r: "l’écart horizontal est parcouru en $\\tau$" },
            { tex: `v_{y2}=\\dfrac{y_3-y_1}{2\\tau}=${nb(vM2, 2)}\\ ${UV}`, r: "différence centrée, en mètres" },
            { tex: `a_y=\\dfrac{(y_3-y_2)-(y_2-y_1)}{\\tau^2}=${nb(aY, 1)}\\ ${UA}`, r: "$a_y=-g$ : c’est le poids seul" },
          ],
        };
      }
      /* le document : v_x(t) et v_y(t) sur quadrillage */
      /* tt reste avant l'instant où v_y s'annule (le tracé de v_y s'y arrête), et |v_y(tt)| est du même ordre que v_x :
         ni v_x seul ni |v_y| seul ne tombent dans la tolérance */
      const t = tire(() => {
        const vx = h.pick([4, 6, 8, 10, 12, 14, 16, 18]), vy0 = h.pick([6, 8, 10, 12, 14, 16]), t0 = vy0 / G;
        const tts = [0.2, 0.4, 0.6, 0.8, 1.0, 1.2].filter((x) => x < t0 - 0.15 && Math.abs(vy0 - G * x) >= 0.5 * vx && Math.abs(vy0 - G * x) <= 2 * vx);
        return { vx, vy0, t0, tt: tts.length ? h.pick(tts) : NaN };
      }, (s) => Number.isFinite(s.tt) && Math.abs(s.vx - s.vy0) >= 2 && s.vy0 / s.vx >= 0.4 && s.vy0 / s.vx <= 2.5);
      const { vx, vy0, t0, tt } = t;
      const alpha = deg(Math.atan2(vy0, vx)), v0 = Math.hypot(vx, vy0), vyt = vy0 - G * tt, vt = Math.hypot(vx, vyt);
      const svg = svgVxVy({ vx, vy0, t0 });
      const q1 = nombre("En exploitant les courbes, déterminer la valeur $g$ de l’intensité de la pesanteur.", G, LU, "m·s⁻²", "$g$ est la valeur absolue de la pente de $v_y(t)$.",
        pieges(G, LU, [
          { v: vy0, fb: "Tu as pris la valeur de $v_y$ à l’origine. $g$ est la pente de la droite : variation de $v_y$ divisée par la durée.", erreur: "v_y(0) pris pour v₀" },
          { v: -G, fb: "La pente de $v_y(t)$ est négative, mais $g$ est une intensité : sa valeur est positive.", erreur: "g lue avec son signe" },
        ]), "g = |pente de v_y|");
      const q2 = nombre("Déterminer l’angle $\\alpha$ du tir avec l’horizontale.", alpha, { abs: 3 }, "°", "$\\tan\\alpha=\\dfrac{v_{0y}}{v_{0x}}$.",
        pieges(alpha, { abs: 3 }, [{ v: deg(Math.atan2(vx, vy0)), fb: "Tu as permuté les deux composantes : $\\tan\\alpha=\\dfrac{v_{0y}}{v_{0x}}$, la verticale sur l’horizontale.", erreur: "α = arctan(v_0x/v_0y)" }]), "α = arctan(v_0y/v_0x)");
      const q3 = nombre("Déterminer la valeur $V_0$ de la vitesse initiale.", v0, LU4, "m·s⁻¹", "$V_0$ est la norme du vecteur de coordonnées $(v_{0x}\\ ;\\ v_{0y})$.",
        pieges(v0, LU4, [
          { v: vx + vy0, fb: "Tu as additionné les deux coordonnées : elles sont perpendiculaires, on utilise Pythagore.", erreur: "v₀ = v_0x + v_0y" },
          { v: vy0, fb: "Tu as pris $v_y(0)$ pour la vitesse initiale : $V_0$ contient aussi $v_{0x}$.", erreur: "v_y(0) pris pour v₀" },
        ]), "V₀ = √(v_0x² + v_0y²)");
      const q4 = nombre(`Calculer la valeur de la vitesse du projectile à l’instant $t=${fl(tt, 1)}\\ \\mathrm{s}$.`, vt, LU4, "m·s⁻¹", "Lis $v_x$ et $v_y$ à cet instant, puis compose-les.",
        pieges(vt, LU4, [
          { v: vx, fb: "Tu as donné la seule coordonnée horizontale : à cet instant, la vitesse a aussi une coordonnée verticale non nulle.", erreur: "vitesse sans sa coordonnée verticale" },
          { v: Math.abs(vyt), fb: "Tu as donné la seule coordonnée verticale : la vitesse a aussi une coordonnée horizontale.", erreur: "vitesse sans sa coordonnée horizontale" },
          { v: vx + Math.abs(vyt), fb: "Tu as additionné les deux coordonnées : elles sont perpendiculaires, on utilise Pythagore.", erreur: "v₀ = v_0x + v_0y" },
        ]), "la valeur de la vitesse à un instant");
      return {
        enonce: `<p>On a enregistré les coordonnées $v_x$ et $v_y$ du vecteur vitesse d’un projectile lancé à $t=0$, en négligeant l’air. L’axe $Oy$ est vers le haut.</p>${svg}`,
        questions: [q1, q2, q3, q4],
        correction: [
          { tex: `g=\\left|\\dfrac{\\Delta v_y}{\\Delta t}\\right|=\\dfrac{${nb(vy0, 0)}}{${nb(t0, 1)}}=${nb(G, 0)}\\ ${UA}`, r: "la pente de $v_y(t)$ vaut $-g$" },
          { tex: `\\alpha=\\arctan\\dfrac{v_{0y}}{v_{0x}}=\\arctan\\dfrac{${nb(vy0, 0)}}{${nb(vx, 0)}}=${nb(alpha, 0)}^\\circ`, r: "$v_{0x}$ et $v_{0y}$ se lisent à $t=0$" },
          { tex: `V_0=\\sqrt{v_{0x}^2+v_{0y}^2}=\\sqrt{${nb(vx, 0)}^2+${nb(vy0, 0)}^2}=${nb(v0, 1)}\\ ${UV}`, r: "norme du vecteur vitesse initiale" },
          { tex: `v=\\sqrt{v_x^2+v_y^2}=\\sqrt{${nb(vx, 0)}^2+(${nb(vyt, 1)})^2}=${nb(vt, 1)}\\ ${UV}`, r: `à $t=${fl(tt, 1)}\\ \\mathrm{s}$, $v_y=${nb(vyt, 1)}\\ ${UV}$` },
        ],
      };
    },
  },

  /* 5 : l'obstacle, la zone d'arrivée, la vitesse minimale */
  {
    id: "tir-obstacle",
    titre: "Obstacle, zone d’arrivée, vitesse minimale, instant d’impact",
    niveau: 3,
    capacites: CAP(["1.4.2.12", "1.4.2.7"], ["1.4.2.8", "1.4.2.3"]),
    erreurs: ["h oublié ou soustrait", "cos² oublié", "signe du terme en x²", "V₀ proportionnelle à la portée", "sin 2α oublié", "√(2h/g) : vitesse de départ oubliée", "racine négative gardée", "x = V₀·t : V₀ non projetée", "tan α remplacé par sin α", "durée de vol prise pour t_S", "comparaison de y(D) à H_f mal faite", "comparaison de x_s à la zone mal faite"],
    gen(h) {
      const forme = h.int(0, 2);
      if (forme === 0) {
        /* l'obstacle : forme 2023 R */
        const t = tire(() => {
          const V0 = h.int(12, 20), al = h.pick([18, 20, 25, 30]), hh = h.pick([1.5, 2, 2.5, 3]), D = h.int(7, 13), Hf = h.pick([2, 2.2, 2.4, 2.6, 3]);
          const tir = T(V0, al, hh);
          return { V0, al, hh, D, Hf, tir, y: tir.y(D) };
        }, (s) => Math.abs(s.y - s.Hf) > 0.35 && s.y > 0.2 && s.tir.vx * s.tir.tVol > s.D + 2);
        const { V0, al, hh, D, Hf, tir, y } = t;
        const c2 = V0 * cosD(al), kk = G / (2 * c2 * c2);
        const q1 = nombre(`Calculer l’ordonnée $y(D)$ du ballon à la verticale du filet.`, y, TOL, "m", "$y(x)=-\\dfrac{g}{2\\,(V_0\\cos\\alpha)^2}x^2+x\\tan\\alpha+h$.",
          pieges(y, TOL, [
            { v: y - hh, fb: "Tu as oublié la hauteur du départ : l’origine est au sol, $y(0)=h$.", erreur: "h oublié ou soustrait" },
            { v: -(G / (2 * V0 * V0)) * D * D + D * tanD(al) + hh, fb: "Tu as perdu le $\\cos^2\\alpha$ : le dénominateur est $(V_0\\cos\\alpha)^2$, pas $V_0^2$.", erreur: "cos² oublié" },
            { v: kk * D * D + D * tanD(al) + hh, fb: "Tu as changé le signe du terme en $x^2$ : la parabole est tournée vers le bas.", erreur: "signe du terme en x²" },
            { v: -kk * D * D + D * sinD(al) + hh, fb: "Tu as remplacé $\\tan\\alpha$ par $\\sin\\alpha$ : le terme en $x$ est $x\\tan\\alpha$.", erreur: "tan α remplacé par sin α" },
          ]), "y(D) avec h");
        const q2 = nombre(`Calculer l’instant $t_s$ où le ballon touche le sol (racine positive de $y(t)=0$, le filet étant supposé absent).`, tir.tVol, TOL, "s", "$-\\dfrac12 g\\,t^2+V_0\\sin\\alpha\\,t+h=0$ : une équation du second degré.",
          pieges(tir.tVol, TOL, [
            { v: Math.sqrt((2 * hh) / G), fb: "Tu as calculé la chute sans vitesse de départ, $\\sqrt{2h/g}$ : le ballon est lancé vers le haut.", erreur: "√(2h/g) : vitesse de départ oubliée" },
            { v: (tir.vy - Math.sqrt(tir.vy ** 2 + 2 * G * hh)) / G, fb: "Tu as gardé la racine négative : un instant d’impact est positif.", erreur: "racine négative gardée" },
          ]), "l’instant d’impact");
        const q3 = nombre("Calculer l’abscisse $x_s$ du point d’impact au sol (le filet étant supposé absent).", tir.vx * tir.tVol, TOL, "m", "À l’horizontale, la vitesse reste $V_0\\cos\\alpha$.",
          pieges(tir.vx * tir.tVol, TOL, [{ v: V0 * tir.tVol, fb: "Tu as pris $V_0$ en entier : la vitesse horizontale est $V_0\\cos\\alpha$.", erreur: "x = V₀·t : V₀ non projetée" }]), "x_s = V₀·cos α·t_s");
        const q4 = qcm(h, `Le filet est à $D=${D}\\ \\mathrm{m}$, sa hauteur est $H_f=${fl(Hf, 1)}\\ \\mathrm{m}$. Le ballon passe…`, y > Hf ? "au-dessus du filet" : "en dessous du filet, il le touche",
          [{ t: y > Hf ? "en dessous du filet, il le touche" : "au-dessus du filet", fb: `$y(D)=${nb(y, 2)}\\ \\mathrm{m}$ : compare cette valeur à $H_f=${fl(Hf, 1)}\\ \\mathrm{m}$.`, erreur: "comparaison de y(D) à H_f mal faite" },
            { t: "juste au ras du filet", fb: `$y(D)=${nb(y, 2)}\\ \\mathrm{m}$ diffère de $H_f$ de plus de 0,3 m : le ballon n’effleure pas le filet.`, erreur: "comparaison de y(D) à H_f mal faite" }], "comparer y(D) à H_f");
        return {
          enonce: `<p>Un ballon est lancé d’un point A situé à la hauteur $h=${fl(hh, 1)}\\ \\mathrm{m}$ au-dessus du sol, avec $V_0=${V0}\\ ${UV}$ sous l’angle $\\alpha=${al}^\\circ$ avec l’horizontale. L’origine $O$ est au sol, sous A. Un filet de hauteur $H_f=${fl(Hf, 1)}\\ \\mathrm{m}$ est à la distance $D=${D}\\ \\mathrm{m}$ de $O$. On néglige l’air ; $g=10\\ ${UA}$.</p>`,
          questions: [q1, q2, q3, q4],
          correction: [
            { tex: `y(D)=-\\dfrac{g}{2\\,(V_0\\cos\\alpha)^2}D^2+D\\tan\\alpha+h=${nb(y, 2)}\\ \\mathrm{m}`, r: "on remplace $x$ par $D$ dans l’équation de la trajectoire" },
            { tex: `t_s=\\dfrac{V_0\\sin\\alpha+\\sqrt{(V_0\\sin\\alpha)^2+2\\,g\\,h}}{g}=${nb(tir.tVol, 2)}\\ \\mathrm{s}`, r: "la racine positive du trinôme" },
            { tex: `x_s=V_0\\cos\\alpha\\,t_s=${nb(tir.vx * tir.tVol, 1)}\\ \\mathrm{m}`, r: "la vitesse horizontale se conserve" },
          ],
        };
      }
      if (forme === 1) {
        /* la vitesse minimale pour une portée imposée, au même niveau */
        const t = tire(() => ({ al: h.pick([20, 25, 30, 35, 40, 50, 55, 60]), L: h.pick([20, 25, 30, 40, 50]), Vref: h.pick([15, 20, 25]) }), (s) => s.L >= (1.2 * s.Vref * s.Vref * sinD(2 * s.al)) / G);   // la vitesse de référence ne suffit pas, et le piège « V₀ proportionnelle à la portée » reste à plus de deux tolérances
        const { al, L, Vref } = t;
        const Vmin = Math.sqrt((L * G) / sinD(2 * al));
        const Pref = (Vref * Vref * sinD(2 * al)) / G;
        const q1 = nombre(`Avec $V_0=${Vref}\\ ${UV}$, la portée vaut $${nb(Pref, 1)}\\ \\mathrm{m}$. Calculer la vitesse minimale $V_{\\min}$ pour atteindre $L=${L}\\ \\mathrm{m}$, sous le même angle.`, Vmin, TOL, "m·s⁻¹", "La portée est $\\dfrac{V_0^2\\sin 2\\alpha}{g}$ : exprime $V_0$ en fonction de $L$.",
          pieges(Vmin, TOL, [
            { v: (Vref * L) / Pref, fb: "Tu as supposé la portée proportionnelle à $V_0$ : elle varie comme $V_0^2$.", erreur: "V₀ proportionnelle à la portée" },
            { v: Math.sqrt(L * G), fb: "Tu as pris $\\sin 2\\alpha=1$ : ici $2\\alpha=" + 2 * al + "^\\circ$, et $\\sin 2\\alpha$ ne vaut pas 1.", erreur: "sin 2α oublié" },
          ]), "V_min : la portée varie comme V₀²");
        const q2 = nombre(`Avec $V_0=${Vref}\\ ${UV}$, calculer la durée du vol jusqu’au retour au niveau du départ.`, (2 * Vref * sinD(al)) / G, TOL, "s", "La durée du vol est $2\\,t_S$.",
          pieges((2 * Vref * sinD(al)) / G, TOL, [{ v: (Vref * sinD(al)) / G, fb: "Tu as donné la durée de la montée : le retour au niveau du départ a lieu à $2\\,t_S$.", erreur: "durée de vol prise pour t_S" }]), "durée du vol");
        return {
          enonce: `<p>Un joueur lance un ballon depuis le sol, sous l’angle $\\alpha=${al}^\\circ$ avec l’horizontale. Le ballon doit retomber au niveau du départ, à au moins $L=${L}\\ \\mathrm{m}$. On néglige l’air ; $g=10\\ ${UA}$.</p>`,
          questions: [q1, q2],
          correction: [
            { tex: `L=\\dfrac{V_0^2\\sin 2\\alpha}{g}\\ \\Rightarrow\\ V_{\\min}=\\sqrt{\\dfrac{L\\,g}{\\sin 2\\alpha}}=${nb(Vmin, 1)}\\ ${UV}`, r: "la portée varie comme $V_0^2$" },
            { tex: `2\\,t_S=\\dfrac{2\\,V_0\\sin\\alpha}{g}=\\dfrac{2\\times${Vref}\\times\\sin ${al}^\\circ}{10}=${nb((2 * Vref * sinD(al)) / G, 2)}\\ \\mathrm{s}`, r: "la descente dure autant que la montée" },
          ],
        };
      }
      /* la zone d'arrivée : l'abscisse d'impact comparée à un intervalle */
      const t = tire(() => {
        const V0 = h.int(10, 22), al = h.pick([20, 30, 40, 50, 60]), hh = h.pick([1, 2, 3, 4]);
        const tir = T(V0, al, hh), xs = tir.vx * tir.tVol, a = Math.round(xs) + h.pick([-6, -3, 2, 4]);
        return { V0, al, hh, tir, xs, a, b: a + h.pick([4, 6]) };
      }, (s) => s.xs > 6 && Math.abs(s.xs - s.a) > 1 && Math.abs(s.xs - s.b) > 1);
      const { V0, al, hh, tir, xs, a, b } = t;
      const dedans = xs >= a && xs <= b;
      const q1 = nombre("Calculer l’abscisse $x_s$ du point d’impact.", xs, TOL, "m", "Commence par l’instant d’impact : $y(t_s)=0$, racine positive.",
        pieges(xs, TOL, [
          { v: V0 * tir.tVol, fb: "Tu as pris $V_0$ en entier : la vitesse horizontale est $V_0\\cos\\alpha$.", erreur: "x = V₀·t : V₀ non projetée" },
          { v: tir.vx * Math.sqrt((2 * hh) / G), fb: "Tu as calculé l’instant d’impact comme une chute sans vitesse de départ, $\\sqrt{2h/g}$.", erreur: "√(2h/g) : vitesse de départ oubliée" },
          { v: tir.vx * ((tir.vy - Math.sqrt(tir.vy ** 2 + 2 * G * hh)) / G), fb: "Tu as gardé la racine négative : un instant d’impact est positif.", erreur: "racine négative gardée" },
        ]), "x_s");
      const q2 = qcm(h, `La zone d’arrivée est entre $${a}\\ \\mathrm{m}$ et $${b}\\ \\mathrm{m}$ de $O$. Le projectile retombe…`, dedans ? "dans la zone" : xs < a ? "en deçà de la zone" : "au-delà de la zone",
        dedans ? [{ t: "en deçà de la zone", fb: `$x_s=${nb(xs, 1)}\\ \\mathrm{m}$ est compris entre $${a}$ et $${b}\\ \\mathrm{m}$.`, erreur: "comparaison de x_s à la zone mal faite" }, { t: "au-delà de la zone", fb: `$x_s=${nb(xs, 1)}\\ \\mathrm{m}$ est compris entre $${a}$ et $${b}\\ \\mathrm{m}$.`, erreur: "comparaison de x_s à la zone mal faite" }]
          : [{ t: "dans la zone", fb: `$x_s=${nb(xs, 1)}\\ \\mathrm{m}$ n’est pas compris entre $${a}$ et $${b}\\ \\mathrm{m}$.`, erreur: "comparaison de x_s à la zone mal faite" }, { t: xs < a ? "au-delà de la zone" : "en deçà de la zone", fb: `Compare $x_s=${nb(xs, 1)}\\ \\mathrm{m}$ aux deux bornes de la zone.`, erreur: "comparaison de x_s à la zone mal faite" }], "comparer x_s à la zone");
      return {
        enonce: `<p>Un projectile est lancé d’un point A à la hauteur $h=${hh}\\ \\mathrm{m}$ au-dessus du sol, avec $V_0=${V0}\\ ${UV}$ sous l’angle $\\alpha=${al}^\\circ$ avec l’horizontale. L’origine $O$ est au sol, sous A. On néglige l’air ; $g=10\\ ${UA}$.</p>`,
        questions: [q1, q2],
        correction: [
          { tex: `t_s=\\dfrac{V_0\\sin\\alpha+\\sqrt{(V_0\\sin\\alpha)^2+2\\,g\\,h}}{g}=${nb(tir.tVol, 2)}\\ \\mathrm{s}`, r: "la racine positive de $y(t)=0$" },
          { tex: `x_s=V_0\\cos\\alpha\\,t_s=${nb(xs, 1)}\\ \\mathrm{m}`, r: "la vitesse horizontale se conserve" },
        ],
      };
    },
  },

  /* 6 : impact sur un plan incliné, vitesse d'arrivée, vitesse en un point */
  {
    id: "tir-impact",
    titre: "Impact sur un plan incliné, point d’arrivée, vitesse en un point",
    niveau: 3,
    capacites: CAP(["1.4.2.12"], ["1.4.2.8"]),
    erreurs: ["distance le long de la pente prise pour x_E", "tan β remplacé par sin β", "signe de y au point d’arrivée", "vitesse sans sa coordonnée horizontale", "composantes de la vitesse additionnées", "instant d’impact pris au sommet", "cos² oublié", "facteur 2 oublié", "signe de g sur un axe montant"],
    gen(h) {
      const forme = h.int(0, 2);
      if (forme === 0) {
        /* départ horizontal, impact sur un plan incliné de β */
        const t = tire(() => ({ V0: h.pick([10, 15, 20, 25, 30]), be: h.pick([20, 25, 30, 35]) }), () => true);   // à 15°, cos β est trop près de 1 : le piège « x_E pour OE » disparaît
        const { V0, be } = t;
        const xE = (2 * V0 * V0 * tanD(be)) / G, d = xE / cosD(be), tE = xE / V0;
        const q1 = nombre("Calculer l’abscisse $x_E$ du point d’impact $E$ (le plan passe par $O$ et descend).", xE, TOL, "m", "Le point $E$ est sur la trajectoire $y=-\\dfrac{g\\,x^2}{2\\,V_0^2}$ et sur le plan $y=-x\\tan\\beta$.",
          pieges(xE, TOL, [
            { v: (2 * V0 * V0 * sinD(be)) / G, fb: "Tu as remplacé $\\tan\\beta$ par $\\sin\\beta$ : l’équation du plan est $y=-x\\tan\\beta$.", erreur: "tan β remplacé par sin β" },
            { v: (V0 * V0 * tanD(be)) / G, fb: "Tu as oublié le 2 : $\\dfrac{g\\,x}{2\\,V_0^2}=\\tan\\beta$ donne $x=\\dfrac{2\\,V_0^2\\tan\\beta}{g}$.", erreur: "facteur 2 oublié" },
          ]), "x_E = 2·V₀²·tan β/g");
        const q2 = nombre("Calculer la distance $d=OE$ le long du plan.", d, TOL, "m", "$x_E$ est la projection horizontale de $OE$.",
          pieges(d, TOL, [{ v: xE, fb: "Tu as pris l’abscisse pour la distance le long de la pente : $OE=\\dfrac{x_E}{\\cos\\beta}$.", erreur: "distance le long de la pente prise pour x_E" }]), "d = x_E/cos β");
        const q3 = nombre("Calculer la valeur de la vitesse du projectile en $E$.", Math.hypot(V0, G * tE), TOL, "m·s⁻¹", "$v_x=V_0$ et $v_y=-g\\,t_E$.",
          pieges(Math.hypot(V0, G * tE), TOL, [
            { v: G * tE, fb: "Tu as donné la seule coordonnée verticale : la vitesse a aussi une coordonnée horizontale $V_0$.", erreur: "vitesse sans sa coordonnée horizontale" },
            { v: V0 + G * tE, fb: "Tu as additionné les coordonnées : elles sont perpendiculaires, on utilise Pythagore.", erreur: "composantes de la vitesse additionnées" },
          ]), "la vitesse en un point");
        return {
          enonce: `<p>Un projectile est lancé de $O$ horizontalement avec $V_0=${V0}\\ ${UV}$. Il retombe sur un plan incliné d’un angle $\\beta=${be}^\\circ$ sous l’horizontale, qui passe par $O$. On néglige l’air ; $g=10\\ ${UA}$. Le repère $(O,\\vec i,\\vec j)$ a $\\vec j$ vers le haut.</p>`,
          questions: [q1, q2, q3],
          correction: [
            { tex: `-\\dfrac{g\\,x_E^2}{2\\,V_0^2}=-x_E\\tan\\beta\\ \\Rightarrow\\ x_E=\\dfrac{2\\,V_0^2\\tan\\beta}{g}=${nb(xE, 1)}\\ \\mathrm{m}`, r: "$E$ est sur la trajectoire et sur le plan" },
            { tex: `OE=\\dfrac{x_E}{\\cos\\beta}=${nb(d, 1)}\\ \\mathrm{m}`, r: "$x_E$ est la projection de $OE$ sur l’horizontale" },
            { tex: `v=\\sqrt{V_0^2+(g\\,t_E)^2}=\\sqrt{${V0}^2+${nb(G * tE, 1)}^2}=${nb(Math.hypot(V0, G * tE), 1)}\\ ${UV}`, r: `$t_E=\\dfrac{x_E}{V_0}=${nb(tE, 2)}\\ \\mathrm{s}$` },
          ],
        };
      }
      if (forme === 1) {
        /* la vitesse de départ depuis les coordonnées du point d'arrivée */
        const t = tire(() => ({ al: h.pick([30, 45, 60]), x: h.int(8, 20), y: -h.int(2, 8) }), (s) => s.x * tanD(s.al) - s.y > 0);
        const { al, x, y } = t;
        const den = 2 * cosD(al) ** 2 * (x * tanD(al) - y), v2 = (G * x * x) / den, v = Math.sqrt(v2);
        const q1 = nombre(`Le projectile, lancé de $D$ sous l’angle $\\alpha=${al}^\\circ$ avec l’horizontale, arrive en $P(${x}\\ \\mathrm{m}\\ ;\\ ${y}\\ \\mathrm{m})$ dans le repère $(D,\\vec i,\\vec j)$ ($\\vec j$ vers le haut). Calculer la vitesse de départ $V_D$.`, v, TOL, "m·s⁻¹", "Écris que $P$ est sur la trajectoire $y=-\\dfrac{g\\,x^2}{2\\,V_D^2\\cos^2\\alpha}+x\\tan\\alpha$.",
          pieges(v, TOL, [
            { v: Math.sqrt((G * x * x) / (2 * cosD(al) ** 2 * (x * tanD(al) + y))), fb: "Le signe de $y$ : $P$ est sous $D$, son ordonnée est négative ; il faut $x\\tan\\alpha-y$.", erreur: "signe de y au point d’arrivée" },
            { v: Math.sqrt((G * x * x) / (2 * (x * tanD(al) - y))), fb: "Tu as perdu le $\\cos^2\\alpha$ : le dénominateur de la trajectoire est $2\\,V_D^2\\cos^2\\alpha$.", erreur: "cos² oublié" },
          ]), "V_D depuis un point de la trajectoire");
        return {
          enonce: `<p>Un solide est lancé du point $D$ sous l’angle $\\alpha=${al}^\\circ$ avec l’horizontale, puis arrive en $P$. On néglige l’air ; $g=10\\ ${UA}$.</p>`,
          questions: [q1],
          correction: [
            { tex: `y_P=-\\dfrac{g\\,x_P^2}{2\\,V_D^2\\cos^2\\alpha}+x_P\\tan\\alpha`, r: "$P$ appartient à la trajectoire" },
            { tex: `V_D=\\sqrt{\\dfrac{g\\,x_P^2}{2\\cos^2\\alpha\\,(x_P\\tan\\alpha-y_P)}}=${nb(v, 1)}\\ ${UV}`, r: "on isole $V_D^2$ ; $y_P$ est négatif" },
          ],
        };
      }
      /* la vitesse en un point, par les équations horaires de la vitesse */
      const t = tire(() => {
        const V0 = h.int(8, 20), al = h.pick([30, 40, 50, 60]), tt = h.pick([0.3, 0.5, 0.8, 1.0, 1.2]);
        const tir = T(V0, al);
        return { V0, al, tt, tir, vy: tir.vy - G * tt };
      }, (s) => Math.abs(s.vy) > 0.15 * s.tir.vy && s.tt < s.tir.tVol - 0.1);
      const { V0, al, tt, tir, vy } = t;
      const vN = Math.hypot(tir.vx, vy);
      const q1 = nombre(`Calculer la coordonnée $v_y$ à $t=${fl(tt, 1)}\\ \\mathrm{s}$.`, vy, { abs: Math.max(0.05, Math.abs(vy) * 0.02) }, "m·s⁻¹", "$v_y=-g\\,t+V_0\\sin\\alpha$.",
        pieges(vy, { abs: Math.max(0.05, Math.abs(vy) * 0.02) }, [{ v: tir.vy + G * tt, fb: "Le signe : sur un axe montant, $a_y=-g$.", erreur: "signe de g sur un axe montant" }]), "v_y(t)");
      const q2 = nombre(`Calculer la valeur de la vitesse du projectile à $t=${fl(tt, 1)}\\ \\mathrm{s}$.`, vN, TOL, "m·s⁻¹", "Compose $v_x$ et $v_y$ : $v=\\sqrt{v_x^2+v_y^2}$.",
        pieges(vN, TOL, [
          { v: Math.abs(vy), fb: "Tu as donné la seule coordonnée verticale : la vitesse a aussi la coordonnée horizontale $V_0\\cos\\alpha$.", erreur: "vitesse sans sa coordonnée horizontale" },
          { v: tir.vx + Math.abs(vy), fb: "Tu as additionné les coordonnées : elles sont perpendiculaires, on utilise Pythagore.", erreur: "composantes de la vitesse additionnées" },
          { v: Math.hypot(tir.vx, tir.vy - G * tir.tS), fb: "Tu as pris l’instant du sommet : la vitesse est calculée à l’instant demandé.", erreur: "instant d’impact pris au sommet" },
        ]), "v = √(v_x² + v_y²)");
      return {
        enonce: `<p>Un projectile est lancé du sol à $t=0$ avec $V_0=${V0}\\ ${UV}$ sous l’angle $\\alpha=${al}^\\circ$ avec l’horizontale. On néglige l’air ; $g=10\\ ${UA}$. L’axe $Oy$ est vers le haut.</p>`,
        questions: [q1, q2],
        correction: [
          { tex: `v_x=V_0\\cos\\alpha=${nb(tir.vx, 2)}\\ ${UV}\\ ;\\ v_y=-g\\,t+V_0\\sin\\alpha=${nb(vy, 2)}\\ ${UV}`, r: "les équations horaires de la vitesse" },
          { tex: `v=\\sqrt{v_x^2+v_y^2}=${nb(vN, 2)}\\ ${UV}`, r: "la valeur est la norme du vecteur" },
        ],
      };
    },
  },

  /* 7 : les idées, en questions courtes */
  {
    id: "tir-idees",
    titre: "Les idées du projectile en questions courtes",
    niveau: 1,
    capacites: CAP(["1.4.2.11", "1.4.2.12"], ["1.4.2.7", "1.4.2.8"]),
    erreurs: ["la vitesse horizontale soutient la balle", "plus de vitesse, plus vite au sol", "l’élan du navire s’use en tombant", "la pierre est poussée vers l’avant", "vitesse verticale au sommet", "mouvement pris pour vertical", "a⃗ dans le sens de la vitesse", "la masse change la trajectoire", "vitesse nulle au sommet", "a⃗ nulle au sommet", "descente plus courte que la montée", "descente plus longue que la montée", "portée proportionnelle à l’angle", "angle optimal le plus petit", "chute libre confondue avec chute verticale", "mouvement non plan"],
    gen(h) {
      const m1 = h.pick([50, 100, 200]), m2 = m1 * h.pick([5, 10]);
      const banque = [
        () => qcm(h, "Deux balles quittent le même point en même temps : l’une est lâchée, l’autre lancée à l’horizontale. Laquelle touche le sol la première ?", "les deux ensemble",
          [{ t: "la balle lâchée", fb: "Tu penses que la vitesse horizontale soutient la balle. Seul le poids agit : les deux chutes sont identiques.", erreur: "la vitesse horizontale soutient la balle" },
            { t: "la balle lancée", fb: "Tu penses que plus de vitesse fait tomber plus vite. Sa vitesse en plus est horizontale : elle ne change pas la chute.", erreur: "plus de vitesse, plus vite au sol" }], "la vitesse horizontale ne change pas la chute"),
        () => qcm(h, "On lâche une pierre du haut du mât d’un navire qui avance à vitesse constante. Elle touche le pont…", "au pied du mât",
          [{ t: "derrière le mât", fb: "Tu penses que la vitesse prise avec le navire s’use en tombant. À l’horizontale, aucune force : elle se conserve.", erreur: "l’élan du navire s’use en tombant" },
            { t: "devant le mât", fb: "Rien ne pousse la pierre vers l’avant : elle garde seulement la vitesse du navire, et suit le mât.", erreur: "la pierre est poussée vers l’avant" }], "la pierre et le mât"),
        () => qcm(h, `Deux balles, de $${m1}\\ \\mathrm{g}$ et $${m2}\\ \\mathrm{g}$, sont lancées de la même façon, en négligeant l’air. La plus lourde a…`, "la même trajectoire",
          [{ t: "une trajectoire plus courte", fb: "Tu penses qu’une masse plus grande ralentit. Le poids croît avec la masse comme l’inertie : $\\vec a=\\vec g$.", erreur: "la masse change la trajectoire" },
            { t: "une trajectoire plus longue", fb: "Tu penses que plus lourd va plus loin. La masse se simplifie dans $m\\,\\vec a=m\\,\\vec g$.", erreur: "la masse change la trajectoire" }], "la masse ne change pas la trajectoire"),
        () => qcm(h, "Au sommet de la trajectoire, la vitesse du projectile est…", "horizontale, non nulle",
          [{ t: "nulle", fb: "Tu penses que la balle s’arrête en haut. Seule $v_y$ s’annule : $v_x$ ne change jamais.", erreur: "vitesse nulle au sommet" },
            { t: "verticale, non nulle", fb: "Au sommet, la balle ne monte plus : la coordonnée verticale est nulle.", erreur: "vitesse verticale au sommet" }], "au sommet, seule v_y est nulle"),
        () => qcm(h, "Au sommet de la trajectoire, l’accélération du projectile est…", "égale à $\\vec g$",
          [{ t: "nulle", fb: "Tu penses que, $v_y$ s’annulant, l’accélération s’annule. $\\vec a=\\vec g$ à chaque instant.", erreur: "a⃗ nulle au sommet" },
            { t: "horizontale", fb: "Tu associes l’accélération à la vitesse, horizontale au sommet. $\\vec a=\\vec g$ est verticale partout.", erreur: "a⃗ dans le sens de la vitesse" }], "a⃗ = g⃗ en tout point"),
        () => qcm(h, "Le projectile retombe au niveau du départ. La descente dure…", "autant que la montée",
          [{ t: "moins que la montée", fb: "Tu penses que la balle retombe plus vite qu’elle ne monte. La trajectoire est symétrique.", erreur: "descente plus courte que la montée" },
            { t: "plus que la montée", fb: "Tu penses que la descente part d’une vitesse nulle et prend plus de temps. Elle regagne la vitesse verticale perdue en montant.", erreur: "descente plus longue que la montée" }], "la descente dure autant que la montée"),
        () => qcm(h, "À vitesse initiale fixée, on tire sous $30^\\circ$ puis sous $60^\\circ$. La portée sous $60^\\circ$ est…", "la même que sous $30^\\circ$",
          [{ t: "plus petite que sous $30^\\circ$", fb: "Tu penses qu’un tir plus tendu va toujours plus loin. La portée dépend de $\\sin 2\\alpha$, qui a la même valeur pour $30^\\circ$ et $60^\\circ$.", erreur: "angle optimal le plus petit" },
            { t: "le double de celle sous $30^\\circ$", fb: "Tu as doublé la portée avec l’angle. Elle dépend de $\\sin 2\\alpha$, qui a la même valeur pour $30^\\circ$ et $60^\\circ$.", erreur: "portée proportionnelle à l’angle" }], "α et 90° − α"),
        () => qcm(h, "Un projectile est « en chute libre » quand…", "seul son poids agit sur lui",
          [{ t: "il tombe verticalement", fb: "La chute libre n’impose pas une trajectoire verticale : un projectile lancé obliquement est en chute libre.", erreur: "chute libre confondue avec chute verticale" },
            { t: "sa vitesse est nulle au départ", fb: "Un projectile lancé avec une vitesse initiale est en chute libre tant qu’il n’est soumis qu’à son poids.", erreur: "chute libre confondue avec chute verticale" }], "la définition de la chute libre"),
        () => qcm(h, "Le vecteur vitesse initiale est dans le plan vertical $(O,\\vec i,\\vec j)$. Le mouvement du projectile…", "reste dans ce plan",
          [{ t: "sort de ce plan", fb: "Le poids $\\vec P=-m\\,g\\,\\vec j$ est dans ce plan : rien ne crée de vitesse hors de lui.", erreur: "mouvement non plan" },
            { t: "se fait sur une droite verticale", fb: "La vitesse initiale a une coordonnée horizontale : elle se conserve, le mouvement n’est pas vertical.", erreur: "mouvement pris pour vertical" }], "le mouvement est plan"),
      ];
      // la correction de chaque question, dans l'ordre de `banque`
      const explications = [
        "Les deux balles : à la verticale, elles partent sans vitesse et ont la même accélération $\\vec g$. La vitesse horizontale ne change pas la chute : elles touchent le sol ensemble.",
        "La pierre et le mât : à l’horizontale, aucune force n’agit sur la pierre. Elle garde la vitesse du navire et tombe au pied du mât.",
        "Les deux masses : $m\\,\\vec a=m\\,\\vec g$, donc $\\vec a=\\vec g$. La masse se simplifie : la trajectoire est la même.",
        "La vitesse au sommet : la balle ne monte plus, $v_y=0$. Mais $v_x=v_0\\cos\\alpha$ ne change jamais : la vitesse est horizontale, non nulle.",
        "L’accélération au sommet : le poids agit toujours, et $m\\,\\vec a=m\\,\\vec g$. Donc $\\vec a=\\vec g$, au sommet comme ailleurs.",
        "La montée et la descente : $v_y=v_0\\sin\\alpha-g\\,t$ s’annule au sommet, à $t_S=\\dfrac{v_0\\sin\\alpha}{g}$. Le retour au niveau du départ se fait à $2\\,t_S$ : la descente dure autant que la montée.",
        "Les deux angles : la portée vaut $\\dfrac{v_0^2\\sin 2\\alpha}{g}$. Or $\\sin(2\\times 30^\\circ)=\\sin 60^\\circ$ et $\\sin(2\\times 60^\\circ)=\\sin 120^\\circ=\\sin 60^\\circ$ : la portée est la même.",
        "La chute libre : c’est le mouvement d’un corps soumis à son seul poids. La direction et la valeur de la vitesse initiale n’y changent rien.",
        "Le plan du mouvement : la vitesse initiale et l’accélération $\\vec g$ sont dans le plan $(O,\\vec i,\\vec j)$. Rien ne fait sortir le projectile de ce plan : il y reste.",
      ];
      const ordre = h.melange(banque.map((_, i) => i)).slice(0, 4);
      const questions = ordre.map((i) => banque[i]());
      return {
        enonce: "<p>On néglige la résistance de l’air. Le référentiel terrestre est supposé galiléen ; $g=10\\ \\mathrm{m\\cdot s^{-2}}$.</p>",
        questions,
        correction: [
          { t: "Le poids est vertical : il ne change que la vitesse verticale. À l’horizontale, aucune force : la vitesse se conserve." },
          ...ordre.map((i, n) => ({ t: `${"abcd"[n]}) ${explications[i]}` })),
        ],
      };
    },
  },
];

/** le document de `tir-graphes` : v_x(t) et v_y(t), quadrillage de 0,2 s × 2 m·s⁻¹, nœuds lisibles */
function svgVxVy({ vx, vy0, t0 }) {
  const W = 470, tm = Math.max(1.2, Math.ceil((t0 + 0.2) / 0.2) * 0.2 + 0.2);
  const panneau = (y0, vmax, titre, ligne) => {
    const X0 = 56, X1 = 450, Y0 = y0 + 150, Y1 = y0 + 14;
    const X = (t) => X0 + (t / tm) * (X1 - X0), Y = (v) => Y0 - (v / vmax) * (Y0 - Y1);
    const ln = (x1, y1, x2, y2, o, w) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--color-text-secondary)" stroke-opacity="${o}" stroke-width="${w}"/>`;
    const f = (v, d) => Number(v.toFixed(d)).toString().replace(".", ",");
    let g = "";
    for (let i = 1; i <= Math.round(tm / 0.2); i++) g += ln(X(i * 0.2), Y1, X(i * 0.2), Y0, 0.2, 1);
    for (let j = 1; j <= vmax / 2; j++) g += ln(X0, Y(j * 2), X1, Y(j * 2), 0.2, 1);
    let tk = "";
    for (let i = 0; i <= Math.round(tm / 0.2); i += 2) tk += `${ln(X(i * 0.2), Y0, X(i * 0.2), Y0 + 5, 1, 1)}<text x="${X(i * 0.2).toFixed(1)}" y="${Y0 + 20}" text-anchor="middle" font-size="16" fill="var(--color-text-secondary)">${f(i * 0.2, 1)}</text>`;
    for (let j = 0; j <= vmax / 2; j += 2) tk += `${ln(X0 - 5, Y(j * 2), X0, Y(j * 2), 1, 1)}<text x="${X0 - 8}" y="${(Y(j * 2) + 5).toFixed(1)}" text-anchor="end" font-size="16" fill="var(--color-text-secondary)">${f(j * 2, 0)}</text>`;
    return `${g}<line x1="${X0}" y1="${Y0}" x2="${X1 + 8}" y2="${Y0}" stroke="var(--color-text-secondary)" stroke-width="1.5"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 8}" stroke="var(--color-text-secondary)" stroke-width="1.5"/>${tk}
    <text x="${X1 + 6}" y="${Y0 + 38}" text-anchor="end" font-size="16" fill="var(--color-text-primary)"><tspan font-style="italic">t</tspan> (s)</text>
    <text x="${X0 + 6}" y="${Y1 - 2}" font-size="16" fill="var(--color-text-primary)">${titre}</text>
    ${ligne(X, Y)}`;
  };
  const vm1 = Math.ceil((vx + 1) / 2) * 2, vm2 = Math.ceil((vy0 + 1) / 2) * 2;
  const l1 = (X, Y) => `<line x1="${X(0).toFixed(1)}" y1="${Y(vx).toFixed(1)}" x2="${X(tm).toFixed(1)}" y2="${Y(vx).toFixed(1)}" stroke="var(--color-text-primary)" stroke-width="2.4"/>`;
  const l2 = (X, Y) => `<line x1="${X(0).toFixed(1)}" y1="${Y(vy0).toFixed(1)}" x2="${X(t0).toFixed(1)}" y2="${Y(0).toFixed(1)}" stroke="var(--color-text-primary)" stroke-width="2.4"/>`;
  const sy = (y) => y;
  void sy;
  return `<svg viewBox="0 0 ${W} 390" width="100%" role="img" aria-label="Deux graphes : la coordonnée v_x de la vitesse en fonction du temps, puis la coordonnée v_y" style="max-width:${W}px;display:block;margin:8px 0">
    ${panneau(0, vm1, `<tspan font-style="italic">v</tspan><tspan font-style="italic" font-size="11" dy="3">x</tspan><tspan dy="-3"> (m·s⁻¹)</tspan>`, l1)}
    ${panneau(196, vm2, `<tspan font-style="italic">v</tspan><tspan font-style="italic" font-size="11" dy="3">y</tspan><tspan dy="-3"> (m·s⁻¹)</tspan>`, l2)}
  </svg>`;
}
