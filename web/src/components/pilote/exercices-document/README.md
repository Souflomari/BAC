# exercices-document : l'exercice se fait sur le document

L'élève travaille la figure : il y lit, y trace, y branche. La figure reste sous ses yeux pendant toutes
les questions et la correction s'y dessine. Pas de points, pas de badges : un retour ciblé, un indice,
un second essai, puis la correction. Maquette vue sur `/pilote/maquettes/exercices` (dipôle RC, suites, génétique).

Jetons du projet uniquement (couleurs et tailles dans `exercices-document.css`), thèmes clair et sombre,
`prefers-reduced-motion` respecté, texte de figure de 24 unités de viewBox (≥ 11 px réels à 390 px).

## Les pièces

| Pièce | Fichier | Ce qu'elle fait |
|---|---|---|
| `Repere` | `Repere.tsx` | Repère gradué en SVG : quadrillage, axes, graduations « rondes » choisies automatiquement (ou `pasX`/`pasY` imposés), étiquettes d'axes, conversion données ↔ pixels (`useRepere()` rend `X`, `Y`, `xDe`, `yDe`). `echelleEgale` : repère orthonormé (la hauteur est déduite de la largeur et des domaines : y = x est à 45°). Les calques et les poignées se posent dedans. |
| `Trace`, `Horizontale` | `Repere.tsx` | Une courbe `y = f(x)`, une asymptote. |
| `Feuille` | `svg.tsx` | La figure sans repère (schéma, écran d'oscilloscope) : légende, SVG à l'échelle. |
| `Txt`, `Mark` | `svg.tsx` | Texte de figure : `u_C` met le C en indice, typographie française. |
| `PointSurCourbe` | `Poignees.tsx` | Un point contraint à `y = f(x)` : l'élève ne règle que l'abscisse. |
| `PointSurDroite` | `Poignees.tsx` | Une extrémité contrainte à `y = a·x + b` (tangente, sécante, droite `y = x`, un axe) ; `depuis` trace le segment. |
| `PointLibre` | `Poignees.tsx` | Un point libre, aimanté à un pas de grille si `pas` est donné. |
| `ChoixDeNoeud` | `Poignees.tsx` | Poser une étiquette sur un nœud parmi plusieurs (pixels du viewBox, sans repère). |
| `Calques` | `Calques.tsx` | Les calques de correction, déclaratifs : « à l'étape k, ce trait, ce point, cette étiquette ». `etiquettesDessus` dessine les étiquettes après les traits (leur contour clair les garde lisibles). |
| `Grille` | `Grille.tsx` | Une grille de cases à remplir (échiquier, tableau d'effectifs) : en-têtes de lignes et de colonnes (eux aussi remplissables), une case sélectionnée à la souris, au doigt ou au clavier (flèches, Début/Fin ; Entrée ou Espace envoie le focus à la palette), rôles `grid` / `gridcell`, cases d'au moins 44 px, retour par case (juste : trait plein ; à revoir : trait pointillé ; jamais de couleur de fête), calque de correction par case (`correction`), motifs de classe (`motif` 0 à 3 : hachures, points, teinte : jamais la couleur seule) et `LegendeMotifs`. |
| `Palette` | `Grille.tsx` | Le choix pour la case sélectionnée : boutons `radio` de 44 px, indication de la case, retour du focus à la grille quand on a choisi au clavier. |
| `comparer` | `Grille.tsx` | Valeurs de l'élève contre attendus : un retour `juste` / `revoir` par case (la validation par ensemble reste à l'exercice : par ligne, par colonne ou tout le tableau). |
| `useQuestions`, `Question` | `Question.tsx` | Le cycle : valider, retour ciblé, indice, second essai, correction. `partiel: true` valide un geste sans fermer la question (une question en plusieurs gestes). |
| `Champ`, `Choix` | `Question.tsx` | Champ numérique avec unité ; QCM (formules KaTeX permises). |
| `Copie` | `Question.tsx` | La « copie » de fin : ce qui était attendu, question par question, et ce qui est acquis. |
| `Disposition`, `Questions`, `CorrectionPas` | `Question.tsx` | Mise en page : document collant, questions qui défilent (bureau : deux colonnes ; téléphone : document en haut). |
| `nf`, `nt`, `sci`, `pasAuto`, `graduations` | `maths.ts` | Formats français (virgule, vrai signe moins), KaTeX, pas de grille. |

Toutes les poignées se prennent à la souris (cliquer ailleurs la fait venir), au doigt, et au clavier :
flèches, Maj ou PageUp/PageDown pour aller dix fois plus vite, Début/Fin. Rôle `slider`, `aria-valuetext`
lisible, anneau de focus net, zone de saisie de 100 unités de viewBox (≥ 44 px à 390 px).

## Écrire un exercice en une cinquantaine de lignes

Le tirage vient d'une graine (`hasard`), tout nombre affiché est calculé, jamais tapé. Exemple : « place le point
sur la courbe d'abscisse x₀, puis lis f(x₀) ».

```tsx
"use client";
import { useMemo, useState } from "react";
import { lireNombre } from "../exercices/nombre";
import { hasard } from "../exercices/hasard";
import { Calques, Champ, Disposition, PointSurCourbe, Question, Questions, Repere, Trace, nf, nt, useQuestions } from "../exercices-document";

export function Exemple({ graine }: { graine: number }) {
  const T = useMemo(() => {                                   // 1. le tirage, calculé
    const h = hasard(graine);
    const a = h.pick([0.5, 1.5, 2]), b = h.pick([1, 2, 3]), x0 = h.pick([1, 2, 3]);
    return { f: (x: number) => a * x + b, a, b, x0, fx0: a * x0 + b };
  }, [graine]);
  const Q = useQuestions(2);
  const [x, setX] = useState(0);
  const [saisie, setSaisie] = useState("");
  const cour = Q.courante;

  const placer = () =>                                       // 2. le retour ciblé
    Math.abs(x - T.x0) <= 0.15
      ? Q.valider(0, { ok: true, message: `Juste : le point est au-dessus de $x = ${nt(T.x0)}$.` })
      : Q.valider(0, { ok: false, message: x < T.x0 ? "Un peu plus à droite." : "Un peu plus à gauche." });
  const lire = () =>
    Math.abs(lireNombre(saisie) - T.fx0) <= 0.2
      ? Q.valider(1, { ok: true, message: `Juste : $f(${nt(T.x0)}) = ${nt(T.fx0)}$.` })
      : Q.valider(1, { ok: false, message: "Lis la hauteur du point sur l'axe vertical." });

  return (
    <Disposition exo="exemple" kicker="Exemple" aide="Fais glisser le point." enonce={`Soit $f(x) = ${nt(T.a)}\\,x + ${nt(T.b)}$.`}
      document={                                              // 3. le document : repère, courbe, poignée, calques
        <Repere x={[0, 5]} y={[0, 14]} etiquetteX="x" etiquetteY="y" legende="Document : $y = f(x)$" titre="Courbe de f">
          <Trace f={T.f} />
          <Calques etape={Q.qs.filter((q) => q.juste || q.revelee).length} liste={[
            { type: "trait", de: 1, a: [T.x0, 0], b: [T.x0, T.fx0] },
            { type: "trait", de: 1, a: [0, T.fx0], b: [T.x0, T.fx0] },
            { type: "point", de: 1, at: [T.x0, T.fx0] },
            { type: "etiquette", de: 1, at: [T.x0, T.fx0], texte: `f(x) = ${nf(T.fx0)}`, dx: 14, dy: 30 },
          ]} />
          <PointSurCourbe f={T.f} x={x} onChange={setX} domaine={[0, 5]} actif={cour === 0} fige={cour > 0} guides label="Point sur la courbe" />
        </Repere>
      }>
      <Questions>                                             {/* 4. les questions */}
        <Question id="e1" num="a)" enonce={`Place le point d'abscisse $${nt(T.x0)}$.`} etat={Q.qs[0]} verrou={false} pret onValider={placer}
          onIndice={() => Q.indice(0)} onReveler={() => Q.reveler(0)} correction={`Le point est en $(${nt(T.x0)} ; ${nt(T.fx0)})$.`}><span /></Question>
        <Question id="e2" num="b)" enonce="Lis $f(x_0)$." etat={Q.qs[1]} verrou={cour < 1} pret={saisie.trim() !== ""} onValider={lire}
          onIndice={() => Q.indice(1)} onReveler={() => Q.reveler(1)}>
          <Champ id="e-fx" label="$f(x_0) =$" unite="" valeur={saisie} onChange={setSaisie} onEnter={lire} />
        </Question>
      </Questions>
    </Disposition>
  );
}
```

Pour un exercice noté, ajouter `bareme="0,5 pt"` aux questions et `<Copie attendus={…} qs={Q.qs} bareme={[…]} />` en fin.
Pour une question en plusieurs gestes (construire un escalier), `Q.valider(i, { ok: true, partiel: true, message })`
valide un geste et remet les essais à zéro ; le dernier geste appelle `Q.valider(i, { ok: true, … })`.

## Une grille en quelques lignes

```tsx
const [sel, setSel] = useState<Selection | null>({ l: 0, c: 0 });
<Grille id="g" legende="Document : échiquier" titre="Échiquier 4 × 4" colonnes={colonnes} lignes={lignes} cases={cases}
  choisie={sel} onChoisir={setSel} paletteId="g-phe" corrige={Q.qs[0].revelee} />
<Palette id="g-phe" grilleId="g" label="Phénotypes" options={options} valeur={valeurDeLaCaseChoisie} onChoisir={poser} actif indication="Choisis le phénotype." />
```

Chaque `CelluleGrille` dit ce qu'elle montre : `texte` (donné et calculé, par exemple un génotype), `valeur` (le choix de l'élève),
`retour` (`juste` / `revoir`), `correction` (montrée en teinte de figure si la case est à revoir ou vide et que `corrige` est vrai),
`motif`, `verrou`. L'exercice calcule tout ; la grille ne connaît aucune matière. `l = -1` ou `c = -1` désignent un en-tête.
Voir `maquettes/exercices/genetique/` (échiquier 4 × 4 validé par ligne ; test-cross 1 × 4 avec un tableau d'effectifs).

## Limites connues

- `Grille` : une seule case sélectionnée à la fois ; pas de fusion de cases ; le contenu d'une case doit tenir sur trois lignes courtes
  (à 390 px, une case de 4 colonnes mesure environ 75 px : abréger les génotypes, par exemple `LJ//ℓj`).

- `PointSurCourbe` et `PointSurDroite` règlent l'abscisse : pas de droite verticale, pas de courbe paramétrée.
- Un seul repère par feuille ; un document à plusieurs panneaux se fait avec `Feuille` et ses propres conversions
  (`Calques` accepte `conv`).
- `ChoixDeNoeud` pose un choix par nœud ; l'objet posé (pince, étiquette) se dessine dans l'exercice.
- Le CSS (`exercices-document.css`) est importé par la page de la maquette ; un autre consommateur l'importe lui aussi.
