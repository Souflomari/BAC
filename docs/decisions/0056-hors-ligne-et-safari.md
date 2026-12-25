# ADR 0056 — Les pages déjà ouvertes marchent sans réseau, et le site est joué sur le moteur de Safari

Date : 2026-12-25. Les deux objectifs sont approuvés par le propriétaire le 25 décembre ; les choix ci-dessous sont ceux
de la séance.

## Décision

1. **Un service worker écrit à la main** (`web/src/lib/hors-ligne/service.js`, servi à `/sw.js`), sans dépendance.
   Une page gardée est un lot : son HTML et tous les fichiers qu'il réclame, de la même construction. Next nomme ces
   fichiers par leur contenu ; un vieux HTML ne peut donc recevoir que ses vieux fichiers. La fiche du lot s'écrit en
   dernier : une copie est entière ou n'existe pas.
2. **Avec du réseau, la page vient du réseau.** La copie sert quand il manque, rend une erreur passagère (5xx, quota,
   pare-feu), ou n'a pas rendu la page en huit secondes. Dans ce dernier cas l'élève voit la version d'avant, entière, et la réponse arrivée trop tard devient la
   copie de la visite suivante. Un « cours écrit » dont le réseau coupe au milieu du HTML reste tronqué, comme avant :
   l'attendre en entier laisserait l'écran vide trop longtemps.
3. **Les données de navigation interne (RSC) ne sont jamais gardées.** Sans réseau, Next recharge la page entière, qui
   vient de sa copie. C'est plus lent d'un instant, et cela exclut le mélange de deux constructions.
4. **Rien d'avance.** Seule une page ouverte est gardée. La première leçon coûte environ 320 ko de plus, presque tout en
   polices que ses étapes demanderaient ; ensuite, une page revue coûte environ 20 ko. Une page atteinte par un lien
   interne voit son HTML demandé une fois (10 à 70 ko ; 150 à 480 ko pour un « cours écrit »). Avec l'économiseur de
   données, ces cours et les polices d'avance sont sautés.
5. **Au plus 30 pages et 40 Mo.** La page vue il y a le plus longtemps part la première, et aussi quand l'appareil est
   plein. Un cours écrit pèse 5 à 8 Mo une fois décompressé : 40 Mo en tiennent environ six, ou trente leçons. Les vidéos ne sont pas gardées.
6. **Le manifeste demande `minimal-ui`.** Sur Android, l'élève garde un bouton retour. Sur iPhone, `standalone` ouvrirait
   un stockage à part, où ses reprises auraient l'air perdues. Un iOS récent (26) peut l'ouvrir en application malgré tout : à vérifier
   sur un vrai téléphone.
7. **Safari est joué dans un travail de CI à part** (`.github/workflows/safari.yml`), en trois passes : le WebKit de
   Playwright, un iOS 15.0 simulé (fonctions et règles CSS plus récentes retirées), et un stockage refusé.

## Tout éteindre

`HORS_LIGNE = false` dans `web/src/lib/site.ts`, ou `NEXT_PUBLIC_HORS_LIGNE=0` dans Vercel, puis une mise en ligne. `/sw.js`
devient alors un script qui efface les copies et se retire, à la visite suivante de chaque appareil. Ne pas supprimer
`/sw.js` à la place : un appareil qui reçoit une 404 garde son ancien service. Les réponses de l'élève ne sont pas touchées.

## Preuve

`web/scripts/hors-ligne.mjs`, sur le vrai build, à travers un relais qui coupe le réseau : une leçon, ses exercices et une
épreuve rejoués sans réseau ; toutes les pages construites relues fichier par fichier ; deux constructions de suite sans
mélange, à chaque fois dérivées l'une de l'autre, et une fois avec deux vrais builds ; une mise en ligne reçue à moitié ; un réseau
muet, lent, goutte à goutte ou coupé au milieu ; un refus passager de l'hébergeur ; les bornes de place et l'appareil plein ; l'effacement ; le coût en données ; l'arrêt. `web/scripts/safari.mjs` pour Safari.

L'essai de l'arrêt s'est bloqué par moments sur Chromium : la page ouverte après l'arrêt ne répondait pas. Mesuré processeur
chargé : 6 fois sur 60 quand l'essai, piloté par Playwright, forçait en plus une relecture de `/sw.js` ; 0 sur 60 sans ce geste, et
0 sur 60 en le gardant mais sans Playwright. Aucun visiteur ne réunit les deux : l'essai ne force plus rien.

## Ce qu'on accepte

- Rien n'a été essayé sur un vrai iPhone ni sur un vrai Android. Un iOS simulé n'est pas un vieil iPhone.
- Le coût en données n'est pas mesuré pour Safari. Sur le WebKit d'essai, garder la première leçon a coûté 768 ko, contre 330 sur
  Chromium, soit presque tous ses fichiers redemandés. L'essai vérifie donc d'abord, sans le service, si le navigateur a un cache HTTP ; s'il n'en a pas, il le
  dit et ne juge pas le coût. L'appareil plein, lui, ne se joue que sur Chromium, seul à permettre d'imposer un quota.
- Safari peut effacer les copies d'un site non revu depuis sept jours.
- Le service n'agit pas en développement ni sur localhost, sauf pour son propre essai.

## Retractions and Corrections

Aucune.
