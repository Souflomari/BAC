# Relectures spécialisées de `/pilote/acides-bases` au commit 0e9fa96c

Trois relectures indépendantes, chacune avec une seule question, enregistrées telles quelles à la suite.

---

# Relecture scientifique (rapport `science.md`)

# Relecture scientifique de `/pilote/acides-bases` au commit 0e9fa96c

Tête détachée dans ma copie de travail ; je n'ai rien modifié, rien commité, rien poussé.

Fichiers relus en entier : `web/src/components/pilote/acides-bases-moteur.js`, `acides-bases-outils.js`, `acides-bases-scenes-a.js`, `-b.js`, `-c.js`, `-d.js`. Sources confrontées : `docs/bible/03-chimie.md` (sections 2, C4 et C5), `docs/referentiel/pc-pc.yaml` (2.2.1 à 2.2.3), et les transcriptions des sujets 2012, 2015, 2018 à 2024 (`docs/sujets/pc/*.md`). Toutes les valeurs ont été recalculées avec `node` en important `acides-bases-outils.js`. `VERIF_DEFAUTS` est vide.

## bloquant

Aucun. Je n'ai trouvé ni clé fausse, ni leurre juste ou égal en valeur à la bonne réponse, ni énoncé faux au niveau 2ème bac.

## à corriger

- **`k-nom` / `ka-nom` : deux valeurs de K pour le même acide.**
  - Défaut : la leçon nomme K « cette valeur commune de Q_r,éq », affichée 1,65 × 10⁻⁵ (`qr-valeur`, `trois-flacons`, étiquette de palier dans scenes-b l. 130). Puis `ka-nom` donne pour le même couple K_A = 1,6 × 10⁻⁵, une valeur écrite à la main (`KA_NOM = { ka: 1.6e-5, phC3: 3.4 }`, outils l. 254).
  - Preuve : 1,65 × 10⁻⁵ arrondi à deux chiffres donne 1,7 × 10⁻⁵, pas 1,6. La vraie constante cachée vaut 10^−4,79 = 1,62 × 10⁻⁵. Un élève attentif voit deux K différents.
  - Correction : calculer `KA_NOM.ka` à partir de `KA_CACHE` et `phC3` à partir de `PH_TRIO[1]`. Dire une fois que 1,65 vient du pH arrondi et que K ≈ 1,6 × 10⁻⁵.

- **`comparer-acides` (scène `barres`) : τ affiché incohérent avec le pH affiché.**
  - Défaut : pour HCOOH, la scène montre pH = 2,90 et τ = 12,5 %. τ vient de `tauReel` (pH non arrondi), alors que la scène `trio` calcule τ à partir du pH arrondi.
  - Preuve : 10^−2,90 / 10⁻² = 12,6 %. Les deux autres acides concordent (7,6 % et 3,5 %).
  - Correction : dans `COMP_ACIDES`, prendre `tau: tauDePh(C0, pH)`.

- **`trois-flacons`, `meme-k-calc`, `tau-k`, `dilution-sens` : arrondi irrégulier.**
  - Défaut : le même τ du flacon dilué s'écrit « 12 % » dans `trois-flacons` et `meme-k-calc` (`tau3Prond`), et « 12,0 % » dans `tau-k` et `dilution-sens` (`tau3P`) ainsi que sous la barre de la scène.
  - Correction : une seule précision partout.

- **`zone-virage`, `retour-transfert` : bornes des tableaux réécrites.**
  - Défaut : la leçon affiche « 6,0 – 7,6 » (BBT) et « 8,2 – 10,0 » (phénolphtaléine) en les attribuant aux tableaux des sujets 2018 et 2020.
  - Preuve : ces tableaux impriment « 6 – 7,6 » et « 8,2 – 10 » (`reactions-acido-basiques.md`, 2018 et 2020 §1.4).
  - Correction : quand la valeur est citée comme celle du sujet, l'afficher comme imprimée.

- **`bac-2a` (scène `bac`, mode s2020) : notation de C_b.**
  - Défaut : le texte écrit C_b = 1,0 × 10⁻² mol·L⁻¹ (`sciH(S20.Cb, 1)`), le cartouche de la scène « 1 × 10⁻² » (`sciF(S20.Cb, 0)`, scenes-d l. 160). Le sujet imprime 10⁻².
  - Correction : la même écriture dans les deux.

- **Fiche `quotient` (moteur l. 1112) : définition incomplète.**
  - Défaut : la fiche dit « produit des concentrations des produits sur celui des réactifs ». Elle ne mentionne ni les coefficients en exposants, ni l'exclusion du solvant et des solides, que la leçon enseigne pourtant (`qr-solides`, `qr-exposants`, scène de fin).
  - Correction : « … chaque concentration d'espèce dissoute élevée à la puissance de son coefficient stœchiométrique ; ni le solvant ni les solides n'y figurent ».

- **`distribution`, `predom-distrib`, `question` : nombres écrits à la main dans les outils.**
  - Preuve : `DIST_1.num = 10`, `den = 11`, `fauxLin = 60` ; `PREDOM_DIST.fauxLin1 = 51`, `fauxLin2 = 80` ; `ENIGME.vers = 4`. Les valeurs sont justes, mais elles ne suivraient pas un changement de pH ou de pK_A.
  - Correction :
    - num = 10^ecart, den = num + 1 ;
    - leurres linéaires = 50 + 10 × (pH − pK_A) ;
    - `vers` calculé à partir de la zone ou du pK_A.

## à discuter

- **`qr-exposants` : flèche de l'équation de pile.**
  - La scène écrit 3 Ag⁺(aq) + Cr(s) ⇄ 3 Ag(s) + Cr³⁺(aq) sous l'étiquette « sujet 2020, partie 2 ».
  - Dans ce sujet, l'équation n'est pas donnée : la question 3 demande « l'équation bilan lors du fonctionnement de la pile », que le cadre veut « avec une seule flèche » (`pc-pc 2.3.2.4`, bible §2.2).
  - La double flèche se défend pour écrire Q_r (le sujet 2012 écrit Zn/Cu avec ⇄), mais l'attribution au sujet 2020 risque d'enseigner la mauvaise flèche pour cette question. Je propose une phrase d'après qui distingue « équation pour Q_r » et « équation bilan de la pile ».

- **`question` puis `indicateur` : « vers 4 », puis « pK_A ≈ 3,5 ».**
  - L'énigme annonce une bascule « vers 4 » (milieu de 3,1–4,4 : 3,75) ; la suite donne pK_A ≈ 3,5 et dit la zone « autour du pK_A ».
  - Rien de faux, mais deux repères différents pour la même bascule. « vers 3,5 » ou « entre 3 et 4,5 » serait plus cohérent.

- **`k-proches` : seuil de réaction totale.**
  - Le retour dit « seule une grande constante K (en pratique K > 10⁴) rend la transformation quasi totale ».
  - C'est vrai pour un mélange équimolaire (τ ≈ 0,99 pour K = 10⁴). Avec un excès d'un réactif, un K plus faible suffit. On pourrait ajouter « pour un mélange équimolaire ».

- **`ph-melange` : condition d'application.**
  - L'après dit que la relation ne s'applique que si l'acide 1 et la base 2 sont introduits en quantités égales.
  - Il faut aussi qu'aucune des deux espèces conjuguées (CH₃COO⁻, C₆H₅COOH) ne soit présente au départ, ce que la dérivation (x_f et n − x_f) suppose.

- **`comparer-acides` : origine de C.**
  - Le texte dit « même concentration C = 1,0 × 10⁻² mol·L⁻¹ (tableau du sujet 2021) ». Le sujet 2021 ne fournit que les pK_A ; la concentration et les pH sont des choix d'auteur. La parenthèse pourrait être placée après les pK_A seulement.

## Ce que j'ai recalculé et trouvé juste

- **Chaque clé et chaque leurre** des 51 étapes. Les nombres sont rendus avec l'arrondi affiché :
  - Q_r,éq : 1,65 × 10⁻⁵ (pH 3,40) et 1,64 × 10⁻⁵ (pH 3,92) ; leurres 4,15 × 10⁻², 6,06 × 10⁴, 1,45 × 10⁻⁵, 1,37 × 10⁻¹ ;
  - eau et K_A : pH 11,3 (leurres 2,7 et 16,7) ; pK_A 4,8 (leurres −4,8 et 5,0) ;
  - prédominance et distribution : rapport 16 ; 91 % ; 56 % et 99,9 % ;
  - deux couples : K = 2,5 × 10⁴ et 4,0 × 10⁻⁵ ; √K = 158 et τ = 0,99 ; K = 0,25 et τ = 0,33 ; pH du mélange 4,5, 0,3, 9,0 ;
  - sujet 2022 : [H₃O⁺] = 7,9 × 10⁻⁴, Q_r = 1,28 × 10⁻⁵, pK_A = 4,89 ;
  - sujet 2020 : [HO⁻] = 3,98 × 10⁻⁴ (leurres 2,51 × 10⁻¹¹ et 9,43 × 10⁻¹⁶) ; τ = 4,0 × 10⁻² (leurres 2,5 × 10⁻⁹ et 25) ; Q_r = 1,65 × 10⁻⁵, K_A = 6,1 × 10⁻¹⁰, pK_A = 9,2 (leurre 4,8) ;
  - bilan : K = 9,1 × 10⁻², 11 et 2,9 × 10⁻⁹ ; pK_A du benzoïque 4,2 ;
  - bases : pH 10,6 pour NH₃ et 8,4 pour CH₃COO⁻ ; leçon précédente : τ = 1,32 % donne 1,77 × 10⁻⁵.
- **Formules et énoncés** :
  - Q_r sans solvant ni solide, exposants ;
  - K_e, pK_e, pH neutre = 7 et [H₃O⁺] = [HO⁻] à toute température ;
  - K_A = Cτ²/(1 − τ) ; pH = pK_A + log([A⁻]/[AH]) ;
  - K = K_A1/K_A2 = 10^(pK_A2 − pK_A1) ; K_A × Q_r(base) = K_e ;
  - autoprotolyse 2 H₂O(l) ⇄ H₃O⁺(aq) + HO⁻(aq) ; Q_r → K/10 à la dilution, Q_r inchangé à la dilution pour deux couples.
- **Équations** (états, charges, indices, flèches ⇄ pour les réactions limitées) : COPIE_22_EQ, COPIE_20_EQ, c2012, qr1, qr2, QUIZ.
- **Teintes des indicateurs** aux pH utilisés : 5,0 pour l'hélianthine et le BBT, 7,5 pour la phénolphtaléine.
- **États montrés par les scènes** :
  - pH 4,40 juste après la dilution, puis 3,92 ;
  - τ inchangé à l'instant de la dilution ;
  - paliers des trois courbes et remontée qui retombent sur K (à 10⁻³ près) ;
  - étiquettes pK_A1/pK_A2 de `k-proches` cohérentes avec le texte.
- **Sujets** : numéros de question, barèmes et données des sujets 2012, 2015, 2019, 2020, 2021, 2022, 2023 et 2024 confrontés aux transcriptions. Les renvois à la leçon précédente (τ 4,0 % → 12,0 %, τ ≈ 0,99, pH 3,4) concordent avec `transformations-non-totales-outils.js`.

## Ce que je n'ai pas vérifié

- `web/src/components/pilote/exercices/acides-bases.js` (1 100 lignes, les exercices 1 à 12 cités dans le bilan) : non relu.
- Les sources externes citées en commentaire : pK_A de l'hélianthine ≈ 3,47 (Wikipédia), Sørensen 1909 au laboratoire Carlsberg, formulation de Guldberg et Waage 1864. Je les ai seulement comparées à la bible, pas aux sources.
- La fidélité des transcriptions des sujets aux scans d'origine : je me suis fié à `docs/sujets/pc/`.
- Le rendu réel (KaTeX, texte de secours `altP`, espaces insécables, ordre des révélations) et le comportement de `noyau` : pas de navigateur.
- Le modèle stochastique de la loupe (`SERIE`, `jetons`) au-delà du contrôle n[30] = 4 et des paliers.

---

# Relecture des exercices (rapport `exercices.md`)

# Relecture des exercices de `/pilote/acides-bases` (commit `0e9fa96c`)

Fichier relu : `web/src/components/pilote/exercices/acides-bases.js`, 12 gabarits numérotés de 1 à 12 dans l'ordre du fichier. Rien n'a été modifié, commité ni poussé.

**Méthode.** `node scripts/pilotes-exercices.mjs --tirages 300` ne signale aucun défaut pour acides-bases. Pour chaque gabarit, 400 à 1000 tirages par code, au moins trois lus en entier, calculs refaits à la main. Scripts dans `/tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/` : `dump.mjs` (affiche un tirage), `probe.mjs` et `stats.mjs` (comptages sur de nombreux tirages), `arrondi.mjs` (effet de l'arrondi), `labels.mjs` (étiquettes d'erreur). Toutes les réponses attendues recalculées sont justes ; les défauts portent sur les tolérances, un seuil, des indices dans les options et des étiquettes.

## bloquant

### `exercice 4` (même défaut à l'`exercice 2`, question a) : la tolérance refuse la méthode de la leçon
- **Défaut :** tolérance relative de 1,5 % sur K_A (l. 376) et de 2 % sur Q_r,éq (l. 232). La leçon arrondit [H₃O⁺] à 2 chiffres significatifs avant le calcul (`h22 = sciH(S22.h, 1)` → 7,9 × 10⁻⁴, `acides-bases-moteur.js` l. 80). Avec cette méthode, la réponse est refusée dans 11 scénarios sur 17 (ex. 4) et 7 sur 15 (ex. 2), sans retour de piège.
- **Preuve, graine 1 :** C = 1,0 × 10⁻³, pH = 3,93 ; [H₃O⁺] ≈ 1,2 × 10⁻⁴ donne K_A = 1,44 × 10⁻⁸ / 8,8 × 10⁻⁴ = 1,636 × 10⁻⁵ ; attendu 1,564 × 10⁻⁵, écart +4,6 %.
- **Preuve, graine 9 (ex. 4) :** C = 0,010, pH = 2,90, [H₃O⁺] ≈ 1,3 × 10⁻³ : écart +7,1 %.
- **Correction proposée :** tolérance relative de 8 % (elle accepterait toutefois le piège « acide intact » à la graine 7, écart 4,9 %) ; mieux : faire comparer le pK_A, ou garder la tolérance et ajouter un retour « [H₃O⁺] arrondi trop tôt ».

### `exercice 7` : le seuil de « pratiquement totale » contredit la leçon et l'autre branche de l'exercice
- **Défaut :** `grandK = T.K >= 1e3` (l. 549) et le retour dit « ici K > 10^3 » (l. 572). La leçon fixe `K_GRAND = 1.0e4` (`acides-bases-outils.js` l. 310 ; `moteur.js` l. 808 : « en pratique K > 10⁴ »), et l'autre branche du même exercice dit « seule … K > 10^4 donne τ ≈ 1 » (l. 580).
- **Preuve :** K = 1000 (graine 16), 1995 (graine 1), 2818 (graine 21) attendent « pratiquement totale » : 66 tirages sur 1000. Dans le même temps K = 251 (graine 5, τ = 0,94) attend « limitée ». À la graine 16, K = 10³ exactement, et le retour affirme « K > 10^3 ».
- **Correction proposée :** `grandK = T.K > K_GRAND`, et construire le retour avec `KGRAND_EXP` (déclaré l. 76, jamais utilisé).

### `exercice 12` (forme 2012) : la tolérance accepte τ = 1
- **Défaut :** τ attendu 0,9937 avec une tolérance absolue de 0,01 (l. 1086) : « 1 », c'est-à-dire l'idée fausse « la transformation est totale », est accepté.
- **Preuve :** graine 4, |1 − 0,9937| = 0,0063 < 0,01.
- **Correction proposée :** tolérance absolue 0,003 et un piège v = 1 étiqueté « toute réaction acide-base dite totale ».

## à corriger

### `exercice 6` : la réponse est toujours la première espèce nommée
- **Défaut :** les modes 0 et 2 trient le couple (l. 478, 514) : l'espèce citée en premier, d'indice 1, est toujours la bonne. En mode 1, l'acide donné par son K_A est toujours la réponse (l. 496).
- **Défaut, mode 1 :** deux leurres nomment le même acide a2 (l. 505-506) ; la seule option qui nomme a1 est donc la réponse, à chaque tirage (graines 8, 11, 13, 14).
- **Correction proposée :** tirer l'ordre d'affichage indépendamment de l'ordre de force ; en mode 1, remplacer un leurre a2 par « les deux : même C ».

### `exercice 9`, question a : la réponse est l'option qui combine les deux valeurs majoritaires
- **Défaut :** options (nature, espOk), (nature, espKo), (natOpp, espOk) (l. 684-688) : la bonne réponse combine toujours la nature présente deux fois et l'espèce présente deux fois. Vérifié sur 400 tirages sur 400.
- **Correction proposée :** ajouter la quatrième case (natOpp, espKo).

### `exercice 9`, question b : retour faux quand pH < pK_A
- **Défaut :** le retour du rapport inversé dit « quand pH > pK_A, [A⁻]/[AH] > 1 » (l. 697), même quand pH < pK_A.
- **Preuve :** graine 4, NH₄⁺/NH₃, pH 7,8 < 9,2 : attendu 0,0398, piège 25,1.
- **Correction proposée :** faire dépendre le retour du signe de pH − pK_A.

### `exercice 10` : la question b donne la réponse de la question a, et sa tolérance est trop large
- **Défaut :** la question b écrit « En prenant pK_A = 4,9 » (l. 759) ; toutes les questions sont affichées ensemble (`ExercicesPilote.tsx` l. 413), la réponse de a est donc donnée.
- **Défaut :** la tolérance absolue de 1,5 point (l. 760) accepte le rapport pris pour la proportion.
- **Preuve :** graine 1, attendu 9,09 %, « 10 % » accepté (10^(pH−pK_A) × 100) ; avec dph = −1,5, 3,16 % accepté pour 3,07 %.
- **Correction proposée :** en b, écrire « avec le pK_A lu en a) », ou reporter b dans la correction ; tolérance relative de 5 % et piège 100 × 10^(pH−pK_A).

### `exercice 11` : étiquettes d'erreur qui ne correspondent ni au code ni au leurre
- **Défaut :** la question a utilise l'étiquette « forme lue à l'envers sur l'échelle de pH » (l. 813), absente de `erreurs` (l. 791) ; l'étiquette déclarée « nature de la solution et forme confondues » n'est jamais utilisée (labels.mjs).
- **Défaut :** en question b, le leurre de la couleur opposée reçoit « tous les indicateurs vireraient au même pH » (l. 827) dans 4 cas sur 6, alors qu'aucune autre zone de virage n'y mène.
- **Preuve :** phénolphtaléine à pH 11,0 → « incolore » (graine 4) ; hélianthine à pH 2,2 → « jaune » (graine 9). L'erreur réelle est l'inversion des couleurs acide et basique.
- **Correction proposée :** déclarer l'étiquette, retirer celle qui ne sert pas, et donner au leurre de couleur « forme lue à l'envers » hors des deux cas autour de pH 7.

### `exercice 12` (forme 2021) : étiquettes attribuées par position
- **Défaut :** `autres[0]` reçoit toujours « mantisse ignorée » et `autres[1]` toujours « K_A et pK_A comparés sans conversion » (l. 987-988), quel que soit l'acide.
- **Preuve :** graine 14, Q = 1,78 × 10⁻⁵ : l'exposant seul donne 5 (acide le plus proche : propanoïque, 4,9), mais « mantisse ignorée » tombe sur le benzoïque (4,2).
- **Correction proposée :** donner à chaque acide leurre l'erreur qui y mène réellement, sinon une étiquette neutre.

### `exercice 3` : la correction ne répond pas à la question posée
- **Défaut :** dans la variante pH → [HO⁻], la correction affiche « pH = pK_e + log[HO⁻] ≈ 10,60 » (l. 353) et jamais [HO⁻].
- **Preuve :** graine 1, attendu 3,98 × 10⁻⁴, absent de la correction.
- **Défaut :** dans la variante « nature », la correction ne compare pas le pH tiré à 7.
- **Correction proposée :** une ligne de correction par variante.

### `exercice 2` : la correction ne donne pas la réponse
- **Défaut :** dans la variante « que font K et τ », la correction (l. 277) ne dit jamais que τ augmente.
- **Correction proposée :** ajouter « dilution : τ augmente ».

## à discuter

- **`exercice 2`, question a :** recopier le Q_r,éq du flacon 1 donné dans l'énoncé (l'idée de la leçon : K ne dépend pas de C) est accepté dans 7 scénarios sur 15 et refusé sans retour dans 8. Graine 12 : affiché 1,29 × 10⁻⁴, attendu 1,236 × 10⁻⁴, écart 4,4 %. Piste : un piège v = qr1 avec une explication.
- **`exercice 7`, question b :** la bonne réponse dit « la transformation s'arrête » (l. 579), alors que l'ex. 2 sanctionne « équilibre pris pour un arrêt ». La correction écrit aussi K = 1995 / 2818 avec 4 chiffres significatifs (`num(K,3)`, l. 588) au lieu de 3.
- **`exercice 8` :** graine 8, pH = 5,475 affiché « = 5,47 » (`toFixed`, l. 647) ; attendu « ≈ 5,48 ». Même chose à l'ex. 12, forme 2023.
- **`exercice 12` :**
  - forme 2023, tirages non rejoués : pK_A à 2 décimales (« 4,20 », « 3,90 », l. 1007) alors que tous les autres exercices en mettent 1 ;
  - forme 2019 : barème de 2015 affiché (« 0,75 pt », S15.bareme, l. 1045), sans source pour 2019 ;
  - forme 2020, question b : τ saisi en % (« 5,5 ») refusé sans retour.
- **`exercice 10`, question c :** options identiques à chaque tirage (61 % / 99,9 % contre 52 % / 80 %, l. 738-742) ; seul le pH change.
- **`exercice 3` :**
  - variante « pH neutre » : seule la bonne option porte une décimale (« 7,0 » contre « 14 » et « 1 × 10⁻⁷ », l. 310-312) ;
  - étiquettes « $pK_e$ » et « $pK_A$ », rendues par KaTeX dans le bilan (`ExercicesPilote.tsx` l. 358), en italique, contrairement au \mathrm{p}K de la leçon.
- **`exercice 1` :**
  - le titre « solvant, solides et exposants » (l. 133) nomme les trois pièges ;
  - le leurre « quotient renversé et eau incluse » ne porte que « quotient renversé » (l. 151).
- **`exercice 9` :** quand pH < pK_A < 7, le leurre (basique, AH) porte « forme prise pour la nature », qu'aucune idée fausse n'explique.

## Ce que je n'ai pas vérifié

- La mise en page à largeur de téléphone et le rendu visuel KaTeX (seule l'analyse stricte du vérificateur a été utilisée).
- La lisibilité de la figure SVG de l'ex. 10.
- Les pK_A, barèmes et énoncés au regard de `docs/sujets/` : les sujets n'ont pas été ouverts, les citations 2012/2020/2021/2022/2023 ne sont donc pas vérifiées mot pour mot.
- La concordance avec la leçon au-delà de K_GRAND, de l'arrondi de [H₃O⁺] et de la notation de K_e.
- Les exercices des autres leçons.
- `docs/revue-externe/` n'a pas été lu.

---

# Relecture à l’écran (rapport `ecran.md`)

## Vérification de la seconde correction d'acides et bases (`fe863daf` → `0e9fa96c`), dans le navigateur

**En bref.** 12 des 13 points sont corrigés et le 13 l'est à moitié. Des 4 points à discuter traités, 3 sont corrigés et 1 l'est à moitié (k-nom). Il reste un bloquant, nouveau : à l'entrée d'`egalite`, la marque « pK_A = 4,8 » reste à l'écran une fraction de seconde, en même temps que la question et ses options.

**Comment j'ai vérifié.** J'ai construit `0e9fa96c` dans ma copie de travail et l'ai servi sur 3334, puis arrêté par numéro de processus (4767, 4766, 4745). Le serveur sur 3400 n'est pas le mien, je n'y ai pas touché. Ma copie de travail est propre et rien n'est commité.

**Où sont les captures.** Le paquet déjà fait est noté `paquet/` : `/tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/acides-bases-4/`. Les miennes sont notées `ab5/` : `/tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/ab5/`. Leurs sous-dossiers :
- `d1280` (clair) et `d390` (sombre) : images toutes les 100 ms en mouvement réel.
- `e1280` : `egalite` en plein écran.
- `c1280` : balayage du curseur de `domaines`.
- `err1280` et `err390` : deux erreurs sur trois questions, puis la fin de leçon.
- `der390b` : lignes de calcul à 390.
- `exo390`, `exo12`, `exo12b` : exercices à 390.

### Les 13 points

1. **`bac-2a` — corrigé.** Les trois options ont la même précision : 2,51 × 10⁻¹¹ / 3,98 × 10⁻⁴ / 9,43 × 10⁻¹⁶ (`paquet/45-bac-2a-avant.png`).
2. **`autoprotolyse` — corrigé.** H₂O + H₂O sont à pleine opacité de 0,42 s à 0,78 s environ (`ab5/d1280/18-autoprotolyse-revel-0419.png`, `-0690.png`, `-0780.png`). Le transfert part à 0,89 s (`-0893.png`).
3. **`egalite` — à moitié.** Le titre est neutre et, étape posée, la marque n'apparaît qu'à la révélation (`-revel-0321.png`). Mais à l'entrée, la marque reste à l'écran avec les options (voir Bloquant).
4. **`predom-distrib` — corrigé.** Le titre est « Deux solutions du même couple » (`paquet/33-predom-distrib-avant.png`).
5. **`k-total` — corrigé.** Le leurre « τ vaut 1 / √K » n'est plus contredit par la ligne « x_f / (n − x_f) = √K ≈ 158 » (`paquet/35-k-total-avant.png`).
6. **`q3` — corrigé.** Le titre est « Un mélange que l'on dilue » (`paquet/50-q3-avant.png`).
7. **`bac` — corrigé.** Le texte dit « la suite du sujet de la leçon précédente » (`paquet/42-bac-avant.png`). Une réserve en « À discuter ».
8. **NH₄⁺(aq) — corrigé.** La scène l'écrit bien dans `bac-2a` (`paquet/45-bac-2a-avant.png`) et dans `deux-couples` (`ab5/der390b/34-deux-couples-deriv.png`).
9. **Exercice 11 a — corrigé.** Les trois options ont la même forme, chacune justifiée par la zone de virage (`ab5/exo390/exo-11-t1.png`).
10. **Exercices 2, 3, 4, 8, 12 à 390 px — corrigé.**
    - Aucun débordement mesuré (`journal.json` vide, largeur de page 390).
    - Couverture : 3 tirages pour chacun des exercices 2, 3, 4, 7, 8 et 11, et 26 tirages de l'exercice 12, qui couvrent les formes 2012, 2015/2019, 2020, 2021, 2022 et 2023.
    - Captures : `exo390/exo-2-t1.png`, `exo-4-t1.png`, `exo-8-t2.png`, `exo12/exo-12-t1.png` (2012), `exo12b/exo-12-t1.png` (2020).
11. **`rapport` et `deux-couples` à 390 px — corrigé.** Les lignes tiennent, comme dans `neutre`, `ho-ph`, `k-total` et `bac-ed` (`ab5/der390b/27-rapport-deriv.png`, `34-deux-couples-deriv.png`, `19-neutre-deriv.png`, `21-ho-ph-apres.png`, `ab5/err390/43-bac-ed-fin.png`).
12. **Trois flacons à 390 px — corrigé.** « pH 2,90 » est bien espacé et la graduation « 1 × 10⁻⁵ » est détachée de la troisième boîte (`ab5/zoom-knom390.png`).
13. **Restes — à moitié.**
    - **Reste du point 8 — à moitié.** Les titres disent désormais « Constante d'acidité et son pK » et « … pK d'un acide ou d'une base » : le A a disparu, et « pK » seul n'est pas la notation du programme. Les cadres « Au programme » écrivent toujours « KA », « pKA » et « Qr » sans indice (`exo390/exo-4-t1.png`, `exo-11-t1.png`).
    - **Reste du point 14 — à moitié.** Au pH 6,0 de départ et dans `retour-transfert`, plus rien ne se touche (`ab5/zoom-dom390.png`, `zoom-rt390.png`). Mais dans `domaines`, sous pH ≈ 4, le pointillé du pK_A traverse « solution acide » (voir À corriger).
    - **Reste du point 18 — corrigé dans le code** (exercices l. 987–988, étiquettes `erreur` ajoutées). Pas visible à l'écran.
    - **Reste du point 20 — corrigé.** Texte et figure disent tous deux « 8,2 – 10,0 » (`paquet/41-retour-transfert-avant.png`).

### Les points à discuter traités

- **2 (`k-nom`) — à moitié.** Le nouveau leurre « attendre plus longtemps » est contredit par la figure de la même étape : les trois courbes de Q_r restent plates sur K de tic 15 à 45 (`paquet/14-k-nom-avant.png`, `ab5/d390/14-k-nom-avant.png`). L'élève l'a aussi déjà parié à `qr-monte` (« Q_r se stabilise au palier »). Le pari se réduit encore à « chauffer » contre « catalyseur ».
- **3 (`egalite`) — corrigé.** Le leurre est maintenant « 7 » (`ab5/e1280/28-egalite-avant.png`).
- **4 (`predom`) — corrigé.** Le titre est « Un couple et une solution sur l'axe des pH » (`paquet/29-predom-avant.png`).
- **6 (exercice 7 b) — corrigé.** Plus aucune valeur de τ dans les options (`exo390/exo-7-t1.png`).

### Bloquant (nouveau)

- **`egalite`** (scenes-c l. 134 ; moteur l. 652 et 665). En arrivant depuis `rapport`, « pK_A = 4,8 » reste tracé sous le nouveau titre pendant environ 0,1 à 0,3 s. La question et les options « 4,8 / 5,8 / 7 » sont déjà affichées en même temps (`ab5/e1280/28-egalite-entree-0108.png`, `ab5/d1280/28-egalite-entree-0114.png` et `-0263.png`). À 390 px, la marque est encore là à 0,3 s (`paquet/tel/28-egalite-entree-bande.png`, images 1 et 2). Puis elle disparaît : la valeur qui s'efface est justement la bonne réponse.
  - Cause : `pkv` est interpolé de 1 à 0 pendant l'entrée, et le rendu ne masque `pk1` qu'une fois sous 0,5.
  - « Rejouer l'étape » ne remontre pas la marque (`ab5/rej/28-egalite-rejoue-0000.png`).
  - Correction : appliquer `pkv` d'un coup à l'entrée, sans interpolation.

### À corriger

- **`q2` du bilan** (moteur l. 1036–1040). La forme désigne la bonne option : deux options disent « l'acide éthanoïque », une seule « l'acide benzoïque », et c'est la seule qui porte une valeur calculée (« pK_A = 4,2 < 4,8 ») (`paquet/49-q2-avant.png`, `ab5/d390/49-q2-avant.png`). Les nombres sont aussi les mêmes qu'à `comparer-acides`. Correction : deux leurres qui ne visent pas tous les deux le même acide, et la même structure pour les trois options.
- **`domaines`** (scenes-c l. 141–154). Quand l'élève fait glisser le pH à 2,0 ou 3,5, le pointillé du pK_A traverse le « e » de « solution acide » (`ab5/c1280/domaines-ph-2.png`, `domaines-ph-3.5.png`). Quand l'intervalle entre deux pointillés est plus étroit que l'étiquette, `placer` se rabat sur le centre sans essayer les intervalles libres de chaque côté. Correction : essayer ces intervalles latéraux avant le repli.
- **Titres des exercices 4 et 12** (exercices l. 362 et 843). « pK » sans A. Correction : afficher pK_A avec l'indice, comme ailleurs dans la page.
- **Énoncés des exercices 2, 4, 8 et 12 (forme 2020) à 390 px.** La parenthèse ouvrante reste seule en fin de ligne, la formule partant à la ligne suivante : « l'acide éthanoïque ( » (`exo390/exo-2-t1.png`), « d'acide lactique ( » (`exo-4-t1.png`), « NH₃ ( » (`exo-8-t2.png`), « à 25 °C ( » (`exo12b/exo-12-t1.png`). Correction : mettre la parenthèse dans la formule, ou interdire la coupure.

### À discuter

- **`egalite`.** Le nombre 4,8 n'est plus lisible sur l'étape posée, ni dans le panneau ni dans la scène (`ab5/d390/28-egalite-avant.png`). L'élève doit se souvenir de la figure de `rapport` (`paquet/27-rapport-apres.png`) ou des étapes `ka-nom` et `bases-comparer`. Les options 4,8 et 5,8, à une unité d'écart, trahissent en plus la structure « pK_A / pK_A + 1 ». Proposition : options en lettres (« pK_A », « 7 », « pK_A + 1 ») avec le couple nommé.
- **`k-nom`.** Il faut un leurre que ni la figure ni le pari `qr-monte` ne tranchent.
- **`bac`.** « La leçon précédente » n'est pas nommée, et le parcours de l'élève varie selon la filière.
- **`autoprotolyse`.** Avant la réponse, la scène reste un cadre vide (`paquet/18-autoprotolyse-avant.png`). Au tout premier instant de la révélation, le sous-titre « deux molécules d'eau » apparaît sur ce cadre encore vide (`ab5/d1280/18-autoprotolyse-revel-0000.png`).

### Contrôles demandés, sans défaut

- **Révélation après deux erreurs** sur `egalite`, `k-total` et `bac-2a`, à 1280 et à 390. Au premier essai raté, le retour s'affiche avec l'indice et la mention « second essai ». Au second, la bonne option est marquée, la scène se révèle et « La réponse : … » s'affiche, sans erreur de page (`ab5/err1280/28-egalite-erreur1.png` et `-erreur2.png`, `35-k-total-erreur2.png`, `45-bac-2a-erreur2.png`, `ab5/err390/28-egalite-erreur2.png`).
- **« Voir le détail »** s'ouvre et affiche :
  - « 36 sur 39 » ;
  - les trois questions du bilan ;
  - les paris rappelés ;
  - un « À revoir » qui liste exactement les trois sujets ratés ;
  - le renvoi exercice par exercice, cohérent avec l'ordre des 12 exercices (`ab5/err1280/51-fin-detail.png`, `ab5/err390/51-fin-detail.png`).

**Décompte** : 1 bloquant, 4 à corriger, 4 à discuter.

### Ce que je n'ai pas vérifié

- La science des nouveaux retours et des nouveaux leurres (exercice 11, formes 2021 et 2020 de l'exercice 12) : c'est l'affaire des deux autres lecteurs.
- Le retour depuis `predom` vers `egalite` : la même transition de `pkv` devrait remontrer la marque, je ne l'ai pas capturé.
- Le balayage du curseur de `domaines` à 390 px (seule l'étape posée y est vue) ; le thème sombre à 1280 et le clair à 390 ; les largeurs 900 et 1024.
- Les exercices 5, 6, 9, 10 et 12 hors débordement ; l'exercice 3 sur seulement 3 tirages.
- La leçon dosage, présente dans le même diff.
- À 390 px, mes captures pleine page sont brouillées par l'en-tête fixe, qui se superpose au contenu. Je n'en ai tiré aucun constat : les mesures de débordement viennent du DOM, et les vues des lignes de calcul sont prises avec la scène décollée pour la capture.
