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
      if (vrais || raison || P.tranche) note("une question notée porte `vrai`, `sansMarque` ou `tranche` : ces champs sont ceux d'un pari");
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
  });
  return D;
}

/** Les paris d'une leçon : ceux qui ont une question sans option `ok`. */
export const parisDe = (STEPS) => STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok));
