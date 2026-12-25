import { entete } from "./entete.mjs";
const duo = (...ids) => ids.flatMap((id) => [`svt-svt ${id}`, `svt-pc ${id}`]);
const MYO = duo("1.2.1"), STR = duo("1.2.2", "1.2.4"), MEC = duo("1.2.4", "1.2.9"), RAI3 = duo("1.2.3"), RAI = duo("1.2.3", "1.2.4");
const PHE = duo("1.2.5", "1.2.6"), VOI = duo("1.2.5", "1.2.7", "1.2.8"), FIB = duo("1.2.8");
export default {
  nom: "MUSCLE", matiere: "svt", entete: entete("muscle", 7, false),
  nouvelles: [],
  caps: { MYO, STR, MEC, RAI3, PHE, VOI, FIB },
  // les paris (poing, rigidite, bande-constante, stock-atp, lundsgaard, trente-secondes, rouge-pale) ne sont jamais notés : aucune étiquette
  q: {
    "v-savoir": ["", "-", "-", "-"],
    "secousse": ["MYO", "-", "mu.latence-contraction", "-"],
    "tetanos": ["MYO", "-", "mu.fusion-fatigue", "mu.frequence-intensite"],
    "fibre": ["STR", "-", "mu.cellules-multiples", "mu.fibre-filament"],
    "bande-sombre": ["STR", "-", "mu.claire-sombre-inversees", "mu.zoneh-bande-sombre"],
    "glisser": ["STR", "-", "mu.une-seule-sorte", "mu.ressorts"],
    "mesure-h": ["STR", "-", "mu.deltal-moitie", "mu.deltal-double"],
    "calcium": ["MEC", "-", "mu.ca-lien", "mu.atp-ca-confondus"],
    "pivot": ["MEC", "-", "mu.pivot-sens", "mu.myosine-mobile"],
    "sans-hydrolyse": ["MEC", "-", "mu.fixation-hydrolyse", "mu.hydrolyse-inutile"],
    "retour-rigidite": ["MEC", "-", "mu.atp-accrochage", "mu.ressorts"],
    "relachement": ["MEC", "-", "mu.relachement-passif", "mu.ressorts"],
    "poing-retour": ["MEC", "-", "mu.atp-accrochage", "mu.hydrolyse-inutile"],
    "rappel": ["STR", "-", "mu.ressorts", "mu.claire-sombre-inversees"],
    "chaleur": ["PHE", "-", "mu.chaleur-frottement", "mu.chaleur-sang"],
    "consommation": ["PHE", "-", "mu.consommation-stockage", "mu.matiere-energie"],
    "protocole": ["RAI3", "-", "mu.observer-eprouver", "mu.eprouver-sans-mesurer"],
    "phosphocreatine": ["VOI", "-", "mu.pcr-carburant", "mu.pcr-myoglobine"],
    "rappel-e1": ["VOI", "-", "mu.rendement-vitesse", "mu.voies-inversees"],
    "type-effort": ["VOI", "-", "mu.pcr-oubliee", "mu.rendement-vitesse"],
    "recuperation": ["VOI", "-", "mu.respiration-refroidit", "mu.o2-mouvement"],
    "fibres-tableau": ["FIB", "-", "mu.ldh-respiration", "mu.plus-vitesse"],
    "type-ii": ["FIB", "-", "mu.type2-faible", "mu.vitesse-voie"],
    "bac-q1": ["RAI3", "-", "mu.hydrolyse-inutile", "mu.document-moitie"],
    "bac2-q1": ["FIB", "-", "mu.ldh-respiration", "mu.plus-vitesse"],
    "bac2-q2": ["FIB", "-", "mu.types-inverses", "mu.type2-faible"],
    "bac-p1": ["MEC", "-", "mu.ca-energie", "mu.pcr-carburant"],
  },
  g: {
    "myogramme": { "latence et contraction confondues": "mu.latence-contraction", "secousse et tétanos confondus": "mu.secousse-tetanos", "tétanos imparfait et parfait confondus": "mu.imparfait-parfait" },
    "sarcomere-mesure": { "bandes claire et sombre inversées": "mu.claire-sombre-inversees", "raccourcissement des filaments (ressorts)": "mu.ressorts", "mesure multipliée au lieu d’être divisée par l’échelle": "mu.echelle-multipliee", "mesure de l’image prise pour la grandeur réelle": "mu.image-grandeur-reelle", "2 ΔL pour la zone H": "mu.deltal-double", "ΔL / 2 pour la zone H": "mu.deltal-moitie" },
    "conditions-contraction": { "fixation et hydrolyse de l’ATP confondues": "mu.fixation-hydrolyse", "Ca²⁺ pris pour une source d’énergie": "mu.ca-energie", "une condition oubliée": "mu.condition-oubliee", "expliquer au lieu de décrire": "mu.expliquer-decrire", "témoin qui change deux facteurs": "mu.temoin-deux-facteurs", "un milieu sur trois décrit": "mu.document-moitie" },
    "cycle-mecanisme": { "fixation et hydrolyse de l’ATP confondues": "mu.fixation-hydrolyse", "Ca²⁺ pris pour une source d’énergie": "mu.ca-energie", "pivot et accrochage confondus": "mu.pivot-accrochage", "troponine et tropomyosine inversées": "mu.troponine-tropomyosine", "définition de la secousse prise pour celle du tétanos": "mu.secousse-tetanos-definitions", "fibre et myofibrille confondues": "mu.fibre-myofibrille", "tétanos imparfait et parfait confondus": "mu.imparfait-parfait", "secousse et myofibrille confondues": "mu.sarcomere-myofibrille", "sarcomère et myofibrille confondus": "mu.sarcomere-myofibrille", "ressorts : filaments raccourcis": "mu.ressorts", "étapes dans le désordre": "-", "actine et troponine confondues": "mu.molecules-confondues", "actine et tête de myosine confondues": "mu.molecules-confondues", "actine et tropomyosine confondues": "mu.molecules-confondues", "troponine et tête de myosine confondues": "mu.molecules-confondues", "tête et molécule de myosine confondues": "mu.molecules-confondues", "troponine et molécule de myosine confondues": "mu.molecules-confondues", "tropomyosine et tête de myosine confondues": "mu.molecules-confondues" },
    "voies-atp": { "ATP non refait pendant l’effort": "mu.atp-non-refait", "phosphocréatine oubliée": "mu.pcr-oubliee", "relais strict des voies": "mu.relais-strict", "phosphocréatine prise pour un carburant direct": "mu.pcr-carburant", "consommation de O₂ liée au mouvement seul": "mu.o2-mouvement", "respiration externe et respiration cellulaire confondues": "mu.respiration-externe", "observer au lieu d’éprouver": "mu.observer-eprouver", "poison pris pour une source d’énergie": "mu.poison-energie", "Ca²⁺ pris pour une source d’énergie": "mu.ca-energie" },
    "phenomenes": { "chaleur prise pour un frottement": "mu.chaleur-frottement", "chaleur apportée par le sang": "mu.chaleur-sang", "consommation prise pour un stockage": "mu.consommation-stockage", "consommation prise pour une construction": "mu.matiere-energie", "valeur de repos lue pour celle du travail": "mu.repos-travail" },
    "fibres-types": { "types I et II inversés": "mu.types-inverses", "vitesse prise pour la voie": "mu.vitesse-voie", "LDH lue comme la marque de la respiration": "mu.ldh-respiration", "pourcentage de I lu pour celui de II": "mu.pourcentage-i-ii", "conclusion sans « d’après ces données »": "mu.sans-d-apres" },
  },
};
