/**
 * paris-marques — ce qu'un pari doit porter pour que l'élève sache, après son choix, quelle option la leçon établit.
 * Lu par scripts/pilotes-paris.mjs (toutes les leçons) et par scripts/test-paris-marques.mjs (la preuve qu'il rougit).
 */
const MOTS_MIN = 5; // une raison est une phrase, pas « à voir »

/** Les défauts des étapes d'une leçon : [{ cle, defaut }]. */
export function defautsDesParis(STEPS) {
  const rang = new Map(STEPS.map((s, i) => [s.cle != null ? String(s.cle) : String(i), i]));
  const D = [];
  STEPS.forEach((s, i) => {
    const cle = s.cle != null ? String(s.cle) : String(i), P = s.verifie || s.pari;
    if (!P) return;
    const note = (defaut) => D.push({ cle, defaut });
    const vrais = P.opts.filter((o) => o.vrai).length, raison = String(P.sansMarque || "").trim();
    if (s.verifie || P.opts.some((o) => o.ok)) {
      if (vrais || raison || P.tranche || P.apresScene) note("une question notée porte `vrai`, `sansMarque`, `tranche` ou `apresScene` : ces champs sont ceux d'un pari");
      return;
    }
    if (!vrais && !raison) note("aucune option marquée `vrai`, et aucune raison écrite (`sansMarque`)");
    if (vrais > 1) note(`${vrais} options marquées \`vrai\` : si plusieurs sont défendables, aucune marque et la raison dans \`sansMarque\``);
    if (vrais && raison) note("une option marquée `vrai` et une raison de ne pas en marquer");
    if (raison && raison.split(/\s+/).length < MOTS_MIN) note(`la raison « ${raison} » est trop courte pour être une raison`);
    if (P.opts.some((o) => o.juste && !o.vrai)) note("`juste` (lu par le bilan) et `vrai` (montré à l'élève) ne désignent pas la même option");
    if (P.tranche != null) {
      if (!vrais) note("`tranche` sans option `vrai`");
      if (!rang.has(P.tranche)) note(`\`tranche\` vise une étape absente : ${P.tranche}`);
      else if (rang.get(P.tranche) <= i) note(`\`tranche\` vise une étape qui ne vient pas après : ${P.tranche}`);
    }
    // toutes les options ont le même retour : il ne dit pas la réponse, il renvoie à l'expérience
    const muet = P.opts.length > 1 && new Set(P.opts.map((o) => o.fb || "")).size === 1, scene = !!(P.reveal && P.reveal.length);
    if (P.apresScene && (!vrais || !scene || P.tranche != null)) note("`apresScene` sans option `vrai`, sans `reveal`, ou en plus de `tranche`");
    if (muet && vrais && scene && P.tranche == null && !P.apresScene) note("le retour renvoie à l'expérience (le même pour toutes les options) : la marque doit attendre la scène, `apresScene: true`");
  });
  return D;
}

/** Les paris d'une leçon : ceux qui ont une question sans option `ok`. */
export const parisDe = (STEPS) => STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok));

/** Le bilan de fin de leçon vient du noyau (`ctx.bilan()`) : une leçon qui recompte ou réécrit sa phrase finit par compter autre chose. */
export function defautsDuBilan(source) {
  const D = [];
  if (!/\bctx\.bilan\(\)/.test(source)) D.push("le bilan ne vient pas de `ctx.bilan()`");
  if (/réussies du premier coup/.test(source)) D.push("la phrase du bilan est réécrite dans la leçon : elle vient de `ctx.bilan().phrase`");
  return D;
}

const nu = (t) => String(t ?? "").replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1").replace(/<[^>]+>/g, "").replace(/[\s\u00a0\u202f]+/g, " ").trim().toLowerCase();

/**
 * « Explique-moi autrement » : le texte paraît aussi à la place de l'indice quand l'élève refait ses erreurs. Il vise
 * donc une question notée qui existe, ne recopie pas la bonne option, et ne répète pas un retour déjà lu.
 * Rend { defauts, sans } ; `sans` : les questions notées qui n'ont pas encore la leur (compté, jamais un défaut).
 */
export function defautsAutrement(STEPS, textes) {
  const T = textes || {}, D = [], notees = new Map();
  STEPS.forEach((s, i) => { const P = s.verifie || s.pari; if (P && P.opts.some((o) => o.ok)) notees.set(s.cle != null ? String(s.cle) : String(i), P); });
  for (const [cle, t] of Object.entries(T)) {
    const P = notees.get(cle), note = (defaut) => D.push({ cle, defaut });
    if (!P) { note("une autre explication vise une étape absente, ou sans question notée"); continue; }
    const x = nu(t), bon = nu(P.opts.find((o) => o.ok).t).replace(/[.\s]+$/, "");
    if (x.length < 40) note("l'autre explication est trop courte pour en être une");
    const i = bon ? x.indexOf(bon) : -1, bord = (c) => !c || !/[\p{L}\p{N}]/u.test(c);
    if (i >= 0 && bord(x[i - 1]) && bord(x[i + bon.length])) note(`l'autre explication donne la réponse à cocher : « ${bon} »`);
    if (P.opts.some((o) => nu(o.fb) === x || nu(o.indice) === x)) note("l'autre explication répète un retour déjà lu");
  }
  return { defauts: D, sans: [...notees.keys()].filter((k) => !T[k]) };
}
