# Audit complet, 25 décembre 2026

## 1. Le plan, écrit avant de mesurer

**La question.** Un élève de 2ème Bac qui arrive seul, sur son téléphone, une semaine après l'ouverture : est-ce juste, est-ce que
ça le prépare à l'épreuve, est-ce qu'il comprend, est-ce qu'il revient, et est-ce mieux que ce qu'il utilise déjà ?

**Ce qui rend le résultat croyable.**
- Ceux qui jugent n'ont pas écrit : relecteurs neufs, à qui l'on donne la question, jamais notre avis ni nos anciens constats.
- Tirage au sort (graine fixée) au lieu de leçons choisies : les vitrines sont jugées à part, elles ne représentent pas le site.
- Un taux avec son incertitude plutôt qu'« aucun défaut trouvé ».
- Les seuils sont écrits ici avant les mesures. Un constat n'entre dans le bilan qu'après vérification.

| Domaine | Comment on mesure | Comparé à | Seuil fixé d'avance |
|---|---|---|---|
| A. Exactitude | 150 questions de leçon tirées au sort, résolues sans la clé par un relecteur neuf ; chaque désaccord est tranché | la clé du site ; un manuel | 0 clé fausse ; moins de 2 % de questions ambiguës |
| B. Préparation à l'épreuve | les sujets nationaux 2026, question par question : une leçon v3 l'enseigne-t-elle ? compté en points | le barème officiel | 90 % des points du premier semestre |
| C. Compréhension | leçons ordinaires tirées au sort et une vitrine, notées sur les recommandations fondées sur des preuves (IES) ; un robot qui clique sans réfléchir | recommandations de l'IES ; Brilliant, Khan Academy | le robot ne finit pas une leçon sans aide ; chaque recommandation présente |
| D. Première visite | un regard neuf joue un élève faible, au téléphone, sans consigne | l'élève qui ouvre un site concurrent sur le même chapitre | premier geste utile en moins de 30 s ; rien de bloquant |
| E. Design | captures au téléphone et à l'ordinateur, jugées à l'aveugle de nos intentions | Brilliant, Khan Academy, sites marocains | aucune page principale en dessous du niveau des sites marocains |
| F. Technique | vitesse (Lighthouse, téléphone moyen), accessibilité (axe, WCAG 2.2 AA), en-têtes de sécurité, pages en erreur | mêmes mesures sur les autres sites ; seuils Core Web Vitals | LCP < 2,5 s, CLS < 0,1 ; aucune faute grave d'accessibilité |
| G. Marché | ce que les élèves marocains utilisent déjà, à quel prix, avec quoi | AlloSchool et les autres, YouTube, cours particuliers | dire en une phrase ce que nous faisons et qu'ils ne font pas |
| H. Ouverture | contact, mentions, partage, référencement, vrai téléphone, vrais élèves | ce qu'exige la loi française et un lancement propre | la liste de ce qui bloque |
| I. Notre méthode | défauts trouvés après fusion, durée des contrôles, rythme, coût par leçon | l'audit du 22 décembre | les trois changements qui rapportent le plus |

**Ce que cet audit ne pourra pas dire.** Aucun élève n'a encore essayé : rien ici ne prouve que l'on apprend mieux. Les relecteurs
sont des modèles, pas des enseignants marocains ; les mesures viennent de simulateurs, pas d'un vrai téléphone.

## 2. Les résultats

Chaque constat ci-dessous a été vérifié par la séance principale (code, écran ou source), sauf mention contraire.

| Domaine | Seuil | Mesure | Verdict |
|---|---|---|---|
| A Exactitude | 0 clé fausse | 0 sur 153 questions tirées au sort (borne haute à 95 % : environ 2 %) | tenu |
| B Préparation, premier semestre | 90 % des points enseignés | maths SExp 88, maths SM 70, PC·PC 94, PC·SM 66, SVT·SVT 81, SVT·PC 88 ; le reste est « en partie », rien d'absent | tenu en PC·PC seulement |
| C Compréhension, robot | ne finit pas une leçon | finit les six leçons essayées en 9 à 26 s | raté |
| D Première visite | rien de bloquant | leçon atteinte en trois à cinq gestes ; corrigés d'épreuve sans résultat | raté |
| E Design | pas sous les sites marocains | au-dessus d'AlloSchool et de 9rayti en clarté de lecture ; sous Brilliant en envie et en promesse d'accueil | tenu |
| F Vitesse | LCP sous 2,5 s | pages du site 0,9 à 1,1 s (révision 3,4 s) ; leçons 3,9 à 4,6 s | raté pour les leçons |
| F Accessibilité | aucune faute grave | nom du logo partout ; petites cibles de la barre des parties ; contraste de la page 404 | raté, trois corrections courtes |
| F Dépendances | (seuil non fixé d'avance) | mises à jour de sécurité à faire avant l'ouverture | à corriger |

### B. Six épreuves de la session normale 2026, sur l'année (points sur 20)

| Épreuve | Enseigné | En partie | Ancien cours seulement | Absent |
|---|---|---|---|---|
| Maths SExp | 18 | 2 | 0 | 0 |
| Maths SM | 7,25 | 5,5 | 7,25 | 0 |
| Physique-chimie PC | 14 | 2 | 4 | 0 |
| Physique-chimie SM | 11,75 | 5,75 | 2,25 | 0,25 |
| SVT, filière SVT | 10 | 2 | 6,75 | 1,25 |
| SVT, filière PC | 13,75 | 1,25 | 2,75 | 2,25 |

« Enseigné » ne veut pas dire « réussi » : c'est le classement d'un seul lecteur, sur une seule session, avec des copies de sites relais. La SVT est flattée : des leçons servent des questions de ces mêmes sujets. Les manques les plus chers : géologie, immunologie, structures algébriques, chute verticale, arithmétique, électrolyse. 62 % des points demandent de rédiger, démontrer ou tracer ; trois leçons sur 56 font écrire une réponse complète suivie d'un barème.

### C. Sept leçons lues de bout en bout (six tirées au sort et le muscle)

Un seul lecteur, sans élève ; environ la moitié des captures ouvertes. Notes sur 4.

| | plans-spheres | complexes-4 | lumiere | energie-ressort | eaux | cycles | muscle |
|---|---|---|---|---|---|---|---|
| Figures et mots | 3 | 3 | 3 | 4 | 3 | 4 | 4 |
| Quiz avant et après | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| Expliquer en profondeur | 2 | 2 | 2 | 2 | 3 | 3 | 3 |
| Élève faible jamais perdu | 3 | 1 | 2 | 3 | 3 | 3 | 3 |
| Sait rédiger au bac | 1 | 1 | 1 | 1 | 3 | 3 | 3 |

Elles font comprendre ; en maths et en physique, elles ne font pas encore produire : dans ces quatre leçons, aucun nombre à saisir
(les exercices en demandent, sauf `complexes-4`, selon le lecteur). L'écart de la vitrine tient aux gestes, pas à la préparation du bac.
Contre l'audit du 24 décembre : l'énigme, la reprise, le hors ligne et les gestes sont là ; le clic au hasard et le manque
d'écriture restent.

### I. Notre méthode

- Commits par jour : 126, 57, 34, 20 du 22 au 25 décembre. Une pousse attend 30 à 60 minutes de contrôles.
- Nos contrôles regardent les leçons de près et les autres pages de loin : le corrigé sans résultat est passé à travers tous.
- Les trois changements qui rapportent le plus : un contrôle qui lit la page servie d'une épreuve et exige que les étapes écrites y
  soient ; `npm audit` dans la CI ; une première visite jouée par un regard neuf avant chaque ouverture, sur le site entier.

### Les défauts, dans l'ordre

1. **Les corrigés d'épreuves cachent le calcul et le résultat.** `web/src/app/examens/[id]/page.tsx` transmet `reasoning` sans `steps`. 1 132 des 1 472 questions de maths et de physique-chimie (39 épreuves) ont des étapes écrites qui ne s'affichent jamais. La SVT n'est pas touchée. Les mêmes corrigés portent 1 733 renvois à un « chapitre n » que l'élève ne peut pas trouver.
2. **« Se connecter » est encore proposé** dans l'en-tête, alors que les comptes sont reportés et que la page Confidentialité dit
   qu'il n'y en a pas. À retirer jusqu'à la décision sur les comptes.
3. **Les dépendances sont à mettre à jour**, Next.js d'abord ; `npm audit` n'est pas dans la CI.
4. **La fin de leçon ne dépend pas du résultat.** Avec 3 sur 18, le site dit « Leçon finie », propose la suivante et « Rien à revoir aujourd'hui », pendant que « Où j'en suis » dit le contraire.
5. **Une leçon commencée est oubliée** dès qu'on passe aux exercices ; l'accueil propose la leçon suivante.
6. **Les épreuves manquent** : physique-chimie SM et SVT (aucune), session 2026 en maths et en physique-chimie, maths PC et SVT après 2024.
7. **L'accueil ne dit pas ce qu'est le site** : une énigme, sans « leçons, exercices, sujets corrigés », ni « gratuit, sans compte ».
8. **Les leçons s'affichent en 4 s** sur un téléphone simulé.
9. **Des écrans précis** : oscillogramme des ondes progressives (étape 24) aux signaux couverts par les lettres ; texte interne (« v/d, d·v… ») montré dans « Où j'en suis » ; panneau de figure vide (`limites:bac`, `plans-spheres:rappel`, `lois-de-newton:q4`) ; figures d'épreuve coupées à droite.
10. **`lumiere`, étapes 25 et 26** : la rédaction corrige cinq questions dont l'énoncé n'est pas montré, et la courbe à lire n'a pas de
    graduations.
11. **Les leçons ordinaires font reconnaître, pas écrire** : une réponse rédigée puis notée par leçon, un nombre à saisir quand le
    sujet dit « calculer ».
12. **Des phrases de science à reprendre** : `expression-genetique` (Ingram et la lecture « nucléotide par nucléotide »), `mitose-adn:condensation`, `suites:depart-mono`.

### G. Le marché

- [Kresco](https://kresco.ma/cours/physique-chimie-2bac-sp-svt/radioactivite-et-decroissance-nucleaire) montre une simulation de 200 noyaux avec un défi avant de voir, des vidéos, la fréquence de chaque question au national ; [850 à 2 800 DH](https://kresco.ma/tarifs/2bac-sp) jusqu'au bac.
- [Moraja3ati](https://moraja3ati.ma/) annonce 238 chapitres interactifs gratuits, avec compte ; SVT « bientôt ». [MonBac](https://monbac.ma/) annonce 334 sujets et 208 corrigés détaillés.
- « Interactif », « gratuit » et « prédire avant de voir » ne nous distinguent donc pas. Ce qui nous distingue parmi les services ouverts : des leçons entières en maths, physique-chimie et SVT, sans compte et sans payer. Deux services n'ont pas pu être ouverts.
- Calendrier ([décision ministérielle, copie](https://tawjih.pro/api/documents/file/tawjih.pro-decision-047-26-organisation-annee-scolaire-2026-2027.pdf), lue) : derniers contrôles du premier semestre du 4 au 9 janvier, national du 1er au 3 juin 2027.

### Ce qui n'a pas pu être vérifié

Aucun élève, aucun enseignant, aucun vrai téléphone. L'abandon et l'usage réels, faute de visiteurs.
