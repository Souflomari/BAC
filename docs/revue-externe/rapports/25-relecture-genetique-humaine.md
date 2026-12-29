# Rapport 25 — Relecture de « La génétique humaine » (tour 1)

> Un relecteur indépendant, dans le navigateur, à 1280×800 puis à 390×844, avec un candidat aveugle.
> Les étapes sont nommées par leur clé. Bilan : 5 points bloquants, 15 à corriger, 6 à discuter.
> Fichiers cités : `web/src/components/pilote/genetique-humaine-{moteur,outils,scenes-a,scenes-b,scenes-c}.js`
> et `web/src/components/pilote/exercices/genetique-humaine.js`.

## Bloquant

1. **`reciproques` (et `fille-atteinte`, exercice « Le risque pour un enfant »).** L'échiquier du croisement
   réciproque contredit la bonne réponse. Après la réponse, la grille ♀ XᴺXᴺ × ♂ XⁿY montre une fille
   « Xⁿ Xᴺ ♀ [n] » : la figure dit « filles [n], fils [N] », le leurre n° 1, alors que le retour à côté dit
   « tous les enfants sont [N] ». Même erreur à la révélation de `fille-atteinte` : la case ♀ « Xʰ Xᴴ » est
   marquée à la fois « [h] » et « conductrice ». Cause : dans `grilleX`, le comparateur de tri
   `(x === dom ? -1 : y === dom ? -1 : 0)` renvoie -1 dans les deux cas ; quand la mère donne l'allèle dominant et le
   père le récessif, le tri place le récessif en premier et `ill = a[0] === rec` marque la fille malade
   (`[['N'],['n','Y']]` donne `X^{n} X^{N}, [n], ill=true`). Le même calcul fausse une clé d'exercice : pour le
   type XR2 (♀ XᴴXʰ × ♂ XʰY), « une fille malade (parmi tous les enfants) » attend ½ (2 cases « ill » sur 4)
   au lieu de ¼ (seule XʰXʰ est malade).
   *Correction :* corriger le comparateur, puis contrôler les grilles `rec2` et `xhh` et la clé de l'exercice XR2 « fille ».
   *Preuve :* outils :377-378 ; moteur :48 et :50 ; exercices :154 et :162 ; captures 20-reciproques-apres, 16-fille-atteinte-apres.
2. **`dominant-homozygote`.** La réponse est donnée par l'étape précédente : le panneau de `dominant-hetero`
   vient d'écrire « … l'allèle responsable de la maladie est dominant », pour la même famille B. Une seule
   option dit « dominant ». Le candidat aveugle l'a trouvée.
   *Correction :* poser une autre question sur ce couple (le génotype de III₁ ou de son père), ou le présenter sur une famille dont la dominance n'est pas établie.
3. **`dominant-x-fils`.** La réponse est à l'écran : sous l'arbre, en rouge, la légende héritée de l'étape
   précédente dit « père malade, fille saine : pas sur X ». Seule l'option 2 commence par « pas sur X ».
   *Correction :* ne pas reprendre ce `wcap` dans `set`, et ne pas faire commencer les trois options par la conclusion.
4. **`origine-t21`.** La réponse est à l'écran : la scène reste sur la non-disjonction de `nd-1` (quatre
   cellules, « 2 exemplaires n + 1 », « 0 exemplaire n − 1 »). Une seule option nomme ce mécanisme dessiné.
   *Correction :* poser la question sur une scène neutre avant de montrer la méiose, ou demander autre chose sur ce dessin.
5. **`translocation`.** La réponse est donnée par l'énoncé : « échangent un segment, sans perte de matière », et
   la bonne option le répète (« tous ses gènes sont présents »). Le leurre 1 est contredit par la même phrase.
   *Correction :* retirer « sans perte de matière » de l'énoncé et faire lire la conservation sur la figure, ou demander ce qui arrive aux gamètes du porteur.

## À corriger

1. **`garrod`.** La révélation perd son explication : le génotype « N//n » de GP1 et la légende « un seul allèle,
   deux chemins » ne s'affichent pas (`capT` n'est visible que si `win` n'est pas vide ; le génotype est posé
   pendant que la génération 0 est cachée, donc jamais visible). Les grands-parents sont étiquetés « GP1 » et
   « GP2 » au lieu de I₁ et I₂. Le soulignement rouge de II₁ et II₃ chevauche le trait de fratrie.
   *Correction :* recalculer l'opacité à chaque rendu, afficher `wcap` sans `win`, nommer les grands-parents I1 et I2, éloigner le trait de l'étiquette.
2. **`origine-t21`, `turner` (fécondation).** Le panneau dessine un œuf qui ne correspond pas à ses gamètes
   (origine-t21 : le gamète n + 1 porte un 21 rouge et un noir, le normal un rouge, l'œuf un rouge et deux noirs ;
   turner : le seul X vient du spermatozoïde, rouge par hasard d'indice). Couleurs fixées par position
   (`j === 0`), pas par origine. Chromosomes à deux chromatides (`mini`) alors que la méiose au-dessus les
   montre à une. Sous-titre « Quatre cellules » au-dessus de « gamète + gamète = œuf ».
   *Correction :* colorer chaque bâtonnet de l'œuf selon son gamète, une chromatide, sous-titre « Fécondation ».
3. **`nd-schema`, `turner`.** Erreur de science : « Étiquette les quatre ovules », « Ovule 1 sur 4 ». Chez une
   femme la méiose donne un seul ovule et des globules polaires.
   *Correction :* « les quatre cellules issues de la méiose (dont une seule deviendra l'ovule) », « gamètes possibles ».
4. **`v-savoir`.** La légende de la révélation (« X : reçu de la mère », « Y : reçu du père ») ne décrit pas ce
   qu'elle colore : les 46 chromosomes sont colorés, un de chaque paire.
   *Correction :* « noir : reçu de la mère · rouge : reçu du père ».
5. **`retour-victoria` (et `victoria`).** Le texte dit « Victoria porte l'allèle h sans être malade » et la
   révélation lui donne XᴴXʰ, mais l'arbre ne lui met pas le point de conductrice (seules Alice et Béatrice).
   *Correction :* ajouter Vic aux porteuses, au moins à partir du retour à Victoria.
6. **`echiquier-x`.** Coquille : « il est hemizygote » ; le lien de glossaire affiche la clé.
   *Correction :* `[[hemizygote|hémizygote]]`.
7. **`translocation` (figure).** La figure ne montre pas un échange : le haut d'un 5 et d'un 11 deviennent
   rouges, chacun avec 0,3 × sa propre longueur.
   *Correction :* deux couleurs (une par paire d'origine), sur chaque chromosome le segment de l'autre, à la longueur de l'autre.
8. **`opinion`.** Les leurres se désignent eux-mêmes comme incomplets (« …sans position », « …qui dit simplement
   ce qu'on pense »). La bonne réponse est la seule complète ; le candidat l'a jugée « sûre ».
   *Correction :* trois réponses rédigées (une vraie opinion de bac, une récitation, un avis sans donnée), sans étiquette.
9. **`difficultes`.** Deux leurres sur trois tombent sans réfléchir : « l'arbre montre directement les génotypes »
   est contredit par l'arbre, « l'Homme y échappe » s'annonce par son absolu.
   *Correction :* remplacer un leurre par une méprise réelle.
10. **`bac-p1-qcm`.** La citation du sujet est reformulée (« le père atteint est hétérozygote » pour « le père
    atteint de la maladie est hétérozygote », etc.).
    *Correction :* recopier mot pour mot depuis `docs/sujets/svt/meiose-fecondation-brassages.md:407-411`.
11. **Téléphone (tous les arbres, 390 px).** Les étiquettes (I₁, II₅, III₂…) touchent ou chevauchent le bas de
    leur symbole, leurs indices font environ 4 px : I₁ et I₂, II₅ et II₆ ne se distinguent pas. Dans la légende,
    « Homme malade » touche le cercle de « Femme saine ».
    *Correction :* sous 640 px, descendre l'étiquette, écrire les indices en taille pleine, espacer la légende.
12. **`y-lie`.** Le titre de scène dit « Une famille, trois générations » sur un arbre de deux générations.
    *Correction :* passer `ti` dans le `set` (« Un père et ses enfants »).
13. **`caryotype-lire`.** Dans le groupe XXY, les deux X se touchent et le Y touche le second X.
    *Correction :* augmenter `ecart` du groupe à trois (22 → 30) dans `buildK`.
14. **`dominant-x`, `dominant-x-fils` (famille C).** La génération I est numérotée de droite à gauche : I₂
    (l'homme) à gauche, I₁ à droite, contre la convention des autres arbres.
    *Correction :* I1 à gauche.
15. **`nd-2` et `turner` (typographie).** Dans le retour de `nd-2`, « un gamète n + » passe à la ligne avant
    « 1 » (pas d'espace insécable). Les formules de `turner` écrivent « 2n » en romain, `caryotype-lire` en italique.
    *Correction :* espaces insécables dans `etiqN`, même écriture 2<i>n</i> dans `oeufX`.

## À discuter

1. **`retour-victoria`.** Le mot « conductrice », glosé dès l'étape `victoria`, a pour définition « …sans être
   malade, parce que son second X porte l'allèle normal » : la bonne réponse. Le glossaire « hémophilie » donne
   « récessif et porté par le chromosome X » dès l'étape 2. *Correction :* retirer la cause de la définition.
2. **`independance`, `bac-p1-vf`, `dpn`.** La bonne valeur est celle que l'étape précédente vient d'afficher
   (¼ ; la phrase du vrai/faux est la définition du glossaire ; dans `dpn`, le leurre « prise de sang des
   parents » est écarté par `origine-t21`). Défendable, mais l'élève peut répondre par écho.
3. **`couple-decisif`, `bac-doc`.** La bonne option est la seule qui reprend la donnée que l'énoncé vient de
   souligner. Raisonnement attendu, mais un élève qui recopie l'énoncé tombe juste.
4. **`echiquier-x`.** Le geste ne demande aucun calcul : chaque bouton nomme déjà la rencontre. Après la
   quatrième case, le bilan sort sous le pli à 1280 × 800.
5. **`rappel`.** La question porte sur N/n mais la scène reste sur la famille B, dont la légende rouge dit
   « … : dominant ». *Correction :* scène neutre ou arbre retiré.
6. **`bac-p1-qcm`, `bac-p1-vf`.** Toute la moitié gauche de l'écran est vide, avec seulement le titre de la partie.

## Ce qui n'a pas été vérifié

Calculs refaits, tous justes : quart ¼ ; deux-tiers ⅔ ; independance ¼ (le leurre ⅔ correspond à III₂, III₃,
III₄) ; gautier 47 ; caryotype-lire 2n = 47 = 44A + XXY, un homme ; nd-1 les quatre gamètes ; nd-2 deux gamètes ;
turner 2n = 45 = 44A + X, une fille ; gene-ou-chromosome 46 ; translocation 46 ; bac-2-suite II₅ B//b, II₆ b//b,
enfant sain ½ (50 %) ; effectifs des leurres : 4 hommes et 4 femmes malades dans l'arbre de 2024, 5 et 3 dans
celui de 2022 ; clés des sujets du bac conformes aux corrigés (2,d), (b, Vrai), ligne 3 (III₄ fille de II₃) ;
arbres de 2022 et 2024 conformes à leur transcription. La seule clé fausse : exercice XR2 « fille ».

Pistes du candidat aveugle. Confirmées : dominant-homozygote, dominant-x-fils, origine-t21, translocation
(bloquants), opinion, difficultes, retour-victoria (en partie), independance et bac-p1-vf (à discuter).
Écartées : v-savoir, couple-decisif, deux-axes, fille-pere-sain, genotypes-parents, quart, deux-tiers,
dominant-hetero, rappel, fille-atteinte, dominant-x, y-lie, chromosomes-victoria, caryotype-lire, nd-2, turner,
gene-ou-chromosome, dpn, bac-doc, bac-q3, bac-2, bac-2-x, bac-2-suite, bac-p1-qcm.

Non vérifié par le relecteur :
- la révélation après deux erreurs (seul le second essai l'a été, avec l'option `--mauvaise` du script de captures) ;
- les états intermédiaires des méioses (nd-1, nd-2, chromosomes-victoria, gautier) au-delà de 1,5 s ;
- le génotype invisible de Garrod : établi par le texte de scène et le code, pas par une mesure DOM ;
- les exercices, sauf la lecture du code de « Le risque pour un enfant » ;
- le thème clair au téléphone, les largeurs 900 et 1024 px ;
- la lecture vocale ; la reprise (localStorage) ; l'étape `fin` au-delà de sa capture d'entrée.

## Vérification, tour 1

Relecture du commit ea8867f, corrigée sur la branche `lecon/genetique-humaine`.

**Bloquant**
- `opinion` : corrigé. La scène montre maintenant un caryotype de trisomie 21 rangé et compté (2n = 47), sous le titre
  « Le caryotype d’un fœtus » ; l’option juste (« révèle une anomalie du nombre de chromosomes ») s’appuie sur une
  donnée lisible à l’écran. Une version chiffrée de l’option a été essayée puis écartée : le contrôle de fuites
  signale une bonne réponse seule chiffrée.

**À corriger**
- `dominant-homozygote` : corrigé. Les génotypes de II₂, II₃ et III₁ sont posés à côté des symboles (`gtCote`, nouvelle
  donnée de famille), plus rien ne touche le cadre, le trait de fratrie ou la légende, à 1280 et à 390. La ligne de
  copie conclut sur le génotype (« son fils III₁, malade, est donc D//d »).
- `origine-t21` : corrigé. La question est posée sur le caryotype de trisomie 21 (plus de scène « méiose ») ; l’option
  juste ne reprend plus « d’un parent au caryotype normal ». La révélation colore l’origine des chromosomes (deux 21 de
  la même couleur). Perdu : la révélation animée de la méiose, qui n’existe plus dans cette étape.
- `translocation`, figure : corrigé. Paire 5 en accent, paire 11 en encre (plus de gris estompé), deux segments de même
  longueur, plus courts qu’un bras, légende « rouge : venu du 5 · noir : venu du 11 ».
- `garrod` au téléphone : corrigé. « N//n » à gauche de I₁ (plus de contact avec le sous-titre), arbre descendu et
  soulignements dégagés des traits de fratrie.

**À discuter, traités**
- `translocation`, question : la figure est affichée avant la question (sans le compte, pour ne pas contredire le leurre).
- `dominant-homozygote`, leurre 1 : remplacé par « d//d : il a reçu d de sa mère et d de son père ».
- `difficultes`, leurre 2 : « les gènes de l’Homme sont sur les chromosomes sexuels : seul un arbre les suit ».
- `turner` : titre « La fécondation » et note « Une seule paire est dessinée » pendant la fécondation.
- `caryotype-lire` : cadre de mise en valeur plus haut de 10, largeur 92 pour XXY.
- `victoria`, `retour-victoria` : les trois fils sont étiquetés « fils ».

**À discuter, non traités** : `rappel`, `bac-p1`, `bac-p1-qcm`, `bac-p1-vf` (moitié gauche vide : décision de mise en
page, aucune réponse lisible) ; `independance`, `dpn`, `couple-decisif`, `bac-doc`, `echiquier-x` (pas une réponse lisible
avant sa question).
