"use client";

import { useMemo, useState } from "react";
import { hasard } from "../../../exercices/hasard";
import { lireNombre } from "../../../exercices/nombre";
import { Champ, Disposition, Question, Questions, useQuestions } from "../../../exercices-document/Question";
import { Grille, LegendeMotifs, Palette, type CelluleGrille, type Retour, type Selection } from "../../../exercices-document/Grille";
import { classes, entetesCorriges, genotypeCase, genotypeF1, gametDepuisId, gametesF1, idGam, JEUX, paletteClasses, paletteGametes, phenoCase, phenotype, retourEntetes, texteGam, type Gamete, type Jeu } from "./calculsGenetique";

/**
 * Génétique 1 — « Remplir l'échiquier de croisement » : F1 × F1, deux gènes indépendants. Le document est l'échiquier 4 × 4.
 * 1) les gamètes de F1 dans les en-têtes (palette) ; 2) les phénotypes des 16 cases, ligne par ligne (les génotypes s'écrivent seuls) ;
 * 3) les proportions lues, puis la correction colore l'échiquier par phénotype (motif + texte).
 */
const nul = <T,>(n: number, v: T): T[] => Array.from({ length: n }, () => v);
const grille4 = <T,>(v: T): T[][] => nul(4, 0).map(() => nul(4, v));

export function ExG1({ graine }: { graine: number }) {
  const J: Jeu = useMemo(() => hasard(graine + 211).pick(JEUX), [graine]);
  const palG = useMemo(() => paletteGametes(J, "indep", "cis", (a) => hasard(graine + 3).melange(a)), [J, graine]);
  const palP = useMemo(() => paletteClasses(J), [J]);
  const cl = classes(J);
  const Q = useQuestions(3);
  const cour = Q.courante;

  const [colV, setColV] = useState<(string | null)[]>(nul(4, null));
  const [rowV, setRowV] = useState<(string | null)[]>(nul(4, null));
  const [colR, setColR] = useState<Retour[]>(nul(4, null));
  const [rowR, setRowR] = useState<Retour[]>(nul(4, null));
  const [cV, setCV] = useState<(string | null)[][]>(grille4<string | null>(null));
  const [cR, setCR] = useState<Retour[][]>(grille4<Retour>(null));
  const [sub, setSub] = useState(0);
  const [sel, setSel] = useState<Selection | null>({ l: -1, c: 0 });
  const [champs, setChamps] = useState(["", "", "", ""]);

  // les en-têtes : ce que l'élève a posé tant que la question est ouverte, puis les gamètes justes
  const q0 = Q.qs[0];
  const fermee0 = q0.juste || q0.revelee;
  const effCol = fermee0 ? entetesCorriges(colV, J) : colV;
  const effRow = fermee0 ? entetesCorriges(rowV, J) : rowV;
  const gam = (id: string | null): Gamete | null => (id && gametesF1(J).some((g) => idGam(g) === id) ? gametDepuisId(J, id) : null);

  // les 16 cases, calculées : génotype dès que les deux gamètes d'en-tête sont posés, phénotype attendu
  const cases = (l: number, c: number) => {
    const a = gam(effCol[c]);
    const b = gam(effRow[l]);
    return a && b ? { geno: genotypeCase(J, a, b, "indep"), ...phenoCase(J, a, b) } : null;
  };
  const modifier = <T,>(set: (f: (x: T[]) => T[]) => void, i: number, v: T) => set((a) => a.map((x, k) => (k === i ? v : x)));
  const poser = (id: string) => {
    if (!sel) return;
    const { l, c } = sel;
    if (cour === 0) {
      const nc = colV.map((x, i) => (l === -1 && i === c ? id : x));
      const nr = rowV.map((x, i) => (c === -1 && i === l ? id : x));
      if (l === -1) {
        setColV(nc);
        setColR((a) => a.map((x, i) => (i === c ? null : x)));
      } else if (c === -1) {
        setRowV(nr);
        setRowR((a) => a.map((x, i) => (i === l ? null : x)));
      } else return;
      // on passe à l'en-tête suivant encore vide
      const k = [...nc.map((x, i) => ({ x, s: { l: -1, c: i } })), ...nr.map((x, i) => ({ x, s: { l: i, c: -1 } }))].find((e) => e.x === null);
      if (k) setSel(k.s);
    } else if (cour === 1 && l >= sub && c >= 0) {
      setCV((m) => m.map((r, i) => (i === l ? r.map((x, k) => (k === c ? id : x)) : r)));
      setCR((m) => m.map((r, i) => (i === l ? r.map((x, k) => (k === c ? null : x)) : r)));
      const vide = [0, 1, 2, 3].find((k) => k !== c && (k === c ? id : cV[l][k]) === null);
      if (vide !== undefined) setSel({ l, c: vide });
    }
  };

  const nomCase = (l: number, c: number) => `ligne ${l + 1}, colonne ${c + 1}`;
  const valideEntetes = () => {
    const rc = retourEntetes(colV, J);
    const rr = retourEntetes(rowV, J);
    setColR(rc.ok.map((o) => (o ? "juste" : "revoir")));
    setRowR(rr.ok.map((o) => (o ? "juste" : "revoir")));
    const tout = rc.ok.every(Boolean) && rr.ok.every(Boolean);
    const fautes = [...rc.faux, ...rr.faux];
    if (tout) {
      setSel({ l: 0, c: 0 });
      return Q.valider(0, { ok: true, message: `Juste : F1 est ${genotypeF1(J, "indep")} ; ses quatre types de gamètes, à égalité, sont ${gametesF1(J).map((g) => texteGam(g, "indep")).join(", ")}. Les génotypes des 16 cases s’écrivent maintenant seuls.` });
    }
    let m = "Plusieurs en-têtes sont à revoir (trait pointillé).";
    if (fautes.includes("geno")) m = `${genotypeF1(J, "indep")} est le génotype de F1, pas un de ses gamètes : un gamète ne porte qu’un allèle de chaque gène, noté avec un seul trait (${texteGam(gametesF1(J)[0], "indep")}).`;
    else if (fautes.includes("meme")) m = `Un gamète porte un allèle de chaque gène : ${J.genes[0].dom}/ et ${J.genes[0].rec}/ ne peuvent pas être dans le même gamète, il y manque le gène ${J.genes[1].dom}/${J.genes[1].rec}.`;
    else if (rc.doublons || rr.doublons) m = "Deux en-têtes sont identiques : F1 produit quatre types de gamètes différents, un par combinaison d’allèles (brassage de deux paires de chromosomes).";
    Q.valider(0, { ok: false, message: m });
  };

  const rangeeAttendue = (l: number) => nul(4, 0).map((_, c) => cases(l, c)!.classe);
  const valideLigne = () => {
    const l = sub;
    const att = rangeeAttendue(l);
    const juste = att.map((a, c) => String(a) === cV[l][c]);
    setCR((m) => m.map((r, i) => (i === l ? juste.map((j): Retour => (j ? "juste" : "revoir")) : r)));
    if (juste.every(Boolean)) {
      const fin = l === 3;
      if (!fin) setSub(l + 1);
      setSel(fin ? { l: 0, c: 0 } : { l: l + 1, c: 0 });
      return Q.valider(1, { ok: true, partiel: !fin, message: fin ? `Juste : l’échiquier est rempli. Les seize cases donnent quatre phénotypes.` : `Ligne ${l + 1} juste. Passe à la ligne ${l + 2}.` });
    }
    const c = juste.findIndex((j) => !j);
    const k = cases(l, c)!;
    const choisi = cl[Number(cV[l][c])];
    const gene = [0, 1].find((i) => choisi[i] !== cl[k.classe][i]) ?? 0;
    const g = J.genes[gene];
    const alleles = k.geno.split(" ")[gene];
    const m = `Ligne ${l + 1}, ${juste.filter((j) => !j).length > 1 ? "plusieurs cases à revoir" : "une case à revoir"} (trait pointillé). Par exemple la ${nomCase(l, c)} : le génotype est ${k.geno}. Pour le gène ${g.dom}/${g.rec}, ${alleles} ${alleles.includes(g.dom) ? `contient l’allèle dominant ${g.dom}, donc le phénotype est [${g.dom}] (${g.domNom})` : `ne contient que ${g.rec}, donc le phénotype est [${g.rec}] (${g.recNom})`}.`;
    Q.valider(1, { ok: false, message: m });
  };

  // la correction de la deuxième question, quand elle est révélée : les lignes non validées prennent leur valeur attendue
  const comptes = cl.map((_, i) => nul(4, 0).reduce<number>((n, __, l) => n + nul(4, 0).filter((___, c) => cases(l, c)?.classe === i).length, 0));
  const ferme2 = Q.qs[2].juste || Q.qs[2].revelee;

  const valideProp = () => {
    const v = champs.map(lireNombre);
    const bon = comptes.every((n, i) => v[i] === n);
    if (bon) return Q.valider(2, { ok: true, message: `Juste : ${cl.map((c, i) => `${comptes[i]}/16 ${phenotype(J, c)}`).join(", ")}. Voilà la loi de la F2 de deux gènes indépendants, lue sur l’échiquier.` });
    const somme = v.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
    let m = "Recompte les cases de chaque motif sur l’échiquier : chaque case compte pour 1 seizième.";
    if (somme !== 16) m = `Ces nombres font ${somme} : l’échiquier a 16 cases, la somme des quatre classes doit faire 16.`;
    else if ([...v].sort().join() === [...comptes].sort().join()) m = `Les quatre nombres sont les bons, mais pas rangés sous les bons phénotypes. ${phenotype(J, cl[0])} est le phénotype avec deux allèles dominants possibles : c’est la classe la plus nombreuse.`;
    Q.valider(2, { ok: false, message: m });
  };

  const colonnes: CelluleGrille[] = nul(4, 0).map((_, c) => {
    const g = gam(effCol[c]);
    const brut = colV[c];
    return {
      valeur: brut ? (palG.find((p) => p.id === brut)?.label ?? null) : null,
      correction: fermee0 && g ? texteGam(g, "indep") : null,
      retour: colR[c],
      verrou: cour !== 0,
      nom: `gamète de la colonne ${c + 1}`,
    };
  });
  const lignes: CelluleGrille[] = nul(4, 0).map((_, l) => {
    const g = gam(effRow[l]);
    const brut = rowV[l];
    return { valeur: brut ? (palG.find((p) => p.id === brut)?.label ?? null) : null, correction: fermee0 && g ? texteGam(g, "indep") : null, retour: rowR[l], verrou: cour !== 0, nom: `gamète de la ligne ${l + 1}` };
  });
  const corps: CelluleGrille[][] = nul(4, 0).map((_, l) =>
    nul(4, 0).map((_, c) => {
      const k = cases(l, c);
      const v = cV[l][c];
      return {
        texte: k?.geno,
        valeur: v !== null ? phenotype(J, cl[Number(v)]) : null,
        correction: Q.qs[1].revelee && k ? k.texte : null,
        retour: cR[l][c],
        motif: ferme2 && k ? k.classe : null,
        verrou: !(cour === 1 && l >= sub),
        nom: `${nomCase(l, c)}${k ? `, génotype ${k.geno}` : ""}`,
      };
    }),
  );
  // une ligne non encore validée mais correcte (question révélée) garde la valeur de l'élève ; sinon le calque de correction la complète

  const editable = sel !== null && ((cour === 0 && (sel.l === -1 || sel.c === -1)) || (cour === 1 && sel.l >= sub && sel.c >= 0));
  const valeurSel = sel ? (sel.l === -1 ? colV[sel.c] : sel.c === -1 ? rowV[sel.l] : cV[sel.l][sel.c]) : null;
  const indication = !editable ? (cour < 2 ? "Sélectionne une case ouverte du document (flèches, clic ou toucher), puis choisis ici." : "L’échiquier est fermé : lis-le.") : sel!.l === -1 ? `En-tête de la colonne ${sel!.c + 1} : choisis un gamète de F1.` : sel!.c === -1 ? `En-tête de la ligne ${sel!.l + 1} : choisis un gamète de F1.` : `${nomCase(sel!.l, sel!.c)}, génotype ${cases(sel!.l, sel!.c)?.geno ?? "?"} : choisis le phénotype.`;

  const pretEntetes = colV.every(Boolean) && rowV.every(Boolean);
  const pretLigne = sub < 4 && cV[sub].every((x) => x !== null);
  const [t0, t1, t2, t3] = cl.map((c) => phenotype(J, c));

  const enonce = `Chez ${J.etre}, deux caractères sont étudiés : ${J.genes[0].domNom} ou ${J.genes[0].recNom}, ${J.genes[1].domNom} ou ${J.genes[1].recNom}. Les allèles ${J.genes[0].dom} et ${J.genes[1].dom} sont dominants sur ${J.genes[0].rec} et ${J.genes[1].rec}, et les deux gènes sont indépendants. On croise deux individus F1 de génotype ${genotypeF1(J, "indep")}. Le document est l’échiquier de croisement : tu vas le remplir.`;
  const attendusPhen = cl.map((_, i) => `${comptes[i]}/16 ${phenotype(J, cl[i])}`).join(" ; ");

  return (
    <Disposition
      exo="g1"
      donnees={{ jeu: J.etre, dom: J.genes.map((g) => g.dom).join(","), rec: J.genes.map((g) => g.rec).join(","), f1: genotypeF1(J, "indep"), comptes: comptes.join(",") }}
      kicker="Exercice 1 · Remplir l’échiquier de croisement"
      enonce={enonce}
      aide="Sélectionne une case du document (clic, doigt ou flèches du clavier) ; Entrée ou Espace ouvre le choix. Le document reste sous tes yeux : la correction s’y dessine."
      document={
        <Grille
          id="g1"
          legende={`Document : échiquier de ${genotypeF1(J, "indep")} × ${genotypeF1(J, "indep")}`}
          titre="Échiquier de croisement, 4 lignes et 4 colonnes"
          coin="gamètes"
          colonnes={colonnes}
          lignes={lignes}
          cases={corps}
          choisie={sel}
          onChoisir={setSel}
          paletteId={cour === 0 ? "g1-gam" : "g1-phe"}
          corrige={Q.qs[0].revelee || Q.qs[1].revelee}
          pied={ferme2 ? <LegendeMotifs items={cl.map((c, i) => ({ motif: i, libelle: `${comptes[i]}/16 ${phenotype(J, c)}` }))} /> : undefined}
        />
      }
    >
      <Questions>
        <Question
          id="g1-1"
          num="a)"
          enonce="Écris les gamètes de F1 dans les en-têtes : quatre types en colonnes, les mêmes quatre en lignes (l’autre parent est aussi F1)."
          etat={Q.qs[0]}
          verrou={false}
          pret={pretEntetes}
          onValider={valideEntetes}
          indiceTexte={`Un gamète reçoit un seul allèle de chaque gène : ${J.genes[0].dom}/ ou ${J.genes[0].rec}/, avec ${J.genes[1].dom}/ ou ${J.genes[1].rec}/. Combine-les : $2 \\times 2$ types.`}
          onIndice={() => Q.indice(0)}
          onReveler={() => {
            Q.reveler(0);
            setSel({ l: 0, c: 0 });
          }}
          correction={`Les quatre gamètes de F1, chacun à ¼ : ${gametesF1(J).map((g) => texteGam(g, "indep")).join(", ")}.`}
        >
          <Palette id="g1-gam" grilleId="g1" label="Gamètes proposés" options={palG} valeur={valeurSel} onChoisir={poser} actif={editable && cour === 0} indication={cour === 0 ? indication : "Les gamètes sont posés."} />
        </Question>
        <Question
          id="g1-2"
          num="b)"
          enonce="Remplis les phénotypes des 16 cases, ligne par ligne. Les génotypes sont écrits dans les cases : tu choisis le phénotype, puis tu valides la ligne."
          etat={Q.qs[1]}
          verrou={cour < 1}
          pret={pretLigne}
          onValider={valideLigne}
          indiceTexte="Lis le génotype de la case : dès qu’un allèle dominant est présent pour un gène, c’est lui qui s’exprime. Un phénotype récessif demande ℓ//ℓ (ou son équivalent), donc deux allèles récessifs."
          onIndice={() => Q.indice(1)}
          onReveler={() => Q.reveler(1)}
          correction="Chaque case porte le phénotype donné par son génotype : l’allèle dominant s’exprime dès qu’il est présent."
        >
          <Palette id="g1-phe" grilleId="g1" label="Phénotypes proposés" options={palP} valeur={cour === 1 ? valeurSel : null} onChoisir={poser} actif={editable && cour === 1} indication={cour === 1 ? `Ligne à valider : ${sub + 1}. ${indication}` : cour < 1 ? "Disponible après la question a)." : "Les phénotypes sont posés."} />
        </Question>
        <Question
          id="g1-3"
          num="c)"
          enonce="Quelles proportions de phénotypes lis-tu sur l’échiquier ? Écris, pour chacun, le nombre de cases sur 16."
          etat={Q.qs[2]}
          verrou={cour < 2}
          pret={champs.every((x) => x.trim() !== "")}
          onValider={valideProp}
          indiceTexte="Compte les cases de chaque phénotype dans le document. Les quatre nombres doivent faire 16."
          onIndice={() => Q.indice(2)}
          onReveler={() => Q.reveler(2)}
          correction={`${attendusPhen}. Chaque phénotype est coloré sur le document par un motif.`}
        >
          {[t0, t1, t2, t3].map((t, i) => (
            <Champ key={i} id={`g1-p${i}`} label={t} unite="/ 16" valeur={champs[i]} onChange={(x) => setChamps((a) => a.map((y, k) => (k === i ? x : y)))} onEnter={valideProp} />
          ))}
        </Question>
      </Questions>
    </Disposition>
  );
}
