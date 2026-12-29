# 08 — Le kit de leçon : de quoi est faite une leçon, et comment en ajouter une

> Le mode d'emploi technique du format, pour l'auteur d'une nouvelle leçon. Les règles d'écriture
> sont dans [`07-regles-du-format.md`](07-regles-du-format.md) ; ce document dit **où** on écrit et
> **avec quoi**. La physique (`radioactivite`) est le modèle le plus propre à copier : ses scènes,
> ses outils et son script sont dans des fichiers séparés.

## 1. Les fichiers d'une leçon

Pour une leçon de nom `nom` (minuscules, tirets), dans `web/src/` :

| Fichier | Rôle |
|---|---|
| `app/pilote/nom/page.tsx` | la page : métadonnées (titre, description, `alternates.canonical`), en-tête du site, le composant |
| `app/pilote/nom/nom.css` | les styles propres à la leçon, s'il en faut (les styles communs sont dans `app/pilote/logarithme/pilote.css`) |
| `app/pilote/nom/exercices/page.tsx` | la page d'exercices |
| `components/pilote/NomPilote.tsx` | le composant : `PiloteCoquille` + titre, filières, « pourquoi cette leçon », la fonction `monter` |
| `components/pilote/nom-moteur.js` | le script : `BEATS` (les parties : l'énigme en 0, « Ce qu'il faut savoir » en 1, règle B11), `STEPS` (les étapes), les fiches de mots, la fin |
| `components/pilote/nom-outils.js` | les données sourcées et les fonctions de calcul (aucun nombre écrit à la main ailleurs) |
| `components/pilote/nom-scenes-a.js`, `-b`, `-c` | les scènes SVG, par parties |
| `components/pilote/exercices/nom.js` | les gabarits d'exercices (`exercices/modele.js` décrit le format) |

Et quatre endroits où la déclarer : `components/pilote/exercices/catalogue.js` et, à côté, `chargeurs.ts` (les exercices ; TypeScript refuse l'un sans l'autre) ; la
liste `PILOTES` de `web/scripts/pilotes-parcours.mjs` et de `web/scripts/pilotes-regles.mjs` (les
contrôles) ; la liste `PILOTES` de `app/sitemap.ts` (le plan du site).

Le moteur commun, `components/pilote/noyau.js`, ne se modifie pas pour une leçon : il porte le
déroulé, les paris et leur second essai, les questions « Vérifie », les calculs ligne à ligne, les
fiches de mots, la voix, la reprise après rechargement. Si une leçon a besoin de quelque chose qu'il
ne fait pas, c'est une demande à part, pas un contournement.

## 2. Une étape

Les champs sont décrits en tête de `noyau.js`. L'essentiel :

```js
{ cle: 'demi-vie',            // unique dans la leçon (règle A9)
  beat: 4,                    // l'indice de la partie dans BEATS
  scene: 'loi',               // la scène montrée à gauche
  set: { curve: 1, th: 0 },   // l'état de la scène au début de l'étape
  seq: [{ p: { th: 1 }, d: 900, w: 300 }],   // l'animation : paramètres visés, durée, attente
  text: ['Une phrase.', { t: 'Une phrase qui arrive avec la 1re image.', a: 0, fort: true }],
  tex: [['t_{1/2}=\\dfrac{\\ln 2}{\\lambda}', 't½ = ln 2 / λ']],   // formule + texte de repli
  sujet: 'la demi-vie' }      // ce qu'on dira à l'élève de revoir
```

Trois façons de faire agir l'élève :

- **`pari`** : `{ opts: [{ t, fb, ok?, indice? }], reveal, apres, label }`. Sans option `ok`, c'est
  un pari de prédiction : rien n'est noté, `reveal` lance l'expérience qui tranche. Avec une option
  `ok`, c'est une question : une erreur donne l'`indice` de l'option choisie et un second essai.
  `apres: { tex, html }` s'affiche une fois la question résolue.
  Un pari porte **`vrai: true`** sur l'option que la leçon établit : après le choix, elle reçoit un ✓ (et
  « la bonne réponse » pour un lecteur d'écran). Rien d'autre ne change : ni le journal, ni le bilan. Si la leçon
  garde sa réponse pour plus loin (« Pari noté. »), `tranche: 'cle'` nomme l'étape qui la donne : la marque
  attend que l'élève l'ait atteinte, et se voit quand il revient. Si le retour renvoie à l'expérience de l'étape
  (« Regarde… », le même pour toutes les options), `apresScene: true` : la marque et `apres` paraissent à la fin de `reveal`, ou tout
  de suite si l'élève la passe ou a demandé moins de mouvement. Si aucune option, ou plusieurs, sont
  défendables : pas de `vrai`, et la raison en une phrase dans `sansMarque`. `pilotes-paris.mjs --porte` le tient.
- **Le bilan de fin** : `const { phrase } = ctx.bilan();`. Il compte toutes les questions notées de la leçon
  (`verifie` et `pari` avec une option `ok`) auxquelles l'élève a répondu, et dit combien il en reste ; jamais un pari. Une
  leçon ne recompte pas et ne réécrit pas la phrase (`pilotes-paris.mjs --porte`).
- **`verifie`** : une question de compréhension, même forme qu'un `pari` à bonne réponse. C'est elle
  qu'on met dans l'étape `rappel` du milieu (règle A8).
- **`deriv`** : `[{ tex, alt, r, p }]`, un calcul révélé ligne à ligne, chaque ligne avec sa raison
  `r`. Pour que l'élève choisisse une ligne (règle B3) : les premières lignes dans `deriv`, puis un
  `pari` dont `apres.tex` montre la suite.
  Avec un `pari` ou un `verifie`, la question reste cachée tant que « Ligne suivante » n'a pas montré
  toutes les lignes de `deriv` : l'élève lit le calcul avant d'y répondre.

Les raccourcis des pilotes : `VF([[texte, juste?, retour, indice], …])` pour une question,
`BET([[texte, retour, vraie?], …])` pour un pari de prédiction.

Dans un texte : `[[cle|mot]]` ouvre la fiche du mot ; `<i>x</i>` pour une variable ; l'espace devant
`: ; ? !` est posée par le moteur.

## 3. Une scène

Une scène est un dessin SVG dont l'état est un petit objet de paramètres, que le moteur anime d'une
étape à l'autre :

```js
scene('nz', {
  p: { pt: 1, fl: 0 },                 // les paramètres et leur valeur de départ
  build(g) { /* créer les éléments une fois, dans le groupe g */ },
  render() { /* les mettre à jour d'après this.p */ },
});
```

Le repère de dessin fait environ 1000 × 650. Les outils (voir `radioactivite-outils.js`,
`outilsScene`) : `E(balise, attributs, parent)` crée un élément ; `fx(parent, x, y, texte, classes,
ancre)` pose un texte avec `*x*` en italique, `^{2}` en exposant, `_{0}` en indice ;
`titre(g, titre, sous-titre)` ; `show(element, 0 ou 1)` ; des aides pour les axes et les courbes.

Les couleurs passent **uniquement** par des classes : `k-ink` (trait), `k-a` (trait d'accent),
`k-dim` (trait discret), `s-ink`, `s-a`, `s-dim` (remplissages), `nofill` ; les textes par
`t-titre`, `t-lab`, `t-lab2`, `t-cle`, `t-tick`. Jamais une couleur écrite en dur.

Règles d'une bonne scène : une idée ; des positions calculées, jamais posées à l'œil ; lisible à
390 px de large ; rien qui bouge tout seul sans que l'élève l'ait demandé.

**Avant d'écrire une scène, chercher si elle existe** : courbe avec lecture graphique (`loi`),
règle graduée (`rule`), tableau de valeurs (`table`), bandes d'aire (`bandes`, `hyper`), équation
et copie d'élève (`bac`), séquence à lire (`trans`, `transl`), schéma à légender (`schema`),
diagramme à points (`nz`). Une scène d'un type vraiment nouveau se signale dans la remise.

## 4. Les exercices

Un gabarit reçoit un tirage à graine et rend l'énoncé, les questions et la correction ; la réponse
est calculée par le code ; chaque mauvaise réponse prévue porte son explication et le nom de
l'erreur classique. La bonne option peut dire pourquoi (`fb: "Oui : …"`, facultatif) : l'élève lit ce texte à la place de « Juste. »,
et il ne doit pas donner la réponse d'une autre question. Chaque exercice déclare ses `capacites` (identifiants du référentiel). Aucune
capacité en exercice que la leçon n'enseigne pas (règle B7).

## 4 bis. « Explique-moi autrement »

`<leçon>-autrement.js` range, par clé d'étape, une seconde explication pour chaque question notée. Elle paraît sur
demande après deux erreurs, et à la place de l'indice quand l'élève se trompe encore en refaisant ses erreurs.

- Un autre chemin, pas la même phrase en plus long : un objet qu'on compte, un cas plus petit, un geste à faire, un pas de moins.
- Deux à quatre phrases courtes, des mots de tous les jours, une seule image. Elle finit sur ce que l'élève doit faire ou chercher.
- Elle ne donne jamais la réponse à cocher : l'élève la lit aussi pendant qu'il répond.
  Le contrôle ne voit que la réponse écrite telle quelle. Trois fuites lui échappent, et reviennent à chaque relecture : redire la
  bonne option avec ses propres mots, écarter les deux autres une par une, prendre dans l'image les nombres du calcul.
- Une image doit rester vraie jusqu'au bout : si elle dit faux sur un point qui compte pour la question, en prendre une autre.
- Elle ne renvoie pas à ce que l'élève ne voit pas à cette étape : ni une courbe qui n'arrive qu'avec la réponse, ni une image
  posée dans une autre de ces explications (l'élève ne l'a pas lue).
- Un test proposé (« une seule passe ») se vérifie sur chaque option, et un calcul proposé finit dans l'unité des options.
- Le texte remplace l'indice de l'option choisie, quelle qu'elle soit : il doit aider l'auteur de chacune des erreurs, pas d'une seule.
- Un essai à la calculatrice reste au-dessus de 0,01 : en dessous, beaucoup de modèles affichent « 4,54 ×10⁻⁴ », que l'élève lit
  « 4,54 », et l'essai prouve le contraire. Dire « la touche ln (pas log) », « la touche eˣ ».
  Un nombre négatif au carré se tape entre parenthèses : −3² affiche −9.
- « La température baisse de 5 °C à −1 °C » se lit « perd 5 degrés » : écrire « il fait 5 °C, puis elle descend jusqu'à −1 °C ».
- Compter mène souvent au mauvais endroit (« combien de *t* ? » : deux, donc 2*t* au lieu de *t*²) : demander ce que devient l'écriture.
- Les grandeurs s'écrivent comme dans la leçon : `<i>u</i><sub>C</sub>`, `e<sup>−t/τ</sup>`, pas `uC` ni `e^(−t/τ)`.

`node --no-warnings scripts/pilotes-paris.mjs --porte --detail --pilote <leçon>` relit les clés, refuse la réponse donnée et
liste les questions qui n'en ont pas encore. La justesse de l'image reste au relecteur.

## 5. Les contrôles, dans l'ordre

Depuis `web/`, après `npx next build` :

```
node scripts/pilotes-regles.mjs --porte                  # les règles armées A1 à A9
node scripts/pilotes-parcours.mjs --porte                # la leçon se parcourt, ordinateur
node scripts/pilotes-parcours.mjs --porte --ecran 390x844 --captures <dossier>   # téléphone, avec captures
node --no-warnings scripts/pilotes-exercices.mjs --porte # 300 tirages par gabarit
node scripts/token-gate.mjs                              # aucune couleur en dur
```

Puis, depuis la racine, `scripts/verif-commit.sh` sur le commit. Le vert ne suffit pas : ouvrir les
captures des étapes à pari, y compris après deux erreurs (le pire cas : le panneau ne doit pas
déborder de plus d'un écran).

## 6. La remise

Avec le code : la liste « conception erronée → clé de l'étape » (règle B5) ; la liste de ce qui
reste « à vérifier » (règle B9) ; les scènes nouvelles ; les captures. La leçon est ensuite relue par
un modèle plus fort : exactitude d'abord, pédagogie ensuite.
