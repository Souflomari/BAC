# Les énoncés officiels : nettoyer une entrée de banque

Une épreuve blanche (`/examens/<id>`) est assemblée depuis les `content/*/*/bank.yaml`. Pendant
l'épreuve, l'élève ne doit lire que ce que le sujet imprimait.

## Ce qui se voit, et quand

| Champ | Pendant l'épreuve | À la correction | Banque « S'entraîner » |
|---|---|---|---|
| `intro`, `questions[].stem` | oui | oui | oui |
| `note_maison` (entrée) | non | oui | après la tentative de **toutes** les questions |
| `questions[].corrige_officiel` | non | oui, avant `reasoning`, sous « Éléments de réponse officiels » | après la tentative |
| `questions[].part` | non (sauf `part_officiel: true`) | oui | oui, avant la tentative |
| `title` | non | oui | oui (titre de la carte) |

`part` et `title` s'affichent avant la tentative dans la banque : ils ne nomment ni la méthode ni le
résultat.

## Les champs ajoutés pour la SVT

Tous facultatifs : une banque qui ne les porte pas ne change pas.

- `corrige_officiel` (question) : les éléments de réponse du ministère, mot pour mot, avec leurs points. `reasoning`
  devient alors « L'explication, écrite par nous ».
- `points` (question) : les points donnés par le corrigé quand l'énoncé ne note que le bloc (« (2 pts) » pour quatre
  propositions). Il remplace la lecture de « (x pt) » dans le `stem`.
- `revoir` (question) : `svt/<notion>` ou `pilote/<cle>`, quand la question ne relève pas de la notion qui l'héberge.
  Le bilan range la question sous ce chapitre.
- `examen_seul` (entrée) : la partie I (restitution des connaissances) traverse plusieurs chapitres ; elle est dans
  l'épreuve, pas dans « S'entraîner ».

L'`id` d'une question de SVT est le numéro imprimé (`2-a`, `III-4`) ; `q1`, `q2`… reste valable. Un `exercise_label` qui commence
par « Partie I » et contient « restitution » passe avant l'exercice 1 et ne compte pas comme un exercice.

Modèles : `bk-2024-n-x0` et `bk-2024-n-x1` (`svt/liberation-energie-matiere-organique`).

## Nettoyer une entrée

1. Ouvrir la section du sujet dans `docs/sujets/<matière>/<notion>.md`. C'est la référence : **le
   texte officiel ne se reformule jamais**, coquilles comprises. Un écart entre la banque et cette
   référence se corrige vers la référence.
2. `intro` : garder les titres imprimés sur le sujet, le texte, les données, les tableaux, puis les
   figures (`[[figure:<slug>]]`).
3. `note_maison` : tout le reste (piège, méthode, renvoi à un chapitre, note de transcription utile à
   l'élève, valeur reprise d'une autre partie). Une note de transcription sans intérêt pour l'élève
   (`sic`, mesure au pixel) va dans `sourcing.note` ou se supprime : la référence la garde déjà.
4. **Une donnée officielle ne disparaît pas.** Si un `part` portait une valeur, une condition ou une
   phrase du sujet, la remettre dans `intro` ou dans le `stem` avant de la retirer de `part`.
   `part_officiel: true` sur une question dit que son `part` porte encore du texte du sujet : il
   reste visible pendant l'épreuve. Déplacer ce texte (vers l'`intro` ou le `stem`, mot pour mot),
   puis retirer le drapeau. N'en ajouter aucun nouveau.
   Quand un `stem` cite une « Partie I », le titre de cette partie doit aussi être dans l'énoncé.
5. Une valeur établie dans une autre partie du même exercice, absente du texte de celle-ci : la
   signaler dans la relecture. Dans l'épreuve, l'autre partie est sur la page ; dans la banque de la
   notion, elle n'y est pas.

Modèles : `bk-2025-n-x3` (`pc/rlc-serie`, avec figure) et `bk-2022-n-x3` (`maths/denombrement`).

## Tracer la figure

Compétence `figure-authoring`. Le fichier est `content/<matière>/<notion>/media/<slug>.svg`, nommé
d'après le sujet (`2025-n-x3-figure-3`), et le marqueur `[[figure:<slug>]]` est seul sur sa ligne,
dans `intro` ou dans un `stem`.

- La courbe est **calculée** depuis les valeurs relevées dans la référence ; les écarts au scan
  (sous-quadrillage allégé, etc.) sont dits dans un commentaire d'en-tête. Les commentaires du SVG
  sont retirés avant l'envoi au navigateur.
- On dessine ce que le sujet dessine, ni plus ni moins : aucune étiquette qui donne une lecture.
- `aria-label` sur la racine, avec `role="img"` : il décrit le dessin (grandeurs, graduations
  imprimées, repères, allure), jamais ce qu'on demande d'y lire (période, valeur à un instant, signe,
  pente).
- `viewBox` de 500 unités de large environ, texte de 13 unités : sous 600 px la figure garde cette
  taille et défile, comme dans les leçons.

## Vérifier

Depuis `web/` :

```bash
node scripts/enonces-officiels.mjs --liste <matière>/<notion>   # ce qui reste, et pourquoi
node scripts/enonces-officiels.mjs --baisser                    # enregistre le gain (plafonds)
node scripts/enonces-officiels.mjs --porte                      # le contrôle de la CI
node scripts/validate-content.mjs --strict content/<matière>/<notion>
node scripts/figure-preview.mjs <chemin.svg>                    # puis --dark ; regarder les PNG
```

La détection est un filet à mots : un compte à zéro ne prouve pas que l'énoncé est fidèle. La preuve
est la relecture contre `docs/sujets/`, puis la page : ouvrir l'épreuve, « Commencer », lire
l'énoncé comme un élève, « Terminer », lire la correction. À 360 px et à l'ordinateur.
