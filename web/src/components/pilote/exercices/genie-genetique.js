// @ts-nocheck
/**
 * Les exercices de la leçon « Le génie génétique » (format v3). Format : voir modele.js.
 * Capacités : svt-svt 2.3.1, 2.3.2, 2.3.3 (docs/referentiel/svt-svt.yaml). Filière SVT seulement.
 * Plan : docs/refonte/specs/genie-genetique.md §7.
 *
 * Les séquences, les bouts collants, les nombres de morceaux, les positions des sites et les lots qui poussent
 * sont CALCULÉS par genie-genetique-outils.js : aucune réponse n'est écrite à la main. Enzymes tirées : EcoRI et
 * BamHI (sites vérifiés) ; chaque énoncé donne la séquence de reconnaissance et la coupure comme des données :
 * aucun site n'est à savoir. HindIII n'est pas tirée (sa séquence n'est pas relue sur une source).
 * Le tableau de la protéine Bt et les documents « lots » sont construits : ils le disent, d'après une règle établie.
 * Barèmes : tous « indicatifs » (aucun corrigé de Partie II de génie génétique n'est transcrit).
 * Répartition : niveau 1 (restitution : gabarits 5 et 8) 25 % ; niveaux 2 et 3 (raisonnement sur documents) 75 %.
 */
import {
  SITES, bouts, apparie, compl, rev, fragTire, morceauxHaut, nSitesDans, nbMorceauxLineaire, ETAPES, ETAPES_LONGUES, suite,
  CARTE, INSULINES, nbMot, deNb, nbOuAucun, PLASMIDE,
} from "../genie-genetique-outils.js";

const CAP = (...ids) => ids.map((id) => `svt-svt ${id}`);
const opt = (t, ok, fb, erreur) => (ok ? { t, ok: true } : { t, fb, erreur });
const NB = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const sq = (s) => `<b style="letter-spacing:.06em;white-space:nowrap">${s}</b>`;
const site = (enz) => `5′-${SITES[enz].seq}-3′`;
const coupeTxt = (enz) => { const S = SITES[enz]; return `entre ${S.seq[S.cut - 1]} et ${S.seq[S.cut]} sur chaque brin, lu de 5′ vers 3′`; };
const donnees = (enzs) => `<p><i>Données : ${enzs.map((e) => `${e} reconnaît ${site(e)} et coupe ${coupeTxt(e)}`).join(" ; ")}.</i></p>`;
const liste = (ns, sing = "le lot", plur = "les lots") => (ns.length === 0 ? "aucun lot" : ns.length === 1 ? `${sing} ${ns[0]}` : `${plur} ${ns.slice(0, -1).join(", ")} et ${ns[ns.length - 1]}`);

/* ---------- les figures : des jetons de couleur seulement ---------- */
const ENC = "var(--color-text-primary)", GRIS = "var(--color-text-secondary)", ACC = "var(--color-signal)", FOND = "var(--color-surface-base)";
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 22}" fill="${o.fill || ENC}" text-anchor="${o.anchor || "middle"}"${o.bold ? ' font-weight="700"' : ""}>${s}</text>`;
const sv = (w, h, label, inner, style = "") => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" focusable="false"${style ? ` style="${style}"` : ""}>${inner}</svg>`;
const pol = (cx, cy, R, f, k = 0) => [cx + (R + k) * Math.sin(2 * Math.PI * f), cy - (R + k) * Math.cos(2 * Math.PI * f)];
const arc = (cx, cy, R, f0, f1) => { const [x0, y0] = pol(cx, cy, R, f0), [x1, y1] = pol(cx, cy, R, f1); return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 ${((f1 - f0 + 1) % 1) > 0.5 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };

/** Deux brins de lettres, le brin du haut donné, le brin du bas calculé, les sites encadrés. */
function svgBrins(top, enzs) {
  const n = top.length, E = 34, w = 100 + n * E, x = (i) => 56 + i * E + E / 2;
  let g = T(24, 62, "5′", { size: 18, fill: GRIS }) + T(w - 24, 62, "3′", { size: 18, fill: GRIS }) + T(24, 128, "3′", { size: 18, fill: GRIS }) + T(w - 24, 128, "5′", { size: 18, fill: GRIS });
  [...top].forEach((c, i) => { g += T(x(i), 66, c, { bold: 1, size: 26 }) + T(x(i), 132, compl(c), { bold: 1, size: 26 }) + `<line x1="${x(i)}" x2="${x(i)}" y1="76" y2="104" stroke="${GRIS}" stroke-width="2"/>`; });
  enzs.forEach((enz, k) => {
    const S = SITES[enz]; let i = -1;
    while ((i = top.indexOf(S.seq, i + 1)) >= 0) g += `<rect x="${x(i) - E / 2}" y="34" width="${S.seq.length * E}" height="116" rx="4" fill="none" stroke="${k ? GRIS : ACC}" stroke-width="2.5"/>` + T(x(i) + (S.seq.length * E) / 2 - E / 2, 22, enz, { size: 24, bold: 1, fill: k ? ENC : ACC });
  });
  return sv(w, 168, "Un fragment d’ADN, deux brins, le site encadré", g);
}
/** Un bloc de la carte : titre, barre, cadre de la zone d'intérêt (nom au-dessus de la barre, bornes dessous), sites des deux enzymes.
 *  Pour chaque site : le trait part de la barre (ou du cadre s'il est dans la zone), le nom puis le nombre sont au bout, du côté du trait. */
function blocCarte(y0, titre, long, zone, sites, haut, nomZone, accent, tirets) {
  const X = (v) => 40 + (v / long) * 680, z0 = X(zone[0]), z1 = X(zone[1]);
  const lh = 32, top = y0 + 146, yB = top + 16 + nomZone.length * lh, bas = yB + 52;
  let g = T(40, y0 + 30, titre, { size: 30, fill: GRIS, anchor: "start" });
  g += `<rect x="40" y="${yB - 6}" width="680" height="12" fill="none" stroke="${GRIS}" stroke-width="2"/>`;
  g += `<rect x="${z0}" y="${top}" width="${z1 - z0}" height="${bas - top}" fill="none" stroke="${accent}" stroke-width="3"${tirets ? ' stroke-dasharray="6 4"' : ""}/>`;
  nomZone.forEach((l, i) => { g += T((z0 + z1) / 2, top + 6 + (i + 1) * lh, l, { size: 30 }); });
  g += T(z0 + 6, bas - 12, String(zone[0]), { size: 30, fill: GRIS, anchor: "start" }) + T(z1 - 6, bas - 12, String(zone[1]), { size: 30, fill: GRIS, anchor: "end" });
  Object.entries(sites).forEach(([enz, ps]) => ps.forEach((p) => {
    const x = X(p), dedans = x > z0 && x < z1, up = enz === haut;
    const y1 = up ? (dedans ? top : yB - 6) : (dedans ? bas : yB + 6), y2 = up ? y0 + 134 : bas + 44;
    g += `<line x1="${x}" x2="${x}" y1="${y1}" y2="${y2}" stroke="${ENC}" stroke-width="4"/>`;
    g += T(x, up ? y0 + 122 : bas + 88, enz, { size: 38, bold: 1 }) + T(x, up ? y0 + 80 : bas + 128, String(p), { size: 34, fill: GRIS });
  }));
  return { g, fin: bas + 140 };
}
/** La carte d'un fragment (partie codante, sites) et d'un plasmide (gène de résistance, sites). */
function svgCarte(c) {
  const F = c.fragment, P = c.plasmide;
  const f = blocCarte(0, "fragment d’ADN portant le gène", F.long, F.codante, F.sites, c.haut, ["partie", "codante"], ACC, false);
  const p = blocCarte(f.fin + 10, "plasmide (mis à plat)", P.long, P.resistance, P.sites, c.haut, ["gène de", "résistance"], GRIS, true);
  // plus haute que large : le plafond commun de 320 px la réduirait à un tiers de la colonne sur ordinateur
  return sv(760, p.fin, "Carte d’un fragment d’ADN et d’un plasmide, avec les sites de deux enzymes", f.g + p.g, "max-height:none;max-width:560px");
}
/** Un plasmide : un anneau, des sites numérotés, un gène de résistance. */
function svgAnneau(sites, res) {
  const cx = 250, cy = 170, R = 100;
  let g = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${ENC}" stroke-width="5"/><path d="${arc(cx, cy, R, res[0], res[1])}" fill="none" stroke="${ACC}" stroke-width="14"/>`;
  g += T(cx, cy + 8, "gène de résistance", { size: 21, fill: ACC });
  sites.forEach((f, i) => { const [a, b] = pol(cx, cy, R, f, -16), [c, d] = pol(cx, cy, R, f, 16), [t, u] = pol(cx, cy, R, f, 36); g += `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${ENC}" stroke-width="4"/>` + T(t, u + 6, `site ${i + 1}`, { size: 18, bold: 1 }); });
  return sv(500, 340, "Un plasmide circulaire, ses sites et son gène de résistance", g);
}
/** Un tableau HTML simple, aux jetons de couleur. */
const tableau = (tete, lignes) => `<table style="border-collapse:collapse;margin:6px 0 10px;font-size:.95rem"><thead><tr>${tete.map((t) => `<th style="border:1px solid var(--color-border-soft);padding:4px 8px;text-align:left;font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${lignes.map((l) => `<tr>${l.map((c) => `<td style="border:1px solid var(--color-border-soft);padding:4px 8px">${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

export const EXERCICES = [
  /* 1 — les bouts collants d'une coupure */
  {
    id: "bouts-collants", titre: "Les bouts collants d’une coupure", niveau: 2, capacites: CAP("2.3.1"),
    erreurs: ["site lu de 3′ vers 5′", "site entier pris pour le bout collant", "un morceau par coupure", "même séquence crue non appariable", "coupure droite"],
    gen(h) {
      const enz = h.pick(["EcoRI", "BamHI"]), n = h.int(1, 2), s = fragTire(h, enz, n), B = bouts(enz), S = SITES[enz];
      const morceaux = n + 1;
      return {
        enonce: `<p>Une enzyme de restriction coupe un fragment d’ADN. Voici le brin du haut du fragment, 5′ à gauche, et son brin du bas :</p>${donnees([enz])}`,
        figure: svgBrins(s, [enz]),
        questions: [
          { type: "texte", q: "Écris le bout collant que la coupure laisse à chaque extrémité, lu de 5′ vers 3′.", reponse: B, variantes: [`5${B}3`], aide: "les bases libres, de 5′ vers 3′",
            indice: "Sur chaque brin, la coupure est décalée : les bases entre les deux coupures restent libres.",
            pieges: [
              { v: rev(B), fb: `Tu as lu le bout de 3′ vers 5′. Lu de 5′ vers 3′, le bout collant est ${B}.`, erreur: "site lu de 3′ vers 5′" },
              { v: S.seq, fb: `Tu as recopié tout le site. Le bout collant, ce sont seulement les bases libres entre les deux coupures : ${B}.`, erreur: "site entier pris pour le bout collant" }] },
          { type: "nombre", q: "Combien de morceaux obtient-on en coupant le fragment avec cette enzyme ?", reponse: morceaux, tol: { abs: 0.01 }, unite: "",
            indice: "Un fragment linéaire coupé une fois donne deux morceaux : chaque coupure ajoute un morceau.",
            pieges: [{ v: n, fb: `Tu as compté un morceau par coupure. Avec ${n} site${n > 1 ? "s" : ""}, la coupure sépare le fragment en ${morceaux} morceaux : il y a un morceau de plus que de coupures.`, erreur: "un morceau par coupure" }] },
          { type: "qcm", q: `Deux bouts collants laissés par ${enz} sur deux fragments se font face. Que se passe-t-il ?`, options: h.melange([
            opt("ils s’apparient : en face de chaque base libre, sa complémentaire", true),
            opt(`ils ne s’apparient pas : ils portent la même séquence, ${B}`, false, `Deux bouts qui se font face sont de sens opposés : ${B} s’apparie à ${B}, chaque base trouve sa complémentaire.`, "même séquence crue non appariable"),
            opt("sans objet : les bouts sont droits, sans base libre", false, "La coupure est décalée : chaque bout garde des bases libres, ici " + B + ".", "coupure droite")]) },
        ],
        correction: [
          { t: `Le site ${site(enz)} est coupé ${coupeTxt(enz)} : la coupure est décalée, et chaque bout garde ${B.length} bases libres.` },
          { t: `Le bout collant, lu de 5′ vers 3′, est ${B}. Le fragment compte ${n} site${n > 1 ? "s" : ""} : ${morceaux} morceaux.` },
          { t: `Deux bouts de même enzyme se font face en sens opposés : ${B} s’apparie à ${B}, base à base.` }],
      };
    },
  },

  /* 2 — choisir l'enzyme */
  {
    id: "choisir-enzyme", titre: "Choisir l’enzyme de restriction", niveau: 3, capacites: CAP("2.3.1"),
    erreurs: ["l’enzyme qui coupe dans la partie codante", "celle qui coupe le plus", "deux enzymes différentes", "site du plasmide dans le gène de résistance"],
    gen(h) {
      const bonne = h.pick(["EcoRI", "BamHI"]), autre = bonne === "EcoRI" ? "BamHI" : "EcoRI";
      const L = h.int(14, 16) * 100, a = h.int(3, 4) * 100, b = a + h.int(4, 5) * 100;
      const lp = 2400, r0 = h.int(12, 14) * 100, r1 = r0 + 600;
      const sBon = [a - h.int(2, 3) * 50, b + h.int(2, 3) * 50], sAut = [h.int(a / 50 + 1, b / 50 - 1) * 50];
      if (h.r() < 0.5) sAut.push(b + h.int(6, 8) * 50);
      const pBon = h.pick([h.int(2, 4) * 100, h.int(22, 23) * 100]), pAut = h.int(8, 10) * 100;
      const carte = { haut: h.pick([bonne, autre]), fragment: { long: L, codante: [a, b], sites: { [bonne]: sBon, [autre]: sAut.sort((x, y) => x - y) } }, plasmide: { long: lp, resistance: [r0, r1], sites: { [bonne]: [pBon], [autre]: [pAut] } } };
      const inT = (e) => carte.fragment.sites[e].some((p) => p >= a && p <= b);
      return {
        enonce: `<p>On veut insérer la partie codante d’un gène dans un plasmide, par génie génétique. Document : la carte du fragment d’ADN qui porte ce gène et celle du plasmide (positions en paires de bases).</p>${donnees([bonne, autre])}<p><i>Exercice construit, sur la forme des sujets.</i></p>`,
        figure: svgCarte(carte),
        questions: [
          { type: "qcm", q: "En vous basant sur le document, déterminez l’enzyme de restriction à utiliser pour insérer la partie codante de ce gène dans le plasmide. (1 pt, indicatif)", options: h.melange([
            opt(`${bonne}`, true),
            opt(`${autre}`, false, `${autre} coupe à l’intérieur de la partie codante (position ${carte.fragment.sites[autre].find((p) => p >= a && p <= b)}) : elle la détruirait.`, "l’enzyme qui coupe dans la partie codante"),
            opt(`les deux enzymes`, false, `Couper plus n’est pas mieux : ${autre} tombe dans la partie codante.`, "celle qui coupe le plus")]) },
          { type: "qcm", q: "Justifiez votre réponse. (1 pt, indicatif)", options: h.melange([
            opt("elle a un site de chaque côté de la partie codante, et un seul site sur le plasmide, hors du gène de résistance", true),
            opt("elle a un site de chaque côté de la partie codante, mais on ouvre le plasmide avec l’autre enzyme, hors du gène de résistance", false, "Deux enzymes différentes laissent des bouts qui ne s’apparient pas : il faut la même enzyme des deux côtés.", "deux enzymes différentes"),
            opt("elle a un site de chaque côté de la partie codante, et un site sur le plasmide, dans le gène de résistance", false, "Un site dans le gène de résistance le détruirait : on ne pourrait plus trier les bactéries avec l’antibiotique. Il faut un site de la même enzyme hors de ce gène.", "site du plasmide dans le gène de résistance")]) },
        ],
        correction: [
          { t: `${bonne} coupe aux positions ${sBon.join(" et ")} : de part et d’autre de la partie codante (${a} à ${b}), sans la couper.` },
          { t: `${autre} coupe en ${carte.fragment.sites[autre].filter((p) => p >= a && p <= b)[0]}, à l’intérieur de la partie codante : écartée.` },
          { t: `Le plasmide porte un site ${bonne} en ${pBon}, hors du gène de résistance (${r0} à ${r1}) : la même enzyme ouvre le plasmide, et les bouts collants s’apparient. Une ligase relie ensuite le gène et le plasmide.` }],
      };
    },
  },

  /* 3 — un plasmide coupé */
  {
    id: "plasmide-coupe", titre: "Un plasmide coupé", niveau: 2, capacites: CAP("2.3.1"),
    erreurs: ["circulaire traité comme linéaire", "un site compté pour deux coupures", "un seul bout compté par coupure", "morceau mal lu sur l’anneau", "une coupure retire le gène"],
    gen(h) {
      const enz = h.pick(["EcoRI", "BamHI"]), n = h.int(1, 2);
      const f1 = h.int(5, 20) / 100, f2 = n === 2 ? f1 + h.int(30, 45) / 100 : null;
      const sites = n === 2 ? [f1, f2] : [f1];
      // le gène de résistance, entier, dans un seul arc
      const arcDe = n === 2 ? h.pick(["A", "B"]) : "A";
      const res = n === 2 ? (arcDe === "A" ? [f1 + 0.08, f2 - 0.08] : [f2 + 0.08, f1 + 1 - 0.08]) : [f1 + 0.2, f1 + 0.7];
      const morceaux = n, bouts_ = 2 * n;
      const pieges1 = [];
      if (n === 1) pieges1.push({ v: 2, fb: "Tu as traité le plasmide comme un fragment linéaire : coupé une fois, il donnerait deux morceaux. Un anneau coupé en un seul point s’ouvre, sans se séparer : un morceau.", erreur: "circulaire traité comme linéaire" });
      else { pieges1.push({ v: 3, fb: "Tu as traité le plasmide comme un fragment linéaire (deux coupures, trois morceaux). Un anneau coupé deux fois donne deux morceaux.", erreur: "circulaire traité comme linéaire" }); pieges1.push({ v: 4, fb: "Tu as compté une coupure par brin. Un site est une seule coupure sur l’anneau : deux sites, deux morceaux.", erreur: "un site compté pour deux coupures" }); }
      const q = [
        { type: "nombre", q: `Combien de morceaux obtient-on en coupant ce plasmide avec ${enz} ?`, reponse: morceaux, tol: { abs: 0.01 }, unite: "", indice: "Le plasmide est un anneau, sans extrémité : compte les sites, puis demande-toi ce que devient l’anneau.", pieges: pieges1 },
        { type: "nombre", q: "Combien de bouts collants porte l’ensemble des morceaux ?", reponse: bouts_, tol: { abs: 0.01 }, unite: "", indice: "Combien d’extrémités a l’anneau une fois ouvert, puis coupé aux sites ?",
          pieges: [{ v: n, fb: `Tu as compté un bout par coupure. Chaque coupure laisse un bout de chaque côté : ${bouts_} bouts pour ${n} site${n > 1 ? "s" : ""}.`, erreur: "un seul bout compté par coupure" }] },
      ];
      if (n === 2) q.push({ type: "qcm", q: "Quel morceau porte le gène de résistance ? Le morceau A va du site 1 au site 2, dans le sens des aiguilles d’une montre ; le morceau B va du site 2 au site 1.", options: h.melange([
        opt(`le morceau ${arcDe}`, true),
        opt(`le morceau ${arcDe === "A" ? "B" : "A"}`, false, `Regarde où est le gène : il est entre ${arcDe === "A" ? "le site 1 et le site 2" : "le site 2 et le site 1"}, dans le sens des aiguilles d’une montre.`, "morceau mal lu sur l’anneau"),
        opt("aucun : la coupure l’a détruit", false, "Une coupure ne retire aucun nucléotide : elle sépare deux nucléotides voisins. Le gène de résistance est entier dans l’un des morceaux.", "une coupure retire le gène")]) });
      return {
        enonce: `<p>Un plasmide circulaire porte ${n} site${n > 1 ? "s" : ""} de l’enzyme ${enz}, et un gène de résistance à un antibiotique, qu’aucun site ne coupe.</p>${donnees([enz])}`,
        figure: svgAnneau(sites, res),
        questions: q,
        correction: [
          { t: `Un anneau coupé en ${n} point${n > 1 ? "s" : ""} donne ${morceaux} morceau${morceaux > 1 ? "x" : ""} : ${n === 1 ? "il s’ouvre" : "chaque coupure sépare deux arcs"}.` },
          { t: `Chaque coupure laisse deux bouts collants : ${bouts_} bouts en tout.` },
          ...(n === 2 ? [{ t: `Le gène de résistance est dans le morceau ${arcDe}, qu’aucun site ne coupe.` }] : [])],
      };
    },
  },

  /* 4 — trier sur antibiotique */
  {
    id: "selection", titre: "Trier sur antibiotique", niveau: 2, capacites: CAP("2.3.1", "2.3.2"),
    erreurs: ["l’antibiotique rend résistant", "tous ceux qui poussent produisent", "gène sans résistance supposé pousser", "lots que l’antibiotique arrête retenus"],
    gen(h) {
      const TYPES = [
        { cle: "rec", d: "plasmide recombiné : gène humain et gène de résistance", gene: true, res: true },
        { cle: "vide", d: "plasmide sans le gène humain, avec le gène de résistance", gene: false, res: true },
        { cle: "aucun", d: "aucun plasmide", gene: false, res: false },
        { cle: "sr", d: "plasmide avec le gène humain, sans gène de résistance", gene: true, res: false }];
      const quatre = h.r() < 0.5, base = quatre ? TYPES : TYPES.slice(0, 3);
      const lots = h.melange(base).map((t, i) => ({ ...t, n: i + 1 }));
      const poussent = lots.filter((l) => l.res).map((l) => l.n), produisent = lots.filter((l) => l.res && l.gene).map((l) => l.n);
      const geneSeul = lots.filter((l) => l.gene).map((l) => l.n), tous = lots.map((l) => l.n);
      const tete = ["lot", "plasmide reçu"], lignes = lots.map((l) => [String(l.n), l.d]);
      const q1 = [poussent, tous, lots.filter((l) => !l.res).map((l) => l.n)];
      return {
        enonce: `<p>Des bactéries sont mises au contact de plasmides, puis cultivées sur un milieu qui contient un antibiotique. Document : ce que chaque lot a reçu.</p>${tableau(tete, lignes)}<p><i>Exercice construit, sur la forme des sujets.</i></p>`,
        questions: [
          { type: "qcm", q: "En vous basant sur le document, quels lots poussent sur le milieu avec l’antibiotique ? (1 pt, indicatif)", options: h.melange([
            opt(liste(poussent), true),
            opt(liste(tous), false, "Tu as supposé que l’antibiotique rend les bactéries résistantes. Il ne crée rien : il trie. Seuls poussent les lots qui ont reçu le gène de résistance.", "l’antibiotique rend résistant"),
            opt(liste(q1[2]), false, "Tu as retenu les lots qui n’ont pas le gène de résistance : ce sont ceux que l’antibiotique arrête.", "lots que l’antibiotique arrête retenus")].filter((o, i, a) => a.findIndex((x) => x.t === o.t) === i)) },
          { type: "qcm", q: "Dans ce milieu avec antibiotique, quels lots contiennent la protéine humaine ? (1 pt, indicatif)", options: h.melange([
            opt(liste(produisent), true),
            opt(liste(poussent), false, "Tu as pris « pousse » pour « produit ». Un lot qui pousse grâce au gène de résistance ne fabrique la protéine que s’il a aussi le gène humain.", "tous ceux qui poussent produisent"),
            quatre ? opt(liste(geneSeul), false, "Un lot qui a le gène humain mais pas le gène de résistance ne pousse pas avec l’antibiotique : il ne produit rien dans ce milieu.", "gène sans résistance supposé pousser") : opt(liste(lots.filter((l) => l.gene !== true && !l.res).map((l) => l.n)), false, "Tu as retenu un lot sans plasmide ni gène : il ne fabrique rien et ne pousse pas.", "lots que l’antibiotique arrête retenus")]) },
        ],
        correction: [
          { t: `L’antibiotique trie : seuls poussent les lots qui portent le gène de résistance, donc ${liste(poussent)}.` },
          { t: `La protéine humaine vient du gène humain : parmi ceux qui poussent, seul ${liste(produisent)} le porte.` }],
      };
    },
  },

  /* 5 — les étapes, le schéma */
  {
    id: "etapes-schema", titre: "Les étapes du transfert d’un gène", niveau: 1, capacites: CAP("2.3.3"),
    erreurs: ["tri avant l’entrée du plasmide", "ligase avant la coupure", "ADN-T pris pour la bactérie entière", "plasmide pris pour le chromosome", "ADN du noyau pris pour l’ADN-T", "ADN du noyau pris pour la bactérie entière", "ADN du noyau pris pour le plasmide Ti", "plasmide Ti pris pour l’ADN du noyau"],
    gen(h) {
      if (h.r() < 0.67) {
        // la sériation
        const ok = [0, 1, 2, 3, 4, 5];
        const mal1 = ok.map((x) => (x === 3 ? 4 : x === 4 ? 3 : x)), mal2 = mal1.map((x) => (x === 1 ? 2 : x === 2 ? 1 : x));
        return {
          enonce: `<p>Pour faire fabriquer une protéine humaine par une bactérie, on suit six étapes. Remettez-les dans l’ordre (restitution, comme en Partie I).</p><ul>${h.melange(ETAPES).map((e) => `<li>${e}</li>`).join("")}</ul>`,
          questions: [{ type: "qcm", q: "Quel est le bon ordre ? (1 pt, indicatif)", options: h.melange([
            opt(suite(ok), true),
            opt(suite(mal1), false, "Le tri vient après l’entrée du plasmide : il faut d’abord que des bactéries aient reçu un plasmide.", "tri avant l’entrée du plasmide"),
            opt(suite(mal2), false, "La ligase relie un gène à un plasmide déjà ouvert : il faut ouvrir le plasmide avant de relier. Et le tri vient après l’entrée du plasmide dans la bactérie.", "ligase avant la coupure")]) }],
          correction: [{ t: "Dans l’ordre : on isole le gène, on ouvre le plasmide avec la même enzyme, on les relie par une ligase, la bactérie reçoit le plasmide, on trie sur antibiotique, la bactérie fabrique la protéine." }],
        };
      }
      // le schéma d'Agrobacterium
      const cx = 280, R = [{ n: 1, nom: "la bactérie entière" }, { n: 2, nom: "le plasmide Ti entier" }, { n: 3, nom: "le segment ADN-T" }, { n: 4, nom: "l’ADN du noyau végétal" }];
      const k = h.pick([1, 2, 3, 4]);
      const g = `<rect x="40" y="170" width="420" height="130" rx="30" fill="none" stroke="${ENC}" stroke-width="4"/><circle cx="170" cy="240" r="40" fill="none" stroke="${GRIS}" stroke-width="3" stroke-dasharray="8 6"/>`
        + `<rect x="250" y="20" width="200" height="90" rx="45" fill="none" stroke="${ENC}" stroke-width="3"/><circle cx="360" cy="65" r="26" fill="none" stroke="${ENC}" stroke-width="4"/><path d="${arc(360, 65, 26, 0.05, 0.4)}" fill="none" stroke="${ACC}" stroke-width="9"/>`
        + `<line x1="140" x2="200" y1="240" y2="240" stroke="${ENC}" stroke-width="3"/>`
;
      const rond = (x, y, n) => `<circle cx="${x}" cy="${y}" r="15" fill="${FOND}" stroke="${ENC}" stroke-width="2"/>` + T(x, y + 6, String(n), { size: 18, bold: 1 });
      const ligne = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${ENC}" stroke-width="1.8"/>`;
      const fig = sv(560, 330, "Schéma d’une bactérie près d’une cellule de plante, avec quatre repères",
        g + ligne(178, 40, 252, 62) + ligne(506, 150, 362, 91) + ligne(506, 66, 386, 65) + ligne(78, 125, 168, 238)
        + rond(160, 30, 1) + rond(520, 150, 2) + rond(520, 66, 3) + rond(64, 118, 4) + T(250, 322, "cellule de plante", { size: 17, fill: GRIS }));
      const bonne = R[k - 1];
      const autres = { 1: ["le segment ADN-T", "ADN-T pris pour la bactérie entière", "Tu as pris le segment transféré pour la bactérie : seul le segment ADN-T passe dans la cellule de plante, la bactérie reste dehors."], 2: ["le chromosome bactérien", "plasmide pris pour le chromosome", "Tu as pris le plasmide pour le chromosome : le plasmide est une molécule d’ADN circulaire, indépendante du chromosome."], 3: ["la bactérie entière", "ADN-T pris pour la bactérie entière", "Tu as pris le segment pour la bactérie : l’ADN-T n’est qu’un segment du plasmide, la bactérie reste hors de la cellule."], 4: ["le segment ADN-T", "ADN du noyau pris pour l’ADN-T", "Tu as pris l’ADN de la cellule pour le segment transféré : l’ADN-T vient de la bactérie, l’ADN du noyau est celui de la plante."] };
      const [l1, e1, f1] = autres[k];
      const l2 = k === 4 ? "le plasmide Ti entier" : "l’ADN du noyau végétal";
      const e2 = k === 4 ? "plasmide Ti pris pour l’ADN du noyau" : { 1: "ADN du noyau pris pour la bactérie entière", 2: "ADN du noyau pris pour le plasmide Ti", 3: "ADN du noyau pris pour l’ADN-T" }[k];
      return {
        enonce: `<p>Schéma d’une bactérie <i>Agrobacterium</i> près d’une cellule de plante (légender un schéma : restitution).</p>`,
        figure: fig,
        questions: [{ type: "qcm", q: `Que représente le repère ${k} ? (1 pt, indicatif)`, options: h.melange([
          opt(bonne.nom, true),
          opt(l1, false, f1, e1),
          opt(l2, false, k === 4 ? "Le plasmide Ti est dans la bactérie, hors de la cellule de plante : le repère 4 est dans la cellule." : `Cette molécule est dans le noyau de la cellule de plante : le repère ${k} n’y est pas.`, e2)]) }],
        correction: [{ t: `Le repère ${k} représente ${bonne.nom}. Seul le segment ADN-T du plasmide Ti passe dans le noyau de la cellule de plante.` }],
      };
    },
  },

  /* 6 — la modification génétique */
  {
    id: "modification", titre: "Qu’est-ce qui a changé ?", niveau: 2, capacites: CAP("2.3.1"),
    erreurs: ["le receveur devenu donneur", "le gène étranger remplace un gène", "changement non héritable", "gène partagé sans être copié", "un gène de plus oublié"],
    gen(h) {
      const rec = h.pick([{ nom: "bactérie", art: "une bactérie", gen: "N", n: h.pick([3000, 3500, 4000, 4500]), div: "se divise" }, { nom: "cellule de plante", art: "une cellule de plante", gen: "P", n: h.pick([20000, 25000, 30000]), div: "se divise" }]);
      const gene = h.pick([{ nom: "gène humain de l’insuline", don: "humain", voie: rec.nom === "bactérie" ? "par un plasmide" : "par un plasmide Ti désarmé" }, { nom: "gène d’une bactérie du sol, Bt, qui fait fabriquer une protéine toxique pour des insectes", don: "bactérien", voie: rec.nom === "bactérie" ? "par un plasmide" : "par un plasmide Ti désarmé" }]);
      const bact = rec.nom === "bactérie", plus = bact ? 2 : 1;
      const donneur = gene.don === "humain" ? "humain" : bact ? "d’une autre bactérie" : "d’une bactérie";
      const apport = bact ? " Le plasmide apporte ce gène et un gène de résistance à un antibiotique." : " Le segment transféré n’apporte que ce gène.";
      return {
        enonce: `<p>${rec.art[0].toUpperCase() + rec.art.slice(1)} reçoit un ${gene.nom}, apporté ${gene.voie}. Elle l’exprime. Son ADN porte, à titre d’exemple, ${NB(rec.n)} gènes avant le transfert.${apport}</p>`,
        questions: [
          { type: "qcm", q: `Qu’est-ce qui a changé chez ${rec.art} ? (1 pt, indicatif)`, options: h.melange([
            opt("son ADN porte un gène venu d’un autre être vivant", true),
            opt(`elle est devenue en partie ${gene.don === "humain" ? "humaine" : bact ? "une autre bactérie" : "une bactérie"}`, false, `Recevoir un gène ${gene.don} ne change pas ce qu’elle est : elle fabrique ${bact ? "deux protéines" : "une protéine"} de plus, c’est tout.`, "le receveur devenu donneur"),
            opt("un de ses gènes a été remplacé par le gène étranger", false, `Le gène étranger s’ajoute, il ne remplace aucun gène : ${bact ? "elle en a deux de plus (le gène étranger et le gène de résistance)" : "elle en a un de plus"}.`, "le gène étranger remplace un gène")]) },
          { type: "qcm", q: `Quand ${rec.art} ${rec.div}, lesquelles de ses cellules filles portent le gène ? (1 pt, indicatif)`, options: h.melange([
            opt("toutes : l’ADN est copié avant la division, gène compris", true),
            opt("aucune : le gène reste propre à la cellule transformée", false, "L’ADN, gène étranger compris, est copié avant la division : les cellules filles le portent. La modification est transmise.", "changement non héritable"),
            opt("une sur deux : le gène passe dans une seule des deux", false, "Tu as partagé le gène sans le copier. L’ADN est copié en entier avant la division, gène étranger compris : chaque cellule fille en reçoit une copie.", "gène partagé sans être copié")]) },
          { type: "nombre", q: "Combien de gènes porte son ADN après le transfert ?", reponse: rec.n + plus, tol: { abs: 0.5 }, unite: "gènes", indice: "Relis ta réponse à la première question : le gène a-t-il pris la place d’un autre ?",
            pieges: [{ v: rec.n, fb: "Tu as retrouvé le même nombre : les gènes apportés ne remplacent aucun gène, ils s’ajoutent.", erreur: "le gène étranger remplace un gène" },
              ...(bact ? [{ v: rec.n + 1, fb: "Tu as compté le gène humain ou bactérien seulement. Le plasmide apporte aussi un gène de résistance, que la bactérie porte désormais : deux gènes de plus.", erreur: "un gène de plus oublié" }] : [])] },
        ],
        correction: [
          { t: `L’ADN du receveur porte maintenant un gène ${donneur} qu’il exprime : c’est une modification génétique. Il n’est pas devenu autre chose.` },
          { t: "L’ADN est copié avant chaque division, gène compris : la modification est transmise aux cellules filles." },
          { t: bact ? `Le plasmide apporte deux gènes : le gène étranger et le gène de résistance. Ils s’ajoutent : ${NB(rec.n)} + 2 = ${NB(rec.n + 2)} gènes.` : `Le gène étranger s’ajoute : ${NB(rec.n)} + 1 = ${NB(rec.n + 1)} gènes.` }],
      };
    },
  },

  /* 7 — l'importance du génie génétique, d'après des données */
  {
    id: "importance", titre: "Ce que montrent les données", niveau: 3, capacites: CAP("2.3.2"),
    erreurs: ["lecture inversée du tableau", "conclure sans les données", "toxicité généralisée à tout animal", "données non exploitées"],
    gen(h) {
      if (h.r() < 0.5) {
        const dAA = (n) => (n === 0 ? "aucun acide aminé de différence" : `${nbMot(n)} acide${n > 1 ? "s" : ""} aminé${n > 1 ? "s" : ""} de différence`);
        const I = Object.fromEntries(INSULINES.map((x) => [x.cle, x]));
        const lignes = h.melange(INSULINES.map((x) => [x.cle === "bacterie" ? "insuline produite par la bactérie" : `insuline de ${x.nom}`, `${dAA(x.diff)} avec l’humaine`]));
        return {
          enonce: `<p>Avant le génie génétique, l’insuline des malades était extraite du pancréas d’animaux. Document : trois insulines comparées à l’insuline humaine.</p>${tableau(["insuline", "différence avec l’insuline humaine"], lignes)}`,
          questions: [
            { type: "qcm", q: "En vous basant sur le document, quelle insuline est la plus proche de l’insuline humaine ? (1 pt, indicatif)", options: h.melange([
              opt(`celle de la bactérie : ${dAA(I.bacterie.diff)}`, true),
              opt(`celle de bœuf : ${dAA(I.boeuf.diff)}`, false, "Plus la différence est grande, plus l’insuline est éloignée de l’humaine : lecture inversée du tableau.", "lecture inversée du tableau"),
              opt(`celle de porc : ${dAA(I.porc.diff)}`, false, `Une différence ${deNb(I.porc.diff)} acide aminé est petite, mais la ligne de la bactérie ${I.bacterie.diff === 0 ? "n’en compte aucun" : `en compte ${nbOuAucun(I.bacterie.diff)}`} : elle est plus proche.`, "données non exploitées")]) },
            { type: "qcm", q: "Déduisez l’importance du génie génétique pour les malades. (1 pt, indicatif)", options: h.melange([
              opt("la bactérie donne une insuline sans différence avec l’humaine, sans pancréas d’animal", true),
              opt("l’insuline de porc ne diffère pas de l’humaine : le génie génétique ne sert à rien", false, `Le tableau donne ${nbMot(I.porc.diff)} acide aminé de différence pour le porc : elle n’est pas identique.`, "lecture inversée du tableau"),
              opt("le génie génétique rend l’insuline moins chère : la bactérie coûte moins que le porc", false, "Le document ne parle pas du prix : une conclusion doit s’appuyer sur les données du document.", "conclure sans les données")]) },
          ],
          correction: [
            { t: `La bactérie porte le gène humain, lu avec le même code que le nôtre : la suite d’acides aminés est celle de l’insuline humaine, sans différence dans le tableau. Le bœuf diffère de ${nbMot(I.boeuf.diff)} acides aminés, le porc ${deNb(I.porc.diff)}.` },
            { t: "Le génie génétique permet d’obtenir une insuline humaine par une bactérie, sans prélever de pancréas d’animal." }],
        };
      }
      const tiers = h.pick([{ nom: "insecte C, ravageur du maïs", rec: true }, { nom: "mammifère", rec: false }, { nom: "oiseau", rec: false }]);
      const L = h.melange([{ nom: "insecte A, ravageur du maïs", rec: true }, { nom: "insecte B, non visé, petit", rec: false }, tiers]).map((x) => ({ ...x, effet: x.rec ? "mort" : "aucun" }));
      const touches = L.filter((x) => x.rec).map((x) => `l’${x.nom.split(",")[0]}`);
      return {
        enonce: `<p>Un maïs fabrique une protéine toxique, issue de la bactérie Bt. Document : trois animaux qui mangent ce maïs.</p>${tableau(["animal", "récepteur de la protéine dans l’intestin", "effet de la protéine"], L.map((x) => [x.nom, x.rec ? "oui" : "non", x.effet]))}<p><i>Tableau construit.</i></p>`,
        questions: [
          { type: "qcm", q: "En vous basant sur le document, quels animaux la protéine touche-t-elle ? (1 pt, indicatif)", options: h.melange([
            opt(`seulement ${touches.join(" et ")}, ${touches.length > 1 ? "qui ont" : "qui a"} le récepteur dans l’intestin`, true),
            opt("tous les animaux du tableau, que leur intestin porte ou non le récepteur", false, "Le tableau montre l’inverse : les animaux sans récepteur ne sont pas touchés. La toxicité n’est pas générale.", "toxicité généralisée à tout animal"),
            opt("seulement les petits animaux du tableau, quel que soit leur récepteur", false, "Dans le tableau, l’insecte B est petit et n’est pas touché : ce n’est pas la taille qui compte, c’est le récepteur.", "données non exploitées")]) },
          { type: "qcm", q: "Déduisez l’importance de cette protéine pour la culture du maïs. (1 pt, indicatif)", options: h.melange([
            opt(`elle vise ${touches.length > 1 ? "les ravageurs" : "le ravageur"} du tableau et épargne les autres animaux`, true),
            opt("elle tue tout animal qui mange le maïs, ravageur ou non", false, "Elle n’agit que sur ceux qui portent le récepteur : le tableau montre des animaux sans effet.", "toxicité généralisée à tout animal"),
            opt("elle rend le maïs plus nutritif pour les animaux qui le mangent", false, "Le document ne dit rien de la valeur nutritive : une conclusion doit s’appuyer sur ses données.", "conclure sans les données")]) },
        ],
        correction: [
          { t: `La protéine n’agit que là où le récepteur existe : ${touches.join(" et ")} ${touches.length > 1 ? "sont touchés" : "est touché"}, les autres animaux n’ont aucun effet.` },
          { t: `Elle vise ${touches.length > 1 ? "les ravageurs" : "le ravageur"} : c’est l’intérêt d’un gène qui fait fabriquer une protéine toxique pour certains insectes seulement.` }],
      };
    },
  },

  /* 8 — définitions et vrai / faux (la forme de la Partie I) */
  {
    id: "definitions", titre: "Définir, vrai ou faux", niveau: 1, capacites: CAP("2.3.1"),
    erreurs: ["plasmide dans le chromosome", "plasmide d’ARN", "enzyme qui coupe n’importe où", "ligase confondue avec enzyme de restriction", "ADN recombiné pris pour ADN copié", "modification sans changement d’ADN", "énoncé exact refusé"],
    gen(h) {
      const NC = " (terme du cours, non cité par le cadre)";
      const BANQUE = [
        { terme: "plasmide", vrai: "Le plasmide est une molécule d’ADN circulaire indépendante du chromosome bactérien.", faux: [["Le plasmide fait partie du chromosome bactérien.", "plasmide dans le chromosome", "Le plasmide est indépendant du chromosome : c’est une molécule d’ADN circulaire à part."], ["Le plasmide est une molécule d’ARN.", "plasmide d’ARN", "Le plasmide est une molécule d’ADN, comme le chromosome."]], nc: false },
        { terme: "enzyme de restriction", vrai: "Une enzyme de restriction coupe l’ADN à une séquence précise.", faux: [["Une enzyme de restriction coupe l’ADN n’importe où.", "enzyme qui coupe n’importe où", "Une enzyme de restriction ne coupe qu’à son site, une séquence précise."]], nc: true },
        { terme: "ligase", vrai: "Une ligase relie deux nucléotides voisins d’un même brin.", faux: [["Une ligase coupe l’ADN d’un virus qui entre dans la bactérie.", "ligase confondue avec enzyme de restriction", "La ligase relie des nucléotides voisins, elle ne coupe pas : couper l’ADN est le rôle d’une enzyme de restriction."]], nc: true },
        { terme: "ADN recombiné", vrai: "Un ADN recombiné est une molécule d’ADN faite de morceaux d’origines différentes.", faux: [["Un ADN recombiné est une molécule d’ADN copiée à l’identique avant une division.", "ADN recombiné pris pour ADN copié", "Une copie à l’identique n’est pas un ADN recombiné : celui-ci associe des morceaux d’origines différentes."]], nc: true },
        { terme: "modification génétique", vrai: "Une modification génétique est l’intégration, dans l’ADN d’une cellule, d’un gène venu d’un autre être vivant, qu’elle exprime.", faux: [["Une modification génétique change les protéines d’une cellule sans toucher à son ADN.", "modification sans changement d’ADN", "Dans une modification génétique, c’est l’ADN qui change : il porte un gène étranger."]], nc: true },
      ];
      const items = h.melange(BANQUE).slice(0, 4).map((b) => {
        const estVrai = h.r() < 0.5;
        const f = h.pick(b.faux);
        return { b, estVrai, texte: estVrai ? b.vrai : f[0], f };
      });
      if (items.every((i) => i.estVrai) || items.every((i) => !i.estVrai)) items[0].estVrai = !items[0].estVrai, items[0].texte = items[0].estVrai ? items[0].b.vrai : items[0].f[0];
      const L = "abcd";
      return {
        enonce: `<p>Recopiez la lettre de chaque proposition, puis écrivez « Vrai » ou « Faux » (restitution, comme en Partie I).</p><ul>${items.map((it, i) => `<li><b>${L[i]}</b> ${it.texte}${it.b.nc ? `<i>${NC}</i>` : ""}</li>`).join("")}</ul>`,
        questions: items.map((it, i) => ({
          type: "qcm", q: `Proposition ${L[i]} : vrai ou faux ?`, options: h.melange([
            it.estVrai ? opt("Vrai", true) : opt("Vrai", false, it.f[2], it.f[1]),
            it.estVrai ? opt("Faux", false, `La proposition est exacte : c’est la définition du cours pour « ${it.b.terme} ».`, "énoncé exact refusé") : opt("Faux", true)]),
        })),
        correction: items.map((it, i) => ({ t: `${L[i]}. ${it.estVrai ? `Vrai : c’est la définition du cours pour « ${it.b.terme} ».` : `Faux : ${it.f[2][0].toLowerCase()}${it.f[2].slice(1)}`}` })),
      };
    },
  },
];
