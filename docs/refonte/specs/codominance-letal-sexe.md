# Gène lié au sexe hors de l'Homme, codominance (et rappel du gène létal) : plan v3

> **Statut : plan, non relu.** Écrit le 2026-12-22. Aucun texte d'écran ici n'est définitif.
> **Bloquant avant construction de la partie « au bac » : deux sujets à transcrire (§6).**
> Étiquettes de source : [V] vérifié sur la source citée ; [S] source secondaire ; [image] lu par le
> concepteur sur le scan, **pas encore transcrit ni passé au second lecteur**.

Courte leçon, commune aux trois filières, à placer après `transmission` et avant `genetique-humaine`.

## 1. Ce que demande le cadre

| Filière | Capacité (texte exact) | Connaissances (texte exact) |
|---|---|---|
| SVT, `svt-svt 3.2.1` | « Analyser et interpréter les résultats de la transmission d'un couple d'allèles à partir de l'étude d'un exemple précis (cas d'un gène lié au sexe et cas d'un gène non lié au sexe) ; » | « Hérédité non liée au sexe et hérédité liée au sexe ; » « Dominance et codominance et gène létal ; » |
| SM-A, `svt-sma 1.2.1` | même libellé | « Hérédité non liée au sexe et hérédité liée au sexe ; » « Dominance, codominance et gène létal ; » |
| PC, `svt-pc 2.4.1` | même libellé | « Dominance et codominance ; » « Le gène létal ; » « L'hérédité non liée au sexe et hérédité liée au sexe. » |

Appui secondaire, pour la partie « au bac » seulement (un gène de l'X et un gène d'un autosome) : `svt-svt 3.2.2`,
`svt-sma 1.2.2`, `svt-pc 2.4.2`, « deux gènes indépendants ». La méthode à deux gènes est déjà enseignée.

## 2. Déjà couvert, donc pas réenseigné

| Contenu | Preuve | Conséquence |
|---|---|---|
| **Gène létal : entièrement couvert** | `transmission-moteur.js`, étapes `jaunes`, `deux-pour-un` (pari 2 pour 1), `letal-calc` (l. 214-231) ; au bac `bac-2`, `bac-2-cases`, `bac-2-suite` (SVT 2024 N, l. 401-420) ; bilan `q2`. Exercices `gene-letal`, `deux-genes-letal` | Aucun enseignement. Il sert de question de rappel (`rappel`) et de contre-exemple face au 1:2:1 (`trois-rapports`) |
| Dominance, F2, test-cross, première loi, deux gènes indépendants | `transmission`, parties 1 à 5 | Utilisés tels quels |
| Gène de l'X **chez l'Homme** | `genetique-humaine-moteur.js`, `echiquier-x` à `y-lie` (l. 205-235) | Leçon déclarée SVT et SM-A seulement : un élève de PC ne la voit pas |
| Croisements réciproques | **une** étape, `reciproques` (`genetique-humaine-moteur.js` l. 236-242) : un « Vérifie », sans espèce, sans F2 ; aucun exercice | Le concept reste à construire |
| Codominance | nulle part ; `transmission` réfute seulement « intermédiaire » pour le pois (l. 143) | À construire |

`transmission` l'annonce elle-même (l. 494) : « l'hérédité liée au sexe et la codominance : le gène sur le
chromosome X, les croisements réciproques qui diffèrent, puis la génétique humaine ». Ses exercices disent
qu'aucun gabarit ne porte sur ces deux cas (`exercices/transmission.js`, en-tête, l. 13).

**La leçon ajoute donc trois choses :** compter par sexe ; lire deux croisements réciproques ; reconnaître la codominance.

**Hors périmètre :** arbres généalogiques, maladies, gène porté par Y, gènes liés entre eux, allèles multiples (ABO),
mécanisme du pelage tacheté. Enrichissement possible, marqué tel : la chatte écaille de tortue (bible T2 : à vérifier).

## 3. La chaîne, dans l'ordre de la compréhension

1. **Énigme.** Une F1 aux yeux rouges, puis en F2 des yeux blancs chez des mâles seulement. Mendel ne dit rien du sexe.
2. **Hypothèse.** Et si le gène était sur l'X ? Un mâle n'a qu'un X, reçu de sa mère : un seul allèle, qui se voit toujours.
3. **Mise à l'épreuve.** L'hypothèse prédit que le croisement inverse donnera une autre F1.
4. **Nom et règle.** Réciproques différentes : gène lié à l'X. Réciproques identiques : autosome.
5. **Copie.** `X^R X^r`, `X^r Y`, le sexe écrit dans chaque case, les proportions données par sexe.
6. **Second étonnement.** Une F1 homogène qui ne ressemble à aucun des deux parents : aucun allèle ne masque l'autre.
7. **Codominance.** F2 en 1:2:1 ; chaque phénotype désigne un seul génotype.
8. **Les deux ensemble.** Allèles codominants sur l'X : seule une femelle peut montrer les deux. C'est le sujet SVT 2026.

## 4. Les étapes

Scènes : `ech` = scène `echiquier` de `transmission` (mode `crx`, schéma de croisement ; mode `grille`). **[F]** : figure-clé.
Une étape change une seule chose. P = pari, V = Vérifie.

| Clé | Scène | Ce qui change, ce qu'on demande | |
|---|---|---|---|
| `v-savoir-x` | ech, crx | XX femelle, XY mâle chez la mouche comme chez l'Homme. D'où vient le X d'un mâle ? | V |
| `mouche` | ech, crx | Morgan, 1910 : ♂ aux yeux blancs × ♀ aux yeux rouges ; la F1 apparaît | |
| `pari-f2` **[F1]** | ech, crx | On croise F1 × F1. Chez qui verra-t-on des yeux blancs ? | **P1** |
| `par-sexe` **[F2]** | ech, crx | Les effectifs de F2, rangés par sexe : une classe attendue est vide | |
| `sur-x` **[F3]** | ech, grille 1 × 2 | L'allèle est écrit sur l'X ; le Y reste nu. La F1 se relit | |
| `f2-cases` **[F4]** | ech, grille 2 × 2 | L'élève touche les quatre cases de F1 × F1 : sexe, génotype, phénotype | geste |
| `v-f2` **[F5]** | ech, grille | Parmi les mâles, quelle part a les yeux blancs ? | V |
| `pari-reciproque` **[F6]** | ech, crx | On inverse les sexes des parents : ♀ blanche × ♂ rouge. Quelle F1 ? | **P2** |
| `reciproque-cases` **[F7]** | ech, grille 1 × 2 | La grille du croisement inverse ; le X de chaque fils vient de la mère | |
| `deux-grilles` **[F8]** | ech, 2 grilles | Les deux F1 côte à côte. « Croisements réciproques » se nomme ici | |
| `signature` **[F9]** | ech, 2 grilles | Deux lignées pures, F1 hétérogène selon le sexe : que conclure ? | V |
| `copie-x` | `deriv` | Les lignes de la copie : phénotypes, génotypes, gamètes, échiquier, conclusion par sexe | |
| `rappel` (**pause**) | quiz | ⅔ et ⅓ dans la descendance de deux parents de même phénotype : quel cas ? (létal, vu dans `transmission`) | V |
| `rouan` | ech, crx | Bovins Shorthorn, rouge × blanc, lignées pures : F1 toute rouanne. Quel allèle domine ? | V |
| `codominance` | ech, crx | Le nom et l'écriture : `R//B`, phénotype `[RB]` | |
| `pari-f2-rouan` | ech, crx | On croise deux rouans. Que verra-t-on ? | **P3** |
| `f2-rouan` | ech, grille 2 × 2 | 1:2:1 ; chaque phénotype désigne un seul génotype | |
| `trois-rapports` | ech, grille | Trois descendances : 3:1, 1:2:1, 2:1. Laquelle vient d'allèles codominants ? | V |
| `mele-x` | ech, grille 2 × 2 | Allèles codominants portés par l'X : un mâle peut-il être `[RB]` ? | V |
| `bac-geste` | bac | SVT 2026 N, Ex. 3 : quel est le premier geste ? | V |
| `bac-mode`, `bac-2a` | bac | Le mode de transmission, puis l'échiquier du croisement 1, commentés | |
| `bac2-lieu`, `bac2-gametes`, `bac2-fin` | bac | SM-A 2024 R, Ex. 2 : l'élève choisit chaque ligne (§6) | V |
| `q1`, `q2`, `q3` | quiz | Une descendance chacune, sans aide : réciproques, 1:2:1, mâle hémizygote | V |
| `retour` | end | L'énigme résolue, puis la suite vers `genetique-humaine` | |

`rappel` est une pause au milieu, entre deux idées (règle A8). La figure-clé compte neuf étapes et porte deux paris.
**Défi** (replié, facultatif) : la F2 issue de la F1 du croisement réciproque ; les femelles aux yeux blancs y apparaissent.

**Scènes : aucun type nouveau.** `echiquier` de `transmission` affiche les cases, phénotypes et classes qu'on lui donne ; il
sait déjà montrer deux grilles et aller jusqu'à 4 × 4 (utile à `bac2-fin`). Deux ajouts dans la copie de la leçon :
- un en-tête en texte libre : aujourd'hui il ajoute toujours « / » après l'allèle, ce qui fausse `½ Y` et `½ X^R` ;
- un calcul des cases avec gonosomes, sexe et allèles codominants. `echiquier()` ne connaît que dominant et récessif ;
  `grilleX()` rend le sexe, mais pas la codominance.

L'échiquier de `genetique-humaine` affiche bien les X, mais ses cases ont une taille fixe : une grille à quatre colonnes n'y tient pas.

## 5. Conceptions, paris, histoire

| Conception | Étape qui la réfute |
|---|---|
| C1 « Le sexe ne change rien : autant de blancs chez les mâles et chez les femelles » | `pari-f2` (**P1**) |
| C2 « Deux croisements réciproques donnent toujours la même F1 » | `pari-reciproque` (**P2**) |
| C3 « Un père donne son X à son fils » | `v-savoir-x`, puis `reciproque-cases` |
| C4 « Un mâle a deux allèles, dont un sur le Y » | `f2-cases` |
| C5 Proportion donnée sur le mauvais total (tous / un seul sexe) | `v-f2` |
| C6 « F1 hétérogène, donc un parent est hybride » | `signature` |
| C7 « Il y a toujours un allèle dominant » | `rouan` |
| C8 « L'hybride codominant est une nouvelle lignée : il se reproduit à l'identique » | `pari-f2-rouan` (**P3**) |
| C9 « Trois phénotypes ou deux, c'est toujours du 3:1 », ou 1:2:1 pris pour 2:1 | `trois-rapports` |
| C10 « Un mâle peut montrer les deux allèles codominants d'un gène de l'X » | `mele-x` |

C6 mérite un soin particulier : dans `transmission`, une descendance hétérogène signale des parents hybrides. Ici les
parents sont purs, et c'est le sexe qui sépare les classes. Le retour doit dire ce qui distingue les deux cas.

**Histoire** (trois places, chacune est une expérience à prédire) :
1. *Ouverture.* Morgan, 1910. F1 : 1 237 mouches aux yeux rouges, **et trois mâles aux yeux blancs**. F2 : 2 459 ♀ rouges,
   1 011 ♂ rouges, 782 ♂ blancs, aucune ♀ blanche. [S] [White (mutation)](https://en.wikipedia.org/wiki/White_(mutation)),
   qui cite Morgan, *Science* 32, p. 120-122. **À relire sur l'article d'origine.**
2. *Milieu.* Le croisement ♀ blanche × ♂ rouge : moitié ♀ rouges, moitié ♂ blancs, prédit puis observé. Effectifs non trouvés :
   n'en écrire aucun. [S] [Embryo Project, ASU](https://embryo.asu.edu/pages/sex-limited-inheritance-drosophila-1910-thomas-hunt-morgan)
3. *Retour.* Le gène a désormais une adresse, un chromosome ; prix Nobel 1933. [V, bible T2]
   [Morgan](https://en.wikipedia.org/wiki/Thomas_Hunt_Morgan)

**Bovins Shorthorn.** Rouge, blanc ou rouan, hérédité codominante, gène d'un autosome :
[S] [OMIA 001216-9913](https://omia.org/OMIA001216/9913/) et Voß 2022, « Roan coat color in livestock », lus par extraits de
recherche seulement. Aucun effectif réel trouvé : proportions dites « attendues », jamais « observées ».

## 6. Au bac : aucun sujet transcrit ne convient, deux sujets réels conviennent

Les croisements déjà transcrits dans `docs/sujets/svt/` portent sur des gènes d'autosomes. Aucun ne contient ni réciproques
différentes, ni codominance. Deux sujets ont été retrouvés et lus sur l'image, corrigés compris.

**À transcrire d'abord : SVT 2026, session normale, NS 32F, Exercice 3 (3 points), p. 14/11 ; corrigé RB 32F, p. 4-5.**
Hamster syrien ; [sujet](https://drive.google.com/file/d/1gsHhRb767b8-LIkXZuIaq-lA3_9DKBq1/view),
[corrigé](https://drive.google.com/file/d/1CsOUKw6o8TdAQ5cz9opP1dE8eG8cJebt/view). **Exemple commenté.** [image]
- Croisement 1 : ♂ jaunes à poils courts × ♀ noires à poils longs, lignées pures. F1 : « Toutes les femelles présentent un
  pelage noir tacheté de jaune et des poils courts. » « Tous les mâles présentent un pelage noir et des poils courts. »
  Dans le croisement réciproque, les mâles sont jaunes.
- Premier geste attendu : comparer les deux F1, sexe par sexe, un caractère à la fois.
- Barème imprimé : Q1, 0,5 (couleur) + 0,5 (longueur) + 0,5 (indépendance) ; Q2.a, 3 × 0,25 ; Q2.b, 3 × 0,25.
- Phrase clé du corrigé : « caractère intermédiaire → codominance entre l'allèle responsable du pelage jaune (J) et l'allèle
  responsable du pelage noir (N) ».

**À transcrire ensuite : SM-A 2024, rattrapage, RS 36F, Exercice 2 (5 points), p. 3 ; corrigé RR 36F, p. 2.**
Drosophile ; [sujet et corrigé](https://moutamadris.ma/wp-content/uploads/2017/11/examen-national-svt2024-rattrapage-SMA-SMB-BIOF.pdf)
(la p. 3 du corrigé manque dans ce fichier). **Exemple que l'élève complète.** [image]
- `bac2-lieu` : croisement 3, ♀ corps gris et yeux framboise × ♂ corps black et yeux rouges. F'1 : ♀ aux yeux rouges, ♂ aux yeux framboise.
  « Remarque : le croisement réciproque donne une génération uniforme à "corps gris" et "yeux rouges" ». L'élève place les deux
  gènes (Q2.b, 2 × 0,25).
- `bac2-gametes`, `bac2-fin` : Q4, `X^R X^r N//n` × `X^r Y n//n` (4 × 0,25). Recalculé : huit cases de 1/8, soit ¼ par phénotype, comme au corrigé.
- **Ne pas utiliser le croisement 4.** Le sujet croise F'1 × F'1 et donne 564, 185, 189, 62, soit 753 yeux rouges pour 247 framboise (3:1).
  Or, avec les mâles framboise du croisement 3, on attend ½ et ½ ; 3:1 correspond à la F1 du croisement réciproque. Le second
  lecteur doit relire ce tableau ; s'il est bien imprimé ainsi, le sujet est incohérent sur ce point.

**Notation, enfin confirmée par deux corrigés :** `X^R X^r`, `X^r Y`, rien sur le Y ; codominants : `X^N X^J` et `[NJ, A]`.
Seul le gamète varie : `½ X^J A/` en 2026, `X^R /N` en 2024 ; suivre 2026, conforme à `transmission`.
Aucun corrigé lu ne montre deux allèles codominants d'un autosome : `R//B`, `[RB]` est une transposition.

**À dépouiller, contenu inconnu quant au lien au sexe :** SVT 2022 R, 2023 R, 2025 N (croisements) ; PC et SM-A de 2019 à 2025 ;
rattrapages 2026 des trois filières ; PC 2026 N (sujet non retrouvé). Aucun sujet de **PC** sur ces cas n'est connu à ce jour.

## 7. Gabarits d'exercices

Réponses calculées par l'échiquier ; un tirage où deux options coïncident est rejeté. Lettres d'allèles tirées dans une liste
dont majuscule et minuscule se distinguent. Espèce : « un animal à gonosomes XX et XY », sauf espèce sourcée.
Capacités de G1 à G6 : `svt-svt 3.2.1`, `svt-sma 1.2.1`, `svt-pc 2.4.1` ; de G7 : `3.2.2`, `1.2.2`, `2.4.2`.

| Gabarit | Niv. | Question et paramètres admissibles | Leurres et erreur nommée |
|---|---|---|---|
| G1 `reciproque-x` | 1 | Un croisement et sa F1 donnés : F1 du réciproque ? Sens tiré au sort ; allèle récessif chez la mère ou chez le père | même F1 (C2) ; filles et fils échangés (symétrie supposée) ; tous comme la mère (« la mère transmet son caractère »). C3 donne ici le même résultat que C2 : ne pas en faire deux options |
| G2 `f2-x` | 2 | F1 × F1 : part des mâles récessifs **dans toute la descendance**. Seulement à partir de ♀ dominante pure × ♂ récessif (réponse ¼) | ½ : compté parmi les mâles (C5) ; 1/8 : traité comme un autosome (C1) ; 0 : deux allèles exigés chez un mâle (C4) |
| G3 `x-ou-autosome` | 2 | Deux F1 réciproques, par sexe : où est le gène, et pourquoi ? Autosome ou X ; un ou deux caractères | « un parent est hybride » (C6) ; « porté par Y » parce que des mâles diffèrent ; « autosome : la F1 du premier croisement est homogène » (une seule F1 lue) |
| G4 `f2-codominante` | 1 | F1 × F1 : part ou effectif attendu d'une classe ; total multiple de 4 | ¾ : rapport de dominance (C9) ; tous hybrides (C8) ; ⅓ : trois phénotypes supposés égaux |
| G5 `quel-rapport` | 2 | Effectifs tirés autour de 3:1, 1:2:1 ou 2:1 : quel cas ? Rejeter un tirage aussi proche d'un autre rapport | les deux autres rapports (C9) ; « erreur d'expérience » |
| G6 `codominant-x` | 3 | Allèles codominants sur l'X, quatre couples possibles : phénotypes par sexe | mâle `[RB]` (C10) ; un allèle posé dominant (C7) ; proportions communes aux deux sexes (C1) |
| G7 `x-et-autosome` | 3 | Un gène de l'X et un gène d'autosome, F1 ou croisement-test. **Après transcription des deux sujets** | les deux gènes sur l'X ; allèle sur le Y (C4) ; proportions d'un seul gène |

Le gène létal n'a pas de gabarit propre ici : `transmission` en a deux.

## 8. Défauts à éviter

- Montrer le sexe des mouches blanches, dans un titre ou une légende, avant la révélation de `pari-f2`.
- Écrire un croisement sans ♀ ni ♂, ou une proportion sans dire sur quel total.
- Écrire « toute la F1 est rouge » pour Morgan : trois mâles blancs ont été comptés.
- Dire que la F2 de Morgan « donne ¼ de blancs » : elle en compte 782 sur 4 252, moins que l'attendu. L'argument est la classe vide,
  pas le rapport. Ne pas donner de cause à cet écart sans source.
- Réexpliquer le gène létal, ou la première loi, au lieu de les faire rappeler.
- Réduire l'X à une affaire de garçons : une femelle peut être `X^r X^r` (le Défi et `genetique-humaine` le montrent).
- Dire qu'un allèle codominant est « à moitié dominant », ou que le rouan est un mélange de couleurs : les poils rouges et blancs coexistent.
- Utiliser le hamster avant `bac-geste` : la partie « au bac » perdrait son premier geste.
- Mettre entre guillemets un sujet avant sa transcription relue, ou corriger sa langue.
- Un retour qui dit seulement « non » ou répète la bonne réponse sans nommer l'erreur.

## 9. À trancher

1. **Leçon ou complément ?** La décision 1 de `genetique-humaine.md` (3 décembre) prévoyait un complément de quatre étapes à
   `transmission`. Recommandation : une leçon à part. Les réciproques demandent leur propre figure, PC n'a rien d'autre sur l'X,
   et `transmission` annonce déjà une « leçon suivante ».
2. **Publier avant la transcription ?** Recommandation : non. Tout peut se construire sauf les étapes `bac*` et G7, mais une leçon
   sans exemple de bac ne passe pas la règle B6. Transcrire et relire SVT 2026 N Ex. 3 et SM-A 2024 R Ex. 2 d'abord.
3. **Le croisement 4 de SM-A 2024 R** : si le second lecteur confirme l'incohérence, le dire à l'élève ou couper le croisement sans commentaire ?
   Recommandation : ne montrer que les questions utilisées, avec leur numéro.
4. **« Codominance » et « dominance incomplète ».** Le corrigé 2026 écrit « caractère intermédiaire → codominance ». Recommandation :
   enseigner le mot du bac pour les deux cas, avec une seule phrase sur la distinction, marquée enrichissement.
5. **L'étape `reciproques` de `genetique-humaine`** : la garder comme rappel, ou la retirer ? Recommandation : la garder.
6. **Les trois mâles blancs de la F1 de Morgan** : les écrire à l'écran (exact, mais une question de plus) ou ne donner que les
   1 237 rouges sans le mot « toutes » ? Recommandation : les écrire en note.
7. **Le système ZZ/ZW** (oiseaux) : le cadre ne le nomme pas ; laissé hors périmètre.
8. **À corriger ailleurs** (non fait, hors mandat) : `genetique-humaine-moteur.js` l. 449 renvoie la codominance à `transmission` ;
   les notes `notions_app` des trois référentiels disent encore le gène létal absent des leçons.
