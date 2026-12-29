// @ts-nocheck
/**
 * Exercices générés de la leçon « Contrôler l'évolution d'un système » (`controle-evolution`).
 * Format : voir `modele.js`. Chaque réponse est calculée ici. Plan : docs/refonte/specs/controle-evolution.md §7.
 * Tolérance 2 % sur un calcul, 12 % sur une lecture ; un leurre à moins de 2 % de la réponse est rejeté.
 */
import { frTex, fr } from "./nombre.js";

/* mêmes rangs dans les trois filières ; la SVT a son préfixe */
const CAP = (...n) => n.flatMap((k) => [`pc-pc 2.4.2.${k}`, `pc-sm 2.4.2.${k}`, `pc-svt 2.4.9.${k}`]);
/* le corps gras n'est pas dans le cadre SVT */
const CAP_PC = (...n) => n.flatMap((k) => [`pc-pc 2.4.2.${k}`, `pc-sm 2.4.2.${k}`]);

const PREF = { 1: "méthan", 2: "éthan", 3: "propan", 4: "butan", 6: "hexan", 8: "octan" };
const CO = { 1: "H–CO", 2: "CH₃–CO", 3: "CH₃–CH₂–CO", 4: "CH₃–CH₂–CH₂–CO" };
const OC = { 2: "CO–CH₃", 3: "CO–CH₂–CH₃", 4: "CO–CH₂–CH₂–CH₃" };
const ALC = { 1: ["méthanol", "méthyle", "CH₃"], 2: ["éthanol", "éthyle", "CH₂–CH₃"], 3: ["propan-1-ol", "propyle", "CH₂–CH₂–CH₃"] };
const ALCF = { 1: "CH₃–OH", 2: "CH₃–CH₂–OH", 3: "CH₃–CH₂–CH₂–OH" };
const ALCO = { 1: "CH₃–O⁻", 2: "CH₃–CH₂–O⁻", 3: "CH₃–CH₂–CH₂–O⁻" };
const voyelle = (s) => /^[aeéèio]/.test(s);
const de = (s) => (voyelle(s) ? `d’${s}` : `de ${s}`);
const le = (s) => (voyelle(s) ? `l’${s}` : `le ${s}`);
const esterF = (i, j) => `${CO[i]}–O–${ALC[j][2]}`;
const opt = (h, bonne, autres) => h.melange([{ t: bonne.t, ok: true, fb: bonne.fb }, ...autres]);
const T2 = { rel: 0.02 }, TL = { rel: 0.12 };
const tex = (x, d = 2) => frTex(x, d);
/** des pièges distincts de la réponse et entre eux */
function pieges(rep, tol, liste) {
  const seuil = Math.abs(rep) * tol.rel, garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v) || Math.abs(p.v - rep) <= Math.max((tol.rel > 0.05 ? 2 : 1.05) * seuil, 0.021 * Math.abs(rep))) continue;
    if (garde.some((q) => q.v === p.v || (q.fb !== p.fb && Math.abs(q.v - p.v) <= 0.02 * Math.abs(q.v)))) continue;
    garde.push(p);
  }
  return garde;
}

/** un leurre et sa valeur arrondie au centième, comme l'élève la tape */
const arrondis = (v, fb, erreur) => [{ v, fb, erreur }, { v: Number(v.toFixed(2)), fb, erreur }];

/** deux courbes x(t) sur le même quadrillage : [nom, fonction, date de l'étiquette, place de l'étiquette] */
function figure(courbes, tmax, u, nb) {
  const W = 520, H = 330, x0 = 58, y0 = 276, ymax = nb * u;
  const X = (t) => x0 + (t / tmax) * (W - x0 - 20), Y = (n) => y0 - (n / ymax) * (y0 - 34);
  let g = "";
  for (let t = 0; t <= tmax; t += 2) g += `<path d="M${X(t).toFixed(1)} ${y0}V34" stroke="currentColor" stroke-opacity="${t % 10 ? 0.12 : 0.35}" fill="none"/>`;
  for (let i = 0; i <= 4 * nb; i++) g += `<path d="M${x0} ${Y((u * i) / 4).toFixed(1)}H${W - 20}" stroke="currentColor" stroke-opacity="${i % 4 ? 0.12 : 0.35}" fill="none"/>`;
  for (let t = 0; t <= tmax; t += 10) g += `<text x="${X(t).toFixed(1)}" y="${y0 + 22}" font-size="17" text-anchor="middle" fill="currentColor">${fr(t, 0)}</text>`;
  for (let i = 1; i <= nb; i++) g += `<text x="${x0 - 6}" y="${(Y(u * i) + 6).toFixed(1)}" font-size="17" text-anchor="end" fill="currentColor">${fr(u * i, 1)}</text>`;
  for (const [nom, f, tn, dy] of courbes) {
    let d = "";
    for (let i = 0; i <= 200; i++) { const t = tmax * (i / 200) ** 2; d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(f(t)).toFixed(1); }
    g += `<path d="${d}" stroke="currentColor" stroke-width="3.5" fill="none"/><text x="${X(tn).toFixed(1)}" y="${(Y(f(tn)) + dy).toFixed(1)}" font-size="20" font-weight="700" text-anchor="middle" fill="currentColor">${nom}</text>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Avancement au cours du temps, deux courbes A et B" style="max-width:100%;height:auto"><path d="M${x0} 34V${y0}H${W - 20}" stroke="currentColor" stroke-width="2" fill="none"/>${g}<text x="8" y="20" font-size="17" fill="currentColor">x (mol)</text><text x="${W - 20}" y="${y0 + 46}" font-size="17" text-anchor="end" fill="currentColor">t (min)</text></svg>`;
}
const expo = (xf, T) => (t) => xf * (1 - Math.exp(-t / T));

/* un nombre ne se sépare pas de son unité en fin de ligne */
const UN = (t) => (typeof t === "string" ? t.replace(/(\d) (mol|min|g|mL|°C|%)(?![a-zà-ÿ])/g, "$1\u00a0$2").replace(/ (g·mol)/g, "\u00a0$1") : t);

const GABARITS = [
  {
    id: "ctl-anhydride",
    titre: "Un anhydride et un alcool",
    niveau: 2,
    capacites: CAP(4, 5),
    erreurs: ["eau écrite dans les produits", "deux esters pour un alcool", "le carbone du CO oublié", "les deux moitiés comptées ensemble", "réaction crue limitée", "rapide confondu avec totale"],
    gen(h) {
      const i = h.int(2, 4), j = h.int(1, 3), e = esterF(i, j);
      return {
        enonce: `On fait réagir l’anhydride <b>${CO[i]}–O–${OC[i]}</b> avec ${le(ALC[j][0])}, <b>${ALCF[j]}</b>.`,
        questions: [
          { type: "qcm", q: "Quels sont les produits ?", options: opt(h, { t: `${e} + ${CO[i]}–OH` }, [
            { t: `${e} + H₂O`, fb: "La seconde moitié de l’anhydride a disparu. Compte les carbones de chaque côté.", erreur: "eau écrite dans les produits" },
            { t: `${e} + ${e}`, fb: "Deux esters demandent deux molécules d’alcool.", erreur: "deux esters pour un alcool" }]) },
          { type: "qcm", q: "Comment s’appelle cet anhydride ?", options: opt(h, { t: `l’anhydride ${PREF[i]}oïque` }, [
            { t: `l’anhydride ${PREF[i - 1]}oïque`, fb: "Le carbone du CO compte aussi.", erreur: "le carbone du CO oublié" },
            { t: `l’anhydride ${PREF[2 * i]}oïque`, fb: "Le nom vient d’un seul acide : compte une seule moitié.", erreur: "les deux moitiés comptées ensemble" }]) },
          { type: "qcm", q: "Quelle flèche écrit-on, et pourquoi ?", options: opt(h, { t: "→, car la réaction est totale" }, [
            { t: "⇄, car la réaction est limitée", fb: "Elle est limitée avec l’acide, à cause du retour. Ici, rien ne défait l’ester.", erreur: "réaction crue limitée" },
            { t: "→, car la réaction est rapide", fb: "La flèche dit jusqu’où va la réaction, pas à quelle vitesse.", erreur: "rapide confondu avec totale" }]) },
        ],
        correction: [{ t: `Une moitié de l’anhydride forme l’ester, l’autre prend le H de l’alcool : ${CO[i]}–O–${OC[i]} + ${ALCF[j]} → ${e} + ${CO[i]}–OH.` }, { t: `Chaque moitié a ${i} carbones : anhydride ${PREF[i]}oïque.` }, { t: "Il ne se forme pas d’eau, donc pas d’hydrolyse : la réaction est totale, on écrit une flèche simple." }],
      };
    },
  },
  {
    id: "ctl-saponification",
    titre: "Un ester et une base",
    niveau: 2,
    capacites: CAP(4),
    erreurs: ["acide écrit au lieu de l’ion", "charge du mauvais côté", "réaction crue limitée", "HO⁻ pris pour un catalyseur", "quantité de départ prise pour le reste", "réactif limitant mal choisi"],
    gen(h) {
      if (h.int(0, 1) === 0) {
        let i, j;
        do { i = h.int(1, 4); j = h.int(1, 3); } while (i + j > 5 || i + j < 3);
        return {
          enonce: `On chauffe l’ester <b>${esterF(i, j)}</b> avec une solution de soude.`,
          questions: [
            { type: "qcm", q: "Quels sont les produits ?", options: opt(h, { t: `${CO[i]}–O⁻ + ${ALCF[j]}` }, [
              { t: `${CO[i]}–OH + ${ALCF[j]}`, fb: "Dans la soude, l’acide perd son H⁺. Compte aussi les charges.", erreur: "acide écrit au lieu de l’ion" },
              { t: `${CO[i]}–OH + ${ALCO[j]}`, fb: "C’est l’acide qui perd son H⁺, pas l’alcool.", erreur: "charge du mauvais côté" }]) },
            { type: "qcm", q: "Quel est le rôle de HO⁻ ?", options: opt(h, { t: "un réactif : il est consommé" }, [
              { t: "un catalyseur : il est régénéré", fb: "HO⁻ figure à gauche dans l’équation, et pas à droite.", erreur: "HO⁻ pris pour un catalyseur" },
              { t: "un solvant : il ne réagit pas", fb: "Le solvant est l’eau. HO⁻ coupe l’ester et disparaît.", erreur: "HO⁻ pris pour un catalyseur" }]) },
          ],
          correction: [{ t: `${esterF(i, j)} + HO⁻ → ${CO[i]}–O⁻ + ${ALCF[j]}` }, { t: "HO⁻ est consommé : c’est un réactif." }],
        };
      }
      let nE, nB;
      do { nE = h.dec(0.02, 0.5, 2); nB = h.dec(0.02, 0.5, 2); } while (Math.max(nE, nB) / Math.min(nE, nB) < 1.25 || Math.max(nE, nB) / Math.min(nE, nB) > 5);
      const lim = Math.min(nE, nB), oh = nB < nE, r = Math.abs(nE - nB), reste = oh ? "d’ester" : "d’ions HO⁻";
      return {
        enonce: `On chauffe ${fr(nE, 2)} mol d’éthanoate d’éthyle avec une solution qui contient ${fr(nB, 2)} mol d’ions HO⁻, jusqu’à ce que plus rien ne change.`,
        questions: [
          { type: "nombre", q: "Quelle quantité du réactif en excès reste-t-il, en mol ?", reponse: r, tol: T2, unite: "mol", pieges: pieges(r, T2, [
            ...arrondis(Math.max(nE, nB) - (2 / 3) * lim, "Tu as arrêté la réaction aux deux tiers. La saponification est totale.", "réaction crue limitée"),
            { v: Math.max(nE, nB), fb: "C’est la quantité de départ. HO⁻ et l’ester réagissent mole à mole.", erreur: "quantité de départ prise pour le reste" }]) },
          { type: "nombre", q: "Quelle quantité d’éthanol s’est formée, en mol ?", reponse: lim, tol: T2, unite: "mol", pieges: pieges(lim, T2, [
            ...arrondis((2 / 3) * lim, "Les deux tiers, c’est le palier de l’acide avec l’alcool. Ici la réaction est totale.", "réaction crue limitée"),
            { v: Math.max(nE, nB), fb: "Ce réactif est en excès. C’est l’autre qui fixe la quantité formée.", erreur: "réactif limitant mal choisi" }]) },
        ],
        correction: [{ t: `Ester + HO⁻ → ion éthanoate + éthanol : mole à mole, et totale. Le réactif limitant est ${oh ? "HO⁻" : "l’ester"}.` }, { tex: `${tex(Math.max(nE, nB))}-${tex(lim)}=${tex(r)}\\ \\text{mol}`, r: `Il reste ${fr(r, 2)} mol ${reste}, et il s’est formé ${fr(lim, 2)} mol d’éthanol.` }],
      };
    },
  },
  {
    id: "ctl-savon",
    titre: "Du corps gras au savon",
    niveau: 3,
    capacites: CAP_PC(4, 6),
    erreurs: ["un seul groupe ester compté", "facteur trois à l’envers", "rapport de masses"],
    gen(h) {
      const [c, nom, sel] = h.pick([[12, "la laurine", "laurate de sodium"], [14, "la myristine", "myristate de sodium"], [16, "la palmitine", "palmitate de sodium"], [18, "la stéarine", "stéarate de sodium"]]);
      const M = 12 * (3 + 3 * c) + 2 + 6 * c + 96, Ms = 23 + 12 * c + (2 * c - 1) + 32;
      const m = h.dec(20, 200, 1), n = m / M, mS = 3 * n * Ms, obtenu = Number((mS * h.dec(0.6, 0.95, 3)).toFixed(1)), r = (100 * obtenu) / mS;
      return {
        enonce: `(En SVT, le cadre ne cite pas les corps gras.) On saponifie ${fr(m, 1)} g d’un corps gras, ${nom} (M = ${M} g·mol⁻¹), dont la molécule porte trois groupes ester identiques. Le savon formé est le ${sel} (M = ${Ms} g·mol⁻¹). On en recueille ${fr(obtenu, 1)} g.`,
        questions: [
          { type: "nombre", q: "Quelle quantité minimale de HO⁻ faut-il, en mol ?", reponse: 3 * n, tol: T2, unite: "mol", pieges: pieges(3 * n, T2, [
            { v: n, fb: "Chaque molécule porte trois groupes ester : il faut un HO⁻ pour chacun.", erreur: "un seul groupe ester compté" },
            { v: n / 3, fb: "On multiplie par trois : il faut plus de HO⁻ que de corps gras.", erreur: "facteur trois à l’envers" }]) },
          { type: "nombre", q: "Quelle est la masse maximale de savon, en g ?", reponse: mS, tol: T2, unite: "g", pieges: pieges(mS, T2, [
            { v: n * Ms, fb: "Une molécule de corps gras donne trois ions de savon.", erreur: "un seul groupe ester compté" },
            { v: (n * Ms) / 3, fb: "On multiplie par trois, on ne divise pas.", erreur: "facteur trois à l’envers" }]) },
          { type: "nombre", q: "Quel est le rendement, en % ?", reponse: r, tol: T2, unite: "%", pieges: pieges(r, T2, [
            { v: (100 * obtenu) / m, fb: "Tu as comparé le savon au corps gras. Compare-le à la masse maximale de savon.", erreur: "rapport de masses" },
            { v: 3 * r, fb: "Un rendement ne dépasse pas 100 % : tu as oublié le facteur trois dans la masse maximale.", erreur: "un seul groupe ester compté" }]) },
        ],
        correction: [
          { tex: `n=\\dfrac{${tex(m, 1)}}{${M}}=${tex(n, 4)}\\ \\text{mol}`, r: "Les moles de corps gras." },
          { tex: `n(\\text{HO}^-)=3n=${tex(3 * n, 4)}\\ \\text{mol}`, r: "Un HO⁻ par groupe ester ; autant d’ions de savon." },
          { tex: `m_{max}=3n\\times ${Ms}=${tex(mS, 1)}\\ \\text{g}`, r: "La masse maximale de savon." },
          { tex: `r=\\dfrac{${tex(obtenu, 1)}}{${tex(mS, 1)}}\\approx ${tex(r, 1)}\\ \\%`, r: "Savon obtenu sur savon maximal." }],
      };
    },
  },
  {
    id: "ctl-rendement",
    titre: "Calculer un rendement",
    niveau: 2,
    capacites: CAP(6),
    erreurs: ["rendement sur le réactif en excès", "millilitres pris pour des grammes", "rapport de masses", "réactif limitant mal choisi"],
    gen(h) {
      const [al, MA, es] = h.pick([["méthanol", 32, "éthanoate de méthyle"], ["éthanol", 46, "éthanoate d’éthyle"], ["propan-1-ol", 60, "éthanoate de propyle"], ["butan-1-ol", 74, "éthanoate de butyle"]]);
      const ME = MA + 42, MAn = 102, rho = 1.08;
      let nA, nB, mA, V, lim, exc, alLim, mE, nE, r;
      do {
        mA = h.dec(5, 30, 1); V = h.dec(8, 60, 1); nA = mA / MA; nB = (rho * V) / MAn;
        lim = Math.min(nA, nB); exc = Math.max(nA, nB); alLim = nA < nB;
        mE = Number((h.dec(0.6, 0.95, 3) * lim * ME).toFixed(1)); nE = mE / ME; r = (100 * nE) / lim;
        // un rapport de masses proche du rendement serait compté juste : on retire ce tirage
      } while (exc / lim < 1.2 || exc / lim > 3 || Math.abs((100 * mE) / mA - r) < 0.04 * r);
      return {
        enonce: `On fait réagir ${fr(mA, 1)} g ${de(al)} (M = ${MA} g·mol⁻¹) avec ${fr(V, 1)} mL d’anhydride éthanoïque (M = ${MAn} g·mol⁻¹, ρ = ${fr(rho, 2)} g·mL⁻¹). On recueille ${fr(mE, 1)} g d’${es} (M = ${ME} g·mol⁻¹).`,
        questions: [
          { type: "qcm", q: "Quel est le réactif limitant ?", options: opt(h, { t: alLim ? le(al) : "l’anhydride" }, [
            { t: alLim ? "l’anhydride" : le(al), fb: "Compare les quantités de matière, pas les masses ni les volumes.", erreur: "réactif limitant mal choisi" },
            { t: "aucun des deux", fb: "Les deux quantités de matière ne sont pas égales : l’une s’épuise avant l’autre.", erreur: "réactif limitant mal choisi" }]) },
          { type: "nombre", q: "Calcule le rendement r, en %.", reponse: r, tol: T2, unite: "%", indice: "Calcule les trois quantités de matière. Pour l’anhydride, passe par la masse.", pieges: pieges(r, T2, [
            { v: (100 * nE) / exc, fb: "Tu as divisé par le réactif en excès.", erreur: "rendement sur le réactif en excès" },
            { v: alLim ? NaN : (100 * nE) / (V / MAn), fb: "Un volume n’est pas une masse : multiplie d’abord par ρ.", erreur: "millilitres pris pour des grammes" },
            { v: (100 * mE) / mA, fb: "Un rendement compare des quantités de matière, pas des masses.", erreur: "rapport de masses" }]) },
        ],
        correction: [
          { tex: `n(\\text{alcool})=\\dfrac{${tex(mA, 1)}}{${MA}}=${tex(nA, 4)}\\ \\text{mol}`, r: "Masse sur masse molaire." },
          { tex: `n(\\text{anhydride})=\\dfrac{${tex(rho)}\\times${tex(V, 1)}}{${MAn}}=${tex(nB, 4)}\\ \\text{mol}`, r: `Le plus petit est limitant : ${alLim ? le(al) : "l’anhydride"}.` },
          { tex: `r=\\dfrac{${tex(mE, 1)}/${ME}}{${tex(lim, 4)}}\\approx ${tex(r, 1)}\\ \\%`, r: "Ester obtenu sur ester maximal." }],
      };
    },
  },
  {
    id: "ctl-tete-chaine",
    titre: "Un ion du savon",
    niveau: 1,
    capacites: CAP(7),
    erreurs: ["tête et queue échangées", "ion pris d’un seul bloc"],
    gen(h) {
      const c = h.pick([12, 14, 16, 18]), ind = String(c - 2).replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[+d]);
      const phile = h.int(0, 1) === 0, tete = "la tête", chaine = "la queue";
      const cas = h.pick([
        { q: "Autour d’une goutte d’huile dans l’eau, comment l’ion se place-t-il ?", ok: "la queue dans l’huile", non: "la tête dans l’huile", bloc: "tout l’ion dans l’huile", r: "La queue se mêle à l’huile, le groupe chargé reste dans l’eau." },
        { q: "À la surface de l’eau, quelle partie sort dans l’air ?", ok: "la queue", non: "la tête", bloc: "l’ion tout entier", r: "La queue fuit l’eau et sort dans l’air, le groupe chargé reste dans l’eau." },
      ]);
      return {
        enonce: `Un savon contient l’ion <b>CH₃–(CH₂)${ind}–CO–O⁻</b>. On appelle « tête » le groupe –CO–O⁻, et « queue » la longue chaîne de carbones.`,
        questions: [
          { type: "qcm", q: `Quelle est sa partie ${phile ? "hydrophile" : "hydrophobe"} ?`, options: opt(h, { t: phile ? tete : chaine }, [
            { t: phile ? chaine : tete, fb: `${phile ? "Hydrophile : attiré par l’eau." : "Hydrophobe : qui fuit l’eau."} L’eau attire les charges, pas les longues chaînes de carbone.`, erreur: "tête et queue échangées" },
            { t: "l’ion tout entier", fb: "L’ion a deux bouts opposés : un seul porte la charge.", erreur: "ion pris d’un seul bloc" }]) },
          { type: "qcm", q: cas.q, options: opt(h, { t: cas.ok }, [
            { t: cas.non, fb: "Le groupe chargé est attiré par l’eau : il y reste.", erreur: "tête et queue échangées" },
            { t: cas.bloc, fb: "Les deux bouts n’aiment pas le même milieu.", erreur: "ion pris d’un seul bloc" }]) },
        ],
        correction: [{ t: "Le groupe –CO–O⁻ porte la charge : il est hydrophile. La queue, une longue chaîne de carbones, est hydrophobe." }, { t: cas.r }],
      };
    },
  },
  {
    id: "ctl-catalyseur",
    titre: "Ce que change un geste",
    niveau: 1,
    capacites: CAP(8, 5),
    erreurs: ["catalyseur qui déplace le palier", "changement de réactif cru sans effet sur le palier", "effet sur la durée oublié", "réaction crue limitée", "catalyseur cru consommé", "catalyseur cru sans choix"],
    gen(h) {
      const n0 = h.pick([0.3, 0.6, 0.9, 1.2, 1.5, 1.8, 2.1, 2.4]);
      const cas = h.pick(["cat", "dose", "anhydride", "soude", "anhydride", "soude", "selectif"]);
      if (cas === "selectif") {
        const [a, pa, b, pb] = h.pick([["l’alumine", "de l’éthène", "le cuivre", "de l’éthanal"], ["le cuivre", "de l’éthanal", "l’alumine", "de l’éthène"]]);
        return {
          enonce: `De la vapeur d’éthanol passe sur un catalyseur chaud. Avec ${a}, on obtient surtout ${pa}. Avec ${b}, on obtient surtout ${pb}.`,
          questions: [
            { type: "qcm", q: "Que montre cette expérience ?", options: opt(h, { t: "un catalyseur choisit la réaction qu’il accélère" }, [
              { t: "un catalyseur accélère toutes les réactions possibles", fb: "Si c’était vrai, on obtiendrait le même mélange avec les deux.", erreur: "catalyseur cru sans choix" },
              { t: "un catalyseur se transforme en un des produits", fb: "On retrouve le catalyseur à la fin. Les produits viennent de l’éthanol.", erreur: "catalyseur cru consommé" }]) },
            { type: "qcm", q: "Après l’expérience, la masse du catalyseur…", options: opt(h, { t: "est la même" }, [
              { t: "a diminué", fb: "Un catalyseur n’est pas consommé : on le retrouve.", erreur: "catalyseur cru consommé" },
              { t: "a augmenté", fb: "Un catalyseur n’est pas un produit : il ne s’en forme pas.", erreur: "catalyseur cru consommé" }]) },
          ],
          correction: [{ t: "Les mêmes molécules de départ, deux catalyseurs, deux produits : c’est le rôle sélectif du catalyseur." }, { t: "Le catalyseur ne figure pas dans le bilan : sa masse ne change pas." }],
        };
      }
      const base = `On mélange ${fr(n0, 1)} mol d’acide éthanoïque et ${fr(n0, 1)} mol d’éthanol. À la fin, on trouve ${fr((2 * n0) / 3, 2)} mol d’ester.`;
      const D = {
        cat: { e: `${base} On recommence en ajoutant quelques gouttes d’acide sulfurique.`, palier: false, q: "Combien d’ester trouve-t-on à la fin, en mol ?", v: (2 * n0) / 3 },
        dose: { e: `${base} Ce mélange contenait un peu d’acide sulfurique. On recommence avec deux fois plus d’acide sulfurique.`, palier: false, q: "Combien d’ester trouve-t-on à la fin, en mol ?", v: (2 * n0) / 3 },
        anhydride: { e: `${base} On recommence avec ${fr(n0, 1)} mol d’anhydride éthanoïque à la place de l’acide.`, palier: true, q: "Combien d’ester trouve-t-on à la fin, en mol ?", v: n0 },
        soude: { e: `On mélange ${fr(n0, 1)} mol d’éthanoate d’éthyle et ${fr(n0, 1)} mol d’eau. À la fin, on trouve ${fr(n0 / 3, 2)} mol d’éthanol. On recommence en remplaçant l’eau par une solution qui contient ${fr(n0, 1)} mol de HO⁻.`, palier: true, q: "Combien d’éthanol trouve-t-on à la fin, en mol ?", v: n0 },
      }[cas];
      const bon = D.palier ? "la durée et la quantité finale" : "la durée seulement";
      const faux = D.palier ? "changement de réactif cru sans effet sur le palier" : "catalyseur qui déplace le palier";
      return {
        enonce: D.e,
        questions: [
          { type: "qcm", q: "Que change ce geste ?", options: opt(h, { t: bon }, [
            { t: D.palier ? "la durée seulement" : "la durée et la quantité finale", fb: D.palier ? "Avec ce nouveau réactif, le retour devient impossible : la quantité finale change aussi." : "Un catalyseur accélère les deux sens autant : la quantité finale reste la même.", erreur: faux },
            { t: "la quantité finale seulement", fb: D.palier ? "La quantité finale change, mais on arrive aussi bien plus tôt." : "Un catalyseur agit sur la durée, pas sur la quantité finale.", erreur: D.palier ? "effet sur la durée oublié" : faux }]) },
          { type: "nombre", q: D.q, reponse: D.v, tol: T2, unite: "mol", pieges: pieges(D.v, T2, [
            { v: D.palier ? (cas === "soude" ? n0 / 3 : (2 * n0) / 3) : n0, fb: D.palier ? "C’est la quantité d’avant. Le nouveau réactif empêche le retour : la réaction est totale." : "Tout aurait réagi : un catalyseur ne rend pas la réaction totale.", erreur: D.palier ? "réaction crue limitée" : "catalyseur qui déplace le palier" },
            { v: D.palier ? (cas === "soude" ? (2 * n0) / 3 : NaN) : (4 * n0) / 3, fb: D.palier ? "La réaction ne s’arrête pas en route : elle est totale." : "On ne peut pas doubler : il n’y a pas assez de réactifs.", erreur: D.palier ? "réaction crue limitée" : "catalyseur qui déplace le palier" }]) },
        ],
        correction: [{ t: D.palier ? (cas === "soude" ? "HO⁻ transforme l’acide en ion carboxylate, qui ne réagit pas avec l’alcool : pas de retour. Et la réaction est bien plus rapide." : "Avec l’anhydride, il ne se forme pas d’eau : pas de retour. Et la réaction est bien plus rapide.") : "Le catalyseur accélère les deux sens : on arrive plus tôt, au même palier." }, { t: `Quantité finale : ${fr(D.v, 2)} mol.` }],
      };
    },
  },
  {
    id: "ctl-deux-courbes",
    titre: "Lire deux courbes",
    niveau: 2,
    capacites: CAP(6, 5, 8),
    erreurs: ["courbes échangées", "paliers non comparés", "moitié de la durée au lieu de la moitié du palier", "palier de l’autre courbe", "avancement pris pour le taux", "courbe coupée prise pour un palier", "réaction crue totale"],
    gen(h) {
      const u = h.pick([0.1, 0.2, 0.3, 0.4]), n0 = 3 * u, xa = 2 * u, tmax = 70;
      const inv = h.int(0, 1) === 1;
      if (h.int(0, 2) < 2) {
        const T1 = h.dec(10, 15, 1), T2_ = h.dec(6.1, 7.5, 1);
        const acide = expo(xa, T1), anh = expo(n0, T2_);
        const nomA = inv ? "B" : "A", nomB = inv ? "A" : "B"; // nomA : l'acide ; nomB : l'anhydride
        const surAnh = h.int(0, 1) === 1, cible = surAnh ? nomB : nomA;
        const t = (surAnh ? T2_ : T1) * Math.LN2, autre = (surAnh ? T1 : T2_) * Math.LN2, xf = surAnh ? n0 : xa;
        const faux = surAnh ? -T2_ * Math.log(1 - xa / 2 / n0) : -T1 * Math.log(1 - n0 / 2 / xa);
        return {
          enonce: `Dans deux ballons, on chauffe ${fr(n0, 1)} mol d’éthanol, soit avec ${fr(n0, 1)} mol d’un acide carboxylique et un catalyseur, soit avec ${fr(n0, 1)} mol de son anhydride. Les courbes A et B donnent l’avancement.`,
          figure: figure([[nomA, acide, 60, 26], [nomB, anh, 60, -10]], tmax, u, 4),
          questions: [
            { type: "qcm", q: "Quelle courbe est celle de l’anhydride ?", options: h.melange([
              { t: `la courbe ${nomB}`, ok: true },
              { t: `la courbe ${nomA}`, fb: "Avec l’anhydride, la réaction est totale : l’avancement final atteint la quantité de départ.", erreur: "courbes échangées" },
              { t: "l’une ou l’autre", fb: "Les deux paliers diffèrent : un seul correspond à une réaction totale.", erreur: "paliers non comparés" }]) },
            { type: "nombre", q: `Lis le temps de demi-réaction de l’expérience avec ${surAnh ? "l’anhydride" : "l’acide"}, en min.`, reponse: t, tol: TL, unite: "min", indice: "Lis le palier, prends sa moitié, puis descends sur l’axe du temps.", pieges: pieges(t, TL, [
              { v: tmax / 2, fb: "C’est l’avancement final qu’on divise par deux, pas la durée.", erreur: "moitié de la durée au lieu de la moitié du palier" },
              { v: autre, fb: "C’est la valeur de l’autre courbe.", erreur: "palier de l’autre courbe" },
              { v: faux, fb: "Tu as pris la moitié du palier de l’autre courbe.", erreur: "palier de l’autre courbe" }]) },
            { type: "nombre", q: "Calcule le taux d’avancement final de l’expérience avec l’acide.", reponse: xa / n0, tol: { rel: 0.03 }, pieges: pieges(xa / n0, { rel: 0.03 }, [
              { v: xa, fb: "C’est l’avancement final, en mol. Divise-le par l’avancement maximal.", erreur: "avancement pris pour le taux" },
              { v: 1, fb: "Le palier de cette courbe est plus bas que la quantité de départ.", erreur: "réaction crue totale" },
              { v: n0 / xa, fb: "Le rapport est renversé : un taux ne dépasse pas 1.", erreur: "avancement pris pour le taux" }]) },
          ],
          correction: [{ t: `La courbe ${nomB} atteint ${fr(n0, 1)} mol, la quantité de départ : réaction totale, c’est l’anhydride.` }, { t: `Courbe ${cible} : la moitié du palier est ${fr(xf / 2, 2)} mol, atteinte vers ${fr(t, 1)} min.` }, { tex: `\\tau=\\dfrac{${tex(xa, 1)}}{${tex(n0, 1)}}\\approx ${tex(xa / n0, 2)}`, r: `La courbe ${nomA} : réaction limitée.` }],
        };
      }
      // la même réaction, avec et sans catalyseur ; la plus lente est coupée par le cadre
      const Tc = h.dec(7, 10, 1), Ts = h.dec(45, 70, 1), cat = expo(xa, Tc), sans = expo(xa, Ts);
      const nC = inv ? "B" : "A", nS = inv ? "A" : "B";
      return {
        enonce: `Deux ballons contiennent le même mélange, ${fr(n0, 1)} mol d’acide et ${fr(n0, 1)} mol d’alcool, à la même température. Un seul contient un catalyseur.`,
        figure: figure([[nC, cat, 56, -10], [nS, sans, 56, 28]], tmax, u, 4),
        questions: [
          { type: "qcm", q: "Quelle courbe est celle du mélange catalysé ?", options: h.melange([
            { t: `la courbe ${nC}`, ok: true },
            { t: `la courbe ${nS}`, fb: "Le catalyseur fait arriver plus tôt au palier.", erreur: "courbes échangées" },
            { t: "l’une ou l’autre", fb: "Une des deux arrive au palier bien avant l’autre.", erreur: "paliers non comparés" }]) },
          { type: "nombre", q: "Quel sera l’avancement final du mélange sans catalyseur, en mol ?", reponse: xa, tol: { rel: 0.05 }, unite: "mol", pieges: pieges(xa, { rel: 0.05 }, [
            { v: sans(tmax), fb: "Au bord du cadre, cette courbe monte encore : ce n’est pas un palier.", erreur: "courbe coupée prise pour un palier" },
            { v: n0, fb: "Tout aurait réagi. Regarde le palier de l’autre courbe : même mélange, même palier.", erreur: "réaction crue totale" }]) },
        ],
        correction: [{ t: `La courbe ${nC} atteint son palier la première : c’est le mélange catalysé.` }, { t: `Un catalyseur ne déplace pas le palier : la courbe ${nS} finira aussi à ${fr(xa, 1)} mol, bien après le bord du cadre.` }],
      };
    },
  },
  {
    id: "ctl-montage",
    titre: "Choisir une technique",
    niveau: 1,
    capacites: CAP(1, 2, 3),
    erreurs: ["technique mal choisie", "raison d’une étape ignorée", "règle de sécurité inversée", "danger mal identifié"],
    gen(h) {
      const TECH = ["le chauffage à reflux", "la distillation fractionnée", "la cristallisation", "la filtration sous vide"];
      const E = "raison d’une étape ignorée";
      const [t1, t2] = [h.int(50, 90), h.int(110, 160)];
      const B = h.pick([
        { e: "Une réaction est lente à froid. On doit garder le mélange à ébullition pendant une heure, sans rien perdre.", k: 0, q: "Où doivent aller les vapeurs ?", ok: "dans le ballon, redevenues liquides", d: [["dans l’air, par le haut du montage", "Le mélange se viderait peu à peu."], ["dans un second récipient, à part", "On garderait la matière, mais elle ne réagirait plus avec le reste."]], r: "Les vapeurs refroidies redeviennent liquides et retombent : on ne perd rien, et tout continue à réagir." },
        { e: `Un mélange contient deux liquides. L’un bout à ${t1} °C, l’autre à ${t2} °C. On veut les séparer.`, k: 1, q: "Lequel recueille-t-on en premier ?", ok: `celui qui bout à ${t1} °C`, d: [[`celui qui bout à ${t2} °C`, "En chauffant peu à peu, on atteint d’abord la température la plus basse."], ["les deux en même temps", "Ils ne se vaporisent pas à la même température."]], r: `En chauffant peu à peu, on atteint d’abord ${t1} °C : ce liquide part le premier.` },
        { e: "Un solide contient un peu d’impuretés, qui restent dissoutes même à froid. Lui se dissout bien à chaud, et presque pas à froid. On veut le purifier.", k: 2, q: "Quand le solide pur apparaît-il ?", ok: "quand on refroidit", d: [["quand on chauffe", "Chaud, il se dissout : il disparaît dans le liquide."], ["quand on ajoute du liquide", "Plus de liquide en dissout davantage."]], r: "En refroidissant, le solide ne tient plus dans le liquide : il forme des cristaux. Les impuretés restent dissoutes." },
        { e: "On vient de purifier un solide : ses cristaux baignent dans un liquide froid. On veut les recueillir vite, et presque secs.", k: 3, q: "Où sont les impuretés à ce moment ?", ok: "dissoutes dans le liquide", d: [["enfermées dans les cristaux", "Alors les cristaux ne seraient pas purs. Elles sont restées dissoutes."], ["parties avec les vapeurs", "Le liquide est froid : rien ne s’est vaporisé."]], r: "Les impuretés sont dissoutes dans le liquide. En l’aspirant à travers le filtre, on les emporte avec lui." },
      ]);
      const FB = ["Le reflux garde tout le mélange dans le ballon : il ne sépare rien.", "La distillation sépare des liquides qui ne bouillent pas à la même température.", "La cristallisation purifie un solide dissous à chaud.", "La filtration sous vide recueille un solide déjà formé."];
      const autres = h.melange([0, 1, 2, 3].filter((k) => k !== B.k)).slice(0, 2);
      const secu = h.pick([
        { q: "Pour diluer de la soude concentrée, on verse…", ok: "la soude dans l’eau, peu à peu", d: [["l’eau dans la soude, peu à peu", "Le peu d’eau versé chaufferait d’un coup : risque de projection."], ["la soude dans l’eau, d’un seul coup", "Toute la chaleur se dégagerait en même temps."]], err: "règle de sécurité inversée", r: "Soude concentrée : on la verse dans l’eau, peu à peu, avec gants et lunettes." },
        { q: "Pourquoi ne bouche-t-on jamais un ballon qui bout ?", ok: "la pression monterait", d: [["le mélange refroidirait", "On chauffe toujours : il ne refroidit pas."], ["la réaction s’arrêterait", "Elle continuerait ; le danger est ailleurs."]], err: "danger mal identifié", r: "Ballon bouché : les vapeurs s’accumulent, la pression monte, il peut éclater." },
      ]);
      return {
        enonce: B.e,
        questions: [
          { type: "qcm", q: "Quelle technique choisis-tu ?", options: opt(h, { t: TECH[B.k] }, autres.map((k) => ({ t: TECH[k], fb: FB[k], erreur: "technique mal choisie" }))) },
          { type: "qcm", q: B.q, options: opt(h, { t: B.ok }, B.d.map(([t, fb]) => ({ t, fb, erreur: E }))) },
          { type: "qcm", q: secu.q, options: opt(h, { t: secu.ok }, secu.d.map(([t, fb]) => ({ t, fb, erreur: secu.err }))) },
        ],
        correction: [{ t: `On choisit ${TECH[B.k]}. ${B.k === 0 ? "Il fait bouillir longtemps sans perte." : FB[B.k]}` }, { t: B.r }, { t: secu.r }],
      };
    },
  },
];

export const EXERCICES = GABARITS.map((ex) => ({ ...ex, gen(h) { const e = ex.gen(h); return { ...e, enonce: UN(e.enonce), questions: e.questions.map((q) => ({ ...q, q: UN(q.q) })) }; } }));
