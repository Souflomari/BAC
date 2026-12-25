// @ts-nocheck
/**
 * Les 8 gabarits de « La chute verticale » (plan : docs/refonte/specs/chute-verticale.md §7). Chaque réponse est calculée ;
 * g = 10 m·s⁻². Tolérance : 2 % pour un calcul, 12 % pour une lecture. Les tirages évitent les valeurs des sujets cités
 * dans la leçon (PC 2022 N : τ = 0,10 s, ρ = 7800 ; PC 2024 N : m = 5,0 g).
 */
import { frTex } from "./nombre.js";

const G = 10;
const TOL = { rel: 0.02 }, LU = { rel: 0.12 };
const nb = (x, d = 3) => frTex(Number(x.toFixed(d)), Math.min(d, (String(Number(x.toFixed(d))).split(".")[1] || "").length));
const UV = "\\mathrm{m\\cdot s^{-1}}", UA = "\\mathrm{m\\cdot s^{-2}}";
const SM = ["pc-pc", "pc-sm"];
const cap = (...r) => r.flatMap((x) => SM.map((f) => `${f} 1.4.2.${x}`));
const svt = (...r) => r.map((x) => `pc-svt 1.4.2.${x}`);

function pieges(rep, tol, liste) {
  const seuil = Math.abs(rep) * tol.rel;
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v) || Math.abs(p.v - rep) <= Math.max(2 * seuil, 1e-9)) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= Math.max(seuil, 1e-9))) continue;
    garde.push(p);
  }
  return garde;
}
const nombre = (q, reponse, tol, unite, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, unite, indice, pieges: pieges(reponse, tol, pg), sujet });
const qcm = (h, q, ok, faux, sujet) => ({ type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map(([t, fb, erreur]) => ({ t, fb, erreur }))]) });
const p = (v, fb, erreur) => ({ v, fb, erreur });

/** Figure : une courbe sur un quadrillage (les textes en variables de couleur du site) */
function figure({ xmax, xs, ymax, ys, xl, yl, fn, palier, tangente, aria, lx = 2 }) {
  const X0 = 62, X1 = 440, Y0 = 232, Y1 = 30;
  const X = (t) => X0 + (t / xmax) * (X1 - X0), Y = (v) => Y0 - (v / ymax) * (Y0 - Y1);
  const ln = (a, b, c, d, o, w, dash = "") => `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${d.toFixed(1)}" stroke="var(--color-text-secondary)" stroke-opacity="${o}" stroke-width="${w}" ${dash}/>`;
  const f = (v) => String(Number(v.toFixed(3))).replace(".", ",");
  let g = "", t = "";
  const nx = Math.round(xmax / xs), ny = Math.round(ymax / ys);
  for (let i = 1; i <= nx; i++) { g += ln(X(i * xs), Y1, X(i * xs), Y0, 0.3, 1); if (i % lx === 0) t += `<text x="${X(i * xs).toFixed(1)}" y="${Y0 + 22}" text-anchor="middle" font-size="17" fill="var(--color-text-secondary)">${f(i * xs)}</text>`; }
  for (let j = 1; j <= ny; j++) { g += ln(X0, Y(j * ys), X1, Y(j * ys), 0.3, 1); t += `<text x="${X0 - 9}" y="${(Y(j * ys) + 6).toFixed(1)}" text-anchor="end" font-size="17" fill="var(--color-text-secondary)">${f(j * ys)}</text>`; }
  let d = "";
  for (let i = 0; i <= 120; i++) { const x = (xmax * i) / 120; d += `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(Math.min(ymax, fn(x))).toFixed(1)}`; }
  const extra = (palier != null ? ln(X0, Y(palier), X1, Y(palier), 1, 1.5, 'stroke-dasharray="7 6"') : "") +
    (tangente ? `<line x1="${X0}" y1="${Y0}" x2="${X(tangente[0]).toFixed(1)}" y2="${Y(tangente[1]).toFixed(1)}" stroke="var(--color-signal)" stroke-width="1.8"/>` : "");
  return `<svg viewBox="0 0 470 290" width="100%" role="img" aria-label="${aria}" style="max-width:470px;display:block;margin:8px 0">
    ${g}<line x1="${X0}" y1="${Y0}" x2="${X1 + 10}" y2="${Y0}" stroke="var(--color-text-primary)" stroke-width="1.5"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 8}" stroke="var(--color-text-primary)" stroke-width="1.5"/>${t}
    <text x="${X1}" y="${Y0 + 46}" text-anchor="end" font-size="18" fill="var(--color-text-primary)">${xl}</text><text x="${X0 - 40}" y="${Y1 - 14}" font-size="18" fill="var(--color-text-primary)">${yl}</text>
    ${extra}<path d="${d}" fill="none" stroke="var(--color-text-primary)" stroke-width="2.4"/></svg>`;
}

const lire = (h) => {
  const tau = h.pick([0.2, 0.3, 0.4]), vl = h.pick([1, 1.5, 2, 2.5, 3]);
  return { tau, vl, a0: vl / tau };
};

export const EXERCICES = [
  {
    id: "cv-libre", titre: "Lancer ou lâcher, sans air", niveau: 1,
    capacites: [...cap(6, 7), ...svt(2, 3)],
    erreurs: ["signe et axe", "vitesse nulle au sommet, accélération nulle", "½ oublié", "date prise pour une hauteur"],
    gen(h) {
      const v0 = h.pick([4, 6, 9, 10, 14, 15, 18, 20]), haut = h.pick([true, false]);
      const t = v0 / G, H = (v0 * v0) / (2 * G), s = haut ? "haut" : "bas";
      return {
        enonce: `Une balle est lancée verticalement vers le haut, à $t = 0$, depuis le sol, avec $v_0 = ${nb(v0, 1)}\\ ${UV}$. On néglige l’air ; $g = ${G}\\ ${UA}$. L’axe $(Oz)$ est orienté vers le ${s}, son origine au point de départ.`,
        questions: [
          qcm(h, "L’équation de la vitesse est :", haut ? `$v_z = -${G}\\,t + ${nb(v0, 1)}$` : `$v_z = ${G}\\,t - ${nb(v0, 1)}$`, [
            [haut ? `$v_z = ${G}\\,t + ${nb(v0, 1)}$` : `$v_z = -${G}\\,t - ${nb(v0, 1)}$`, "Le signe de l’accélération suit l’axe : le poids est dirigé vers le bas.", "signe et axe"],
            [haut ? `$v_z = ${G}\\,t - ${nb(v0, 1)}$` : `$v_z = -${G}\\,t + ${nb(v0, 1)}$`, "La balle part vers le haut : compare ce sens à celui de l’axe.", "signe et axe"],
          ], "les signes de v_z"),
          nombre("À quelle date la balle est-elle au sommet ?", t, TOL, "s", "Au sommet, la vitesse est nulle.", [p(2 * t, "C’est la date du retour au sol.", "date prise pour une hauteur"), p(H, "C’est une hauteur, en mètres.", "date prise pour une hauteur")], "la date du sommet"),
          nombre("Quelle hauteur maximale atteint-elle ?", H, TOL, "m", "Remplace la date du sommet dans $z(t)$.", [p(2 * H, "Il manque le $\\tfrac12$ devant $g t^2$.", "½ oublié"), p(t, "C’est la date du sommet, pas la hauteur.", "date prise pour une hauteur")], "la hauteur du sommet"),
          qcm(h, "Au sommet, l’accélération de la balle :", "vaut $g$, dirigée vers le bas", [
            ["est nulle", "Seul le poids agit, au sommet comme ailleurs : $a = g$.", "vitesse nulle au sommet, accélération nulle"],
            ["vaut $g$, dirigée vers le haut", "Le poids est dirigé vers le bas.", "signe et axe"],
          ], "l’accélération au sommet"),
        ],
        correction: [
          { tex: haut ? "a_z = -g" : "a_z = g", r: "La deuxième loi, projetée sur l’axe choisi." },
          { tex: haut ? `v_z = -${G}t + ${nb(v0, 1)}` : `v_z = ${G}t - ${nb(v0, 1)}`, r: "La vitesse initiale garde son signe sur l’axe." },
          { tex: `t_s = ${nb(t, 2)}\\ \\mathrm{s}\\qquad H = \\dfrac{v_0^2}{2g} = ${nb(H, 2)}\\ \\mathrm{m}`, r: "Au sommet, la vitesse est nulle." },
        ],
      };
    },
  },
  {
    id: "cv-diagramme", titre: "Lire un diagramme des vitesses", niveau: 2,
    capacites: [...cap(5, 7, 8), ...svt(1, 3, 4)],
    erreurs: ["toute droite est une chute libre", "pente mal calculée"],
    gen(h) {
      const libre = h.pick([true, false]), a = libre ? G : h.pick([4, 6]), T = 2, v0 = 0;
      const v = (t) => v0 + a * t;
      return {
        enonce: `${h.pick(["Une bille", "Un caillou", "Un parachutiste", "Un colis"])} tombe verticalement. La courbe donne la valeur de sa vitesse en fonction du temps. On prend $g = 10\\ \\mathrm{m\\cdot s^{-2}}$.`,
        figure: figure({ xmax: T, xs: 0.25, ymax: 20, ys: 4, xl: "t (s)", yl: "v (m·s⁻¹)", fn: v, aria: "droite de la vitesse en fonction du temps", lx: 2 }),
        questions: [
          nombre("Quelle est la valeur de son accélération ?", a, LU, "m·s⁻²", "Deux points éloignés de la droite, et un quotient.", [p(v(2), "C’est la vitesse à la date 2 s, pas la pente.", "pente mal calculée"), p(1 / a, "Tu as inversé : $\\Delta v / \\Delta t$.", "pente mal calculée")], "la pente de v(t)"),
          qcm(h, "Ce mouvement est-il une chute libre ?", libre ? "oui : la pente vaut $g$" : "non : la pente est différente de $g$", [
            [libre ? "non : la vitesse augmente" : "oui : la courbe est une droite", "Une droite dit que l’accélération est constante, pas qu’elle vaut $g$.", "toute droite est une chute libre"],
            [libre ? "non : la droite passe par l’origine" : "oui : la vitesse augmente", "Ce qui compte est la valeur de la pente, à comparer à $g$.", "toute droite est une chute libre"],
          ], "ce qui prouve la chute libre"),
        ],
        correction: [{ tex: `a = \\dfrac{\\Delta v}{\\Delta t} = ${a}\\ ${UA}`, r: "La pente de la droite." }, { t: libre ? "La pente vaut $g$ : seul le poids agit." : "La pente est plus petite que $g$ : d’autres forces agissent." }],
      };
    },
  },
  {
    id: "cv-lire-tau", titre: "Vitesse limite et temps caractéristique", niveau: 2,
    capacites: cap(2),
    erreurs: ["v_ℓ et τ confondus", "τ lu à 5τ", "grammes non convertis"],
    gen(h) {
      const { tau, vl, a0 } = lire(h), m = h.pick([20, 30, 40, 60]), T = 8 * tau;
      return {
        enonce: `Une bille de masse $m = ${m}\\ \\mathrm{g}$ tombe sans vitesse initiale dans un liquide ; on néglige la poussée d’Archimède. La courbe donne $v(t)$ avec son palier et sa tangente à l’origine.`,
        figure: figure({ xmax: T, xs: tau / 2, ymax: vl * 1.25, ys: vl / 4, xl: "t (s)", yl: "v (m·s⁻¹)", fn: (t) => vl * (1 - Math.exp(-t / tau)), palier: vl, tangente: [tau * 1.25, vl * 1.25], aria: "courbe de la vitesse qui monte puis se couche", lx: 4 }),
        questions: [
          nombre("Vitesse limite $v_\\ell$ ?", vl, LU, "m·s⁻¹", "La hauteur du palier.", [p(vl * (1 - Math.exp(-1)), "Lis le palier, pas la vitesse à la date $\\tau$.", "v_ℓ et τ confondus")], "lire v_ℓ"),
          nombre("Temps caractéristique $\\tau$ ?", tau, LU, "s", "La date où la tangente coupe le palier.", [p(5 * tau, "C’est la date de la fin du régime initial.", "τ lu à 5τ"), p(vl, "C’est une vitesse.", "v_ℓ et τ confondus")], "lire τ"),
          nombre("Coefficient de frottement $k$, avec $f = k\\,v$ ?", m / 1000 / tau, { rel: 0.15 }, "kg·s⁻¹", "$\\tau = m/k$.", [p(m / tau, "Les grammes sont restés.", "grammes non convertis"), p((m / 1000) * tau, "Isole $k$ : $k = m/\\tau$.", "v_ℓ et τ confondus")], "k = m/τ"),
        ],
        correction: [{ tex: `v_\\ell = ${nb(vl, 2)}\\ ${UV}\\qquad \\tau = ${nb(tau, 2)}\\ \\mathrm{s}`, r: "Palier, puis tangente à l’origine." }, { tex: `k = \\dfrac{m}{\\tau} = ${nb(m / 1000 / tau, 3)}\\ \\mathrm{kg\\cdot s^{-1}}`, r: "La masse en kilogrammes." }],
      };
    },
  },
  {
    id: "cv-ed", titre: "Établir l’équation différentielle", niveau: 2,
    capacites: [...cap(3, 6), ...svt(2)],
    erreurs: ["signe et axe", "m non simplifiée", "Archimède mal placée"],
    gen(h) {
      const cas = h.pick(["libre", "kv", "archi"]), bas = cas === "libre" ? h.pick([true, false]) : true;
      const txt = cas === "libre" ? `une balle lancée verticalement, sans air. L’axe est orienté vers le ${bas ? "bas" : "haut"}` : cas === "kv" ? "une bille qui tombe dans un fluide, frottement $\\vec f = -k\\vec v$, poussée d’Archimède négligée. L’axe est orienté vers le bas" : "une bille qui tombe dans un liquide, frottement $\\vec f = -k\\vec v$ et poussée d’Archimède $F_A = \\rho_\\ell V g$, avec $m = \\rho_s V$. L’axe est orienté vers le bas";
      const ok = cas === "libre" ? `$\\dfrac{dv_z}{dt} = ${bas ? "" : "-"}g$` : cas === "kv" ? "$\\dfrac{dv}{dt} + \\dfrac{k}{m}v = g$" : "$\\dfrac{dv}{dt} + \\dfrac{k}{m}v = g\\left(1 - \\dfrac{\\rho_\\ell}{\\rho_s}\\right)$";
      const faux = cas === "libre"
        ? [[`$\\dfrac{dv_z}{dt} = ${bas ? "-" : ""}g$`, "Le signe suit le sens de l’axe.", "signe et axe"], [`$\\dfrac{dv_z}{dt} = ${bas ? "" : "-"}mg$`, "La masse se simplifie.", "m non simplifiée"]]
        : cas === "kv"
          ? [["$\\dfrac{dv}{dt} - \\dfrac{k}{m}v = g$", "Le frottement s’oppose au mouvement.", "signe et axe"], ["$\\dfrac{dv}{dt} + \\dfrac{k}{m}v = mg$", "On a divisé par $m$.", "m non simplifiée"]]
          : [["$\\dfrac{dv}{dt} + \\dfrac{k}{m}v = g\\left(1 + \\dfrac{\\rho_\\ell}{\\rho_s}\\right)$", "La poussée est dirigée vers le haut.", "signe et axe"], ["$\\dfrac{dv}{dt} + \\dfrac{k + \\rho_\\ell V g}{m}v = g$", "La poussée ne dépend pas de la vitesse.", "Archimède mal placée"]];
      return {
        enonce: `On étudie ${txt}. Référentiel terrestre supposé galiléen.`,
        questions: [
          qcm(h, "La deuxième loi de Newton conduit à :", ok, faux, "établir l’équation différentielle"),
          qcm(h, "Le bilan des forces comprend :", cas === "libre" ? "le poids seul" : cas === "kv" ? "le poids et le frottement" : "le poids, le frottement et la poussée d’Archimède", cas === "libre"
            ? [["le poids et la force du lancer", "La main ne touche plus la balle.", "signe et axe"], ["aucune force au sommet", "Le poids agit toujours.", "signe et axe"]]
            : [["le poids seul", "Le fluide exerce aussi une force.", "Archimède mal placée"], ["le poids, la force de frottement et la force de la chute", "Il n’y a pas de force « de la chute ».", "m non simplifiée"]], "le bilan des forces"),
        ],
        correction: [{ t: "Système, référentiel galiléen, bilan des forces, $\\sum\\vec F = m\\vec a$, projection sur l’axe." }, { t: `On obtient ${ok}.` }],
      };
    },
  },
  {
    id: "cv-archimede", titre: "Avec la poussée d’Archimède", niveau: 3,
    capacites: cap(2, 3),
    erreurs: ["Archimède mal placée", "grammes non convertis", "a₀ = g"],
    gen(h) {
      const tau = h.pick([0.2, 0.3, 0.4]), a0 = h.pick([5, 6, 7, 8, 8.5]), m = h.pick([8, 12, 20, 25]), rho = h.pick([2700, 3600, 8900]);
      const vl = a0 * tau, k = m / 1000 / tau, rl = rho * (1 - a0 / G);
      return {
        enonce: `Une bille de masse $m = ${m}\\ \\mathrm{g}$ et de masse volumique $\\rho_s = ${nb(rho / 1000, 2)} \\times 10^3\\ \\mathrm{kg\\cdot m^{-3}}$ est lâchée sans vitesse dans un liquide. On a relevé sa vitesse limite $v_\\ell = ${nb(vl, 3)}\\ ${UV}$ et son temps caractéristique $\\tau = ${nb(tau, 2)}\\ \\mathrm{s}$. $g = 10\\ \\mathrm{m\\cdot s^{-2}}$.`,
        questions: [
          nombre("Accélération initiale $a_0$ ?", a0, TOL, "m·s⁻²", "La tangente à l’origine a pour pente $v_\\ell/\\tau$.", [p(G, "Ce serait sans poussée d’Archimède.", "a₀ = g"), p(vl * tau, "Une pente est un quotient.", "Archimède mal placée")], "a₀ = v_ℓ/τ"),
          nombre("Coefficient de frottement $k$ ($f = kv$) ?", k, TOL, "kg·s⁻¹", "$\\tau = m/k$.", [p(m / tau, "Les grammes sont restés.", "grammes non convertis")], "k = m/τ"),
          nombre("Masse volumique du liquide ?", rl, TOL, "kg·m⁻³", "$a_0 = g(1 - \\rho_\\ell/\\rho_s)$.", [p((rho * a0) / G, "Le « 1 − » a disparu.", "Archimède mal placée"), p((rho * G) / a0, "Le rapport est inversé.", "Archimède mal placée")], "ρ_ℓ avec a₀"),
        ],
        correction: [{ tex: `a_0 = \\dfrac{v_\\ell}{\\tau} = ${nb(a0, 2)}\\ ${UA}`, r: "La pente à l’origine." }, { tex: `k = \\dfrac{m}{\\tau} = ${nb(k, 4)}\\ \\mathrm{kg\\cdot s^{-1}}`, r: "$\\tau = m/k$." }, { tex: `\\rho_\\ell = \\rho_s\\left(1 - \\dfrac{a_0}{g}\\right) = ${nb(rl, 0)}\\ \\mathrm{kg\\cdot m^{-3}}`, r: "De $a_0 = g(1 - \\rho_\\ell/\\rho_s)$." }],
      };
    },
  },
  {
    id: "cv-euler", titre: "La méthode d’Euler", niveau: 1,
    capacites: cap(4),
    erreurs: ["Δt oublié", "a non recalculée", "terme constant oublié", "signe et axe"],
    gen(h) {
      const A = h.pick([3, 4, 6, 8, 9]), B = h.pick([2, 3, 4, 5]), dt = h.pick([0.02, 0.04, 0.05]), v = h.pick([0.2, 0.3, 0.4, 0.5]) * (A / B);
      const vi = Number(v.toFixed(3)), a1 = A - B * vi, v2 = vi + a1 * dt, ai = h.pick([2, 3, 4]), vr = (-ai - G) / B;
      const envers = h.pick([true, false]);
      if (envers) {
        const tau = h.pick([0.5, 0.6, 0.8]), vav = -(ai + G) * tau;
        return {
          enonce: `Une balle descend avec frottement ; axe $(Oz)$ vers le haut ; $\\dfrac{dv_z}{dt} = -g - \\dfrac{v_z}{\\tau}$ avec $\\tau = ${nb(tau, 2)}\\ \\mathrm{s}$ et $g = 10\\ ${UA}$. À l’instant $t_{i-1}$, l’accélération vaut $a_{i-1} = ${ai}\\ ${UA}$. Le pas de calcul est $\\Delta t = ${nb(dt, 3)}\\ \\mathrm{s}$.`,
          questions: [
            nombre("Vitesse $v_z(t_{i-1})$ ?", vav, TOL, "m·s⁻¹", "Remplace $dv_z/dt$ par $a_{i-1}$, puis isole $v_z$.", [p(-ai * tau, "Le terme en $g$ est resté de côté.", "terme constant oublié"), p(-vav, "La balle descend et l’axe est vers le haut.", "signe et axe")], "Euler à l’envers"),
            nombre("Vitesse $v_z(t_i)$ ?", vav + ai * dt, TOL, "m·s⁻¹", "$v_i = v_{i-1} + a_{i-1}\\,\\Delta t$.", [p(vav + ai, "Il manque $\\Delta t$.", "Δt oublié"), p(ai * dt, "C’est la vitesse gagnée : ajoute-la.", "a non recalculée")], "un pas d’Euler"),
          ],
          correction: [{ tex: `v_{i-1} = -(a_{i-1} + g)\\,\\tau = ${nb(vav, 2)}\\ ${UV}`, r: "L’équation à la date $t_{i-1}$." }, { tex: `v_i = v_{i-1} + a_{i-1}\\,\\Delta t = ${nb(vav + ai * dt, 3)}\\ ${UV}`, r: "Un pas d’Euler." }],
        };
      }
      return {
        enonce: `La vitesse d’une bille obéit à $\\dfrac{dv}{dt} = ${A} - ${B}\\,v$. On applique la méthode d’Euler avec $\\Delta t = ${nb(dt, 3)}\\ \\mathrm{s}$. À l’instant $t_1$, $v_1 = ${nb(vi, 3)}\\ ${UV}$.`,
        questions: [
          nombre("Accélération $a_1$ ?", a1, TOL, "m·s⁻²", "Remplace $v$ par $v_1$ dans l’équation.", [p(A, "C’est la valeur à $v = 0$.", "a non recalculée"), p(B * vi, "Il manque le terme constant.", "terme constant oublié")], "calculer a"),
          nombre("Vitesse $v_2$ ?", v2, TOL, "m·s⁻¹", "$v_2 = v_1 + a_1\\,\\Delta t$.", [p(vi + a1, "Il manque $\\Delta t$.", "Δt oublié"), p(vi + A * dt, "$a$ se recalcule avec $v_1$.", "a non recalculée"), p(a1 * dt, "C’est la vitesse gagnée.", "Δt oublié")], "calculer v"),
        ],
        correction: [{ tex: `a_1 = ${A} - ${B} \\times ${nb(vi, 3)} = ${nb(a1, 3)}\\ ${UA}`, r: "L’équation donne $a$." }, { tex: `v_2 = v_1 + a_1\\,\\Delta t = ${nb(v2, 3)}\\ ${UV}`, r: "Un pas d’Euler." }],
      };
    },
  },
  {
    id: "cv-v2", titre: "Frottement en v²", niveau: 2,
    capacites: cap(3, 1),
    erreurs: ["v² traité comme v", "racine oubliée", "effet de la masse mal compris"],
    gen(h) {
      const m = h.pick([50, 80, 200, 500]), vl = h.pick([2, 3, 4, 5]), k = (m / 1000) * G / (vl * vl), f = h.pick([4, 9]);
      return {
        enonce: `Une bille de masse $m = ${m}\\ \\mathrm{g}$ tombe dans un fluide ; frottement $f = k v^2$, poussée d’Archimède négligée, $g = 10\\ ${UA}$. Sa vitesse limite vaut $${nb(vl, 1)}\\ ${UV}$.`,
        questions: [
          nombre("Coefficient $k$ ?", k, TOL, "kg·m⁻¹", "À la vitesse limite, $mg = kv_\\ell^2$.", [p(((m / 1000) * G) / vl, "C’est le modèle $kv$.", "v² traité comme v"), p((m * G) / (vl * vl), "Les grammes sont restés.", "v² traité comme v")], "k avec v²"),
          nombre(`La masse est multipliée par ${f}, même $k$. Nouvelle vitesse limite ?`, vl * Math.sqrt(f), TOL, "m·s⁻¹", "$v_\\ell = \\sqrt{mg/k}$.", [p(vl * f, "La racine agit aussi sur le facteur.", "racine oubliée"), p(vl, "La masse compte avec frottement.", "effet de la masse mal compris")], "v_ℓ et la masse"),
        ],
        correction: [{ tex: `k = \\dfrac{mg}{v_\\ell^2} = ${nb(k, 4)}\\ \\mathrm{kg\\cdot m^{-1}}`, r: "Le frottement égale le poids." }, { tex: `v_\\ell' = \\sqrt{${f}}\\;v_\\ell = ${nb(vl * Math.sqrt(f), 2)}\\ ${UV}`, r: "$v_\\ell$ est proportionnelle à $\\sqrt m$." }],
      };
    },
  },
  {
    id: "cv-idees", titre: "Les idées à ne pas confondre", niveau: 1,
    capacites: [...cap(5, 1, 2, 4), ...svt(1)],
    erreurs: ["la masse change la chute libre", "la masse ne compte jamais", "frottement qui disparaît à v_ℓ", "Euler donne la valeur exacte"],
    gen(h) {
      const banque = [
        qcm(h, "Sans air, on lâche ensemble une bille de 10 g et une de 100 g.", "les deux touchent le sol ensemble", [["la lourde touche le sol la première", "Sans air, l’accélération vaut $g$ pour toutes.", "la masse change la chute libre"], ["la légère touche le sol la première", "Sans air, la masse ne change rien.", "la masse change la chute libre"]], "la chute libre et la masse"),
        qcm(h, "Deux billes de même taille dans un même liquide : la plus lourde a une vitesse limite…", "plus grande que celle de la légère", [["égale à celle de la légère, comme sans air", "Avec frottement, la masse compte.", "la masse ne compte jamais"], ["plus petite que celle de la bille légère", "$v_\\ell = mg/k$ croît avec $m$.", "la masse ne compte jamais"]], "la masse avec frottement"),
        qcm(h, "Quand la bille a sa vitesse limite, le frottement :", "compense le reste des forces", [["a disparu, car la vitesse ne change plus", "La bille va vite : le frottement est grand.", "frottement qui disparaît à v_ℓ"], ["est devenu plus grand que le poids", "La vitesse est constante : la somme des forces est nulle.", "frottement qui disparaît à v_ℓ"]], "les forces à v_ℓ"),
        qcm(h, "Avec un pas $\\Delta t$ plus petit, la méthode d’Euler donne une valeur…", "plus proche mais encore approchée", [["exacte à toutes les dates du calcul", "Elle reste une approximation.", "Euler donne la valeur exacte"], ["identique à celle du pas plus grand", "Le pas compte.", "Euler donne la valeur exacte"]], "la précision d’Euler"),
      ];
      return { enonce: "Réponds sans calcul.", questions: h.melange(banque).slice(0, 3), correction: [{ t: "Sans air : $a = g$ pour tous. Avec frottement : la vitesse limite dépend de la masse, le frottement y équilibre le poids." }] };
    },
  },
];
