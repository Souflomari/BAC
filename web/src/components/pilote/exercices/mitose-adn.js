// @ts-nocheck
/**
 * Les exercices de la leçon « L'information génétique : mitose, ADN, réplication » (V3). Format : voir modele.js.
 * Capacités : svt-svt 2.1.1 à 2.1.7 et 2.1.10, svt-pc 2.1.1 à 2.1.7 et 2.1.10 (même libellé dans les deux cadres,
 * docs/referentiel/).
 *
 * La réponse est CALCULÉE (mitose-adn-outils.js : etatMitose, bandes, partHybride, compl, dessinCellule) ; chaque
 * leurre est une erreur classique nommée, et tout tirage où deux valeurs coïncident est exclu. Les schémas de cellules
 * sont ceux de la leçon (mêmes primitives). Convention de quantité d'ADN : celle de la leçon (G₁ = 2q, G₂ = 4q) ; les
 * documents de courbe sont en UA. Barèmes : aucun (« indicatif » dans la leçon). Les valeurs de marquage (³²P dans le
 * culot) sont illustratives, dites telles. Aucun gabarit ne place une cellule en anaphase ou en télophase par rapport à
 * la chute de la courbe d'ADN (convention non vérifiée, plan §9.3).
 */
import { etatMitose, bandes, partHybride, FAUSSE, compl, mot, dessinCellule, svgCellule, decrit, fracTxt } from "../mitose-adn-outils.js";

const CAP = (...ids) => ids.flatMap((id) => [`svt-svt 2.1.${id}`, `svt-pc 2.1.${id}`]);
const maj = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const uniq = (l) => l.filter((x, i) => l.findIndex((y) => y.v === x.v) === i);
const BASES = ["A", "T", "G", "C"];
/* un tableau de document : bordures et marges en jetons, posées en ligne (la feuille des exercices ne style pas les tableaux) */
const CELL = "padding:6px 12px 6px 0;text-align:left;vertical-align:top;border-bottom:1px solid var(--color-border-soft)";
const td = (x, extra = "") => `<td style="${CELL};${extra}">${x}</td>`;
const th = (x, scope = "col") => `<th scope="${scope}" style="${CELL};font-weight:600">${x}</th>`;
const tableau = (tete, lignes) => `<table style="border-collapse:collapse;width:100%;margin:8px 0 0;font-size:1rem;line-height:1.35"><thead><tr>${tete}</tr></thead><tbody>${lignes}</tbody></table>`;
const pc = (x) => String(Math.round(x * 100) / 100).replace(".", ",");

/* ---------- les phases ---------- */
const PH = {
  prophase: { nom: "prophase", conf: "metaphase" },
  metaphase: { nom: "métaphase", conf: "anaphase" },
  anaphase: { nom: "anaphase", conf: "metaphase" },
  telophase: { nom: "télophase", conf: "anaphase" },
};
const PHASES = Object.keys(PH);
const erreurPhase = (juste, faux) => (["metaphase", "anaphase"].includes(juste) && ["metaphase", "anaphase"].includes(faux) ? "métaphase et anaphase confondues" : "phases confondues");
const obs = (phase, n) => { const d = decrit(phase, n); return `${d.nb} ; ${d.chromatides} chacun ; ${d.pos}`; };

/* ---------- la courbe d'ADN (UA) en SVG : G₁, S (montée), G₂, mitose (fin du palier haut), chute, G₁ fille ---------- */
function courbeUA({ g1, g2, T, hl }) {
  const X = (t) => 50 + (t / T.fin) * 520, Y = (v) => 235 - (190 * v) / g2;
  const pts = [[0, g1], [T.t1, g1], [T.t2, g2], [T.t4, g2], [T.t5, g1], [T.fin, g1]];
  const SEG = { G1: [[0, g1], [T.t1, g1]], S: [[T.t1, g1], [T.t2, g2]], G2: [[T.t2, g2], [T.t3, g2]], M: [[T.t3, g2], [T.t4, g2]] };
  let s = `<line x1="50" x2="50" y1="20" y2="235" stroke="var(--color-text-primary)" stroke-width="1.5"/><line x1="50" x2="580" y1="235" y2="235" stroke="var(--color-text-primary)" stroke-width="1.5"/>`;
  [g1, g2].forEach((v) => { s += `<line x1="50" x2="580" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--color-border-soft)" stroke-width="1" stroke-dasharray="3 5"/><text x="42" y="${Y(v) + 6}" text-anchor="end" font-size="18" fill="var(--color-text-primary)">${v}</text>`; });
  for (let t = 0; t <= T.fin; t += 2) s += `<line x1="${X(t)}" x2="${X(t)}" y1="235" y2="241" stroke="var(--color-text-primary)"/><text x="${X(t)}" y="258" text-anchor="middle" font-size="16" fill="var(--color-text-primary)">${t}</text>`;
  s += `<path d="${pts.map(([t, v], i) => `${i ? "L" : "M"}${X(t).toFixed(1)} ${Y(v).toFixed(1)}`).join("")}" fill="none" stroke="var(--color-text-primary)" stroke-width="3" stroke-linejoin="round"/>`;
  if (hl) { const [[a, va], [b, vb]] = SEG[hl]; s += `<line x1="${X(a).toFixed(1)}" y1="${Y(va).toFixed(1)}" x2="${X(b).toFixed(1)}" y2="${Y(vb).toFixed(1)}" stroke="var(--color-signal)" stroke-width="8" stroke-linecap="round"/>`; }
  s += `<text x="580" y="282" text-anchor="end" font-size="18" fill="var(--color-text-primary)">temps (h)</text><text x="56" y="16" font-size="18" fill="var(--color-text-primary)">ADN par cellule (UA)</text>`;
  return s;
}
const svgCourbe = (o, aria) => `<svg viewBox="0 0 600 290" role="img" aria-label="${aria}">${courbeUA(o)}</svg>`;
/** les durées d'un cycle (h) : tirées, croissantes ; la chute est brève */
function durees(h) {
  const t1 = h.int(4, 8), s = 2 * h.int(2, 3), g2 = h.int(2, 4), m = h.int(1, 2), chute = 1, fin = 2 * Math.ceil((t1 + s + g2 + m + chute + 2) / 2);
  return { t1, t2: t1 + s, t3: t1 + s + g2, t4: t1 + s + g2 + m, t5: t1 + s + g2 + m + chute, fin };
}

export const EXERCICES = [
  /* 1 — reconnaître une phase (et, une fois sur quatre, composer le schéma) */
  {
    id: "phase-mitose",
    titre: "Reconnaître une phase de la mitose",
    niveau: 1,
    capacites: CAP(2, 10),
    erreurs: ["métaphase et anaphase confondues", "phases confondues", "homologues appariés en mitose", "télophase végétale par étranglement", "chromosomes et chromatides confondus", "la moitié des chromosomes", "copie de l’ADN oubliée"],
    gen(h) {
      const n = h.pick([2, 3, 4]), n2 = 2 * n, ph = h.pick(PHASES), veg = h.pick([false, true]), composer = h.int(0, 3) === 0;
      const O = obs(ph, n), cel = veg ? "d’une plante" : "d’un animal";
      if (composer) {
        const d = decrit(ph, n), deux = ph === "anaphase" || ph === "telophase", tot = deux ? 2 * n2 : n2, nbTxt = (k) => `${k} chromosomes`;
        const pos = { prophase: "épars dans la cellule", metaphase: "alignés un par un sur la plaque", anaphase: "regroupés vers chaque pôle", telophase: "regroupés dans deux cellules" }[ph];
        const posAutres = h.melange(["épars dans la cellule", "alignés un par un sur la plaque", "regroupés vers chaque pôle", ...(ph === "metaphase" ? ["alignés par paires sur la plaque"] : [])].filter((p) => p !== pos && !(ph === "telophase" && p === "regroupés vers chaque pôle"))).slice(0, 2);
        const par = ph === "anaphase" || ph === "telophase" ? 1 : 2;
        const qNb = { type: "qcm", q: "Combien de chromosomes dessines-tu en tout sur le schéma ?", options: h.melange([
          { t: nbTxt(tot), ok: true },
          deux ? { t: nbTxt(n2), fb: `Tu as dessiné un seul des deux lots. Les chromatides se sont séparées : il y a ${n2} chromosomes de chaque côté, donc ${tot} sur le schéma.`, erreur: "la moitié des chromosomes" } : { t: nbTxt(2 * n2), fb: `Tu as dessiné les chromatides comme des chromosomes. La cellule a toujours ${n2} chromosomes : chacun a deux chromatides.`, erreur: "chromosomes et chromatides confondus" },
          { t: nbTxt(n), fb: deux ? `Tu as partagé les chromosomes en deux moitiés. Chaque côté reçoit ${n2} chromosomes, un par chromatide séparée : ${tot} sur le schéma.` : `Tu as pris la moitié des chromosomes. Une cellule à 2n = ${n2} garde ses ${n2} chromosomes en mitose.`, erreur: "la moitié des chromosomes" },
        ]) };
        const qCh = { type: "qcm", q: "Combien de chromatides dessines-tu pour chaque chromosome ?", options: h.melange([
          { t: par === 1 ? "une" : "deux", ok: true },
          { t: par === 1 ? "deux" : "une", fb: par === 1 ? "Tu as gardé les deux chromatides. À ce moment, elles sont séparées : chaque chromosome n’en a qu’une." : "Tu as dessiné les chromosomes à une chromatide. À ce moment, la copie est faite : chaque chromosome en a deux, jointes par le centromère.", erreur: par === 1 ? "phases confondues" : "copie de l’ADN oubliée" },
          { t: "quatre", fb: `Tu as compté les chromatides de deux chromosomes appariés. En mitose, les homologues ne s’apparient pas : ici, chaque chromosome a ${par === 1 ? "une chromatide" : "deux chromatides"}.`, erreur: "homologues appariés en mitose" },
        ]) };
        const qPos = { type: "qcm", q: "Où places-tu les chromosomes ?", options: h.melange([
          { t: pos, ok: true },
          ...posAutres.map((p) => ({ t: p, fb: p.includes("par paires") ? "Tu as apparié les chromosomes. En mitose, ils restent séparés, chacun sur la plaque." : `Tu as placé les chromosomes comme dans une autre phase. En ${PH[ph].nom}, ils sont ${pos}.`, erreur: p.includes("par paires") ? "homologues appariés en mitose" : "phases confondues" })),
        ]) };
        return {
          enonce: `<p>Une cellule ${cel} à $2n = ${n2}$ chromosomes est en <b>${PH[ph].nom}</b>${ph === "telophase" && veg ? " (sa paroi est rigide)" : ""}. Pour la schématiser, choisis ce que tu dessines.</p>`,
          questions: [qNb, qCh, qPos],
          correction: [
            { t: `${maj(PH[ph].nom)} : ${d.nb}${deux ? `, soit ${tot} en tout` : ""}, ${d.chromatides} chacun, ${pos}.`, r: "Trois observations décident d’une phase : le nombre, les chromatides, la position." },
            { t: svgCellule(dessinCellule(ph, n, { W: 300, H: 220, veg }), { aria: `Schéma d’une ${PH[ph].nom}, 2n = ${n2}` }) },
          ],
        };
      }
      const conf = PH[ph].conf, autres = h.melange(PHASES.filter((p) => p !== ph && p !== conf)).slice(0, 1);
      const opts = h.melange([{ t: PH[ph].nom, ok: true }, ...[conf, ...autres].map((k) => ({ t: PH[k].nom, fb: `Tu as lu « ${PH[k].nom} » : ${obs(k, n)}. Ici : ${O}.`, erreur: erreurPhase(ph, k) }))]);
      const just = [{ t: O, ok: true }, { t: obs(conf, n), fb: `Cette description est celle d’une ${PH[conf].nom}. Ici, on compte ce que montre la cellule : ${O}.`, erreur: erreurPhase(ph, conf) },
        { t: obs(autres[0], n), fb: `Cette description est celle d’une ${PH[autres[0]].nom}. Ici : ${O}.`, erreur: "phases confondues" }];
      const questions = [
        { type: "qcm", q: "Quelle phase ce schéma représente-t-il ?", options: opts },
        { type: "qcm", q: "Quelles observations le justifient ?", options: h.melange(just) },
      ];
      // posée pour toute cellule végétale, quelle que soit la phase : elle ne désigne donc pas la télophase
      if (veg) questions.push({ type: "qcm", q: "Comment la cellule de cette plante se partage-t-elle en deux, en fin de mitose ?", options: h.melange([
        { t: "par une cloison construite au milieu", ok: true },
        { t: "par un étranglement au milieu", fb: "Tu as pris la cellule végétale pour une cellule animale. Sa paroi rigide empêche l’étranglement : une cloison se construit.", erreur: "télophase végétale par étranglement" },
        { t: "elle ne se partage pas, seul son noyau se divise", fb: "Tu as arrêté la division au noyau. Une cloison se construit entre les deux lots de chromosomes : la cellule se partage en deux cellules filles.", erreur: "phases confondues" },
      ]) });
      return {
        enonce: `<p>Le schéma représente une cellule ${cel} à $2n = ${n2}$ chromosomes en cours de division (les chromosomes d’origine paternelle sont en rouge).</p>`,
        figure: svgCellule(dessinCellule(ph, n, { W: 300, H: 220, veg }), { aria: `Cellule ${cel} à 2n = ${n2} en division` }),
        questions,
        correction: [
          { t: "Pour nommer la phase, trois observations : la position des chromosomes, le nombre de chromatides de chacun, leur nombre." },
          { t: `Ici : ${O}.`, r: `C’est la ${PH[ph].nom}.` },
        ],
      };
    },
  },

  /* 2 — les comptes à chaque moment du cycle */
  {
    id: "comptes-cycle",
    titre: "Chromosomes, chromatides et quantité d’ADN au cours du cycle",
    niveau: 2,
    capacites: CAP(3),
    erreurs: ["chromatides comptées comme chromosomes", "2n et quantité d’ADN confondus", "copie de l’ADN oubliée", "la moitié des chromosomes", "un chromosome toujours en X", "un pôle pris pour la cellule"],
    gen(h) {
      const M = [[0, "est en G₁", "En G₁"], [2, "est en G₂", "En G₂"], [3, "est en prophase", "En prophase"], [4, "est en métaphase", "En métaphase"], [5, "est en anaphase (on compte vers chaque pôle)", "En anaphase, vers chaque pôle"], [7, "est une cellule fille, juste après la mitose", "Dans une cellule fille"]];
      const [k, lieu, Lieu] = h.pick(M);
      // à 2n = 4, la quantité d'ADN après la copie (4q) vaut 2n : le piège « 2n et ADN confondus » disparaîtrait, on tire donc un autre 2n
      const n2 = h.pick(k >= 2 && k <= 5 ? [6, 8, 46] : [4, 6, 8, 46]), n = n2 / 2, e = etatMitose(k, n2), par = e.par;
      const piege = (v, rep, fb, erreur) => (v !== rep ? [{ v, fb, erreur }] : []);
      const demi = k === 5 || k === 7 ? piege(n, n2, `Tu as pris la moitié des chromosomes. Chaque cellule fille reçoit ${n2} chromosomes, autant que la mère.`, "la moitié des chromosomes") : [];
      const questions = [
        { type: "nombre", q: "Combien de chromosomes ?", reponse: e.chrom, tol: { abs: 0.01 }, indice: "On compte les chromosomes, pas les chromatides : un chromosome à deux chromatides compte pour un.",
          pieges: uniq([...(k === 5 ? [] : piege(e.chromatides, e.chrom, "Tu as compté les chromatides comme des chromosomes. Un chromosome à deux chromatides compte pour un seul.", "chromatides comptées comme chromosomes")), ...demi]) },
        { type: "nombre", q: "Combien de chromatides par chromosome ?", reponse: par, tol: { abs: 0.01 }, indice: "Le chromosome est-il déjà copié, ou ses chromatides déjà séparées ?",
          pieges: piege(par === 1 ? 2 : 1, par, par === 1 ? "Tu as gardé deux chromatides, comme si le chromosome avait toujours la forme d’un X. À ce moment, il n’en a qu’une." : "Tu as compté une chromatide : à ce moment, la copie est faite et chaque chromosome en a deux.", par === 1 ? "un chromosome toujours en X" : "copie de l’ADN oubliée") },
        { type: "nombre", q: `Quelle est la quantité d’ADN de ${k === 5 ? "la cellule entière" : "la cellule"}, en $q$ ?`, reponse: e.adn, tol: { abs: 0.01 }, unite: "q", indice: "$q$ est la quantité d’ADN d’un spermatozoïde ou d’un ovule : n chromatides. Compte les chromatides de la cellule, puis divise par n.",
          pieges: uniq([...(k === 5 ? piege(2, e.adn, "Tu as compté un seul pôle : la question porte sur la cellule entière, dont les deux lots de chromosomes ne sont pas encore séparés.", "un pôle pris pour la cellule") : piege(2, e.adn, "Tu as oublié la copie de l’ADN : une cellule en G₁ vaut 2q, mais à ce moment la copie est faite.", "copie de l’ADN oubliée")), ...piege(e.chrom, e.adn, "Tu as pris le nombre de chromosomes pour la quantité d’ADN. La quantité d’ADN suit les chromatides, pas les chromosomes.", "2n et quantité d’ADN confondus")]) },
      ];
      return {
        enonce: `<p>Une cellule d’une espèce à $2n = ${n2}$ chromosomes ${lieu}. On note $q$ la quantité d’ADN d’un spermatozoïde ou d’un ovule.</p>`,
        questions,
        correction: [
          { t: `${Lieu} : ${e.chrom} chromosomes, chacun à ${par === 2 ? "deux chromatides" : "une chromatide"}.` },
          { t: `${k === 5 ? "La cellule entière" : "La cellule"} compte ${e.chromatides} chromatides : l’ADN vaut ${e.chromatides} ÷ ${n} = ${e.adn}$q$.`, r: "Un gamète a n chromatides, soit q." },
        ],
      };
    },
  },

  /* 3 — la courbe de la quantité d'ADN : lire, ou construire */
  {
    id: "courbe-cycle",
    titre: "La courbe de la quantité d’ADN d’un cycle",
    niveau: 2,
    capacites: CAP(3),
    erreurs: ["la mitose double l’ADN", "phase S placée au palier haut dès le début", "phase S confondue avec G₁", "phase S confondue avec un palier", "G₂ confondue avec la mitose", "G₁ et G₂ confondues", "métaphase placée après le partage", "cellule fille gardant l’ADN de la mère", "la mitose sur la montée"],
    gen(h) {
      const g1 = h.pick([6, 8, 10, 12]), g2 = 2 * g1, T = durees(h), construire = h.int(0, 2) === 0;
      const nom = { G1: "la phase G₁", S: "la phase S", G2: "la phase G₂", M: "la mitose" };
      const bas = `le palier à ${g1} UA`, haut = `le palier à ${g2} UA`, mont = `la montée de ${g1} à ${g2} UA`;
      if (construire) {
        const ts = [0, T.t1, (T.t1 + T.t2) / 2, T.t2, T.t3, T.t4, T.t5, T.fin];
        const tm = ts[2], mid = g1 + ((g2 - g1) * (tm - T.t1)) / (T.t2 - T.t1);
        const lignes = [[0, g1], [T.t1, g1], [T.t2, g2], [T.t3, g2], [T.t4, g2], [T.t5, g1], [T.fin, g1]];
        const tab = tableau(th("temps (h)") + lignes.map(([t]) => td(t, "text-align:right;padding-left:8px")).join(""), `<tr>${th("ADN (UA)", "row")}${lignes.map(([, v]) => td(v, "text-align:right;padding-left:8px")).join("")}</tr>`);
        return {
          enonce: `<p>On a mesuré la quantité d’ADN d’une cellule au cours d’un cycle, de sa naissance à la naissance de ses cellules filles. Entre $t = ${T.t1}$ h et $t = ${T.t2}$ h, la quantité varie régulièrement. Tu traces la courbe point à point.</p>${tab}`,
          questions: [
            { type: "nombre", q: `Quelle valeur places-tu à $t = ${tm}$ h ?`, reponse: mid, tol: { abs: 0.01 }, unite: "UA", indice: `Entre $t = ${T.t1}$ h et $t = ${T.t2}$ h, la quantité monte régulièrement d’une valeur à l’autre.`,
              pieges: [{ v: g2, fb: `Tu as fait doubler l’ADN d’un coup, dès $t = ${T.t1}$ h. La quantité monte régulièrement jusqu’à $t = ${T.t2}$ h : à ${tm} h, elle est à mi-chemin.`, erreur: "phase S placée au palier haut dès le début" }, { v: g1, fb: `Tu as gardé la valeur du début. À ${tm} h, on est entre $t = ${T.t1}$ h et $t = ${T.t2}$ h : la quantité a déjà monté.`, erreur: "phase S confondue avec G₁" }] },
            { type: "qcm", q: `Quelle étape du cycle occupe le segment de $t = ${T.t1}$ h à $t = ${T.t2}$ h ?`, options: h.melange([
              { t: nom.S, ok: true },
              { t: nom.M, fb: "Tu as fait doubler l’ADN par la mitose : la montée est la phase S, qui précède la mitose.", erreur: "la mitose sur la montée" },
              { t: nom.G2, fb: "En G₂, la copie est finie : la courbe est plate. La montée est la phase S.", erreur: "phase S confondue avec un palier" },
            ]) },
          ],
          correction: [{ t: `À ${tm} h : (${g1} + ${g2}) ÷ 2 = ${mid} UA, car la copie est à moitié faite.`, r: "Pendant la phase S, la quantité monte de façon régulière." }, { t: svgCourbe({ g1, g2, T }, "La courbe tracée point à point") }],
        };
      }
      const hl = h.pick(["G1", "S", "G2", "M"]);
      const AUTRES = { G1: ["S", "G2"], S: ["M", "G1"], G2: ["M", "S"], M: ["G2", "G1"] }[hl];
      const errSeg = (k) => (hl === "S" ? (k === "M" ? "la mitose sur la montée" : "phase S confondue avec G₁") : k === "S" ? "phase S confondue avec un palier" : ["G2", "M"].includes(hl) && ["G2", "M"].includes(k) ? "G₂ confondue avec la mitose" : "G₁ et G₂ confondues");
      const dit = { G1: "la quantité est stable, la copie n’a pas commencé", S: "la quantité monte : l’ADN est copié", G2: `la copie est finie, la cellule n’entre en mitose qu’à ${T.t3} h`, M: `la cellule est en mitose, de ${T.t3} h jusqu’au partage` };
      const opts = h.melange([hl, ...AUTRES].map((k) => (k === hl ? { t: nom[k], ok: true } : { t: nom[k], fb: `Tu as choisi ${nom[k]}. Le segment surligné est ${nom[hl]} : ${dit[hl]}.`, erreur: errSeg(k) })));
      const C = h.pick([
        ["une cellule en phase S, au milieu de la copie", mont, "la copie est en cours : l’ADN monte de " + g1 + " à " + g2 + " UA", [["phase S placée au palier haut dès le début", haut, "Tu as fait doubler l’ADN d’un coup. En pleine phase S, la copie est à moitié faite : la courbe monte."], ["phase S confondue avec G₁", bas, "Tu as oublié la copie. En phase S, la quantité d’ADN est en train de monter."]], "S"],
        ["une cellule en métaphase", haut, "la copie est faite et la cellule n’est pas encore partagée : " + g2 + " UA", [["la mitose double l’ADN", mont, "Tu as fait doubler l’ADN par la mitose : la copie a eu lieu avant, en phase S. En métaphase, l’ADN est déjà à " + g2 + " UA."], ["métaphase placée après le partage", bas, "Tu as placé la métaphase après le partage. En métaphase, la cellule n’est pas encore partagée : l’ADN vaut encore " + g2 + " UA."]], "M"],
        ["une cellule en G₂", haut, "la copie est faite, la mitose n’a pas commencé : " + g2 + " UA", [["phase S confondue avec un palier", mont, "En G₂, la copie est finie : la courbe est plate, à " + g2 + " UA."], ["G₁ et G₂ confondues", bas, "Tu as oublié la copie. En G₂, l’ADN est déjà doublé : " + g2 + " UA."]], "G2"],
        ["une cellule fille, juste après sa naissance", bas, "elle a la même quantité d’ADN que la cellule mère avant la copie : " + g1 + " UA", [["cellule fille gardant l’ADN de la mère", haut, "Tu as donné à la cellule fille l’ADN de la mère en G₂. La mitose a partagé les deux copies : chaque fille revient à " + g1 + " UA."], ["la mitose double l’ADN", mont, "La fille est née après la mitose : la copie, en phase S, est plus tard. Juste après sa naissance, elle est à " + g1 + " UA."]], "G1"],
      ].filter((c) => c[4] !== hl));
      const q2 = h.melange([{ t: C[1], ok: true }, ...C[3].map(([erreur, t, fb]) => ({ t, fb, erreur }))]);
      return {
        enonce: `<p>La courbe donne la quantité d’ADN d’une cellule au cours d’un cycle, de sa naissance à la naissance de ses cellules filles (UA : unités arbitraires). La cellule entre en mitose à $t = ${T.t3}$ h.</p>`,
        figure: svgCourbe({ g1, g2, T, hl }, `Courbe de la quantité d’ADN par cellule, de ${g1} à ${g2} UA puis de nouveau ${g1} UA`),
        questions: [
          { type: "qcm", q: "À quelle étape du cycle correspond le segment surligné en rouge ?", options: opts },
          { type: "qcm", q: `Où placer ${C[0]} ?`, options: q2 },
        ],
        correction: [{ t: `Le segment surligné est ${nom[hl]}.` }, { t: `${maj(C[0])} : ${C[2]}.` }],
      };
    },
  },

  /* 4 — l'ordre des événements du cycle */
  {
    id: "cycle-ordre",
    titre: "L’ordre des événements du cycle cellulaire",
    niveau: 1,
    capacites: CAP(2, 3),
    erreurs: ["réplication placée en mitose", "anaphase avant métaphase", "ordre des phases confondu"],
    gen(h) {
      const EV = ["la réplication de l’ADN", "la condensation des chromosomes", "l’alignement des chromosomes sur la plaque", "la séparation des chromatides", "le partage de la cellule en deux"];
      const i = h.int(1, 3), a = EV[i], b = EV[i + 1];
      const quand = [["pendant la phase S", true], ...h.melange(["pendant la prophase", "pendant la métaphase", "pendant l’anaphase", "pendant la télophase"]).slice(0, 2).map((t) => [t, false])];
      const errSuite = (x) => (x === EV[0] ? "réplication placée en mitose" : i === 1 && x === EV[3] ? "anaphase avant métaphase" : "ordre des phases confondu");
      const aut = h.melange(EV.filter((x) => x !== a && x !== b)).slice(0, 2);
      const premier = h.melange([EV[1], EV[2], EV[3], EV[4]]).slice(0, 3).sort((x, y) => EV.indexOf(x) - EV.indexOf(y));
      return {
        enonce: `<p>Au cours d’un cycle, une cellule animale qui se divise connaît les événements suivants, donnés ici dans le désordre : ${h.melange(EV).join(" ; ")}.</p>`,
        questions: [
          { type: "qcm", q: `Quel événement suit immédiatement ${a} ?`, options: h.melange([{ t: b, ok: true }, ...aut.map((x) => ({ t: x, fb: `Tu as placé ${x} juste après ${a}. L’ordre du cycle est : ${EV.join(", puis ")}.`, erreur: errSuite(x) }))]) },
          { type: "qcm", q: "Quand la cellule copie-t-elle son ADN ?", options: h.melange(quand.map(([t, ok]) => (ok ? { t, ok: true } : { t, fb: "Tu as fait copier l’ADN par la mitose. La copie a lieu avant, en phase S de l’interphase : la mitose partage les deux copies.", erreur: "réplication placée en mitose" }))) },
          { type: "qcm", q: "Quel événement a lieu en premier parmi ceux-ci ?", options: h.melange(premier.map((x, j) => (j === 0 ? { t: x, ok: true } : { t: x, fb: `${maj(x)} vient après ${premier[0]} : ${EV.join(", puis ")}.`, erreur: x === EV[3] && premier[0] === EV[2] ? "anaphase avant métaphase" : "ordre des phases confondu" }))) },
        ],
        correction: [{ t: `L’ordre : ${EV.map((x, j) => `${j + 1}. ${x}`).join(" ; ")}.`, r: "La phase S copie, la mitose partage." }, { t: "En télophase, les chromosomes se décondensent et la cellule se partage en deux." }],
      };
    },
  },

  /* 5 — la nature du matériel génétique : un document, puis une conclusion ou un protocole */
  {
    id: "nature-adn",
    titre: "Exploiter une expérience sur la nature du matériel génétique",
    niveau: 3,
    capacites: CAP(1, 5),
    erreurs: ["le cytoplasme est la plus grande partie, donc il commande", "le pied pris pour le noyau", "les protéines, plus variées, portent l’hérédité", "isotope du surnageant pris pour l’information", "culot et surnageant confondus", "ce qui est mort ne transmet rien", "souches R et S confondues", "la partie qui montre la forme la porte", "mélange des deux espèces", "protocole : répéter l’expérience", "protocole : observer au lieu d’éprouver", "protocole : changer deux facteurs à la fois"],
    gen(h) {
      const doc = h.pick(["greffe", "griffith", "avery", "marquage", "protocole"]);
      const tab = (ha, hb, rows) => tableau(th(ha) + th(hb), rows.map(([a, b]) => `<tr>${td(a)}${td(b)}</tr>`).join(""));
      if (doc === "greffe") {
        const A = h.pick([["1", "en disque"], ["2", "découpé"]]), B = A[0] === "1" ? ["2", "découpé"] : ["1", "en disque"];
        return {
          enonce: `<p>Une algue géante est faite d’une seule cellule, avec un seul noyau, dans le pied. Il existe deux espèces : l’espèce ${A[0]} (chapeau ${A[1]}) et l’espèce ${B[0]} (chapeau ${B[1]}). Dans les deux premières lignes, on coupe le chapeau et on greffe sur le pied la tige de l’autre espèce ; dans la troisième, on ajoute un noyau à une algue entière. À chaque fois, on observe le chapeau qui repousse.</p>${tab("on prend", "le chapeau qui repousse", [[`pied de l’espèce ${A[0]}, tige de l’espèce ${B[0]}`, `forme de l’espèce ${A[0]} (${A[1]})`], [`pied de l’espèce ${B[0]}, tige de l’espèce ${A[0]}`, "?"], [`algue entière de l’espèce ${A[0]} + un noyau de l’espèce ${B[0]}`, "caractères des deux espèces"]])}`,
          questions: [
            { type: "qcm", q: "Quelle forme a le chapeau qui repousse à la deuxième ligne ?", options: h.melange([
              { t: `celle de l’espèce ${B[0]} (${B[1]})`, ok: true },
              { t: `celle de l’espèce ${A[0]} (${A[1]})`, fb: "Tu as cru que la partie greffée porte la forme : ici, la tige vient de l’autre espèce, mais le chapeau qui repousse prend la forme de l’espèce du pied.", erreur: "la partie qui montre la forme la porte" },
              { t: "un mélange des deux", fb: "À terme, pas de mélange : un seul noyau, celui du pied, commande la forme du chapeau qui repousse.", erreur: "mélange des deux espèces" },
            ]) },
            { type: "qcm", q: "Que conclure de la troisième ligne, comparée aux deux premières ?", options: h.melange([
              { t: "ce qui commande la forme est dans le noyau", ok: true },
              { t: "ce qui commande la forme est dans le noyau et le cytoplasme réunis", fb: "Tu as conclu comme avec la greffe seule, qui garde le noyau et le cytoplasme du pied ensemble. La troisième ligne ajoute un noyau seul : il suffit à changer la forme.", erreur: "le pied pris pour le noyau" },
              { t: "ce qui commande la forme est dans le cytoplasme", fb: "Tu as pris la taille pour le rôle : le cytoplasme est la plus grande partie, mais ici, c’est l’ajout d’un noyau qui change la forme.", erreur: "le cytoplasme est la plus grande partie, donc il commande" },
            ]) },
          ],
          correction: [{ t: "Les deux premières lignes : la forme est celle de l’espèce du pied, quelle que soit l’origine de la tige greffée." }, { t: "Troisième ligne : un noyau ajouté change la forme, sans cytoplasme de l’autre espèce.", r: "L’information qui commande la forme est dans le noyau." }],
        };
      }
      if (doc === "griffith") {
        const cache = 1;                                                // la ligne cachée se déduit des autres ; jamais le résultat décisif
        const L = [["des R vivantes", "la souris vit"], ["des S vivantes", "la souris meurt"], ["des S tuées par la chaleur", "la souris vit"], ["des S tuées par la chaleur et des R vivantes", "la souris meurt ; des S vivantes dans son sang"]];
        const rows = L.map(([a, b], i) => [a, i === cache ? "?" : b]);
        const rep = L[cache][1];
        const fausses = cache === 3 ? [["la souris vit", "Tu as cru que ce qui est mort ne transmet rien. Pourtant, avec les R vivantes, quelque chose des S tuées agit.", "ce qui est mort ne transmet rien"], ["la souris meurt ; seulement des R dans son sang", "Les R seules ne tuent pas la souris : si elle meurt, des S vivantes sont dans son sang, issues de la transformation des R.", "souches R et S confondues"]]
          : [["la souris vit", "Des S vivantes, injectées seules, tuent la souris : c’est ce qui les distingue des R.", "souches R et S confondues"], ["la souris meurt seulement si on ajoute des R", "Les S vivantes tuent la souris seules : elles n’ont besoin de rien d’autre.", "souches R et S confondues"]];
        return {
          enonce: `<p>Griffith injecte à des souris deux souches d’une même bactérie, R et S (une case du tableau est cachée).</p>${tab("on injecte", "résultat", rows)}`,
          questions: [
            { type: "qcm", q: `Que devient la souris pour la ligne « ${L[cache][0]} » ?`, options: h.melange([{ t: rep, ok: true }, ...fausses.map(([t, fb, erreur]) => ({ t, fb, erreur }))]) },
            { type: "qcm", q: "Que conclure de la dernière ligne ?", options: h.melange([
              { t: "quelque chose des S tuées a transformé des R en S", ok: true },
              { t: "la chaleur rend les S inoffensives, rien d’autre", fb: "La chaleur explique la troisième ligne, pas la quatrième : avec des R vivantes, la souris meurt et des S vivantes apparaissent.", erreur: "ce qui est mort ne transmet rien" },
              { t: "les R vivantes tuent la souris quand on ajoute de la chaleur", fb: "Les R vivantes, seules, ne tuent pas la souris. C’est la présence de S tuées qui change tout : un principe transformant les transforme.", erreur: "souches R et S confondues" },
            ]) },
          ],
          correction: [{ t: `Ligne cachée : ${rep}.` }, { t: "Dernière ligne : des S vivantes apparaissent dans le sang.", r: "Un principe transformant des S tuées a transformé des R en S." }],
        };
      }
      if (doc === "avery") {
        const cache = 0;                                                     // l'extrait entier : connu depuis Griffith, jamais le résultat décisif
        const L = [["l’extrait entier", "R transformées en S"], ["l’extrait sans ses protéines", "R transformées en S"], ["l’extrait sans son ADN", "R non transformées"]];
        const rows = L.map(([a, b], i) => [a, i === cache ? "?" : b]);
        return {
          enonce: `<p>On mélange à des bactéries R vivantes un extrait de bactéries S tuées, dont on détruit une sorte de molécule (une case est cachée).</p>${tab("on mélange aux R", "résultat", rows)}`,
          questions: [
            { type: "qcm", q: `Quel résultat pour la ligne « ${L[cache][0]} » ?`, options: h.melange([{ t: L[cache][1], ok: true }, { t: "R non transformées", fb: "Tu as cru que des bactéries tuées ne transmettent rien. Pourtant, l’extrait entier garde toutes ses molécules, ADN compris : il transforme les R, comme depuis l’expérience de Griffith.", erreur: "ce qui est mort ne transmet rien" }, { t: "R mortes", fb: "Rien dans le tableau ne tue les R : elles sont transformées ou non.", erreur: "souches R et S confondues" }]) },
            { type: "qcm", q: "Que conclure ?", options: h.melange([
              { t: "l’ADN est la molécule qui transforme les R", ok: true },
              { t: "les protéines sont la molécule qui transforme les R", fb: "Détruire les protéines ne supprime pas la transformation : elles ne sont pas en cause. Détruire l’ADN la supprime.", erreur: "les protéines, plus variées, portent l’hérédité" },
              { t: "il faut les protéines et l’ADN ensemble", fb: "Sans protéines, la transformation reste : elles ne sont pas nécessaires.", erreur: "les protéines, plus variées, portent l’hérédité" },
            ]) },
          ],
          correction: [{ t: `Ligne cachée : ${L[cache][1]}.` }, { t: "Une seule différence entre deux lots : la molécule détruite.", r: "La transformation disparaît quand on détruit l’ADN : c’est l’ADN qui porte l’information." }],
        };
      }
      if (doc === "marquage") {
        const culot = h.pick([70, 75, 80, 85]);
        return {
          enonce: `<p>Un virus de bactérie se fixe sur une bactérie ; peu après, la bactérie fabrique de nouveaux virus. Deux lots de virus sont marqués : l’un, ses protéines, au ³⁵S ; l’autre, son ADN, au ³²P. Après infection, un mixeur détache les enveloppes, puis la centrifugation sépare le culot (les bactéries) du surnageant (les enveloppes). Valeur illustrative : ${culot} % du ³²P est dans le culot. Le ³⁵S est retrouvé surtout dans le surnageant.</p>`,
          questions: [
            { type: "nombre", q: "Quel pourcentage du ³²P est dans le surnageant ?", reponse: 100 - culot, tol: { abs: 0.5 }, unite: "%", indice: "Le culot et le surnageant se partagent tout le ³²P.", pieges: [{ v: culot, fb: "Tu as donné la part du culot. Le surnageant contient le reste du ³²P.", erreur: "culot et surnageant confondus" }] },
            { type: "qcm", q: "Que conclure sur la molécule qui porte l’information génétique ?", options: h.melange([
              { t: "l’ADN du virus", ok: true },
              { t: "les protéines du virus", fb: "Le ³⁵S, qui marque les protéines, reste dehors : les protéines n’entrent pas dans la bactérie. Tu as pris ce qui reste dehors pour l’information.", erreur: "isotope du surnageant pris pour l’information" },
              { t: "les deux, ADN et protéines", fb: "Tu as gardé un rôle aux protéines. Le ³⁵S, qui les marque, reste surtout dans le surnageant : elles n’entrent pas dans la bactérie.", erreur: "les protéines, plus variées, portent l’hérédité" },
            ]) },
          ],
          correction: [{ t: `Surnageant : 100 − ${culot} = ${100 - culot} % du ³²P.`, r: "Le ³²P suit l’ADN : il entre dans les bactéries." }, { t: "L’information génétique est portée par l’ADN.", r: "Seul l’ADN du virus entre dans la bactérie, qui fabrique alors de nouveaux virus." }],
        };
      }
      // variante « hypothèse / protocole » : le document s'arrête avant le résultat
      const H = h.pick([
        { c: "On sait qu’un extrait de bactéries S tuées transforme des R vivantes en S. L’extrait contient notamment des protéines et de l’ADN.", hyp: "la molécule qui transforme les R est l’ADN", ok: "préparer deux lots d’extrait, l’un sans ADN, l’autre sans protéines, et les mettre chacun avec des R", rep: "préparer un seul lot d’extrait entier, le mettre avec des R, puis recommencer l’expérience dix fois", obs: "observer au microscope électronique l’extrait entier et les bactéries R, puis décrire leur aspect", deux: "préparer un lot d’extrait sans ADN et chauffé, un autre d’extrait entier, et les mettre chacun avec des R", res: "si l’hypothèse est vraie, les R ne sont plus transformées avec l’extrait sans ADN, et le sont encore avec l’extrait sans protéines" },
        { c: "On sait qu’un virus de bactérie fabrique de nouveaux virus dans la bactérie qu’il infecte. Il est fait d’une enveloppe de protéines et d’ADN.", hyp: "l’information qui entre dans la bactérie est portée par l’ADN", ok: "marquer les protéines d’un lot et l’ADN d’un autre lot par deux isotopes différents, puis chercher où va chaque marque", rep: "recommencer dix fois l’infection avec des virus non marqués, puis compter les nouveaux virus à chaque fois", obs: "regarder au microscope les virus avant l’infection, puis les bactéries après, et comparer", deux: "marquer l’ADN de tous les virus et changer en même temps la bactérie hôte, puis chercher où va la marque", res: "si l’hypothèse est vraie, la marque de l’ADN se retrouve dans les bactéries, et celle des protéines reste dehors" },
      ]);
      const fx = [[H.rep, "protocole : répéter l’expérience", "Répéter la même expérience ne dit pas quelle molécule agit : il faut faire varier un seul facteur."], [H.obs, "protocole : observer au lieu d’éprouver", "Observer ne suffit pas à éprouver une hypothèse : il faut une expérience dont le résultat départage les molécules."], [H.deux, "protocole : changer deux facteurs à la fois", "Avec deux facteurs changés à la fois, on ne saurait pas lequel explique le résultat : on ne change qu’une chose entre deux lots."]];
      const choix = h.melange(fx).slice(0, 2);
      return {
        enonce: `<p>${H.c} Hypothèse à éprouver : ${H.hyp}.</p>`,
        questions: [{ type: "qcm", q: "Quel protocole permet d’éprouver cette hypothèse ?", options: h.melange([{ t: H.ok, ok: true }, ...choix.map(([t, erreur, fb]) => ({ t, fb, erreur }))]) }],
        correction: [{ t: `Le bon protocole : ${H.ok}.`, r: `Résultat attendu : ${H.res}.` }, { t: "On éprouve une hypothèse en ne changeant qu’une chose entre deux lots, et en regardant si le résultat change.", r: "Une seule différence entre les lots : le facteur testé." }],
      };
    },
  },

  /* 6 — le brin complémentaire */
  {
    id: "complementaire",
    titre: "Écrire le brin complémentaire",
    niveau: 1,
    capacites: CAP(6, 10),
    erreurs: ["complémentaire pris pour identique", "appariement A-G et T-C", "séquence inversée"],
    gen(h) {
      const L = h.int(6, 12), brin = Array.from({ length: L }, () => h.pick(BASES)), rep = mot(compl(brin));
      const inv = mot(compl(brin).reverse()), id = mot(brin), faux = mot(brin.map((b) => FAUSSE[b]));
      const pieges = [{ v: id, fb: "Tu as recopié le brin : complémentaire ne veut pas dire identique. En face d’un A, il faut un T.", erreur: "complémentaire pris pour identique" }, { v: faux, fb: "Tu as apparié A avec G et T avec C. Les paires sont A-T et G-C.", erreur: "appariement A-G et T-C" }, ...(inv !== rep && inv !== id && inv !== faux ? [{ v: inv, fb: "Tu as lu le brin dans l’autre sens. Les deux brins sont écrits face à face, de gauche à droite : la première base se place en face de la première.", erreur: "séquence inversée" }] : [])];
      const nG = brin.filter((b) => b === "G").length, nC = brin.filter((b) => b === "C").length;
      return {
        enonce: `<p>Un brin d’ADN s’écrit, de gauche à droite : ${brin.join(" ")}. Les deux brins d’une molécule sont écrits face à face, de gauche à droite.</p>`,
        questions: [
          { type: "texte", q: "Écris le brin complémentaire, de gauche à droite.", reponse: rep, aide: "une suite de lettres, par exemple ATGC", indice: "A s’apparie avec T, G avec C, base par base.", pieges: pieges.filter((p, i, l) => l.findIndex((x) => x.v === p.v) === i && p.v !== rep) },
          { type: "nombre", q: "Combien de bases G contient le brin complémentaire ?", reponse: nC, tol: { abs: 0.01 }, indice: "Un G du brin complémentaire se place en face d’un C du premier brin.", pieges: nG !== nC ? [{ v: nG, fb: "Tu as compté les G du premier brin. Les G du brin complémentaire sont en face des C.", erreur: "complémentaire pris pour identique" }] : [] },
        ],
        correction: [{ t: `Brin donné : ${brin.join(" ")}.` }, { t: `Brin complémentaire : ${compl(brin).join(" ")}.`, r: "A avec T, G avec C." }, { t: nC === 0 ? "Il ne contient aucun G : le premier brin n’a aucun C." : nC === 1 ? "Il contient 1 G, en face de l’unique C du premier brin." : `Il contient ${nC} G, en face des ${nC} C du premier brin.` }],
      };
    },
  },

  /* 7 — les bandes de Meselson et Stahl */
  {
    id: "meselson",
    titre: "Prévoir les bandes de Meselson et Stahl",
    niveau: 3,
    capacites: CAP(7),
    erreurs: ["part des hybrides en 1/2ⁿ", "part d’origine comptée deux fois", "½ et ½ à toute génération", "génération 1 crue décisive", "dispersif à deux bandes", "conservatif à une bande", "deux bandes prises pour le conservatif"],
    gen(h) {
      const n = h.pick([1, 2, 3, 4]), sens = h.pick(["lourd", "leger"]), mod = h.pick(["semi", "semi", "conservatif", "dispersif"]);
      const [de, vers] = sens === "lourd" ? ["¹⁵N", "¹⁴N"] : ["¹⁴N", "¹⁵N"], init = sens === "lourd" ? "lourde" : "légère", autre = sens === "lourd" ? "légère" : "lourde";
      const B = bandes(n, mod), nb = B.length;
      const nom = { semi: "semi-conservative", conservatif: "conservative", dispersif: "dispersive" }[mod];
      if (mod === "semi" && h.int(0, 2) === 0) { // variante « conclure » : les observations, sans le nom du modèle
        const lourdeAu = (k) => bandes(k, "semi").map((b) => (b.pos === 0.5 ? "intermédiaire" : b.pos === 0 ? autre : init));
        return {
          enonce: `<p>Des bactéries cultivées pendant de nombreuses générations sur un milieu au ${de} ont un ADN de densité ${init}. On les transfère sur un milieu au ${vers}, où elles se divisent plusieurs fois. On extrait l’ADN à chaque génération (génération 0 : avant le transfert) et on le sépare selon sa densité : à la génération 1, une seule bande, ${lourdeAu(1)[0]} ; à la génération 2, deux bandes, ${lourdeAu(2).join(" et ")}.</p>`,
          questions: [{ type: "qcm", q: "Parmi les modèles de copie, quel est le seul compatible avec ces deux observations ?", options: h.melange([
            { t: "le modèle semi-conservatif", ok: true },
            { t: "le modèle dispersif", fb: "Tu as retenu la génération 1, qui ne tranche pas entre semi-conservatif et dispersif. La génération 2 écarte le dispersif : il donnerait une seule bande.", erreur: "génération 1 crue décisive" },
            { t: "le modèle conservatif", fb: "Tu as pris deux bandes pour la signature du conservatif. Il donnerait déjà deux bandes à la génération 1, dont une de l’ancienne densité.", erreur: "deux bandes prises pour le conservatif" },
          ]) }],
          correction: [{ t: "Génération 1 : une seule bande intermédiaire, ce qui écarte le conservatif. Génération 2 : deux bandes, ce qui écarte le dispersif.", r: "Seul le modèle semi-conservatif rend compte des deux observations." }],
        };
      }
      const questions = [];
      questions.push({ type: "nombre", q: `Combien de bandes observe-t-on à la génération ${n} ?`, reponse: nb, tol: { abs: 0.01 }, indice: "Compte les densités différentes que les molécules peuvent avoir.",
        pieges: [...(mod === "semi" && n >= 2 ? [{ v: 1, fb: "Tu as retenu la bande intermédiaire de la génération 1. Dès la génération 2, une partie des molécules est entièrement neuve : deux bandes.", erreur: "génération 1 crue décisive" }] : []), ...(mod === "dispersif" ? [{ v: 2, fb: "Tu as séparé l’ancien et le neuf. Dans le modèle dispersif, chaque brin mêle les deux : une seule bande.", erreur: "dispersif à deux bandes" }] : []), ...(mod === "conservatif" ? [{ v: 1, fb: "Tu as supposé une seule bande. Dans le modèle conservatif, la molécule mère reste entière : une bande de l’ancienne densité, une autre de la nouvelle.", erreur: "conservatif à une bande" }] : [])].filter((p) => p.v !== nb) });
      if (mod === "semi") {
        const hy = partHybride(n) * 100;
        questions.push({ type: "nombre", q: `Quelle part des molécules est de densité intermédiaire à la génération ${n}, en % ?`, reponse: hy, tol: { abs: 0.5 }, unite: "%", indice: "Deux brins d’origine, donc deux molécules hybrides : compare-les au nombre total de molécules, 2ⁿ.",
          pieges: [{ v: 100 / 2 ** n, fb: `Tu as compté 1/2ⁿ de molécules hybrides. Il y a deux brins d’origine, donc 2 hybrides sur ${2 ** n} molécules : ${n === 1 ? "toutes, soit 100 %" : fracTxt(2, 2 ** n)}.`, erreur: "part des hybrides en 1/2ⁿ" }, { v: 50, fb: "Tu as supposé la moitié à toute génération. La part des hybrides est 2/2ⁿ : elle diminue à chaque copie.", erreur: "½ et ½ à toute génération" }].filter((p, i, l) => Math.abs(p.v - hy) > 0.5 && l.findIndex((x) => x.v === p.v) === i) });
      } else if (mod === "conservatif") {
        const ancien = 100 / 2 ** n;
        questions.push({ type: "nombre", q: `Quelle part des molécules est de la densité d’origine à la génération ${n}, en % ?`, reponse: ancien, tol: { abs: 0.5 }, unite: "%", indice: "Dans ce modèle, la molécule d’origine reste entière : elle est une seule parmi les 2ⁿ molécules.",
          pieges: [{ v: 50, fb: "Tu as supposé la moitié à toute génération. Une seule molécule d’origine reste, parmi 2ⁿ molécules.", erreur: "½ et ½ à toute génération" }, { v: 200 / 2 ** n, fb: `Tu as compté deux molécules d’origine. Dans le modèle conservatif, la molécule mère reste entière : une seule, parmi ${2 ** n}.`, erreur: "part d’origine comptée deux fois" }].filter((p, i, l) => Math.abs(p.v - ancien) > 0.5 && l.findIndex((x) => x.v === p.v) === i) });
      } else {
        questions.push({ type: "qcm", q: `De la génération 1 aux suivantes, où se place l’ADN, si l’on passe de ${de} à ${vers} ?`, options: h.melange([
          { t: sens === "lourd" ? "il se rapproche peu à peu de la position légère" : "il se rapproche peu à peu de la position lourde", ok: true },
          { t: "il reste à la position intermédiaire", fb: "Tu as retenu la génération 1. À chaque copie, la part de l’ancien ADN dans chaque molécule est divisée par deux : la bande se déplace.", erreur: "génération 1 crue décisive" },
          { t: "il se partage entre les positions légère et lourde", fb: "Tu as séparé l’ancien et le neuf. Dans le modèle dispersif, chaque brin mêle les deux : il n’y a qu’une bande.", erreur: "dispersif à deux bandes" },
        ]) });
      }
      const lignes = mod === "dispersif" ? [n === 1 ? "une seule bande, intermédiaire" : `une seule bande, plus proche de la densité du ${vers}`] : B.map((b) => `${pc(b.part * 100)} % ${b.pos === 1 ? init : b.pos === 0 ? autre : "intermédiaire"}`);
      return {
        enonce: `<p>Des bactéries cultivées pendant de nombreuses générations sur un milieu au ${de} ont un ADN de densité ${init}. On les transfère sur un milieu au ${vers}, où elles se divisent plusieurs fois ; on suppose ici la réplication ${nom}. On extrait l’ADN à chaque génération (génération 0 : avant le transfert) et on le sépare selon sa densité.</p>`,
        questions,
        correction: [{ t: `Génération ${n} : ${lignes.join(", ")}.`, r: mod === "semi" ? "Chaque molécule hybride garde un brin d’origine : 2 molécules hybrides sur 2ⁿ." : mod === "conservatif" ? "La molécule mère reste entière : une seule molécule d’origine sur 2ⁿ." : "Chaque brin mêle ancien et neuf : une seule bande, qui se déplace." }, ...(B.some((b) => b.pos === 0) && mod !== "dispersif" ? [{ t: `Une bande ${autre} désigne les molécules faites seulement de ${vers}.` }] : [])],
      };
    },
  },

  /* 8 — les deux molécules filles */
  {
    id: "replication-filles",
    titre: "Écrire les deux molécules filles d’une réplication",
    niveau: 2,
    capacites: CAP(7, 10),
    erreurs: ["brin neuf identique à son modèle", "filles complémentaires", "brin neuf pris pour un changement de séquence"],
    gen(h) {
      const L = h.int(6, 10), T = Array.from({ length: L }, () => h.pick(BASES)), C = compl(T), t = mot(T), c = mot(C);
      return {
        enonce: `<p>Une molécule d’ADN a, de gauche à droite, le brin du haut ${T.join(" ")} ; son brin du bas lui est complémentaire. Elle se réplique ; chaque brin sert de modèle. Les deux molécules filles sont écrites avec leur brin ancien en haut et leur brin neuf en bas.</p>`,
        questions: [
          { type: "texte", q: "Écris le brin neuf de la première fille, dont le brin ancien est celui du haut.", reponse: c, aide: "une suite de lettres, par exemple ATGC", indice: "Le brin neuf est complémentaire de son modèle, base par base.", pieges: [{ v: t, fb: "Tu as recopié le modèle. Le brin neuf est complémentaire de son modèle : en face d’un A, un T.", erreur: "brin neuf identique à son modèle" }] },
          { type: "texte", q: "Écris le brin neuf de la seconde fille, dont le brin ancien est celui du bas.", reponse: t, aide: "une suite de lettres, par exemple ATGC", indice: "Le modèle est maintenant l’ancien brin du bas.", pieges: [{ v: c, fb: "Tu as recopié le modèle, le brin du bas. Le brin neuf est complémentaire de son modèle : il redonne la séquence du brin du haut.", erreur: "brin neuf identique à son modèle" }] },
          { type: "qcm", q: "Que dire des deux molécules filles ?", options: h.melange([
            { t: "identiques entre elles et à la molécule mère", ok: true },
            { t: "complémentaires l’une de l’autre", fb: "Tu as pris le brin complémentaire pour la molécule complémentaire. Chaque fille est une molécule entière, et les deux ont la même séquence.", erreur: "filles complémentaires" },
            { t: "identiques entre elles, différentes de la molécule mère", fb: "Tu as cru qu’un brin neuf change la molécule. Il est construit par complémentarité : chaque fille a exactement la séquence de la mère.", erreur: "brin neuf pris pour un changement de séquence" },
          ]) },
        ],
        correction: [{ t: `Première fille : ancien ${T.join(" ")}, neuf ${C.join(" ")}.` }, { t: `Seconde fille : ancien ${C.join(" ")}, neuf ${T.join(" ")}.`, r: "Chaque brin sert de modèle." }, { t: "Les deux filles ont la séquence de la mère, avec un brin ancien et un brin neuf chacune.", r: "La réplication est semi-conservative." }],
      };
    },
  },

  /* 9 — un QCM de première partie : l'état d'un chromosome */
  {
    id: "partie-1",
    titre: "L’état d’un chromosome au cours du cycle (forme de la première partie)",
    niveau: 1,
    capacites: CAP(2, 3, 6),
    erreurs: ["un chromosome toujours en X", "chromosome condensé hors division", "yeux de réplication après la phase S", "copie de l’ADN oubliée", "condensation oubliée", "copie supposée déjà faite"],
    gen(h) {
      const M = [
        { nom: "au cours de la phase G₁ de l’interphase", bi: false, cond: false, axe: "cond" },
        { nom: "à la fin de la phase S de l’interphase", bi: true, cond: false, yeux: false, axe: "yeux" },
        { nom: "au cours de la phase G₂ de l’interphase", bi: true, cond: false, axe: "cond" },
        { nom: "en métaphase de la mitose", bi: true, cond: true, axe: "cond" },
        { nom: "dans une cellule fille, après la télophase", bi: false, cond: false, axe: "cond" },
      ];
      const m = h.pick(M), mono = (b) => (b ? "bichromatidiens" : "monochromatidiens");
      const combos = [];
      for (const bi of [false, true]) for (const x of [false, true]) combos.push({ bi, x });
      const verite = { bi: m.bi, x: m.axe === "yeux" ? false : m.cond };
      const texte = (c) => (m.axe === "yeux" ? `${mono(c.bi)} et ${c.x ? "présentent" : "ne présentent pas"} des yeux de réplication` : `${mono(c.bi)} ${c.x ? "condensés" : "non condensés"}`);
      const erreur = (c) => {
        if (c.bi !== verite.bi) {
          return verite.bi ? "copie de l’ADN oubliée" : c.x ? "un chromosome toujours en X" : "copie supposée déjà faite";
        }
        if (m.axe === "yeux") return "yeux de réplication après la phase S";
        return verite.x ? "condensation oubliée" : "chromosome condensé hors division";
      };
      const fb = (c) => {
        if (c.bi !== verite.bi) return verite.bi ? "Tu as oublié la copie de l’ADN : à ce moment, chaque chromosome a deux chromatides." : "Tu as gardé les deux chromatides. À ce moment, le chromosome n’en a qu’une : l’ADN n’est pas encore copié, ou les chromatides sont séparées.";
        if (m.axe === "yeux") return "Tu as cru que les yeux de réplication persistent après la phase S. À la fin de la copie, les yeux se sont rejoints : il n’y en a plus.";
        return verite.x ? "Tu as oublié la condensation : en division, le chromosome est replié, visible." : "Tu as pris le chromosome pour celui de la division, replié en X. À ce moment, la cellule ne se divise pas : le chromosome est déroulé.";
      };
      const opts = combos.map((c) => (c.bi === verite.bi && c.x === verite.x ? { t: texte(c), ok: true } : { t: texte(c), fb: fb(c), erreur: erreur(c) }));
      return {
        enonce: "<p>Un item dans la forme de la première partie du bac, sur un moment du cycle tiré au hasard : choisis la suggestion juste.</p>",
        questions: [{ type: "qcm", q: `${maj(m.nom)}, les chromosomes sont :`, options: h.melange(opts) }],
        correction: [{ t: `${maj(m.nom)} : chromosomes ${texte(verite)}.`, r: m.axe === "yeux" ? "La copie est finie : deux chromatides, et plus d’yeux de réplication." : "Une chromatide avant la copie, deux après ; condensés seulement en division." }],
      };
    },
  },
];
