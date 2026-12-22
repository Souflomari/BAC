# État du projet

> **Une page, réécrite à chaque changement d'état** (règle 18). Dernière réécriture : 22 décembre 2026.
> L'ancien journal (novembre et décembre, leçon par leçon) se lit avec `git show ab39db91:docs/ETAT.md`.

## En une phrase

39 leçons au format v3 sont écrites et relues sur la branche de travail ; 3 sont liées depuis le site ; aucune n'a été
vue par un élève ; `main` (la production) n'a rien reçu depuis juin.

## Ce qui existe

- **L'application** (`web/`) : 62 notions à l'ancien format, 39 épreuves réelles en mode examen, un modèle apprenant qui
  reste sur l'appareil. Branche `claude/vibrant-fermi-v1lxj5` (PR 2 en brouillon, ne pas toucher) ; aperçu :
  https://bac-pink.vercel.app.
- **Les leçons v3** (`/pilote/<nom>`, chacune avec ses exercices générés) :
  - maths, 14 : logarithme, ln-fonction, exponentielle, suites, limites, tvi, derivation, reciproque, primitives,
    equations-differentielles, complexes, complexes-2, complexes-3, complexes-4 (SM) ;
  - physique-chimie, 16 : ondes-progressives, ondes-periodiques, lumiere, radioactivite, noyaux, dipole-rc, dipole-rl,
    rlc-libre, rlc-force, modulation, lois-de-newton, cinetique, transformations-non-totales, acides-bases, dosage,
    evolution-spontanee ;
  - SVT, 9 : respiration-fermentation, muscle, expression-genetique, mitose-adn, genie-genetique, meiose, transmission,
    genetique-humaine, genetique-populations.
  - En PR, pas encore entrées : integration-parties (88), biometrie (89), mouvement-plan (90). À écrire :
    particule-chargee (SM). Le second semestre reste en grande partie à l'ancien format.
- **Le cap** : lancement sur le premier semestre ([ADR 0047](decisions/0047-lancement-decembre-premier-semestre.md),
  [carte](refonte/10-premier-semestre.md)), sans compte d'abord ([ADR 0046](decisions/0046-format-v3-valide-et-lancement-sans-compte-d-abord.md)).
  La date visée, fin décembre, ne tient pas sans les gestes du propriétaire ci-dessous.
- **La CI** : `ci.yml` à chaque poussée (leçons en trois lots), `scenes.yml` si une scène change, `hebdo.yml` le lundi.

## En cours

L'[audit du 22 décembre](audits/2026-12-22-audit-methode.md) fixe l'ordre, et l'[ADR 0053](decisions/0053-critere-d-arret-et-seances-courtes.md)
dit quand une leçon est finie.

1. **Entrer** les PR 76 (finitions ; elle permet de fermer 67 à 75), 88, 89, 90.
2. **Corriger** d'après les 30 rapports de Neon (PR 91 à 120), premier semestre d'abord, avec les ruses d'exercices
   signalées par `pilotes-exercices-ruses` dans les mêmes leçons.
3. **Lier** au site les leçons finies : `web/src/app/matieres/[subject]/page.tsx` n'en connaît qu'une par matière.
4. **Écrire** particule-chargee.

Restes connus : défaut d'énoncé d'ondes-progressives / `ondes-deux-trajets` (rapport 56) ; compteur « ADN : 2q » coupé à
390 px (mitose-adn) ; gabarits en double entre `ln-fonction.js` et `logarithme.js` ; deux sujets de 2026 en génétique des
populations sans second lecteur.

## Production

La fusion de la PR 2 serait un déploiement **et** apporterait les migrations 048 à 051, que la production n'a jamais
reçues. Avant : séance supervisée de synchronisation (règle 7, `docs/pipeline/production-sync-session.md`),
`scripts/branch-test.ps1` vert contre staging, décision du propriétaire.

## Décisions attendues du propriétaire

**Ce qui bloque le lancement**
1. La date de la séance de production.
2. Les pages légales et une adresse de contact (rien n'existe dans `web/src/app`).
3. Cinq élèves sur l'aperçu, un vrai téléphone, un enseignant (sept points de la carte du premier semestre sans source).
4. Les matières annoncées : sciences de l'ingénieur (vide), anglais (absent), philosophie (en français, épreuve en
   arabe). Défaut : n'annoncer que maths, physique-chimie et SVT.

**Dans les leçons** (défaut : laisser tel quel)
5. cinetique : un bécher de diiode dessiné rose, un texte qui dit « bleu ». 6. ondes-progressives : énoncé du bac replié
à partir de 900 px. 7. respiration-fermentation : RH₂ au-dessus du cycle de Krebs. 8. genetique-populations : cinq points
de sa PR. 9. biometrie : sujet SM-A 2026 normale non transcrit (rapport 58).

**Plus anciennes**
10. Les questions de [la bible](bible/QUESTIONS.md). 11. Médias générés : jamais à la place d'un manipulable (défaut).
12. Vidéos Manim : on garde les 3, on n'en produit plus (défaut). 13. `correct_feedback`, 1 629 rétroactions jamais
affichées : les afficher dans le format v3 ou arrêter d'en écrire.
