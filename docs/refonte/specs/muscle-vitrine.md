# Plan : le muscle, troisième leçon vitrine

> Refonte de l'entrée, des gestes et de l'ordre de `/pilote/muscle` (ADR 0054). Le périmètre, les capacités, les conceptions, les citations
> du bac et les gabarits d'exercices restent ceux de [`muscle.md`](muscle.md), y compris son verrou sur les sujets non transcrits. À
> écrire par une séance neuve, après la vitrine de la dérivation, et seulement si les deux premières sont jugées bonnes.

## 1. L'idée en une phrase

Ton pouce est le nerf : **un appui, une secousse ; des appuis serrés, les secousses fusionnent et le muscle tient**. Puis on descend, d'un seul
mouvement, du muscle jusqu'à la molécule qui tire.

## 2. L'énigme

L'énigme actuelle est bonne et reste : sans ATP, un muscle devient-il mou ou raide ? On la fait d'abord sentir à l'élève.

1. **Dans sa main** : « Serre le poing. Maintenant, ouvre-le. Pour lequel des deux ton muscle a-t-il besoin d'ATP ? » Options : *serrer* ;
   *ouvrir* ; *les deux* ; *aucun des deux*. Un pari, sans réponse donnée : la leçon y revient (partie 5). Aucun effort long n'est demandé à l'élève, et le
   geste est facultatif.
2. **Prédire** : `rigidite`, inchangée (mou, raide, ou comme avant). La révélation dit seulement le fait ; le pourquoi attend.

Attention au piège du texte : « ouvrir » met aussi en jeu d'autres muscles. La réponse, en partie 5, parle du relâchement **du muscle qui serrait** :
l'ATP décroche les têtes de myosine (voir § 6 pour ce que la leçon ne dit pas).

## 3. Les trois gestes

1. **Le pouce est le nerf** (geste de signature). Le papier du myographe défile ; chaque appui envoie une stimulation à l'instant de l'appui, et le
   muscle dessiné au-dessus tire son poids. Le tracé est calculé par `tension(t, ts)` de `muscle-outils.js`, qui accepte déjà des instants
   quelconques : **la courbe est vraiment celle de l'élève**. Trois défis, dans l'ordre, sans nommer la réponse d'avance :
   - obtenir deux bosses séparées ;
   - obtenir deux bosses qui se touchent, sans que la courbe redescende à zéro ;
   - faire tenir le poids en l'air sans qu'il tremble. À la main c'est impossible, et c'est voulu : maintenir l'appui passe alors la main à un
     stimulateur qui accélère, et le tracé devient lisse.

   Les mots *secousse*, *tétanos imparfait*, *tétanos parfait* arrivent **après**, posés sur les tracés que l'élève vient de produire. Le régime est lu par
   le même calcul que `regime()`, jamais par le nombre d'appuis.
2. **Descendre dans le muscle** : tenir pour zoomer (`tenir`), muscle → fibre → myofibrille → sarcomère, d'un trait, une échelle écrite à chaque palier
   seulement si elle est sourcée. Relâcher arrête la descente.
3. **Faire marcher la tête de myosine** : l'élève apporte lui-même le Ca²⁺ puis l'ATP, dans l'ordre qu'il veut. Un ordre impossible ne fait rien et dit
   pourquoi. S'il n'apporte plus d'ATP, la tête reste accrochée : il vient de fabriquer la rigidité de l'énigme sans qu'on la lui explique.

Chaque geste garde un bouton de secours (`.ctl-btn`), marche au clavier (Espace = une stimulation), et la scène tient en mouvement réduit : le tracé
s'affiche alors d'un coup.

## 4. Trois moments de pensée scientifique

- **Prédire** : tracer au doigt (`traceur`) ce que donnent deux stimulations rapprochées, avant de le faire. Le retour porte sur la forme
  (deux bosses séparées, une seconde bosse plus haute, une seule bosse), avec une fonction de classement et son test, comme `formeTrace`.
- **Choisir l'expérience** : `protocole`, déjà bonne, et son témoin.
- **Trouver l'erreur** : une copie écrit « le muscle raccourcit car les filaments d'actine raccourcissent ». Deux mesures de la bande A et de la
  longueur d'un filament sont données ; l'élève montre celle qui contredit la phrase.

## 5. Les parties

| | Partie | Ce qui change | Repris |
|---|---|---|---|
| 0 | Énigme | le poing, puis le pari | `rigidite` |
| 1 | Le nerf, c'est toi | le geste 1, le tracé prédit, les trois mots | remplace `secousse`, `deux-chocs`, `frequence`, `tetanos` ; `v-savoir` se place ici |
| 2 | Descendre | le geste 2, légender | `fibre`, `bande-sombre`, `legendes` |
| 3 | Glisser | l'erreur de la copie, le curseur | `bande-constante`, `mesure-h`, `degre` |
| 4 | La machine | le geste 3 | `calcium`, `myofilaments`, `pivot`, `atp-decroche`, `rearmer`, `cycle-ordre`, `sans-hydrolyse` |
| 5 | Retour à l'énigme | la réponse au poing et à la raideur | `retour-rigidite`, `relachement`, `rappel` |
| 6 | Payer la facture | l'ATP se refait : trois voies, l'effort | `chaleur` à `schema-bilan` |
| 7 | Deux fibres | inchangé | `rouge-pale`, `fibres-tableau`, `type-ii` |
| 8 | Au bac | une réponse rédigée sur papier puis cochée (`redige`) | `bac*`, citations inchangées |
| 9 | Bilan | pièges, carte métier sourcée | `fin` |

Le sommet est la partie 5 : l'élève a déjà fabriqué la rigidité de ses mains au geste 3 ; il met maintenant les mots.

## 6. À vérifier avant d'écrire

- **Tranché le 25 décembre : la leçon ne parle pas d'une pompe à Ca²⁺ qui consomme de l'ATP.** Aucune source marocaine lue ne le dit. Les sujets
  disent le retour des ions Ca²⁺ vers le réticulum (SVT 2024 R filière PC, SVT 2020 N, corrigé) et la fixation de l'ATP sur les têtes de myosine
  (2024 R). La question du poing garde *les deux* comme réponse : la tête se réarme pour tirer, se décroche pour lâcher.
- Le modèle de `tension` est un choix de dessin, sans unité : la leçon le dit (« allure »), et aucune fréquence en hertz n'est affichée.
- Un appui au doigt a une cadence maximale : vérifier sur téléphone que le deuxième défi est faisable, sinon ralentir le papier, pas le modèle.
- La carte métier : une source marocaine ouverte et lue (kinésithérapie, médecine du sport, recherche). À défaut, seulement ce qui est sourcé.
- Aucune image de cadavre ; la rigidité se montre sur une tête de myosine et un trait, jamais sur un corps.

## 7. Ce qui décide que c'est bon

Les mêmes juges que les deux autres vitrines (voir [`derivation-vitrine.md`](derivation-vitrine.md) § 7), et la durée : pas plus longue qu'aujourd'hui
(45 étapes), puisque quatre étapes de myogramme deviennent un seul geste.
