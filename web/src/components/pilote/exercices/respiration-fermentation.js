// @ts-nocheck
/**
 * Les exercices de la leçon « Respiration cellulaire et fermentation » (V3). Format : voir modele.js.
 * Capacités : svt-svt 1.1.1 à 1.1.7, 1.1.9 ; mêmes ids en svt-pc (1.1.8, le rendement, a son gabarit mais il est BLOQUÉ :
 * la valeur de 2 860 kJ n'est lue dans aucune source d'examen, plan §9.3 ; il vit dans `EXERCICES_BLOQUES`, hors du
 * catalogue). 1.1.10 (le schéma de synthèse) n'a pas de gabarit : un tirage le réduirait à des étiquettes ; la leçon le
 * fait réaliser. Aucun gabarit ne prend pour bonne réponse ce qui est « pour comprendre, pas exigé au bac » (quels
 * complexes pompent, l'entrée de FADH₂ à C_II).
 *
 * La réponse est CALCULÉE par respiration-fermentation-outils.js : les bilans comptés étape par étape, les courbes d'ExAO
 * (un modèle linéaire par morceaux, jamais une mesure), les rendements. Chaque leurre est une erreur classique nommée.
 * Taux de la chaîne : 3 et 2 seulement, ceux des sujets, donnés dans un NB comme au bac. Les barèmes sont « indicatifs »
 * (les corrigés cités sont ceux de docs/sujets/svt/energie.md). Le dinitrophénol n'apparaît jamais : « une molécule X ».
 */
import { glycolyse, matrice, respiration, fermentation, chaine, TAUX, lin, ATP_KJ, GLUCOSE_KJ, rendement, ent } from "../respiration-fermentation-outils.js";

const CAP = (...ids) => ids.flatMap((id) => [`svt-svt ${id}`, `svt-pc ${id}`]);
const opt = (t, ok, fb, erreur) => (ok ? { t, ok: true } : { t, fb, erreur });
const pl = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const fr = (x, d = 1) => Number(x).toFixed(d).replace(".", ",");
const NADH = "(NADH, H<sup>+</sup>)";
const ENC = "var(--color-text-primary)", GRIS = "var(--color-text-secondary)", ACC = "var(--color-signal)", FOND = "var(--color-surface-base)", LIGNE = "var(--color-border-subtle)";
const U = "µmol/L";

/* ---------- le tracé des courbes d'ExAO (modèle, quadrillé : une lecture se fait au téléphone à 10 ou 15 % près) ---------- */
function svgCourbes({ tmax, vmax, pas, series, marques = [] }) {
  const X0 = 64, X1 = 580, Y0 = 280, Y1 = 24, X = (t) => X0 + ((X1 - X0) * t) / tmax, Y = (v) => Y0 - ((Y0 - Y1) * v) / vmax, f = (v) => v.toFixed(1);
  let g = "";
  for (let v = 0; v <= vmax; v += pas) g += `<line x1="${X0}" y1="${f(Y(v))}" x2="${X1}" y2="${f(Y(v))}" stroke="${LIGNE}" stroke-width="1"/><text x="${X0 - 8}" y="${f(Y(v) + 5)}" text-anchor="end" font-size="14" fill="${ENC}">${v}</text>`;
  for (let t = 0; t <= tmax; t += 5) g += `<line x1="${f(X(t))}" y1="${Y1}" x2="${f(X(t))}" y2="${Y0}" stroke="${LIGNE}" stroke-width="1"/><text x="${f(X(t))}" y="${Y0 + 20}" text-anchor="middle" font-size="14" fill="${ENC}">${t}</text>`;
  g += `<line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="${ENC}" stroke-width="2.5"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 6}" stroke="${ENC}" stroke-width="2.5"/>`;
  g += `<text x="${(X0 + X1) / 2}" y="${Y0 + 42}" text-anchor="middle" font-size="15" fill="${ENC}">temps (min)</text><text x="${X0}" y="14" font-size="15" fill="${ENC}">quantité (${U})</text>`;
  marques.forEach((m) => { g += `<line x1="${f(X(m.t))}" y1="${Y1}" x2="${f(X(m.t))}" y2="${Y0}" stroke="${ACC}" stroke-width="2.5" stroke-dasharray="7 6"/><text x="${f(X(m.t) + 6)}" y="${Y1 + 14}" font-size="14" font-weight="700" fill="${ACC}">${m.txt}</text>`; });
  series.forEach((s) => {
    const pts = [];
    for (let i = 0; i <= 120; i++) { const t = (tmax * i) / 120; pts.push(`${f(X(t))},${f(Y(s.fn(t)))}`); }
    g += `<polyline points="${pts.join(" ")}" fill="none" stroke="${s.k === "a" ? ACC : s.k === "b" ? GRIS : ENC}" stroke-width="3.5" stroke-linejoin="round"${s.tirets ? ' stroke-dasharray="9 7"' : ""}/>`;
    g += `<text x="${f(X(tmax) - 8)}" y="${f(Y(s.fn(tmax)) - 8)}" text-anchor="end" font-size="15" font-weight="700" fill="${s.k === "a" ? ACC : ENC}">${s.nom}</text>`;
  });
  return `<svg viewBox="0 0 600 340" role="img" aria-label="Courbes modèles de l’ExAO : quantités en ${U} en fonction du temps, en minutes">${g}</svg>`;
}

/* ---------- 1 : lire des courbes d'ExAO ---------- */
const E_OXY = "O₂ consommé tracé au lieu de l’O₂ restant", E_TEMOIN_REP = "répétition prise pour un témoin", E_TEMOIN_VAR = "témoin d’une autre variable", E_CO2 = "tout le CO₂ attribué à la respiration",
  E_GLU = "glucose supposé entrer dans la mitochondrie", E_ROLEO2 = "rôle de l’O₂ inversé (produit au lieu de consommé)", E_CYAN = "cyanure supposé accélérer la respiration", E_VAL = "lecture d’une valeur au lieu d’un écart", E_INERTE = "mitochondrie crue inactive hors de la cellule", E_PLUSATP = "sans O₂, plus d’ATP";
function tirageExao(h) {
  const materiel = h.r() < 0.7 ? "levures" : "mitochondries";
  const p = h.int(8, 12), scen = materiel === "levures" ? h.pick(["resp", "ferm"]) : h.pick(["glucose", "pyruvate", "cyanure"]);
  let O2, CO2 = null, ET = null, tmax, marques, lin2 = null;
  if (scen === "resp") {
    // 1 CO₂ rejeté par O₂ consommé (mêmes pentes) ; les deux courbes ne se rejoignent pas en fin de tracé (étiquettes lisibles)
    let dur, o0, pc = p;
    for (let i = 0; i < 60; i++) { dur = h.pick([10, 15]); o0 = h.pick([200, 220, 240, 260]); if (Math.abs((o0 - p * dur) - (20 + pc * dur)) >= 40) break; }
    tmax = 5 + dur + 5;
    O2 = lin([[0, o0], [5, o0], [5 + dur, o0 - p * dur], [tmax, o0 - p * dur]]); CO2 = lin([[0, 20], [5, 20], [5 + dur, 20 + pc * dur], [tmax, 20 + pc * dur]]);
    marques = [{ t: 5, txt: "glucose" }]; lin2 = { ta: 5, tb: 5 + dur };
  } else if (scen === "ferm") {
    const o0 = p * 10, pc = p, pe = h.int(4, 7), pc2 = pe; tmax = 25;      // 1 CO₂ par O₂ consommé, puis 1 CO₂ par éthanol
    O2 = lin([[0, o0], [5, o0], [15, 0], [25, 0]]); CO2 = lin([[0, 20], [5, 20], [15, 20 + pc * 10], [25, 20 + pc * 10 + pc2 * 10]]); ET = lin([[0, 0], [15, 0], [25, pe * 10]]);
    marques = [{ t: 5, txt: "glucose" }]; lin2 = { ta: 5, tb: 15 };
  } else {
    const o0 = h.pick([200, 240]);
    if (scen === "glucose") { tmax = 20; O2 = lin([[0, o0], [10, o0], [20, o0 - p * 10]]); marques = [{ t: 5, txt: "glucose" }, { t: 10, txt: "pyruvate" }]; lin2 = { ta: 10, tb: 20 }; }
    else if (scen === "pyruvate") { const dur = h.pick([10, 15]); tmax = 5 + dur; O2 = lin([[0, o0], [5, o0], [tmax, o0 - p * dur]]); marques = [{ t: 5, txt: "pyruvate" }]; lin2 = { ta: 5, tb: tmax }; }
    else { tmax = 25; O2 = lin([[0, o0], [5, o0], [15, o0 - p * 10], [25, o0 - p * 10]]); marques = [{ t: 5, txt: "pyruvate" }, { t: 15, txt: "cyanure" }]; lin2 = { ta: 5, tb: 15 }; }
  }
  const series = [{ nom: "O₂", fn: O2, k: "n" }]; if (CO2) series.push({ nom: "CO₂", fn: CO2, k: "a" });   // l’éthanol n’est pas tracé : son nom donnerait la déduction demandée ; il est dit au corrigé
  const vmax = Math.ceil(Math.max(...series.flatMap((s) => [0, 5, 10, 15, 20, 25].map((t) => s.fn(Math.min(t, tmax))))) / 50) * 50 + 50;
  return { materiel, scen, p, O2, ET, tmax, vmax, series, marques, lin2 };
}
const ex1 = {
  id: "exao", titre: "Lire des courbes d’ExAO", niveau: 2,
  capacites: [...CAP("1.1.1", "1.1.3", "1.1.4", "1.1.9")],
  erreurs: [E_OXY, E_TEMOIN_REP, E_TEMOIN_VAR, E_CO2, E_GLU, E_CYAN, E_VAL, E_INERTE, E_PLUSATP, "repère d’injection ignoré", "fermentation confondue avec la respiration", "témoin oublié : le milieu consomme l’O₂", "cible du cyanure confondue", E_ROLEO2, "quantité prise pour une vitesse"],
  gen(h) {
    const T = tirageExao(h), { materiel, scen, O2, ET, tmax, vmax, series, marques, lin2 } = T, levures = materiel === "levures";
    const figure = svgCourbes({ tmax, vmax, pas: 50, series, marques });
    const desc = {
      resp: [opt("l’O₂ reste constant jusqu’à l’injection, puis baisse régulièrement", true), opt("l’O₂ reste constant jusqu’à l’injection, puis augmente régulièrement", false, "Tu as tracé l’O₂ consommé au lieu de l’O₂ restant : la courbe dessinée est celle de l’O₂ dans le milieu, et elle baisse.", E_OXY), opt("l’O₂ baisse dès le début, puis plus vite après l’injection", false, "Tu as ignoré le repère d’injection : l’O₂ est constant jusqu’au glucose, il ne baisse qu’ensuite.", "repère d’injection ignoré")],
      ferm: [opt("l’O₂ baisse jusqu’à 0, puis reste nul, alors que le CO₂ monte encore", true), opt("l’O₂ baisse jusqu’à 0, puis le CO₂ cesse de monter", false, "Tu as cru que tout le CO₂ vient de la respiration : sans O₂, elle s’arrête, mais le CO₂ monte encore, par la fermentation.", E_CO2), opt("l’O₂ reste nul dès le début, alors que le CO₂ monte encore", false, "Tu as ignoré le début de la courbe : l’O₂ est d’abord constant, puis il baisse jusqu’à 0 après l’injection.", "repère d’injection ignoré")],
      glucose: [opt("l’O₂ reste constant après le glucose, puis baisse après le pyruvate", true), opt("l’O₂ baisse après le glucose, puis plus vite après le pyruvate", false, "Tu as cru que le glucose entre dans la mitochondrie. La courbe d’O₂ reste plate jusqu’au pyruvate : le glucose seul ne la fait pas consommer d’O₂.", E_GLU), opt("l’O₂ reste constant après le glucose, puis augmente après le pyruvate", false, "Tu as tracé l’O₂ consommé au lieu de l’O₂ restant : la courbe dessinée est celle de l’O₂ dans le milieu, et elle ne monte pas.", E_OXY)],
      pyruvate: [opt("l’O₂ reste constant, puis baisse après l’injection de pyruvate", true), opt("l’O₂ ne change pas : la mitochondrie isolée est inactive", false, "Tu as cru la mitochondrie inactive hors de la cellule. Avec du pyruvate, elle consomme de l’O₂ : la courbe baisse.", E_INERTE), opt("l’O₂ augmente après l’injection de pyruvate", false, "Tu as tracé l’O₂ consommé au lieu de l’O₂ restant : la courbe dessinée est celle de l’O₂ dans le milieu, et elle baisse.", E_OXY)],
      cyanure: [opt("l’O₂ baisse après le pyruvate, puis reste constant après le cyanure", true), opt("l’O₂ baisse après le pyruvate, puis plus vite après le cyanure", false, "Tu as cru que le cyanure accélère la respiration. Il bloque le complexe IV de la chaîne : l’O₂ cesse de baisser.", E_CYAN), opt("l’O₂ reste constant après le pyruvate, puis après le cyanure", false, "Tu as cru la mitochondrie inactive. Elle consomme de l’O₂ après le pyruvate, tant que le cyanure n’est pas injecté.", E_INERTE)],
    }[scen];
    const voie = {
      resp: [opt("la levure respire : elle consomme de l’O₂ et rejette du CO₂", true), opt("la levure fermente : elle rejette du CO₂", false, "Tu as pris tout rejet de CO₂ pour une fermentation. Ici l’O₂ est consommé en même temps : c’est la respiration.", "fermentation confondue avec la respiration"), opt("le milieu consomme l’O₂ tout seul, sans les levures", false, "Tu as oublié le témoin : seule une expérience sans levures dirait si le milieu consomme l’O₂.", "témoin oublié : le milieu consomme l’O₂")],
      ferm: [opt("sans O₂, la levure fermente : du CO₂ et de l’éthanol", true), opt("la levure respire encore : tout le CO₂ vient de la respiration", false, "Tu as attribué tout le CO₂ à la respiration. Sans O₂, la respiration est impossible : le CO₂ qui monte encore vient de la fermentation.", E_CO2), opt("la levure s’arrête : sans O₂, plus d’ATP", false, `Tu as cru que sans O₂ il n’y a plus d’ATP. La glycolyse n’a pas besoin d’O₂ : la fermentation forme ${fermentation(1, "alc").atp} ATP par glucose.`, E_PLUSATP)],
      glucose: [opt("le glucose n’entre pas dans la mitochondrie", true), opt("la mitochondrie dégrade directement le glucose", false, "Tu as supposé que le glucose entre dans la mitochondrie. Il est dégradé avant, dans le hyaloplasme : seul le pyruvate y entre.", E_GLU), opt("la mitochondrie isolée est inactive", false, "Tu as cru la mitochondrie inactive hors de la cellule. Après l’injection de pyruvate, l’O₂ baisse : elle est active.", E_INERTE)],
      pyruvate: [opt("la mitochondrie consomme l’O₂ à partir du pyruvate", true), opt("la mitochondrie consomme l’O₂ à partir du glucose", false, "Tu as supposé que le glucose entre dans la mitochondrie. Seul le pyruvate, produit dans le hyaloplasme, y entre.", E_GLU), opt("le pyruvate fabrique l’O₂ dans la mitochondrie", false, "Tu as inversé le rôle de l’O₂ : la mitochondrie le consomme, elle ne le fabrique pas.", E_ROLEO2)],
      cyanure: [opt("le cyanure bloque la chaîne respiratoire : l’O₂ n’est plus consommé", true), opt("le cyanure accélère la respiration : l’O₂ est consommé plus vite", false, "Tu as cru que le cyanure accélère la respiration. Après son injection, l’O₂ cesse de baisser : la chaîne est bloquée.", E_CYAN), opt("le cyanure bloque la glycolyse dans le hyaloplasme", false, "Tu as confondu la cible du cyanure : il agit sur le complexe IV de la chaîne, dans la mitochondrie, pas sur la glycolyse.", "cible du cyanure confondue")],
    }[scen];
    const questions = [
      { type: "qcm", q: "Quelle phrase décrit correctement l’évolution de l’O₂ ?", options: h.melange(desc) },
    ];
    if (lin2) {
      const { ta, tb } = lin2, d = Math.round(O2(ta) - O2(tb)), vtb = Math.round(O2(tb)), pieges = [];
      if (Math.abs(vtb - d) > 0.2 * d + 1) pieges.push({ v: vtb, fb: `Tu as lu la valeur de l’O₂ à ${tb} min au lieu de l’écart entre ${ta} et ${tb} min. La quantité consommée est la différence des deux lectures.`, erreur: E_VAL });
      if (Math.abs(d / (tb - ta) - d) > 0.2 * d + 1) pieges.push({ v: Math.round(d / (tb - ta)), fb: `Tu as calculé la consommation par minute. L’énoncé demande la quantité consommée entre ${ta} et ${tb} min, soit ${tb - ta} minutes.`, erreur: "quantité prise pour une vitesse" });
      questions.push({ type: "nombre", q: `Quelle quantité d’O₂ est consommée entre ${ta} min et ${tb} min ? Lis le quadrillage.`, reponse: d, tol: { rel: 0.15 }, unite: U, indice: `Lis l’O₂ à ${ta} min et à ${tb} min sur le quadrillage, puis fais la différence.`, pieges });
    }
    questions.push({ type: "qcm", q: scen === "ferm" ? "Que peut-on déduire de la suite de l’expérience ?" : "Que peut-on déduire de cette expérience ?", options: h.melange(voie) });
    if (levures) questions.push({ type: "qcm", q: "Quel témoin permet d’attribuer la consommation d’O₂ aux levures, et non au milieu ?", options: h.melange([opt("le même milieu avec glucose, sans levures", true), opt("un second flacon identique, avec des levures", false, "Tu as pris une répétition pour un témoin. Un flacon identique refait l’expérience : il ne dit pas si le milieu consomme l’O₂ seul.", E_TEMOIN_REP), opt("des levures dans le même milieu, sans glucose", false, "Ce témoin change une autre variable : il compare la présence du glucose. Il faut garder le glucose et retirer les levures.", E_TEMOIN_VAR)]) });
    if (lin2) {
      const { ta, tb } = lin2, n = tb - ta, d = Math.round(O2(ta) - O2(tb)), v = d / n, vf = O2(tb) / n, pieges = [{ v: d, fb: `Tu as donné la quantité consommée en ${n} minutes. Une vitesse se rapporte à une minute : divise par la durée.`, erreur: "quantité prise pour une vitesse" }];
      if (Math.abs(vf - v) > 0.3 * v) pieges.push({ v: Math.round(vf * 10) / 10, fb: `Tu as divisé la valeur lue à ${tb} min. La vitesse se calcule avec l’écart entre les deux lectures.`, erreur: E_VAL });
      questions.push({ type: "nombre", q: `Quelle est la vitesse de consommation de l’O₂ entre ${ta} min et ${tb} min ?`, reponse: v, tol: { rel: 0.15 }, unite: `${U} par minute`, indice: "Une vitesse est une quantité consommée divisée par une durée.", pieges });
    }
    const corr = [{ t: `Le matériel : ${levures ? "des levures" : "des mitochondries isolées"} ; ${marques.map((m) => `${m.txt} injecté à ${m.t} min`).join(", ")}.` }];
    if (lin2) corr.push({ t: `Entre ${lin2.ta} et ${lin2.tb} min, l’O₂ passe de ${Math.round(O2(lin2.ta))} à ${Math.round(O2(lin2.tb))} ${U} : ${Math.round(O2(lin2.ta) - O2(lin2.tb))} ${U} consommés.` });
    if (lin2) corr.push({ t: `La vitesse : ${Math.round(O2(lin2.ta) - O2(lin2.tb))} / ${lin2.tb - lin2.ta} = ${Math.round((O2(lin2.ta) - O2(lin2.tb)) / (lin2.tb - lin2.ta))} ${U} par minute. L’O₂ baisse en ligne droite : la vitesse est constante.` });
    if (ET) corr.push({ t: `Un dosage de l’éthanol le confirme : absent jusqu’à 15 min, il atteint ${Math.round(ET(25))} ${U} à 25 min.` });
    corr.push({ t: "Une grandeur se lit par ses écarts, jamais par une seule valeur ; un témoin ne change qu’une chose." });
    return { enonce: `<p>Un ExAO suit ${levures ? "une culture de levures dans un bioréacteur" : "des mitochondries isolées dans un milieu riche en O₂"} (courbes modèles, quantités en ${U}). ${scen === "ferm" ? "Le bioréacteur est fermé : l’O₂ n’est plus renouvelé." : ""}</p>`, figure, questions, correction: corr };
  },
};

/* ---------- 2 : compter les ATP ---------- */
const E_INV = "investissement de 2 ATP oublié", E_UN = "un seul pyruvate compté", E_DEC = "décarboxylation oxydative oubliée", E_RHATP = "coenzyme compté comme un ATP", E_FAD = "FADH₂ compté comme un NADH,H⁺", E_GLYC = "glycolyse comptée dans le bilan des pyruvates",
  E_UNGLU = "un seul glucose compté", E_FERM38 = "fermentation confondue avec la respiration", E_FERMPLUS = "la fermentation produit de l’ATP en plus", E_KREBS = "cycle de Krebs pris pour la source de l’ATP", E_GLYCOUBLIE = "glycolyse oubliée du total";
const ex2 = {
  id: "bilan", titre: "Compter les ATP", niveau: 2,
  capacites: [...CAP("1.1.5", "1.1.7", "1.1.10")],
  erreurs: [E_INV, E_UN, E_DEC, E_RHATP, E_FAD, E_GLYC, E_FERM38, E_FERMPLUS, E_KREBS, E_GLYCOUBLIE, E_PLUSATP, E_UNGLU, "fermentation lactique prise pour alcoolique", "CO₂ de la respiration compté pour la fermentation"],
  gen(h) {
    const kind = h.pick(["glyc", "pyr", "resp", "ferm"]);
    const NB = `<p><i>NB : la réoxydation de 1 ${NADH} libère ${TAUX.NADH} ATP et celle de 1 FADH<sub>2</sub> libère ${TAUX.FADH2} ATP.</i></p>`;
    const pieges = (l) => l.filter((x, i, a) => a.findIndex((y) => y.v === x.v) === i);
    if (kind === "glyc") {
      const n = h.int(1, 3), g = glycolyse(n), g1 = glycolyse(1);
      return {
        enonce: `<p>Document : pour un glucose, la glycolyse forme ${g1.atpBrut} ATP et en consomme ${g1.invest} pour activer le glucose ; elle forme aussi ${g1.nadh} ${NADH} et ${g1.pyr} pyruvates. Une cellule dégrade ${pl(n, "glucose")}.</p>`,
        questions: [{ type: "nombre", q: `Quel est le bilan net d’ATP de la glycolyse de ${pl(n, "glucose")} ?`, reponse: g.atp, tol: { abs: 0.5 }, unite: "ATP", indice: "Les ATP formés ne sont pas tous gagnés : retire ceux qui ont servi à l’activation.",
          pieges: pieges([{ v: g.atpBrut, fb: `Tu as oublié l’investissement : ${g.invest} ATP ont servi à activer ${pl(n, "glucose")}.`, erreur: E_INV }, ...(n > 1 ? [{ v: g1.atp, fb: `Tu n’as compté qu’un glucose : il y en a ${n}.`, erreur: E_UNGLU }] : [{ v: 0, fb: `Tu n’as compté qu’une moitié du glucose : un glucose donne deux moitiés à 3 C, soit ${g.atp} ATP nets.`, erreur: E_UN }])]) },
          { type: "nombre", q: `Combien de ${NADH.replace("<sup>+</sup>", "⁺")} la glycolyse de ${pl(n, "glucose")} forme-t-elle ?`, reponse: g.nadh, tol: { abs: 0.5 }, unite: "", indice: "Chaque pyruvate formé a un (NADH, H⁺) à son compte.", pieges: pieges([{ v: g.nadh / 2, fb: "Tu as compté un (NADH, H⁺) par glucose : il y en a un par pyruvate, donc deux par glucose.", erreur: E_UN }]) }],
        correction: [{ t: `${n} glucose${n > 1 ? "s" : ""} : ${g.pyr} moitiés à 3 C.` }, { t: `ATP : ${g.pyr} × ${g1.atpBrut / 2} = ${g.atpBrut} formés, moins ${g.invest} investis : ${g.atp} nets.` }, { t: `${NADH.replace("<sup>+</sup>", "⁺")} : ${g.nadh}.` }],
      };
    }
    if (kind === "pyr") {
      const n = h.int(1, 4), m = matrice(n), m1 = matrice(1), tot = m.nadh * TAUX.NADH + m.fadh * TAUX.FADH2 + m.atp;
      const gly = n % 2 === 0 ? (n / 2) * (2 + 2 * TAUX.NADH) : null;
      return {
        enonce: `<p>Document : par pyruvate, la décarboxylation oxydative libère ${m1.decarb.co2} CO<sub>2</sub> et ${m1.decarb.nadh} ${NADH} ; un tour de cycle de Krebs libère ${m1.cycle.co2} CO<sub>2</sub>, ${m1.cycle.nadh} ${NADH}, ${m1.cycle.fadh} FADH<sub>2</sub> et ${m1.cycle.atp} ATP.</p>${NB}<p>On considère l’oxydation complète de ${pl(n, "pyruvate")} dans la mitochondrie.</p>`,
        questions: [
          { type: "nombre", q: `Quel est le bilan en ATP de cette oxydation, chaîne comprise (barème indicatif : 0,5 pt) ?`, reponse: tot, tol: { abs: 0.5 }, unite: "ATP", indice: "Compte les coenzymes réduits des deux étapes, applique les taux du NB, puis ajoute l’ATP du cycle.",
            pieges: pieges([{ v: n * (m1.cycle.nadh * TAUX.NADH + m1.cycle.fadh * TAUX.FADH2 + m1.cycle.atp), fb: "Tu as oublié la décarboxylation oxydative : chaque pyruvate libère déjà un (NADH, H⁺).", erreur: E_DEC },
              { v: n * ((m1.nadh + m1.fadh) * TAUX.NADH + m1.atp), fb: "Tu as compté le FADH₂ comme un (NADH, H⁺) : ses taux ne sont pas égaux (NB).", erreur: E_FAD },
              ...(n > 1 ? [{ v: tot / n, fb: `Tu n’as compté qu’un pyruvate : il y en a ${n}.`, erreur: E_UN }] : []),
              ...(gly != null ? [{ v: tot + gly, fb: "Tu as compté la glycolyse dans le bilan des pyruvates : la question porte sur la mitochondrie.", erreur: E_GLYC }] : []),
              { v: m.atp, fb: "Tu n’as compté que l’ATP produit directement par le cycle. Les coenzymes réduits libèrent la plus grande part de l’ATP, par la chaîne.", erreur: E_KREBS }]) },
          { type: "nombre", q: `Combien de CO₂ cette oxydation libère-t-elle ?`, reponse: m.co2, tol: { abs: 0.5 }, unite: "CO₂", indice: "Additionne le CO₂ de la décarboxylation et celui du cycle, pour chaque pyruvate.", pieges: pieges([{ v: m.cycle.co2, fb: "Tu as oublié le CO₂ de la décarboxylation oxydative.", erreur: E_DEC }, ...(n > 1 ? [{ v: m1.co2, fb: `Tu n’as compté qu’un pyruvate : il y en a ${n}.`, erreur: E_UN }] : [])]) }],
        correction: [{ t: `Par pyruvate : ${m1.nadh} ${NADH.replace("<sup>+</sup>", "⁺")}, ${m1.fadh} FADH₂, ${m1.atp} ATP, ${m1.co2} CO₂ ; pour ${pl(n, "pyruvate")} : ${m.nadh} (NADH, H⁺), ${m.fadh} FADH₂, ${m.atp} ATP.` }, { tex: `(${m.nadh} \\times ${TAUX.NADH}) + (${m.fadh} \\times ${TAUX.FADH2}) + ${m.atp} = ${tot}\\ \\text{ATP}`, r: "ligne de calcul au format du corrigé" }],
      };
    }
    if (kind === "resp") {
      const n = h.int(1, 3), r = respiration(n), r1 = respiration(1), rs = h.r() < 0.5;
      const doc = rs
        ? `<p>Document : par glucose, la glycolyse forme ${r1.g.atp} ATP nets et ${r1.g.rh2} RH<sub>2</sub> ; la matrice forme ${r1.m.atp} ATP et ${r1.m.rh2} RH<sub>2</sub>. Les ${r1.rh2} RH<sub>2</sub> (${r1.nadh} ${NADH} et ${r1.fadh} FADH<sub>2</sub>) sont réoxydés par la chaîne.</p>`
        : `<p>Document : par glucose, hyaloplasme : ${r1.g.atp} ATP et ${r1.g.nadh} ${NADH} ; mitochondrie : ${r1.m.atp} ATP, ${r1.m.nadh} ${NADH} et ${r1.m.fadh} FADH<sub>2</sub>.</p>`;
      return {
        enonce: `${doc}${NB}<p>Une cellule respire ${pl(n, "glucose")}.</p>`,
        questions: [{ type: "nombre", q: `Quel est le bilan total en ATP de la respiration de ${pl(n, "glucose")} (barème indicatif : 0,5 pt) ?`, reponse: r.atp, tol: { abs: 0.5 }, unite: "ATP", indice: "Additionne l’ATP direct de chaque étape et celui de la chaîne, calculé avec les taux du NB.",
          pieges: pieges([{ v: n * (r1.g.atp + r1.m.atp + r1.rh2 * TAUX.NADH), fb: "Tu as compté le FADH₂ comme un (NADH, H⁺) : 2 ATP par FADH₂, 3 par (NADH, H⁺).", erreur: E_FAD },
            { v: n * (r1.g.atp + r1.m.atp + r1.rh2), fb: "Tu as compté chaque coenzyme comme un ATP : sa réoxydation en libère 3 ou 2.", erreur: E_RHATP },
            { v: n * (r1.g.atp + r1.m.atp), fb: "Tu n’as compté que l’ATP produit directement par la glycolyse et le cycle : la chaîne en forme l’essentiel.", erreur: E_KREBS },
            { v: n * (r1.m.atp + r1.chaine), fb: "Tu as oublié l’ATP de la glycolyse dans le total.", erreur: E_GLYCOUBLIE }]) }],
        correction: [{ t: `Par glucose : ${r1.g.atp} (glycolyse) + ${r1.m.atp} (matrice) + ${r1.nadh} × ${TAUX.NADH} + ${r1.fadh} × ${TAUX.FADH2} (chaîne) = ${r1.atp} ATP.` }, { t: `Pour ${pl(n, "glucose")} : ${n} × ${r1.atp} = ${r.atp} ATP. Ce sont les taux du sujet : ils font ${r1.atp}, pas une constante mesurée.` }],
      };
    }
    const n = h.int(1, 3), type = h.pick(["alc", "lac"]), f = fermentation(n, type), f1 = fermentation(1, type), r1 = respiration(1);
    return {
      enonce: `<p>${type === "alc" ? "Une levure (fermentation alcoolique)" : "Une bactérie lactique (fermentation lactique)"} dégrade ${pl(n, "glucose")} sans dioxygène.</p>`,
      questions: [
        { type: "nombre", q: `Combien d’ATP cette fermentation rapporte-t-elle (barème indicatif : 0,5 pt) ?`, reponse: f.atp, tol: { abs: 0.5 }, unite: "ATP", indice: "La réduction qui suit la glycolyse ne forme pas d’ATP : l’ATP de la fermentation est celui de la glycolyse.",
          pieges: pieges([{ v: n * r1.atp, fb: "Tu as pris la fermentation pour la respiration : sans O₂, la chaîne ne fonctionne pas.", erreur: E_FERM38 }, { v: 0, fb: "Tu as cru que sans O₂ il n’y a plus d’ATP : la glycolyse n’a pas besoin d’O₂.", erreur: E_PLUSATP }, { v: 2 * f.atp, fb: "Tu as cru que la fermentation produit de l’ATP en plus : la réduction de la molécule issue du pyruvate est une petite chute sans pompe.", erreur: E_FERMPLUS }]) },
        { type: "nombre", q: `Combien de CO₂ cette fermentation libère-t-elle ?`, reponse: f.co2, tol: { abs: 0.5 }, unite: "CO₂", indice: type === "alc" ? "Chaque pyruvate perd un CO₂ pour devenir de l’éthanal." : "Compte les carbones du pyruvate et de l’acide lactique.",
          pieges: pieges(type === "alc" ? [{ v: 0, fb: "Tu as confondu fermentation alcoolique et lactique : chez la levure, chaque pyruvate libère un CO₂.", erreur: "fermentation lactique prise pour alcoolique" }, { v: 6 * n, fb: "Tu as compté le CO₂ de la respiration : la fermentation n’oxyde pas le pyruvate en entier.", erreur: "CO₂ de la respiration compté pour la fermentation" }]
            : [{ v: f1.g.pyr * n, fb: "Tu as appliqué la fermentation alcoolique : dans la fermentation lactique, les 3 carbones restent dans le lactate.", erreur: "fermentation lactique prise pour alcoolique" }, { v: 6 * n, fb: "Tu as compté le CO₂ de la respiration : la fermentation n’oxyde pas le pyruvate en entier.", erreur: "CO₂ de la respiration compté pour la fermentation" }]) }],
      correction: [{ t: `Un glucose : ${f1.g.atp} ATP nets de glycolyse, aucun de plus. Pour ${pl(n, "glucose")} : ${f.atp} ATP.` }, { t: type === "alc" ? `Un CO₂ par pyruvate : ${f.co2} CO₂.` : "L’acide lactique garde les 3 carbones du pyruvate : aucun CO₂." }],
    };
  },
};

/* ---------- 3 : le rendement (BLOQUÉ : la valeur de 2 860 kJ n'est lue dans aucune source d'examen) ---------- */
const exRendement = {
  id: "rendement", titre: "Le rendement énergétique", niveau: 2,
  capacites: [...CAP("1.1.8")],
  erreurs: ["30,5 kJ par ATP oublié", "rapport du rendement inversé", "pourcentage oublié", "la respiration prise pour référence", "masse prise pour un nombre de moles"],
  gen(h) {
    const resp = h.r() < 0.5, n = resp ? respiration(1).atp : fermentation(1, "alc").atp, R = Math.round(rendement(n) * 10) / 10;
    const m = h.pick([9, 18, 36, 90]), mol = m / 180, Ej = Math.round(mol * n * ATP_KJ * 10) / 10;
    const pieges = [{ v: Math.round((n / GLUCOSE_KJ) * 1000) / 10, fb: "Tu as oublié l’énergie de l’ATP : ce nombre est un nombre de molécules, pas une énergie.", erreur: "30,5 kJ par ATP oublié" }, { v: Math.round((GLUCOSE_KJ / (n * ATP_KJ)) * 1000) / 10, fb: "Tu as inversé le rapport : le rendement est l’énergie utile divisée par l’énergie du glucose.", erreur: "rapport du rendement inversé" }, { v: Math.round(((n * ATP_KJ) / GLUCOSE_KJ) * 1000) / 1000, fb: "Tu as oublié de multiplier par 100.", erreur: "pourcentage oublié" }];
    return {
      enonce: `<p>L’oxydation complète d’une mole de glucose libère ${ent(GLUCOSE_KJ)} kJ ; l’hydrolyse d’une mole d’ATP en libère ${fr(ATP_KJ)}. La ${resp ? "respiration" : "fermentation"} forme ${n} ATP par glucose.</p>`,
      questions: [{ type: "nombre", q: "Quel est le rendement énergétique, en pourcentage (au dixième) ?", reponse: R, tol: { abs: 0.1 }, unite: "%", indice: "Énergie dans l’ATP, divisée par l’énergie du glucose, fois 100.", pieges },
        { type: "nombre", q: `Quelle énergie est stockée dans l’ATP quand ${m} g de glucose (M = 180 g/mol) sont dégradés ?`, reponse: Ej, tol: { rel: 0.02 }, unite: "kJ", indice: "Convertis d’abord la masse en moles.", pieges: [{ v: Math.round(m * n * ATP_KJ * 10) / 10, fb: "Tu as pris la masse pour un nombre de moles.", erreur: "masse prise pour un nombre de moles" }] }],
      correction: [{ t: `${n} × ${fr(ATP_KJ)} / ${ent(GLUCOSE_KJ)} × 100 ≈ ${fr(R)} %.` }, { t: `${m} g de glucose : ${fr(mol, 2)} mol ; énergie dans l’ATP : ${fr(Ej)} kJ.` }],
    };
  },
};

/* ---------- 4 : où se passe l'étape ? ---------- */
const L_HYALO = "dans le hyaloplasme", L_MATRICE = "dans la matrice de la mitochondrie", L_MI = "sur la membrane interne de la mitochondrie", L_ME = "sur la membrane externe de la mitochondrie", L_EIM = "dans l’espace intermembranaire";
const E_KH = "cycle de Krebs placé dans le hyaloplasme", E_DECH = "décarboxylation oxydative placée dans le hyaloplasme", E_CM = "chaîne respiratoire placée dans la matrice", E_FM = "fermentation placée dans la mitochondrie", E_AS = "ATP synthase placée sur la membrane externe", E_GM = "glycolyse placée dans la mitochondrie", E_ENZ = "enzyme du cycle placée dans le hyaloplasme", E_LDH = "enzyme de la fermentation placée dans la mitochondrie";
const OBJETS = [
  { q: "Où se déroule la glycolyse ?", vrai: L_HYALO, fl: [[L_MATRICE, E_GM, "Tu as placé la glycolyse dans la mitochondrie. Elle précède l’entrée du pyruvate : elle se fait dans le hyaloplasme."], [L_MI, E_GM, "Tu as placé la glycolyse dans la mitochondrie. Elle se fait avant, dans le hyaloplasme."]], k: "étape" },
  { q: "Où se déroule le cycle de Krebs ?", vrai: L_MATRICE, fl: [[L_HYALO, E_KH, "Tu as placé le cycle de Krebs dans le hyaloplasme. Il se déroule dans la mitochondrie, dans la matrice."], [L_MI, "cycle de Krebs placé sur la membrane interne", "Tu as placé le cycle sur la membrane interne : c’est le lieu de la chaîne respiratoire, le cycle est dans la matrice."]], k: "étape" },
  { q: "Où se déroule la décarboxylation oxydative du pyruvate ?", vrai: L_MATRICE, fl: [[L_HYALO, E_DECH, "Tu as laissé le pyruvate dans le hyaloplasme. Il entre dans la mitochondrie : la décarboxylation oxydative se fait dans la matrice."], [L_ME, "étape de la matrice placée sur la membrane externe", "La membrane externe laisse entrer le pyruvate ; la décarboxylation oxydative se fait dans la matrice."]], k: "étape" },
  { q: "Où se déroule la chaîne respiratoire ?", vrai: L_MI, fl: [[L_MATRICE, E_CM, "Tu as placé la chaîne respiratoire dans la matrice. Ses transporteurs sont logés dans la membrane interne."], [L_HYALO, "chaîne respiratoire placée dans le hyaloplasme", "La chaîne respiratoire est un ensemble de transporteurs de la membrane mitochondriale interne, pas du hyaloplasme."]], k: "étape" },
  { q: "Où se forme l’ATP par le retour des H⁺, dans la phosphorylation oxydative ?", vrai: L_MI, fl: [[L_ME, E_AS, "Tu as placé l’ATP synthase sur la membrane externe. Les sphères pédonculées sont fixées à la membrane interne."], [L_HYALO, "phosphorylation oxydative placée dans le hyaloplasme", "La phosphorylation oxydative est liée à la membrane interne : le gradient de H⁺ y est établi."]], k: "étape" },
  { q: "Où se déroule la fermentation ?", vrai: L_HYALO, fl: [[L_MATRICE, E_FM, "Tu as placé la fermentation dans la mitochondrie. Elle se fait dans le hyaloplasme, sans O₂ et sans mitochondrie."], [L_MI, E_FM, "Tu as placé la fermentation dans la mitochondrie. Elle se fait dans le hyaloplasme."]], k: "étape" },
  { q: "Un document indique que l’hexokinase est une enzyme repère de la glycolyse. Où se trouve-t-elle ?", vrai: L_HYALO, fl: [[L_MATRICE, E_GM, "Tu as placé une enzyme de la glycolyse dans la mitochondrie. La glycolyse se fait dans le hyaloplasme."], [L_MI, E_GM, "Tu as placé une enzyme de la glycolyse dans la mitochondrie. La glycolyse se fait dans le hyaloplasme."]], k: "enzyme" },
  { q: "Un document indique que la citrate synthase est une enzyme repère du cycle de Krebs. Où se trouve-t-elle ?", vrai: L_MATRICE, fl: [[L_HYALO, E_ENZ, "Tu as placé une enzyme du cycle dans le hyaloplasme. Le cycle de Krebs se déroule dans la mitochondrie."], [L_ME, "enzyme du cycle placée sur la membrane externe", "Le cycle de Krebs se déroule dans la matrice, pas sur la membrane externe."]], k: "enzyme" },
  { q: "Un document indique que la MDH est une enzyme repère du cycle de Krebs. Où se trouve-t-elle ?", vrai: L_MATRICE, fl: [[L_HYALO, E_ENZ, "Tu as placé une enzyme du cycle dans le hyaloplasme. Le cycle de Krebs se déroule dans la mitochondrie."], [L_EIM, "enzyme du cycle placée dans l’espace intermembranaire", "Le cycle de Krebs se déroule dans la matrice, pas entre les deux membranes."]], k: "enzyme" },
  { q: "Un document indique que la LDH catalyse la production d’acide lactique. Où se trouve-t-elle ?", vrai: L_HYALO, fl: [[L_MATRICE, E_LDH, "Tu as placé une enzyme de la fermentation dans la mitochondrie. La fermentation se fait dans le hyaloplasme."], [L_MI, E_LDH, "Tu as placé une enzyme de la fermentation dans la mitochondrie. La fermentation se fait dans le hyaloplasme."]], k: "enzyme" },
];
const ex4 = {
  id: "localisation", titre: "Où se passe l’étape ?", niveau: 1,
  capacites: [...CAP("1.1.2", "1.1.6")],
  erreurs: [E_GM, E_KH, E_DECH, E_CM, E_FM, E_AS, E_ENZ, E_LDH, "cycle de Krebs placé sur la membrane interne", "chaîne respiratoire placée dans le hyaloplasme", "phosphorylation oxydative placée dans le hyaloplasme", "étape de la matrice placée sur la membrane externe", "enzyme du cycle placée sur la membrane externe", "enzyme du cycle placée dans l’espace intermembranaire"],
  gen(h) {
    const [a, b] = h.melange(OBJETS).slice(0, 2);
    const mk = (o) => ({ type: "qcm", q: o.q, options: h.melange([opt(o.vrai, true), ...o.fl.map(([t, e, fb]) => opt(t, false, fb, e))]) });
    return {
      enonce: "<p>Un document présente les étapes de la libération de l’énergie du glucose dans une cellule.</p>",
      questions: [mk(a), mk(b)],
      correction: [a, b].map((o) => ({ t: `${o.q.replace(/ \?$/, "")} : ${o.vrai}.` })),
    };
  },
};

/* ---------- 5 : un inhibiteur, une chaîne d'explication ---------- */
const E_CAUSE = "ATP supposé réserve : il tiendrait", E_DECAT = "découpleur supposé faire plus d’ATP", E_SENS = "sens des H⁺ inversé", E_CIBLE = "cible d’un inhibiteur confondue", E_GLYIND = "glycolyse supposée indépendante de la chaîne", E_FERMOK = "fermentation supposée aussi rentable", E_INV_AGENT = "effet de l’inhibiteur inversé", E_INV_O2 = "effet de l’absence d’O₂ inversé";
const ATP_R = respiration(1).atp, ATP_F = fermentation(1, "alc").atp;
const AGENTS = {
  cyanure: { don: "Le cyanure se fixe sur le complexe IV de la chaîne respiratoire.", eff: [["la consommation d’O₂", "elle s’arrête", "elle augmente", E_CYAN, "Tu as cru que le cyanure accélère la respiration. En bloquant le dernier complexe, il arrête le passage des électrons : l’O₂ n’est plus consommé."], ["l’ATP formé par la chaîne", "il baisse", "il augmente", E_INV_AGENT, "Tu as inversé l’effet du cyanure. Sans passage des électrons, les H⁺ ne sont plus pompés, le gradient s’effondre et l’ATP de la chaîne n’est plus formé.", [E_CAUSE, "Tu as pris l’ATP pour une réserve qui tiendrait. Sans la chaîne, l’ATP formé par elle n’est plus refait : il baisse."]]],
    chaines: [opt("cyanure → complexe IV bloqué → électrons arrêtés → gradient de H⁺ effondré → ATP en baisse", true), opt("cyanure → complexe IV bloqué → O₂ consommé plus vite → plus de H⁺ pompés → ATP en hausse", false, "Tu as cru que le cyanure accélère la respiration. Électrons arrêtés signifie O₂ non consommé, pas consommé plus vite.", E_CYAN), opt("cyanure → complexe IV bloqué → électrons arrêtés → réserve d’ATP entamée → ATP stable des heures", false, "Tu as pris l’ATP pour une réserve. Il est refait sans cesse : sans la chaîne, l’ATP de la cellule s’épuise vite.", E_CAUSE)], conclu: "le cyanure bloque le complexe IV : les électrons s’arrêtent, les H⁺ ne sont plus pompés, l’ATP de la chaîne baisse." },
  decoupleur: { don: "Une molécule X rend la membrane mitochondriale interne perméable aux H⁺ (comme l’UCP).", eff: [["l’ATP formé", "il baisse", "il augmente", E_DECAT, "Tu as cru qu’un découpleur fait plus d’ATP. Les H⁺ reviennent sans passer par l’ATP synthase : l’ATP baisse."], ["la chaleur libérée", "elle augmente", "elle diminue", "énergie supposée détruite", "Le gradient de H⁺ qui se dissipe libère son énergie sous forme de chaleur : elle augmente."]],
    chaines: [opt("molécule X → membrane perméable aux H⁺ → H⁺ de retour hors ATP synthase → gradient dissipé → chaleur, peu d’ATP", true), opt("molécule X → membrane perméable aux H⁺ → H⁺ de retour par l’ATP synthase → plus d’ATP → chaleur", false, "Tu as cru qu’un découpleur fait de l’ATP. Les H⁺ qui passent par la fuite ne font pas tourner l’ATP synthase.", E_DECAT), opt("molécule X → membrane perméable aux H⁺ → H⁺ sortis vers l’espace → gradient renforcé → plus d’ATP", false, "Tu as inversé le sens des H⁺ : la fuite les laisse revenir vers la matrice, le gradient diminue.", E_SENS)], conclu: "la molécule X laisse revenir les H⁺ sans passer par l’ATP synthase : le gradient se dissipe en chaleur, l’ATP baisse." },
  dg: { don: "Le 2-DG inhibe l’hexokinase, l’enzyme qui catalyse le premier pas de la glycolyse, dans le hyaloplasme. On l’étudie pour réduire les divisions de cellules cancéreuses, qui se divisent sans cesse.", eff: [["l’acide pyruvique formé", "il diminue", "il augmente", E_INV_AGENT, "Tu as inversé l’effet du 2-DG. L’hexokinase inhibée transforme peu de glucose : il se forme peu d’acide pyruvique."], ["l’ATP formé par la cellule", "il baisse", "il augmente", E_INV_AGENT, "Tu as inversé l’effet du 2-DG. Moins de glucose transformé, c’est moins d’acide pyruvique et moins d’ATP, sans compensation possible."]],
    chaines: [opt("2-DG → hexokinase inhibée → peu d’acide pyruvique → peu d’ATP → moins de divisions", true), opt("2-DG → chaîne inhibée → peu de RH₂ réoxydés → peu d’ATP → moins de divisions", false, "Tu as visé la chaîne respiratoire. L’hexokinase est une enzyme du hyaloplasme, au tout début de la glycolyse.", E_CIBLE), opt("2-DG → hexokinase inhibée → fermentation accrue → autant d’ATP → autant de divisions", false, `Tu as supposé la fermentation aussi rentable. Elle ne rapporte que ${ATP_F} ATP par glucose : moins de glucose transformé, c’est moins d’ATP.`, E_FERMOK)], conclu: "le 2-DG inhibe l’hexokinase : peu d’acide pyruvique, peu d’ATP, moins de divisions cellulaires." },
  sansO2: { don: "On coupe l’arrivée d’O₂ d’une culture de levures, sans ajouter d’autre molécule.", eff: [["l’ATP formé par glucose", "il baisse", "il augmente", E_INV_O2, `Tu as inversé l’effet de l’absence d’O₂. Sans O₂, la chaîne s’arrête : il ne reste que les ${ATP_F} ATP de la glycolyse, au lieu de ${ATP_R}.`], ["la chaîne respiratoire", "elle s’arrête", "elle continue", "oxygène supposé fourni par le glucose", "Tu as cru que le glucose fournit l’oxygène. Sans O₂, les électrons n’ont plus d’accepteur final : la chaîne s’arrête."]],
    chaines: [opt(`sans O₂ → chaîne arrêtée → RH₂ refaits en R par fermentation → glycolyse seule → ${ATP_F} ATP par glucose`, true), opt("sans O₂ → chaîne arrêtée → glycolyse indépendante de la chaîne → R toujours refaits → ATP inchangé", false, "Tu as cru la glycolyse indépendante de la chaîne. Sans fermentation, plus rien ne refait les R : la glycolyse dépend d’une voie qui les refait.", E_GLYIND), opt(`sans O₂ → chaîne arrêtée → fermentation productrice → ATP en plus → plus de ${ATP_R} ATP`, false, "Tu as cru la fermentation productrice d’ATP. Sa réduction ne forme aucun ATP : le bilan tombe à celui de la glycolyse.", E_FERMPLUS)], conclu: `sans O₂, la chaîne s’arrête ; la fermentation refait les R, la glycolyse continue seule : ${ATP_F} ATP par glucose.` },
};
const ex5 = {
  id: "inhibiteur", titre: "Un inhibiteur, une chaîne d’explication", niveau: 3,
  capacites: [...CAP("1.1.3", "1.1.4", "1.1.5")],
  erreurs: [E_CYAN, E_CAUSE, E_DECAT, "énergie supposée détruite", E_FERMOK, E_PLUSATP, "oxygène supposé fourni par le glucose", E_CIBLE, E_SENS, E_GLYIND, E_FERMPLUS, E_INV_AGENT, E_INV_O2, "effet de l’agent ignoré", "témoin oublié", E_TEMOIN_REP],
  gen(h) {
    const cle = h.pick(Object.keys(AGENTS)), A = AGENTS[cle], [nom, bas, haut, err, fb, neutre] = h.pick(A.eff);
    const ag = { cyanure: "le cyanure", decoupleur: "la molécule X", dg: "le 2-DG", sansO2: "l’O₂" }[cle];
    const X = {
      cyanure: { base: "mesurer l’O₂ consommé et l’ATP formé par des mitochondries isolées", comp: "avec et sans cyanure", seul: "avec le cyanure seulement", deux: "avec le cyanure, deux fois de suite", att: "au cyanure" },
      decoupleur: { base: "mesurer l’O₂ consommé et l’ATP formé par des mitochondries isolées", comp: "avec et sans la molécule X", seul: "avec la molécule X seulement", deux: "avec la molécule X, deux fois de suite", att: "à la molécule X" },
      dg: { base: "mesurer l’activité de l’hexokinase et l’ATP formé", comp: "avec et sans 2-DG", seul: "avec le 2-DG seulement", deux: "avec le 2-DG, deux fois de suite", att: "au 2-DG" },
      sansO2: { base: "mesurer l’ATP formé par glucose", comp: "avec et sans O₂", seul: "sans O₂ seulement", deux: "sans O₂, deux fois de suite", att: "à l’absence d’O₂" },
    }[cle];
    return {
      enonce: `<p>${A.don} Les noms des molécules et des enzymes sont donnés comme dans un document.</p>`,
      questions: [
        { type: "qcm", q: `Que devient ${nom} ?`, options: h.melange([opt(bas, true), opt(haut, false, fb, err), (haut === "elle continue" ? opt("elle s’accélère", false, "Tu as cru que l’absence d’O₂ accélère la chaîne. Sans accepteur final, les électrons ne passent plus : elle s’arrête.", E_INV_O2) : opt(bas.startsWith("elle") ? "elle ne change pas" : "il ne change pas", false, neutre ? neutre[1] : `Tu as cru que ${ag} n’agit pas sur cette grandeur : relis son point d’action sur la voie.`, neutre ? neutre[0] : "effet de l’agent ignoré"))]) },
        { type: "qcm", q: "Quelle chaîne d’explication est correcte ? (quatre flèches, comme dans les corrigés)", options: h.melange(A.chaines) },
        { type: "qcm", q: "Quelle expérience éprouve l’hypothèse ainsi formulée ?", options: h.melange([opt(`${X.base}, ${X.comp}`, true), opt(`${X.base}, ${X.seul}`, false, `Sans témoin, on ne sait pas attribuer l’effet ${X.att} : il faut comparer ${X.comp}.`, "témoin oublié"), opt(`${X.base}, ${X.deux}`, false, `Tu as pris une répétition pour un témoin. Refaire la même expérience ne la compare à rien : il faut comparer ${X.comp}.`, E_TEMOIN_REP)]) },
      ],
      correction: [{ t: `Hypothèse : ${A.conclu}` }, { t: `Pour l’éprouver : comparer ${X.comp}, en ne changeant que ce facteur.` }, { t: `${nom[0].toUpperCase()}${nom.slice(1)} : ${bas}.` }],
    };
  },
};

/* ---------- 6 : restituer les connaissances (Partie I) ---------- */
const E_LOC = "étape placée dans le mauvais compartiment", E_AL = "fermentations alcoolique et lactique confondues", E_ODON = "O₂ pris pour le donneur d’électrons", E_EH = "électrons et H⁺ confondus", E_TURB = "turbine prise pour une pompe", E_MEMB = "membranes externe et interne confondues", E_AUTRE = "étape définie à la place d’une autre", E_ATPBRUT = "ATP brut surévalué";
const DEFS = [
  { t: "la respiration cellulaire", vrai: "dégradation complète d’une molécule organique en présence de dioxygène, avec libération d’énergie, de CO₂ et d’eau", fl: [["dégradation incomplète du glucose dans le hyaloplasme, sans dioxygène, avec production d’acide lactique et libération d’une faible énergie", "fermentation confondue avec la respiration", "Tu as défini la fermentation. La respiration est une dégradation complète, qui exige du dioxygène."], ["dégradation du glucose dans le hyaloplasme en deux pyruvates, avec formation d’ATP et de RH₂ et libération d’une partie de l’énergie", E_AUTRE, "Tu as défini la glycolyse, seulement la première étape de la respiration."]] },
  { t: "la fermentation alcoolique", vrai: "dégradation incomplète du glucose, sans dioxygène, avec production d’éthanol, de CO₂ et de peu d’énergie", fl: [["dégradation incomplète du glucose, sans dioxygène, avec production d’acide lactique et de peu d’énergie", E_AL, "Tu as défini la fermentation lactique : elle ne libère pas de CO₂."], ["dégradation complète du glucose en présence de dioxygène, avec production d’éthanol et de beaucoup d’énergie", "fermentation confondue avec la respiration", "Tu as exigé du dioxygène : la fermentation se fait sans lui, et l’oxydation y est incomplète."]] },
  { t: "la fermentation lactique", vrai: "dégradation incomplète du glucose dans le hyaloplasme en absence du dioxygène (en anaérobiose) avec production de l’acide lactique et d’une faible quantité d’énergie", fl: [["dégradation incomplète du glucose dans le hyaloplasme, en absence de dioxygène, avec production d’éthanol, de CO₂ et d’une faible quantité d’énergie", E_AL, "Tu as défini la fermentation alcoolique : elle libère du CO₂ et de l’éthanol."], ["dégradation complète du glucose dans la mitochondrie, en présence de dioxygène, avec production d’acide lactique et d’une grande quantité d’énergie", E_FM, "Tu as placé la fermentation dans la mitochondrie, avec du dioxygène : elle se fait dans le hyaloplasme, sans dioxygène."]], cite: "RR 34F, session de rattrapage 2024, Partie I, question 1 : « Accepter toute définition correcte tel que : Dégradation incomplète du glucose dans le hyaloplasme en absence du dioxygène (en anaérobiose) avec production de l’acide lactique et d’une faible quantité d’énergie »." },
  { t: "la glycolyse", vrai: "dégradation d’une molécule de glucose dans le hyaloplasme en deux molécules de pyruvate, avec formation d’ATP et de RH₂", fl: [["dégradation de l’acétyl-CoA dans la matrice, avec libération de CO₂ et formation de RH₂ et d’un peu d’ATP", E_AUTRE, "Tu as défini le cycle de Krebs, qui se déroule dans la matrice."], ["transfert des électrons des RH₂ à l’O₂ dans la membrane interne, avec pompage de H⁺ et formation d’eau", E_AUTRE, "Tu as défini la chaîne respiratoire."]] },
  { t: "la chaîne respiratoire", vrai: "ensemble de transporteurs d’électrons de la membrane mitochondriale interne, responsables des réactions d’oxydoréduction", fl: [["ensemble de réactions de la matrice qui dégradent l’acétyl-CoA en CO₂ en formant des coenzymes réduits", E_AUTRE, "Tu as défini le cycle de Krebs : la chaîne respiratoire est logée dans la membrane interne."], ["ensemble de protéines de la membrane externe qui fabriquent l’ATP à partir de l’ADP et du Pi", E_MEMB, "Tu as confondu les membranes : la chaîne est dans la membrane interne, et ce sont les sphères pédonculées qui forment l’ATP."]], cite: "NR 32F, session normale 2024, filière SVT, Partie I : « Accepter toute définition correcte telle que : ensemble de transporteurs d’électrons au niveau de la membrane mitochondriale interne responsables des réactions d’oxydoréduction »." },
  { t: "la phosphorylation oxydative", vrai: "formation d’ATP à partir d’ADP et de Pi, grâce au retour des H⁺ par les sphères pédonculées", fl: [["formation d’ATP dans le hyaloplasme, par la dégradation du glucose en pyruvate", E_LOC, "Tu as décrit l’ATP de la glycolyse. La phosphorylation oxydative est liée à la chaîne, dans la membrane interne."], ["pompage des H⁺ de la matrice vers l’espace intermembranaire par la chaîne", E_TURB, "Tu as décrit le travail des pompes. La phosphorylation oxydative est le retour des H⁺ par les sphères pédonculées."]] },
];
const QCM_NS = [
  { q: "La dégradation du glucose dans le hyaloplasme libère du CO₂ lors de la transformation :", ok: "du pyruvate en éthanol", fl: [["de l’éthanol en pyruvate", "réaction écrite à l’envers", "Tu as écrit la réaction à l’envers : le CO₂ est libéré quand le pyruvate devient éthanol."], ["du pyruvate en acide lactique", E_AL, "Tu as pris la fermentation lactique : elle ne libère pas de CO₂."], ["de l’acide lactique en pyruvate", E_AL, "Tu as mêlé fermentation lactique et sens inversé : le CO₂ est libéré quand le pyruvate devient éthanol (il perd un carbone en devenant éthanal)."]], n: 1 },
  { q: "La glycolyse permet de produire à partir d’une molécule de glucose :", ok: "2 pyruvates, 2ATP et 2NADH,H⁺", fl: [["2 pyruvates, 2ATP et 2NAD⁺", "coenzyme non réduit", "Tu as écrit la forme oxydée : la glycolyse forme des coenzymes réduits, NADH,H⁺."], ["2 pyruvates, 6ATP et 2NADH,H⁺", E_ATPBRUT, "Tu as surévalué l’ATP : le bilan net est de 2 ATP."], ["2 pyruvates, 6ATP et 2NAD⁺", E_ATPBRUT, "Tu as surévalué l’ATP et écrit la forme oxydée du coenzyme."]], n: 2 },
  { q: "Les réactions de fermentation dans le sarcoplasme sont des réactions :", ok: "anaérobies qui produisent du lactate et de l’ATP", fl: [["aérobies qui produisent du lactate et du CO₂", E_AL, "La fermentation est anaérobie ; la fermentation lactique ne libère pas de CO₂."], ["anaérobies qui produisent de l’éthanol et du CO₂", E_AL, "Tu as pris la fermentation alcoolique : dans le sarcoplasme, la fermentation produit du lactate."], ["aérobies qui produisent de l’éthanol et de l’ATP", "fermentation confondue avec la respiration", "La fermentation ne demande pas de dioxygène : elle est anaérobie."]], n: 3 },
];
const VFS = [
  { s: "les électrons traversent la membrane interne, de la matrice vers l’espace intermembranaire", vrai: false, fb: "Tu as confondu électrons et H⁺ : les électrons passent de complexe en complexe ; ce sont les H⁺ qui sont pompés à travers la membrane.", e: E_EH },
  { s: "le dioxygène reçoit les électrons à la fin de la chaîne respiratoire", vrai: true, fb: "Tu as pris l’O₂ pour le donneur d’électrons : il les reçoit, c’est l’accepteur final.", e: E_ODON },
  { s: "la fermentation forme de l’ATP en plus de celui de la glycolyse", vrai: false, fb: "Tu as cru la fermentation productrice d’ATP : elle refait les R, sans former d’ATP.", e: E_FERMPLUS },
  { s: "le cycle de Krebs forme la plus grande part de l’ATP de la respiration", vrai: false, fb: "Tu as pris le cycle de Krebs pour la source de l’ATP : il forme surtout des RH₂, dont la chaîne tire l’ATP.", e: E_KREBS },
  { s: "les H⁺ reviennent dans la matrice par les sphères pédonculées", vrai: true, fb: "Tu as nié le retour des H⁺ : c’est lui qui fait tourner les sphères pédonculées et forme l’ATP.", e: E_TURB },
  { s: "la glycolyse se déroule dans la mitochondrie", vrai: false, fb: "Tu as placé la glycolyse dans la mitochondrie : elle se déroule dans le hyaloplasme.", e: E_GM },
];
function svgMito(k) {
  const pos = [[56, 150], [78, 160], [280, 100], [250, 220], [250, 16], [445, 130]], [x, y] = pos[k];
  let g = `<ellipse cx="250" cy="160" rx="200" ry="120" fill="none" stroke="${ENC}" stroke-width="3"/><ellipse cx="250" cy="160" rx="172" ry="96" fill="${FOND}" stroke="${ENC}" stroke-width="3"/>`;
  [-90, -30, 30, 90].forEach((dx, i) => { const yy = 160 + (i % 2 ? 1 : -1) * 96 * Math.sqrt(1 - (dx / 172) ** 2); g += `<line x1="${250 + dx}" y1="${yy.toFixed(1)}" x2="${250 + dx}" y2="${(yy + (i % 2 ? -62 : 62)).toFixed(1)}" stroke="${ENC}" stroke-width="5" stroke-linecap="round"/>`; });
  g += `<rect x="410" y="60" width="150" height="150" rx="8" fill="none" stroke="${GRIS}" stroke-width="2"/><line x1="420" y1="100" x2="550" y2="100" stroke="${ENC}" stroke-width="4"/><line x1="420" y1="112" x2="550" y2="112" stroke="${ENC}" stroke-width="4"/>`;
  [445, 490, 535].forEach((x0) => { g += `<line x1="${x0}" y1="112" x2="${x0}" y2="145" stroke="${ENC}" stroke-width="3"/><circle cx="${x0}" cy="165" r="18" fill="${FOND}" stroke="${ENC}" stroke-width="3"/>`; });
  const px = k === 5 ? 490 : x, py = k === 5 ? 165 : y;
  if (k === 4) g += `<line x1="250" y1="30" x2="250" y2="52" stroke="${ACC}" stroke-width="2.5"/><circle cx="250" cy="52" r="3.5" fill="${ACC}"/>`;   // entre les deux membranes (y = 40 et y = 64)
  g += `<circle cx="${px}" cy="${py}" r="14" fill="${FOND}" stroke="${ACC}" stroke-width="3"/><text x="${px}" y="${py + 5}" text-anchor="middle" font-size="16" font-weight="700" fill="${ENC}">${k + 1}</text>`;
  return `<svg viewBox="0 0 600 300" role="img" aria-label="Une mitochondrie en coupe, un repère numéroté, et un encart de la membrane interne agrandie">${g}</svg>`;
}
const NOMS_REP = ["membrane externe", "membrane interne", "crête", "matrice", "espace intermembranaire", "sphère pédonculée"];
const ART_REP = ["la membrane externe", "la membrane interne", "la crête", "la matrice", "l’espace intermembranaire", "la sphère pédonculée"];
const ex6 = {
  id: "restitution", titre: "Restituer les connaissances", niveau: 1,
  capacites: [...CAP("1.1.2", "1.1.5", "1.1.6")],
  erreurs: [E_LOC, E_AL, E_ODON, E_EH, E_TURB, E_MEMB, E_KREBS, E_FERMPLUS, E_GM, E_KH, E_CM, E_FM, E_INV, "fermentation confondue avec la respiration", "coenzyme non réduit", "réaction écrite à l’envers", "ordre des étapes inversé", "crête prise pour la matrice", E_SENS, E_AUTRE, E_ATPBRUT],
  gen(h) {
    const forme = h.pick(["definir", "qcm", "vf", "appariement", "seriation", "legender", "sens"]);
    const bareme = "<i>(0,25 pt par réponse, barème indicatif)</i>";
    if (forme === "definir") {
      const d = h.pick(DEFS);
      return { enonce: `<p>Partie I, restitution des connaissances : définir ${d.t}.</p>`, questions: [{ type: "qcm", q: `Quelle définition de ${d.t} est correcte ?`, options: h.melange([opt(d.vrai, true), ...d.fl.map(([t, e, fb]) => opt(t, false, fb, e))]) }],
        correction: [{ t: `${d.t[0].toUpperCase()}${d.t.slice(1)} : ${d.vrai}.` }, ...(d.cite ? [{ t: `Une définition acceptée, ${d.cite}` }] : [{ t: "Au bac, toute définition correcte est acceptée." }])] };
    }
    if (forme === "qcm") {
      const it = h.pick(QCM_NS);
      return { enonce: `<p>Partie I, QCM : une seule proposition est correcte (forme du sujet de 2024 de la filière PC, antérieur au cadre 2025). ${bareme}</p>`, questions: [{ type: "qcm", q: it.q, options: h.melange([opt(it.ok, true), ...it.fl.map(([t, e, fb]) => opt(t, false, fb, e))]) }], correction: [{ t: `Proposition correcte : « ${it.ok} ».` }] };
    }
    if (forme === "vf") {
      const s = h.melange(VFS).slice(0, 3);
      return { enonce: `<p>Partie I, vrai ou faux. ${bareme}</p>`, questions: s.map((x) => ({ type: "qcm", q: `Vrai ou faux : « ${x.s} » ?`, options: h.melange([opt(x.vrai ? "vrai" : "faux", true), opt(x.vrai ? "faux" : "vrai", false, x.fb, x.e)]) })), correction: s.map((x) => ({ t: `« ${x.s} » : ${x.vrai ? "vrai" : "faux"}.` })) };
    }
    if (forme === "appariement") {
      const bon = "glycolyse : hyaloplasme ; cycle de Krebs : matrice ; chaîne respiratoire : membrane interne", e1 = "glycolyse : matrice ; cycle de Krebs : hyaloplasme ; chaîne respiratoire : membrane interne", e2 = "glycolyse : hyaloplasme ; cycle de Krebs : membrane interne ; chaîne respiratoire : matrice";
      return { enonce: `<p>Partie I, appariement : associer chaque étape à son lieu. ${bareme}</p>`, questions: [{ type: "qcm", q: "Quel appariement est correct ?", options: h.melange([opt(bon, true), opt(e1, false, "Tu as permuté la glycolyse et le cycle de Krebs : la glycolyse précède l’entrée du pyruvate dans la mitochondrie.", E_LOC), opt(e2, false, "Tu as permuté le cycle de Krebs et la chaîne respiratoire : la chaîne est logée dans la membrane interne.", E_CM)]) }], correction: [{ t: bon }] };
    }
    if (forme === "seriation") {
      const bon = "glycolyse, décarboxylation oxydative, cycle de Krebs, chaîne respiratoire, phosphorylation oxydative";
      return { enonce: `<p>Partie I, sériation : ranger ces étapes dans l’ordre de leur déroulement. ${bareme}</p>`, questions: [{ type: "qcm", q: "Quel est l’ordre correct ?", options: h.melange([opt(bon, true), opt("décarboxylation oxydative, glycolyse, cycle de Krebs, chaîne respiratoire, phosphorylation oxydative", false, "Tu as placé la décarboxylation avant la glycolyse : elle transforme le pyruvate, que la glycolyse forme.", "ordre des étapes inversé"), opt("glycolyse, décarboxylation oxydative, chaîne respiratoire, cycle de Krebs, phosphorylation oxydative", false, "Tu as placé la chaîne avant le cycle : elle réoxyde les RH₂ que le cycle forme.", "ordre des étapes inversé")]) }], correction: [{ t: bon }] };
    }
    if (forme === "legender") {
      const k = h.int(0, 5);
      const autres = h.melange(NOMS_REP.filter((_, i) => i !== k)).slice(0, 2);
      const fbs = { "membrane externe": [E_MEMB, "Tu as confondu les deux membranes : la membrane externe est la plus extérieure."], "membrane interne": [E_MEMB, "Tu as confondu les deux membranes : la membrane interne forme les crêtes."], crête: ["crête prise pour la matrice", "Tu as confondu un repli de la membrane interne avec un compartiment."], matrice: ["crête prise pour la matrice", "Tu as confondu le compartiment central avec un repli de la membrane."], "espace intermembranaire": [E_MEMB, "Tu as confondu l’espace entre les membranes avec l’une d’elles."], "sphère pédonculée": [E_TURB, "Tu as confondu la sphère pédonculée avec une autre structure de la membrane."] };
      return { enonce: `<p>Partie I, légender le schéma : le repère ${k + 1} de la mitochondrie en coupe (l’encart montre la membrane interne agrandie). ${bareme}</p>`, figure: svgMito(k),
        questions: [{ type: "qcm", q: `Quel nom porte le repère ${k + 1} ?`, options: h.melange([opt(NOMS_REP[k], true), ...autres.map((a) => opt(a, false, `${fbs[a][1]} Le repère ${k + 1} est ${ART_REP[k]}.`, fbs[a][0]))]) }], correction: [{ t: `Repère ${k + 1} : ${NOMS_REP[k]}.` }] };
    }
    const bon = "a : de la matrice vers l’espace intermembranaire ; b : de l’espace intermembranaire vers la matrice";
    return { enonce: `<p>Partie I, forme du sujet de rattrapage 2024 de la filière PC (antérieur au cadre 2025) : déterminer le sens de déplacement des protons H⁺ dans la mitochondrie au cours du fonctionnement de a. la chaîne respiratoire ; b. la sphère pédonculée. ${bareme}</p>`,
      questions: [{ type: "qcm", q: "Quels sont les deux sens ?", options: h.melange([opt(bon, true), opt("a : de l’espace intermembranaire vers la matrice ; b : de la matrice vers l’espace intermembranaire", false, "Tu as inversé les deux sens : la chaîne pompe les H⁺ hors de la matrice, la sphère les laisse revenir.", E_SENS), opt("a : de la matrice vers l’espace intermembranaire ; b : de la matrice vers l’espace intermembranaire", false, "Tu as pris la sphère pédonculée pour une pompe : elle laisse revenir les H⁺ vers la matrice, et c’est ce retour qui fait l’ATP.", E_TURB)]) }], correction: [{ t: bon }] };
  },
};

export const EXERCICES = [ex1, ex2, ex4, ex5, ex6];
/** BLOQUÉ à la mise en ligne : 2 860 kJ par mole de glucose n'est lu dans aucune source d'examen (plan §9.3, B9). À remettre dans EXERCICES quand la valeur est vérifiée. */
export const EXERCICES_BLOQUES = [exRendement];
