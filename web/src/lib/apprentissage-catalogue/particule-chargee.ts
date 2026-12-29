/**
 * Catalogue d'apprentissage de la leçon `particule-chargee` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/particule-chargee-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/particule-chargee.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-12-24). Aucun de ces fichiers n'est modifié.
 * Le contrôle `web/scripts/apprentissage-catalogue.mjs` vérifie que chaque `cle`, chaque option
 * (nombre, ordre, début du texte, option juste), chaque gabarit et chaque libellé d'erreur existe
 * encore : si la leçon change, ce catalogue échoue au lieu de dériver
 * en silence.
 *
 * Étiquettes : mêmes règles que `logarithme.ts`. Une option fausse reçoit un identifiant de
 * conception (registre dans `graphe-transversal.ts`) seulement quand son texte et son `fb` montrent
 * sans ambiguïté cette erreur de raisonnement ; « inattention » pour un compte, une lecture ou un
 * signe isolé ; « aucune » sinon (on préfère ne rien dire que d'attribuer une idée fausse au
 * hasard), et pour l'option juste. Les paris sans bonne réponse (`juste: null`) ne sont jamais notés.
 * Capacités : celles des gabarits de la leçon qui exercent le même geste ; les paris de découverte
 * (posés avant que la leçon enseigne la règle) n'en portent aucune.
 */
import type { CatalogueLecon } from "../apprentissage";

const E = ["pc-sm 1.4.2.13"];
const EM = ["pc-sm 1.4.2.13", "pc-sm 1.4.2.14"];
const L = ["pc-sm 1.4.2.15", "pc-pc 1.4.2.13"];
const B = ["pc-sm 1.4.2.16", "pc-pc 1.4.2.14"];
const LB = ["pc-sm 1.4.2.15", "pc-pc 1.4.2.13", "pc-sm 1.4.2.16", "pc-pc 1.4.2.14"];

export const PARTICULE_CHARGEE: CatalogueLecon = {
  lecon: "particule-chargee",
  matiere: "physique",
  signature:
    "couloirs-pari,poids,sav-test,thomson-pari,e-u-d,analogie,trajectoire-e,sortie,apres-plaques,deflexion,double-vitesse,immobile-pari,lorentz,sens-main,sens-electron,tourne-pari,tangente,champ-double,rayon,cercle,rappel,deux-ions,lire-trace,sortie-b,deflexion-b,ecran-b,retour,bac,bac-ed,bac-a,bac-b,bac-redige,sm16-a,sm16-b,sm16-c,sm21,q1,q2,q3,fin",
  questions: {
    "couloirs-pari": { capacites: [], juste: null, options: [{ t: "des deux couloirs", e: "aucune" }, { t: "d’un seul couloir", e: "aucune" }, { t: "d’aucun des deux", e: "aucune" }] },
    poids: { capacites: E, juste: 0, options: [{ t: "environ 1014 fois plus petit", e: "aucune" }, { t: "environ 1014 fois plus grand", e: "inattention" }, { t: "du même ordre de grandeur", e: "pch.poids-important" }] },
    "sav-test": { capacites: B, juste: 0, options: [{ t: "9,0 m·s⁻²", e: "aucune" }, { t: "1,5 m·s⁻²", e: "pch.acceleration-normale" }, { t: "0 m·s⁻²", e: "pch.acceleration-normale" }] },
    "thomson-pari": { capacites: [], juste: null, options: [{ t: "vers la plaque +", e: "aucune" }, { t: "vers la plaque −", e: "aucune" }, { t: "vers la sortie, le long de v⃗0", e: "aucune" }] },
    "e-u-d": { capacites: E, juste: 0, options: [{ t: "5 000 V·m⁻¹", e: "aucune" }, { t: "8 V·m⁻¹", e: "pch.champ-u-fois-d" }, { t: "50 V·m⁻¹", e: "inattention" }] },
    analogie: { capacites: EM, juste: 0, options: [{ t: "dvx/dt = 0 ; dvy/dt = |q|·E/m", e: "aucune" }, { t: "dvx/dt = |q|·E/m ; dvy/dt = 0", e: "pch.axes-permutes" }, { t: "dvx/dt = 0 ; dvy/dt = |q|·E", e: "pch.masse-oubliee" }] },
    "trajectoire-e": { capacites: EM, juste: 0, options: [{ t: "y = |q|·E·x²/(2·m·v0²)", e: "aucune" }, { t: "y = |q|·E·x²/(2·m·v0)", e: "mvp.equation-trajectoire" }, { t: "y = |q|·E·x²/(m·v0²)", e: "mvp.equation-trajectoire" }] },
    sortie: { capacites: EM, juste: 0, options: [{ t: "y(ℓ) d/2", e: "aucune" }, { t: "y(ℓ) d", e: "pch.condition-sortie" }, { t: "y(ℓ) < ℓ/2", e: "pch.condition-sortie" }] },
    "apres-plaques": { capacites: [], juste: null, options: [{ t: "va tout droit, dans la direction", e: "aucune" }, { t: "continue de se courber, sur la p", e: "aucune" }, { t: "reprend la direction d’entrée, à", e: "aucune" }] },
    deflexion: { capacites: EM, juste: 0, options: [{ t: "L·tan θ", e: "aucune" }, { t: "ℓ·tan θ", e: "pch.geometrie-deflexion" }, { t: "L/tan θ", e: "pch.geometrie-deflexion" }] },
    "double-vitesse": { capacites: EM, juste: 0, options: [{ t: "quatre fois plus grande", e: "aucune" }, { t: "deux fois plus grande", e: "pch.deflexion-vitesse" }, { t: "quatre fois plus petite", e: "pch.deflexion-vitesse" }] },
    "immobile-pari": { capacites: [], juste: null, options: [{ t: "reste immobile", e: "aucune" }, { t: "part en ligne droite", e: "aucune" }, { t: "se met à tourner", e: "aucune" }] },
    lorentz: { capacites: [], juste: null, options: [{ t: "perpendiculaire à v⃗ et à B⃗", e: "aucune" }, { t: "dans la direction de B⃗", e: "aucune" }, { t: "dans la direction de v⃗", e: "aucune" }] },
    "sens-main": { capacites: L, juste: 0, options: [{ t: "vers le haut", e: "aucune" }, { t: "vers le bas", e: "pch.main-retournee" }, { t: "vers l’arrière", e: "pch.force-le-long-b" }] },
    "sens-electron": { capacites: L, juste: 0, options: [{ t: "vers le bas", e: "aucune" }, { t: "vers le haut", e: "pch.signe-charge-oublie" }, { t: "vers la gauche", e: "pch.force-le-long-vitesse" }] },
    "tourne-pari": { capacites: [], juste: null, options: [{ t: "a tourné, elle aussi", e: "aucune" }, { t: "a gardé sa direction", e: "aucune" }, { t: "s’est annulée", e: "aucune" }] },
    tangente: { capacites: B, juste: 0, options: [{ t: "m·dv/dt = 0", e: "aucune" }, { t: "m·dv/dt = |q|·v·B", e: "pch.lorentz-accelere" }, { t: "m·v²/ρ = 0", e: "pch.acceleration-normale" }] },
    "champ-double": { capacites: [], juste: null, options: [{ t: "deux fois plus grand", e: "aucune" }, { t: "deux fois plus petit", e: "aucune" }, { t: "de même rayon", e: "aucune" }] },
    rayon: { capacites: B, juste: 0, options: [{ t: "m·v0/(|q|·B)", e: "aucune" }, { t: "|q|·B/(m·v0)", e: "pch.rayon-variations" }, { t: "m·v0²/(|q|·B)", e: "pch.vitesse-oubliee" }] },
    rappel: { capacites: L, juste: 0, options: [{ t: "de sens opposé, deux fois plus g", e: "aucune" }, { t: "de même sens, deux fois plus gra", e: "pch.signe-charge-oublie" }, { t: "de sens opposé, de même valeur", e: "pch.vitesse-oubliee" }] },
    "deux-ions": { capacites: B, juste: 0, options: [{ t: "le même", e: "aucune" }, { t: "le double", e: "pch.charge-ion" }, { t: "le quadruple", e: "pch.charge-ion" }] },
    "lire-trace": { capacites: LB, juste: 0, options: [{ t: "négative", e: "aucune" }, { t: "positive", e: "pch.signe-charge-oublie" }, { t: "nulle", e: "pch.charge-nulle-deviee" }] },
    "sortie-b": { capacites: [], juste: null, options: [{ t: "continue sur le cercle", e: "aucune" }, { t: "va tout droit, dévié", e: "aucune" }, { t: "reprend la direction d’entrée", e: "aucune" }] },
    "deflexion-b": { capacites: B, juste: 0, options: [{ t: "sin θ = ℓ/R", e: "aucune" }, { t: "cos θ = ℓ/R", e: "pch.geometrie-deflexion" }, { t: "sin θ = R/ℓ", e: "pch.geometrie-deflexion" }] },
    "ecran-b": { capacites: B, juste: 0, options: [{ t: "L·tan θ", e: "aucune" }, { t: "ℓ·tan θ", e: "pch.geometrie-deflexion" }, { t: "L/tan θ", e: "pch.geometrie-deflexion" }] },
    retour: { capacites: [], juste: null, options: [{ t: "l’électrique", e: "aucune" }, { t: "le magnétique", e: "aucune" }, { t: "les deux", e: "aucune" }] },
    bac: { capacites: LB, juste: 0, options: [{ t: "du côté où la trajectoire se cou", e: "aucune" }, { t: "du sens de B⃗, avec la main droi", e: "pch.sauter-la-tangente" }, { t: "du sens de V⃗, que la force suit", e: "pch.force-le-long-vitesse" }] },
    "bac-a": { capacites: B, juste: 0, options: [{ t: "mLi·V ²/ρ = e·V·B", e: "aucune" }, { t: "mLi·V/ρ = e·V·B", e: "pch.acceleration-normale" }, { t: "mLi·V ²/ρ = e·B", e: "pch.vitesse-oubliee" }] },
    "bac-b": { capacites: B, juste: 0, options: [{ t: "mX/(2·mLi)", e: "aucune" }, { t: "mX/mLi", e: "pch.charge-ion" }, { t: "2·mX/mLi", e: "pch.charge-ion" }] },
    "sm16-a": { capacites: EM, juste: 0, options: [{ t: "O′M = D·tan θ", e: "aucune" }, { t: "O′M = d·tan θ", e: "pch.geometrie-deflexion" }, { t: "O′M = yS", e: "pch.direction-reprise" }] },
    "sm16-b": { capacites: L, juste: 0, options: [{ t: "vers l’arrière de la figure", e: "aucune" }, { t: "vers l’avant de la figure", e: "pch.signe-charge-oublie" }, { t: "vers le bas de la figure", e: "pch.force-le-long-b" }] },
    "sm16-c": { capacites: EM, juste: 0, options: [{ t: "U·O′M/(D·d·ℓ·B ²)", e: "aucune" }, { t: "U·O′M/(D·d·ℓ·B)", e: "pch.deflexion-vitesse" }, { t: "U·ℓ³·O′M/(D·d·B ²)", e: "pch.champ-u-fois-d" }] },
    sm21: { capacites: EM, juste: 0, options: [{ t: "mp·d·V0²·sin 2α/(e·L)", e: "aucune" }, { t: "mp·d·V0²·sin 2α/(2·e·L)", e: "mvp.equation-trajectoire" }, { t: "2·mp·d·V0²·sin α/(e·L)", e: "mvp.v0-non-projetee" }] },
    q1: { capacites: L, juste: 0, options: [{ t: "le signe de q : F⃗ est opposée à", e: "aucune" }, { t: "la direction : F⃗ a le sens de B", e: "pch.force-le-long-b" }, { t: "aucune : F⃗ a toujours le sens d", e: "pch.signe-charge-oublie" }] },
    q2: { capacites: B, juste: 0, options: [{ t: "la preuve que la valeur de V est", e: "aucune" }, { t: "la valeur de R, calculée avec le", e: "pch.sauter-la-tangente" }, { t: "rien : R donne la nature du mouv", e: "pch.sauter-la-tangente" }] },
    q3: { capacites: EM, juste: 0, options: [{ t: "la limite : la plaque est à la m", e: "aucune" }, { t: "la limite : il faut comparer y(ℓ", e: "pch.condition-sortie" }, { t: "aucune : y(ℓ) est bien plus peti", e: "pch.condition-sortie" }] },
  },
  gabarits: {
    "pc-champ-e": {
      capacites: ["pc-sm 1.4.2.13"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "E = U·d": "pch.champ-u-fois-d",
        "cm non convertis": "inattention",
        "charge positive vers la plaque +": "pch.sens-force-electrique",
        "force le long de la vitesse": "pch.force-le-long-vitesse",
        "d oublié dans la force": "aucune",
        "poids jugé important": "pch.poids-important",
        "charge 2e prise pour e": "pch.charge-ion",
        "charge négative vers la plaque −": "pch.sens-force-electrique",
      },
    },
    "pc-horaires-e": {
      capacites: ["pc-sm 1.4.2.14", "pc-sm 1.4.2.13"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "force constante, vitesse constante": "lois.vitesse-liee-force",
        "cercle dans E⃗": "pch.cercle-dans-e",
        "masse oubliée": "pch.masse-oubliee",
        "½ oublié dans v²": "mvp.erreur-cinematique",
        "V₀ non projetée": "mvp.v0-non-projetee",
        "½ perdu dans U₀": "mvp.equation-trajectoire",
        "montée en ligne droite": "aucune",
        "axes permutés": "pch.axes-permutes",
        "signe de la coordonnée de a⃗": "pch.sens-force-electrique",
        "carré perdu": "mvp.equation-trajectoire",
        "½ oublié": "mvp.equation-trajectoire",
      },
    },
    "pc-lorentz": {
      capacites: ["pc-sm 1.4.2.15", "pc-pc 1.4.2.13"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "F⃗ le long de v⃗": "pch.force-le-long-vitesse",
        "main retournée": "pch.main-retournee",
        "v oublié dans F": "pch.vitesse-oubliee",
        "charge 2e prise pour e": "pch.charge-ion",
        "F⃗ le long de B⃗": "pch.force-le-long-b",
        "charge nulle déviée": "pch.charge-nulle-deviee",
        "signe de q oublié": "pch.signe-charge-oublie",
        "B⃗ agit sur une charge au repos": "pch.b-charge-repos",
      },
    },
    "pc-rayon": {
      capacites: ["pc-sm 1.4.2.16", "pc-pc 1.4.2.14"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "trajectoire parabolique dans B⃗": "pch.parabole-dans-b",
        "la force de Lorentz accélère": "pch.lorentz-accelere",
        "diamètre pris pour rayon": "inattention",
        "mètres au lieu de centimètres": "inattention",
        "v₀ non simplifiée": "pch.vitesse-oubliee",
        "vitesse plus grande, cercle plus petit": "pch.rayon-variations",
        "le rayon ne dépend pas de v₀": "pch.rayon-variations",
        "charge 2e prise pour e": "pch.charge-ion",
        "le rayon ne dépend pas de B": "pch.rayon-variations",
        "champ plus grand, cercle plus grand": "pch.rayon-variations",
      },
    },
    "pc-ecran": {
      capacites: ["pc-sm 1.4.2.14", "pc-sm 1.4.2.13"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "½ oublié": "mvp.equation-trajectoire",
        "comparer à la longueur des plaques": "pch.condition-sortie",
        "comparer à d au lieu de d/2": "pch.condition-sortie",
        "la vitesse reprend sa direction": "pch.direction-reprise",
        "la parabole continue": "pch.cercle-hors-champ",
        "ℓ pris pour L": "pch.geometrie-deflexion",
        "déviation arrêtée à la sortie": "pch.direction-reprise",
        "sens de variation inversé": "pch.deflexion-vitesse",
        "V₀ non élevée au carré": "pch.deflexion-vitesse",
        "comparer à d dans V₀ minimale": "pch.condition-sortie",
        "carré pris pour U": "aucune",
      },
    },
    "pc-ions": {
      capacites: ["pc-sm 1.4.2.16", "pc-sm 1.4.2.15", "pc-pc 1.4.2.14", "pc-pc 1.4.2.13"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "F⃗ le long de B⃗": "pch.force-le-long-b",
        "main retournée": "pch.main-retournee",
        "diamètre pris pour rayon": "inattention",
        "rapport inversé": "inattention",
        "charge 2e oubliée": "pch.charge-ion",
        "masse mal déduite du rapport": "aucune",
        "R en mètres": "inattention",
        "la force de Lorentz freine": "pch.lorentz-accelere",
        "la force de Lorentz accélère": "pch.lorentz-accelere",
        "cos au lieu de sin": "pch.geometrie-deflexion",
        "ℓ pris pour L": "pch.geometrie-deflexion",
      },
    },
    "pc-trace": {
      capacites: ["pc-sm 1.4.2.16", "pc-sm 1.4.2.15", "pc-pc 1.4.2.14", "pc-pc 1.4.2.13"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "la force de Lorentz freine": "pch.lorentz-accelere",
        "la force de Lorentz accélère": "pch.lorentz-accelere",
        "signe de q oublié": "pch.signe-charge-oublie",
        "charge nulle déviée": "pch.charge-nulle-deviee",
        "diamètre pris pour rayon": "inattention",
        "carreau pris pour 1 cm": "inattention",
        "rapport q/m donné": "inattention",
        "cm non convertis": "inattention",
      },
    },
  },
};
