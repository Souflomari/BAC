"use client";

import { useMemo, useState } from "react";
import { hasard } from "../../../exercices/hasard";
import { lireNombre } from "../../../exercices/nombre";
import { Champ, Choix, Copie, Disposition, Question, Questions, ptsTexte, useQuestions } from "../../../exercices-document/Question";
import { Grille, LegendeMotifs, Palette, type CelluleGrille, type Retour, type Selection } from "../../../exercices-document/Grille";
import { classes, ent, entetesCorriges, gametDepuisId, gametesF1, genotypeCase, genotypeF1, genotypeTesteur, idGam, paletteClasses, paletteGametes, pct, phenoCase, phenotype, retourEntetes, texteGam, tirageTestCross, type Gamete } from "./calculsGenetique";

/**
 * Génétique 2 — « Exercice de type bac » : quatre questions notées sur le même document (les résultats d'un test-cross, puis l'échiquier
 * du test-cross, 1 × 4) : déduire dominance et relation entre les gènes (QCM de justifications de même forme), écrire les gamètes du
 * double hétérozygote, remplir l'échiquier, calculer le pourcentage de recombinés. Il n'est attribué à aucune session réelle.
 */
const BAREME = [0.75, 0.5, 0.75, 1];
type Opt = { ok: boolean; t: string; m: string };
const noop = () => {};

export function ExG2({ graine }: { graine: number }) {
  const T = useMemo(() => tirageTestCross(graine + 5), [graine]);
  const { jeu: J, mode, phase } = T;
  const [g0, g1] = J.genes;
  const cl = classes(J);
  const liste = gametesF1(J);
  const tester: Gamete = [g0.rec, g1.rec];
  const Q = useQuestions(4);
  const cour = Q.courante;

  const [choix, setChoix] = useState<number | null>(null);
  const [colV, setColV] = useState<(string | null)[]>([null, null, null, null]);
  const [colR, setColR] = useState<Retour[]>([null, null, null, null]);
  const [cV, setCV] = useState<(string | null)[]>([null, null, null, null]);
  const [cR, setCR] = useState<Retour[]>([null, null, null, null]);
  const [sel, setSel] = useState<Selection | null>(null);
  const [saisie, setSaisie] = useState("");

  const palG = useMemo(() => paletteGametes(J, mode, phase, (a) => hasard(graine + 3).melange(a)), [J, mode, phase, graine]);
  const palP = useMemo(() => paletteClasses(J), [J]);
  const f1 = genotypeF1(J, mode, phase);
  const parents: [Gamete, Gamete] = phase === "cis" ? [cl[0], cl[3]] : [cl[1], cl[2]];
  const ph = (g: Gamete) => phenotype(J, g);

  /* ---------- Q1 : le QCM, cinq rédactions de même forme, une seule erreur chacune ---------- */
  const options = useMemo<Opt[]>(() => {
    const h = hasard(graine + 31);
    const l = mode === "lie";
    const D = `${g0.dom} et ${g1.dom} sont dominants`;
    const R = `${g0.rec} et ${g1.rec} sont dominants`;
    const entree = `La F1 est homogène ${ph(cl[0])} : `;
    const voisins = "Les quatre classes ont des effectifs voisins";
    const parentales = "Les deux classes parentales dominent nettement";
    const bonne = l ? `${parentales} : les gènes sont liés.` : `${voisins} : les gènes sont indépendants.`;
    const inversee = l ? `${parentales} : les gènes sont indépendants.` : `${voisins} : les gènes sont liés.`;
    const mal = l ? `${voisins} : les gènes sont indépendants.` : `${parentales} : les gènes sont liés.`;
    return h.melange([
      { ok: true, t: `${entree}les allèles ${D}. ${bonne}`, m: "" },
      { ok: false, t: `${entree}les allèles ${R}. ${bonne}`, m: `Une F1 homogène ${ph(cl[0])} issue de parents différents montre que les allèles ${g0.dom} et ${g1.dom} s’expriment seuls chez l’hybride : ils sont dominants, pas ${g0.rec} et ${g1.rec}.` },
      { ok: false, t: `${entree}les allèles ${D}. ${inversee}`, m: l ? "Tu as bien vu que les classes parentales dominent, mais c’est justement la marque de gènes liés : des gènes indépendants donneraient quatre classes à égalité." : "Tu as bien vu quatre classes voisines, mais c’est justement la marque de gènes indépendants : des gènes liés donneraient deux classes parentales très nombreuses." },
      { ok: false, t: `${entree}les allèles ${D}. ${mal}`, m: l ? "Relis le document 1 : les classes ne sont pas à égalité. Deux classes, celles des parents, sont nettement plus nombreuses que les deux autres." : "Relis le document 1 : les quatre classes sont proches de ¼ chacune. Aucune paire de classes ne domine." },
      { ok: false, t: `${entree}les allèles ${g0.dom} et ${g1.dom} sont codominants. ${bonne}`, m: `Si ${g0.dom} et ${g0.rec} étaient codominants, la F1 serait intermédiaire. Elle est homogène ${ph(cl[0])}, comme un seul des deux parents : l’allèle dominant masque l’autre.` },
    ]);
  }, [graine, mode, g0, g1, cl, J]); // eslint-disable-line react-hooks/exhaustive-deps

  const valideQ1 = () => {
    if (choix === null) return;
    const o = options[choix];
    Q.valider(0, o.ok ? { ok: true, message: `Juste. ${CORR[0]}` } : { ok: false, message: o.m });
    if (o.ok) setSel({ l: -1, c: 0 });
  };

  /* ---------- Q2 : les gamètes de F1, dans les en-têtes de l'échiquier ---------- */
  const q1fermee = Q.qs[1].juste || Q.qs[1].revelee;
  const effCol = q1fermee ? entetesCorriges(colV, J) : colV;
  const gam = (id: string | null): Gamete | null => (id && liste.some((g) => idGam(g) === id) ? gametDepuisId(J, id) : null);
  const poserEntete = (id: string) => {
    if (!sel || sel.l !== -1) return;
    const nc = colV.map((x, i) => (i === sel.c ? id : x));
    setColV(nc);
    setColR((a) => a.map((x, i) => (i === sel!.c ? null : x)));
    const k = nc.findIndex((x) => x === null);
    if (k >= 0) setSel({ l: -1, c: k });
  };
  const valideQ2 = () => {
    const r = retourEntetes(colV, J);
    setColR(r.ok.map((o): Retour => (o ? "juste" : "revoir")));
    if (r.ok.every(Boolean)) {
      setSel({ l: 0, c: 0 });
      return Q.valider(1, { ok: true, message: `Juste : le double hétérozygote ${f1} produit quatre types de gamètes, ${liste.map((g) => texteGam(g, mode)).join(", ")}.` });
    }
    let m = "Plusieurs en-têtes sont à revoir (trait pointillé).";
    if (r.faux.includes("geno")) m = `${f1.replace(" // ", "//")} est le génotype de F1, pas un de ses gamètes : un gamète ne porte qu’un allèle de chaque gène.`;
    else if (r.faux.includes("meme")) m = `Un gamète porte un allèle de chaque gène : ${g0.dom} et ${g0.rec} ne peuvent pas être dans le même gamète.`;
    else if (r.doublons) m = mode === "lie" ? "Deux en-têtes sont identiques. Avec des gènes liés, il y a deux gamètes parentaux et deux gamètes recombinés (crossing-over) : quatre types, tous différents." : "Deux en-têtes sont identiques : F1 produit quatre types de gamètes différents.";
    Q.valider(1, { ok: false, message: m });
  };

  /* ---------- Q3 : les phénotypes des quatre cases du test-cross ---------- */
  const attendu = (c: number) => {
    const g = gam(effCol[c]);
    return g ? phenoCase(J, g, tester) : null;
  };
  const poserCase = (id: string) => {
    if (!sel || sel.l !== 0 || sel.c < 0) return;
    const c = sel.c;
    setCV((a) => a.map((x, i) => (i === c ? id : x)));
    setCR((a) => a.map((x, i) => (i === c ? null : x)));
    const k = [0, 1, 2, 3].find((i) => i !== c && cV[i] === null);
    if (k !== undefined) setSel({ l: 0, c: k });
  };
  const valideQ3 = () => {
    const juste = [0, 1, 2, 3].map((c) => String(attendu(c)!.classe) === cV[c]);
    setCR(juste.map((j): Retour => (j ? "juste" : "revoir")));
    if (juste.every(Boolean)) return Q.valider(2, { ok: true, message: `Juste : chaque descendant montre le gamète venu de F1, car le testeur ne donne que ${texteGam(tester, mode)} (tous ses allèles sont récessifs). Quatre phénotypes, un par gamète.` });
    const c = juste.findIndex((j) => !j);
    const a = attendu(c)!;
    Q.valider(2, { ok: false, message: `Colonne ${c + 1} à revoir (trait pointillé) : le gamète de F1 est ${texteGam(gam(effCol[c])!, mode)} et celui du testeur ${texteGam(tester, mode)}, donc le génotype est ${genotypeCase(J, gam(effCol[c])!, tester, mode)}. Le phénotype est ${a.texte} : les allèles du testeur sont récessifs, ils ne masquent rien.` });
  };

  /* ---------- Q4 : le pourcentage de recombinés ---------- */
  const rec = T.recombinees.reduce((a, i) => a + T.effectifs[i], 0);
  const valideQ4 = () => {
    const x = lireNombre(saisie);
    const bon = Number.isFinite(x) && Math.abs(x - T.pctRec) <= 0.6;
    if (bon) return Q.valider(3, { ok: true, message: `Juste : ${pct(T.pctRec)} de recombinés${mode === "indep" ? ", proche de 50\u202f%, le maximum : c’est la marque de gènes indépendants" : `, bien moins de 50\u202f% : c’est la marque de gènes liés`}.` });
    const proche = (v: number) => Number.isFinite(x) && Math.abs(x - v) <= 0.6;
    let m = "Ce n’est pas la bonne valeur. Additionne les effectifs des deux classes recombinées, divise par le total des descendants, puis multiplie par 100.";
    if (proche(T.pctPar)) m = "Tu as donné le pourcentage de parentaux. Les recombinés sont les deux autres classes : leur pourcentage est le complément à 100.";
    else if (Number.isFinite(x) && Math.abs(x - rec) < 0.5) m = "Tu as donné un effectif, pas un pourcentage : divise-le par le total des descendants, puis multiplie par 100.";
    else if (proche((100 * T.effectifs[T.recombinees[0]]) / T.total) || proche((100 * T.effectifs[T.recombinees[1]]) / T.total)) m = "Tu n’as compté qu’une seule classe recombinée : il y en a deux, à additionner.";
    else if (proche((100 * rec) / (T.total - rec))) m = "Tu as divisé par les parentaux. Le pourcentage de recombinés se calcule sur le total des descendants.";
    Q.valider(3, { ok: false, message: m });
  };

  const CORR = [
    `La F1 est homogène ${ph(cl[0])} : ${g0.dom} et ${g1.dom} sont dominants. ${mode === "lie" ? "Les deux classes parentales sont nettement majoritaires, avec deux petites classes recombinées : les deux gènes sont liés." : "Les quatre classes sont proches de ¼ : les deux gènes sont indépendants."}`,
    `Le double hétérozygote ${f1} donne quatre types de gamètes : ${liste.map((g) => texteGam(g, mode)).join(", ")}${mode === "lie" ? ` (deux parentaux, ${T.parentales.map((i) => texteGam(cl[i], mode)).join(" et ")}, et deux recombinés)` : ", à égalité"}.`,
    `Le testeur ne donne que ${texteGam(tester, mode)} : le phénotype de chaque descendant est celui du gamète de F1 : ${[0, 1, 2, 3].map((c) => `${texteGam(liste[c], mode)} → ${ph(cl[c])}`).join(" ; ")}.`,
    `Recombinés : ${T.recombinees.map((i) => ent(T.effectifs[i])).join(" + ")} = ${ent(rec)} sur ${ent(T.total)}, soit ${pct(T.pctRec)}.`,
  ];

  /* ---------- le document ---------- */
  const ferme = [0, 1, 2, 3].map((i) => Q.qs[i].juste || Q.qs[i].revelee);
  const motifs = ferme[2];
  const effectifs: CelluleGrille[][] = [
    cl.map((c, i) => ({ valeur: ent(T.effectifs[i]), verrou: true, note: ferme[3] && T.recombinees.includes(i) ? "recombiné" : undefined, motif: motifs ? i : null, nom: `${ph(c)} : ${T.effectifs[i]} descendants` })),
  ];
  const entetesEff: CelluleGrille[] = cl.map((c, i) => ({ valeur: ph(c), verrou: true, motif: motifs ? i : null }));
  const colonnes: CelluleGrille[] = [0, 1, 2, 3].map((c) => {
    const g = gam(effCol[c]);
    return { valeur: colV[c] ? (palG.find((p) => p.id === colV[c])?.label ?? null) : null, correction: q1fermee && g ? texteGam(g, mode) : null, retour: colR[c], verrou: cour !== 1, nom: `gamète de F1, colonne ${c + 1}` };
  });
  const corps: CelluleGrille[][] = [
    [0, 1, 2, 3].map((c) => {
      const g = gam(effCol[c]);
      const a = attendu(c);
      return {
        texte: g ? genotypeCase(J, g, tester, mode) : undefined,
        valeur: cV[c] !== null ? ph(cl[Number(cV[c])]) : null,
        correction: Q.qs[2].revelee && a ? a.texte : null,
        retour: cR[c],
        motif: motifs && a ? a.classe : null,
        note: ferme[3] && a ? (T.recombinees.includes(a.classe) ? "recombiné" : "parental") : undefined,
        verrou: cour !== 2,
        nom: `colonne ${c + 1}${g ? `, génotype ${genotypeCase(J, g, tester, mode)}` : ""}`,
      };
    }),
  ];
  const lignes: CelluleGrille[] = [{ valeur: texteGam(tester, mode), verrou: true, nom: "gamète du testeur" }];

  const editable = sel !== null && ((cour === 1 && sel.l === -1) || (cour === 2 && sel.l === 0 && sel.c >= 0));
  const valeurSel = sel ? (sel.l === -1 ? colV[sel.c] : sel.c >= 0 ? cV[sel.c] : null) : null;
  const indication = !editable ? (cour < 1 ? "Disponible après la question 1." : cour < 3 ? "Sélectionne une case du document 2 (clic, toucher ou flèches), puis choisis ici." : "L’échiquier est fermé : lis-le.") : sel!.l === -1 ? `En-tête de la colonne ${sel!.c + 1} : choisis un gamète de F1.` : `Colonne ${sel!.c + 1}, génotype ${attendu(sel!.c) ? genotypeCase(J, gam(effCol[sel!.c])!, tester, mode) : "?"} : choisis le phénotype.`;

  const enonce = `Chez ${J.etre}, on étudie ${g0.domNom} ou ${g0.recNom} (allèles ${g0.dom} et ${g0.rec}) et ${g1.domNom} ou ${g1.recNom} (allèles ${g1.dom} et ${g1.rec}). On croise deux lignées pures, ${ph(parents[0])} et ${ph(parents[1])} : tous les descendants F1 sont ${ph(cl[0])}. On croise ensuite des individus F1 avec des individus ${ph(cl[3])} : c’est un test-cross. Le document 1 donne les résultats, le document 2 est l’échiquier de ce croisement.`;
  const total = BAREME.reduce((a, b) => a + b, 0);

  return (
    <Disposition
      exo="g2"
      donnees={{ qcm: options.findIndex((o) => o.ok), jeu: J.etre, dom: J.genes.map((g) => g.dom).join(","), rec: J.genes.map((g) => g.rec).join(","), mode, phase, effectifs: T.effectifs.join(","), total: T.total, pctrec: T.pctRec.toFixed(2) }}
      kicker={`Exercice 2 · Exercice de type bac · ${String(total).replace(".", ",")} points`}
      enonce={enonce}
      aide="Les deux documents restent sous tes yeux. Sélectionne une case (clic, doigt ou flèches) ; Entrée ou Espace ouvre le choix. La correction s’y trace question après question."
      document={
        <>
          <Grille
            id="g2-effectifs"
            legende={`Document 1 : effectifs du test-cross, ${ent(T.total)} descendants`}
            titre="Effectifs des quatre classes de phénotypes"
            coin="classe"
            colonnes={entetesEff}
            lignes={[{ texte: "", valeur: "effectif", verrou: true }]}
            cases={effectifs}
            choisie={null}
            onChoisir={noop}
          />
          <Grille
            id="g2"
            legende={`Document 2 : échiquier du test-cross, ${f1.replace(" // ", "//")} × ${genotypeTesteur(J, mode).replace(" // ", "//")}`}
            titre="Échiquier du test-cross : quatre gamètes de F1 en colonnes, le gamète du testeur en ligne"
            coin="gamètes"
            colonnes={colonnes}
            lignes={lignes}
            cases={corps}
            choisie={sel}
            onChoisir={setSel}
            paletteId={cour === 1 ? "g2-gam" : "g2-phe"}
            corrige={Q.qs[1].revelee || Q.qs[2].revelee}
            pied={motifs ? <LegendeMotifs items={cl.map((c, i) => ({ motif: i, libelle: ph(c) }))} /> : undefined}
          />
        </>
      }
    >
      <Questions>
        <Question
          id="g2-1"
          num="1."
          bareme={ptsTexte(BAREME[0])}
          enonce="Que déduis-tu du croisement des lignées pures et des résultats du document 1 ? Choisis la rédaction juste."
          etat={Q.qs[0]}
          verrou={false}
          pret={choix !== null}
          onValider={valideQ1}
          indiceTexte="La F1 donne les dominants. Pour les gènes, compare les effectifs des quatre classes : sont-ils à peu près égaux, ou deux classes dominent-elles ?"
          onIndice={() => Q.indice(0)}
          onReveler={() => {
            Q.reveler(0);
            setSel({ l: -1, c: 0 });
          }}
          correction={CORR[0]}
        >
          <Choix nom="g2-q1" label="Dominance et relation entre les gènes" options={options.map((o) => o.t)} valeur={choix} onChange={setChoix} />
        </Question>
        <Question
          id="g2-2"
          num="2."
          bareme={ptsTexte(BAREME[1])}
          enonce="Écris, dans les en-têtes du document 2, les types de gamètes produits par le double hétérozygote F1."
          etat={Q.qs[1]}
          verrou={cour < 1}
          pret={colV.every(Boolean)}
          onValider={valideQ2}
          indiceTexte={mode === "lie" ? "Les gènes sont liés : F1 fait des gamètes parentaux, mais aussi des gamètes recombinés par crossing-over. Combien de types au total ?" : "Chaque gamète reçoit un allèle de chaque gène : combine les deux possibilités du premier gène avec les deux du second."}
          onIndice={() => Q.indice(1)}
          onReveler={() => {
            Q.reveler(1);
            setSel({ l: 0, c: 0 });
          }}
          correction={CORR[1]}
        >
          <Palette id="g2-gam" grilleId="g2" label="Gamètes proposés" options={palG} valeur={cour === 1 ? valeurSel : null} onChoisir={poserEntete} actif={editable && cour === 1} indication={cour === 1 ? indication : cour < 1 ? "Disponible après la question 1." : "Les gamètes sont posés."} />
        </Question>
        <Question
          id="g2-3"
          num="3."
          bareme={ptsTexte(BAREME[2])}
          enonce="Remplis l’échiquier du test-cross : donne le phénotype des descendants de chaque colonne. Les génotypes sont écrits dans les cases."
          etat={Q.qs[2]}
          verrou={cour < 2}
          pret={cV.every((x) => x !== null)}
          onValider={valideQ3}
          indiceTexte="Le testeur ne donne qu’un type de gamète, avec uniquement des allèles récessifs : ils ne masquent rien. Le phénotype du descendant est celui du gamète de F1."
          onIndice={() => Q.indice(2)}
          onReveler={() => Q.reveler(2)}
          correction={CORR[2]}
        >
          <Palette id="g2-phe" grilleId="g2" label="Phénotypes proposés" options={palP} valeur={cour === 2 ? valeurSel : null} onChoisir={poserCase} actif={editable && cour === 2} indication={cour === 2 ? indication : cour < 2 ? "Disponible après la question 2." : "Les phénotypes sont posés."} />
        </Question>
        <Question
          id="g2-4"
          num="4."
          bareme={ptsTexte(BAREME[3])}
          enonce="Calcule le pourcentage de descendants recombinés, c’est-à-dire de phénotype différent de celui des deux lignées pures. Que peux-tu en conclure ?"
          etat={Q.qs[3]}
          verrou={cour < 3}
          pret={saisie.trim() !== ""}
          onValider={valideQ4}
          indiceTexte="Les classes recombinées sont celles que n’ont pas les parents. Additionne leurs effectifs et divise par le total des descendants du document 1."
          onIndice={() => Q.indice(3)}
          onReveler={() => Q.reveler(3)}
          correction={CORR[3]}
        >
          <Champ id="g2-rec" label="Recombinés" unite="%" valeur={saisie} onChange={setSaisie} onEnter={valideQ4} />
        </Question>
      </Questions>
      {cour >= 4 && <Copie attendus={CORR} qs={Q.qs} bareme={BAREME} />}
    </Disposition>
  );
}
