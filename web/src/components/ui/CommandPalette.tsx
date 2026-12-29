"use client";

/**
 * CommandPalette — ⌘K, l'accès direct à tout (refonte Studio, R2).
 *
 * Audit Fable §3.8 : « ~60 notions, quatre matières, zéro champ de
 * recherche ». La palette est la réponse SOTA au catalogue : taper trois
 * lettres bat n'importe quelle liste organisée. Elle ne REMPLACE pas le
 * panneau Notions (qui montre la structure du programme) — elle
 * court-circuite pour qui sait déjà ce qu'il cherche.
 *
 * cmdk : la seule bibliothèque ajoutée pour ça (prévue et budgétée au plan
 * REFONTE-STUDIO §R2). Accessible par construction (combobox ARIA,
 * navigation aux flèches) ; le filtre est le nôtre (`lib/recherche`).
 *
 * Cœur calme : elle s'ouvre à la demande (⌘K / Ctrl+K / le bouton du
 * header), jamais seule ; Échap ferme ; aucun état n'est fabriqué.
 */

import { PILOTES_PROPOSES } from "@/lib/pilotes";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// R4 : le router de next-view-transitions — la navigation depuis la palette
// fond comme celle des liens, même crossfade, même dégradation (Firefox).
import { useTransitionRouter } from "next-view-transitions";
import { Command } from "cmdk";
import { subjectLabel, subjectLabelCourt, notionHref, subjectHref } from "@/lib/subjects";
import { chapterInFiliere, getFiliere, isNotionInFiliere, sortByProgramme, SUBJECTS } from "@/lib/curriculum";
import { corrige, filtreNet, motsDe, normalise } from "@/lib/recherche";
import { useFiliere } from "@/lib/useFiliere";
import { frenchTypography } from "@/lib/frenchTypography";
import { Icon } from "./Icon";

export interface NotionPourPalette {
  subject: string;
  slug: string;
  title: string;
  readingMinutes?: number;
}

export interface EpreuvePourPalette {
  id: string;
  titre: string;
  /** "SM" | "SPC" | "SExp" | "SVT" | "SVT-SM-A" — affiché à droite. */
  filiere: string;
  filiereLabel: string;
  year: number;
  session: string;
}

const ORDRE_MATIERES = ["maths", "pc", "svt", "philo", "si"];

/**
 * Ce que l'élève TAPE pour une matière (HANDOFF §11.34) : « maths » et « svt »
 * donnaient « Rien ne correspond », parce que les values ne portaient que le
 * nom long (« Mathématiques », « Sciences de la Vie et de la Terre »).
 */
const ALIAS_MATIERE: Record<string, string> = {
  maths: "maths math mathematiques",
  pc: "physique chimie pc sciences physiques",
  svt: "svt biologie geologie bio sciences de la vie et de la terre",
  philo: "philo philosophie",
  si: "si sciences de l'ingenieur",
};
const motsMatiere = (id: string) => `${subjectLabel(id)} ${subjectLabelCourt(id)} ${ALIAS_MATIERE[id] ?? ""}`;

/** Les mots qu'un élève tape et que le titre de la leçon ne contient pas. */
const MOTS_LECON: Record<string, string> = {
  tvi: "TVI dichotomie",
  limites: "continuité asymptote",
  suites: "raisonnement par récurrence arithmétique géométrique",
  derivation: "dérivée tangente extremum",
  reciproque: "TAF accroissements finis racine",
  "ln-fonction": "logarithme",
  primitives: "aire",
  "integration-parties": "IPP volume",
  complexes: "nombres complexes module",
  "complexes-2": "nombres complexes argument rotation homothétie",
  "complexes-3": "nombres complexes Moivre",
  "complexes-4": "nombres complexes",
  "structures-groupes": "structures algébriques loi de composition interne associative commutative élément neutre symétrique groupe commutatif sous-groupe homomorphisme isomorphisme partie stable matrices",
  "structures-corps": "structures algébriques anneau unitaire commutatif intègre diviseur de zéro corps commutatif distributivité espace vectoriel sous-espace combinaison linéaire famille libre génératrice base composantes matrices modulo",
  noyaux: "nucléaire fission fusion",
  radioactivite: "nucléaire demi-vie carbone 14",
  "dipole-rc": "condensateur",
  "dipole-rl": "bobine",
  "rlc-libre": "RLC circuit",
  "rlc-force": "RLC résonance",
  "mouvement-plan": "chute libre parabole",
  "chute-verticale": "chute libre frottement fluide vitesse limite temps caractéristique méthode d’Euler Archimède bille parachute",
  "oscillateur-elastique": "ressort pendule élastique raideur période propre amortissement résonance mécanique",
  "ressort-incline": "ressort vertical incliné pente plan incliné allongement à l’équilibre pendule élastique vertical saut à l’élastique énergie potentielle de pesanteur état de référence",
  "energie-ressort": "ressort énergie potentielle élastique mécanique cinétique travail force de rappel conservation frottement diagramme",
  rotation: "poulie treuil cylindre moment d’inertie moment d’une force couple abscisse angulaire vitesse angulaire accélération angulaire RFD tension tours",
  esterification: "ester alcool acide carboxylique hydrolyse catalyseur rendement équilibre K nomenclature anhydride",
  "controle-evolution": "anhydride d’acide saponification hydrolyse basique savon corps gras triglycéride catalyse catalyseur sélectif chauffage à reflux distillation fractionnée cristallisation filtration sous vide aspirine rendement hydrophile hydrophobe",
  satellites: "satellite planète orbite gravitation attraction universelle Kepler ellipse foyer période de révolution géostationnaire référentiel géocentrique héliocentrique centripète Jupiter Mars station spatiale altitude",
  atome: "photon Planck niveaux d’énergie électronvolt spectre de raies raie hydrogène néon transition absorption émission quantifiée Coulomb force électrostatique",
  pendules: "pendule de torsion pendule pesant pendule simple synchrone constante de torsion couple de rappel ressort spiral isochronisme petites oscillations",
  piles: "pile Daniell zinc cuivre pont salin électrode anode cathode borne f.é.m. force électromotrice faraday quantité d’électricité ampèremètre COM demi-équation schéma conventionnel oxydation réduction",
  "integrales-sm": "intégrale borne variable F(x) dérivée d’une intégrale aire fonction changement de variable arctan limite primitive",
  "energie-pendules": "énergie potentielle de torsion pendule pesant simple mécanique cinétique travail du couple de torsion conservation diagramme osciller tourner barre lancée",
  electrolyse: "électrolyse transformation forcée anode cathode faraday masse déposée volume de gaz purification du cuivre recharge accumulateur galvanoplastie chromage argenture",
  "integrales-sm-2": "somme de Riemann limite d’une somme sigma suite d’intégrales gendarmes encadrement valeur approchée volume axe des ordonnées solide de révolution",
  "particule-chargee": "Lorentz électron Thomson déflexion plaques",
  cinetique: "vitesse de réaction avancement",
  conductivite: "conductimétrie conductance conductimètre conductivité molaire ionique sigma lambda cellule de mesure ions siemens mol·m⁻³ taux d’avancement final pKA",
  dosage: "titrage pH équivalence",
  "acides-bases": "pH pKa",
  "respiration-fermentation": "glycolyse Krebs ATP mitochondrie",
  muscle: "contraction sarcomère",
  "mitose-adn": "chromosome",
  "expression-genetique": "ARN transcription traduction codon",
  "genie-genetique": "OGM plasmide",
  transmission: "Mendel génétique croisement",
  eaux: "pollution DBO5 DCO eutrophisation nitrates bioaccumulation pesticides",
  "plans-spheres": "géométrie espace produit scalaire orthogonal vecteur normal équation cartésienne plan distance sphère tangent cercle représentation paramétrique",
  "produit-vectoriel": "géométrie espace trois points plan (ABC) vecteur normal alignés colinéaires aire triangle parallélogramme distance point droite repère orthonormé direct",
  "immunite-soi": "immunologie immunité CMH HLA histocompatibilité greffe rejet soi modifié peptide groupe sanguin ABO inflammation histamine phagocytose macrophage diapédèse complément opsonisation",
  "immunite-reponse": "immunologie immunité anticorps antigène immunoglobuline plasmocyte lymphocyte B T LB LT LT4 LT8 LTc cytotoxique perforine granzyme interleukine coopération cellulaire humorale mémoire immunitaire clone thymus Di George ASLO",
  "immunite-aides": "immunologie allergie allergène IgE mastocyte histamine choc anaphylactique hypersensibilité VIH SIDA CD4 gp120 transcriptase inverse séropositif séropositivité maladies opportunistes charge virale vaccin vaccination sérum sérothérapie rappel immunité active passive tétanos greffe moelle osseuse",
  climat: "effet de serre CO2 méthane réchauffement pergélisol ozone CFC pluies acides nucléaire radioactivité déchets énergies renouvelables",
  "geologie-chaines": "géologie montagnes tectonique plaques pli anticlinal synclinal faille inverse normale chevauchement nappe de charriage klippe fenêtre ophiolite obduction subduction collision suture Rif Himalaya Alpes",
  "geologie-subduction": "géologie subduction Bénioff isotherme anomalie thermique métamorphisme schiste vert schiste bleu éclogite glaucophane jadéite grenat faciès pression température péridotite solidus géotherme fusion partielle magma andésite granodiorite prisme d’accrétion",
  "geologie-granites": "géologie granite collision métamorphisme thermodynamique contact thermique schiste micaschiste gneiss migmatite anatexie schistosité foliation andalousite disthène sillimanite auréole cornéenne granite intrusif fusion partielle zones de Barrow",
  "genetique-humaine": "génétique pedigree",
  "genetique-populations": "génétique populations",
  "evolution-populations": "sélection naturelle dérive génétique mutation migration goulot d’étranglement effet fondateur espèce interfécondité facteurs de variation",
  dechets: "ordures compostage compost méthanisation biogaz méthane incinération recyclage lixiviat décharge tri DBO5",
  "arithmetique-bezout": "arithmétique divisibilité division euclidienne reste congruence modulo PGCD premiers entre eux algorithme d’Euclide Bezout inverse modulo n Gauss équation diophantienne ax + by = c base numération",
  "arithmetique-fermat": "arithmétique nombre premier décomposition facteurs premiers diviseurs PGCD PPCM petit théorème de Fermat puissance modulo congruence système de congruences lemme d’Euclide absurde",
  denombrement: "probabilité probabilités urne boules tirage combinaison arrangement factorielle simultanément remise équiprobabilité événement contraire",
  conditionnelles: "probabilité conditionnelle probabilités sachant que arbre pondéré arbre des possibilités probabilités totales indépendance événements indépendants incompatibles Bayes Monty Hall faux positif",
  "variable-aleatoire": "variable aléatoire loi de probabilité espérance variance écart type moyenne loi binomiale paramètres n et p épreuve répétée Bernoulli jeu équitable gain planche de Galton probabilités",
  "probabilites-sm": "probabilités probabilité fonction de répartition F(x) escalier variable aléatoire fréquence binomiale loi avec n paramètre rang d’arrêt tirages consécutivement ordre boules numérotées",
};

/** L'intérieur des leçons (scripts/index-recherche.mjs) : l = leçon, p = parties, m = mots des fiches, [étape, texte]. */
type IndexLecon = { l: string; p: [string, string][]; m: [string, string][] };
interface Endroit {
  lecon: string;
  titre: string;
  etape: string;
  texte: string;
}
const FICHIER_INDEX = "/pilote/recherche.json";
const ENDROITS_MAX = 12;

/** Le mot-clé (cmdk) d'une entrée que la filière choisie n'étudie pas : elle passe après toutes les autres. */
const HORS_FILIERE = ["hors-filiere"];

const valeurLecon = (l: (typeof PILOTES_PROPOSES)[number]) => `${l.titre} ${l.cle} ${MOTS_LECON[l.cle] ?? ""} leçon interactive ${motsMatiere(l.matiere)}`;
/** « immunologie », « électricité » : l'unité d'un chapitre, que son titre ne dit pas toujours. */
const UNITE = new Map<string, string>(Object.values(SUBJECTS).flatMap((s) => s.units.flatMap((u) => u.chapters.map((c) => [`${s.id}/${c.slug}`, u.title] as const))));
const valeurNotion = (n: NotionPourPalette) => `${n.title} ${UNITE.get(`${n.subject}/${n.slug}`) ?? ""} ${motsMatiere(n.subject)}`;
const valeurEpreuve = (e: EpreuvePourPalette) => `examen national ${e.year} ${e.session} bac epreuve sujet annales ${e.filiere} ${e.filiereLabel}`;
const ALLER_EXAMENS = "examens blancs epreuves reelles bac chrono";
const ALLER_ACCUEIL = "accueil session programme";

/** Les endroits des leçons qui répondent à la recherche, ceux de la filière puis les meilleurs d'abord ; rien avant deux lettres. */
function endroits(index: Endroit[], recherche: string, horsFiliere: Set<string>): Endroit[] {
  if (recherche.trim().length < 2) return [];
  return index
    .map((e, rang) => ({ e, rang, score: filtreNet(e.texte, recherche) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => Number(horsFiliere.has(a.e.lecon)) - Number(horsFiliere.has(b.e.lecon)) || b.score - a.score || a.e.texte.length - b.e.texte.length || a.rang - b.rang)
    .slice(0, ENDROITS_MAX)
    .map((x) => x.e);
}

export function CommandPalette({ notions, epreuves = [] }: { notions: NotionPourPalette[]; epreuves?: EpreuvePourPalette[] }) {
  const [ouverte, setOuverte] = useState(false);
  // Le focus REVIENT là où il était (HANDOFF §11.34) : Échap rendait le focus à
  // <body> — le clavier repartait du haut de la page. On retient l'élément
  // actif à l'ouverture et on le lui rend à la fermeture (pas à la navigation).
  const ouverteRef = useRef(false);
  ouverteRef.current = ouverte;
  const declencheur = useRef<HTMLElement | null>(null);
  const ouvrir = useCallback(() => {
    declencheur.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOuverte(true);
  }, []);
  const changer = useCallback((o: boolean) => {
    setOuverte(o);
    if (o) return;
    const d = declencheur.current;
    declencheur.current = null;
    if (d && d.isConnected) window.requestAnimationFrame(() => d.focus());
  }, []);
  const router = useTransitionRouter();
  const [recherche, setRecherche] = useState("");
  const [index, setIndex] = useState<Endroit[]>([]);
  // Chargé à la première ouverture seulement. Sans lui (hors ligne), la palette cherche comme avant.
  const demande = useRef(false);
  useEffect(() => {
    if (!ouverte) {
      setRecherche("");
      return;
    }
    if (demande.current) return;
    demande.current = true;
    fetch(FICHIER_INDEX)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((lecons: IndexLecon[]) => {
        const titres = new Map(PILOTES_PROPOSES.map((l) => [l.cle as string, l.titre]));
        setIndex(
          lecons.flatMap(({ l, p, m }) => {
            const vus = new Set<string>();
            return [...m, ...p].flatMap(([etape, texte]) => {
              // « demi-vie » (la fiche) et « La demi-vie » (la partie) : un seul endroit, le premier
              const cle = normalise(texte).replace(/^(le |la |les |l')/, "");
              if (vus.has(cle) || !titres.has(l)) return [];
              vus.add(cle);
              // majuscule au début, sauf « pH » et « pKA »
              const lu = /^p[HK]/.test(texte) ? texte : texte.charAt(0).toUpperCase() + texte.slice(1);
              return [{ lecon: l, titre: titres.get(l)!, etape, texte: lu }];
            });
          }),
        );
      })
      .catch(() => {
        demande.current = false;
      });
  }, [ouverte]);
  const { filiere } = useFiliere();
  const horsFiliere = useMemo(() => {
    const matieres = getFiliere(filiere)?.subjects.map((s) => s.id);
    return new Set<string>(matieres ? PILOTES_PROPOSES.filter((l) => !matieres.includes(l.matiere) || !chapterInFiliere(l, filiere)).map((l) => l.cle) : []);
  }, [filiere]);
  const notionHors = (n: NotionPourPalette) => !!filiere && !isNotionInFiliere(`${n.subject}/${n.slug}`, filiere);
  const vocabulaire = useMemo(
    () => motsDe([...PILOTES_PROPOSES.map(valeurLecon), ...index.map((e) => e.texte), ...notions.map(valeurNotion), ...epreuves.map(valeurEpreuve), ALLER_EXAMENS, ALLER_ACCUEIL]),
    [index, notions, epreuves]
  );
  const lue = useMemo(() => corrige(recherche, vocabulaire), [recherche, vocabulaire]);
  const corrigee = lue !== normalise(recherche).trim().replace(/\s+/g, " ");
  // cmdk note chaque entrée avec la recherche brute : c'est la recherche corrigée qui compte.
  const filtre = useCallback(
    (value: string, search: string, motsCles?: string[]) => {
      const score = filtreNet(value, search === recherche ? lue : corrige(search, vocabulaire));
      return motsCles?.includes(HORS_FILIERE[0]) ? score / 10 : score;
    },
    [vocabulaire, recherche, lue]
  );
  const trouves = useMemo(() => endroits(index, lue, horsFiliere), [index, lue, horsFiliere]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (ouverteRef.current) changer(false);
        else ouvrir();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ouvrir, changer]);

  // Le bouton du header (rendu dans un autre sous-arbre) ouvre la palette
  // par événement — évite de remonter un setState à travers PageShell.
  useEffect(() => {
    window.addEventListener("ouvrir-palette", ouvrir);
    return () => window.removeEventListener("ouvrir-palette", ouvrir);
  }, [ouvrir]);

  const va = useCallback(
    (href: string) => {
      setOuverte(false);
      router.push(href);
    },
    [router]
  );
  // Déjà dans la leçon : changer l'ancre suffit, le moteur l'écoute (noyau.js, `surAncre`).
  const vaEtape = useCallback(
    (e: Endroit) => {
      const page = `/pilote/${e.lecon}`;
      if (window.location.pathname === page) {
        setOuverte(false);
        window.location.hash = encodeURIComponent(e.etape);
      } else va(`${page}#${encodeURIComponent(e.etape)}`);
    },
    [va]
  );

  // Palette vide (aucune frappe) : cmdk affiche la liste TELLE QU'ON LA
  // DONNE. Sans tri, c'était l'ordre de `readdirSync` — l'alphabet des slugs —
  // et ⌘K s'ouvrait sur « Arithmétique », dernier bloc de l'année en maths.
  // Une fois une lettre tapée, c'est le score de cmdk qui ordonne, et c'est
  // très bien : cet ordre-ci ne gouverne que le parcours à blanc.
  const parMatiere = ORDRE_MATIERES.map((m) => ({
    id: m,
    notions: sortByProgramme(notions.filter((n) => n.subject === m)).sort((a, b) => Number(notionHors(a)) - Number(notionHors(b))),
  })).filter((g) => g.notions.length > 0);

  return (
    <Command.Dialog
      open={ouverte}
      onOpenChange={changer}
      label="Rechercher une notion"
      className="palette-commande"
      filter={filtre}
    >
      <div className="flex items-center gap-2 border-b border-subtle px-4">
        {/* La loupe, cohérente avec le header — le chevron orphelin lisait
            comme un prompt de terminal égaré (audit R6, P1-5/P2-10). */}
        <Icon name="loupe" size={14} className="shrink-0 text-tertiary" />
        <Command.Input
          value={recherche}
          onValueChange={setRecherche}
          placeholder="Chercher une leçon, un mot du cours…"
          className="h-12 w-full bg-transparent text-body text-primary placeholder:text-tertiary focus:outline-none"
        />
        <kbd className="rounded border border-subtle bg-surface-container-low px-1.5 py-0.5 font-mono text-caption text-tertiary">
          esc
        </kbd>
      </div>
      <Command.List className="max-h-[420px] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-center text-body-sm text-tertiary">
          Rien ne correspond — essaie un autre mot.
        </Command.Empty>
        {corrigee && (
          <p className="px-3 pb-1 pt-2 text-body-sm text-secondary" role="status">
            {frenchTypography(`Résultats pour « ${lue} »`)}
          </p>
        )}
        {/* Les leçons interactives d'abord : « méiose », « dosage » ou « muscle » ne trouvaient rien. */}
        <Command.Group heading="Leçons interactives" className="palette-groupe">
          {[...PILOTES_PROPOSES].sort((a, b) => Number(horsFiliere.has(a.cle)) - Number(horsFiliere.has(b.cle))).map((l) => (
            <Command.Item
              key={l.cle}
              value={valeurLecon(l)}
              keywords={horsFiliere.has(l.cle) ? HORS_FILIERE : undefined}
              onSelect={() => va(`/pilote/${l.cle}`)}
              className="palette-item"
            >
              <span className="min-w-0 truncate">{l.titre}</span>
              <span className="ml-auto shrink-0 text-caption text-tertiary">{subjectLabelCourt(l.matiere)}</span>
            </Command.Item>
          ))}
        </Command.Group>
        {trouves.length > 0 && (
          <Command.Group heading="Dans les leçons" className="palette-groupe">
            {trouves.map((e) => (
              <Command.Item
                key={`${e.lecon}#${e.etape}#${e.texte}`}
                value={`${e.texte} · ${e.titre}`}
                keywords={horsFiliere.has(e.lecon) ? HORS_FILIERE : undefined}
                onSelect={() => vaEtape(e)}
                className="palette-item"
              >
                <span className="min-w-0 shrink-0">{e.texte}</span>
                <span className="ml-auto min-w-0 truncate text-caption text-tertiary">{e.titre}</span>
              </Command.Item>
            ))}
          </Command.Group>
        )}
        {parMatiere.map((g) => (
          <Command.Group key={g.id} heading={subjectLabel(g.id)} className="palette-groupe">
            {/* Pas de pastilles par ligne : l'en-tête de groupe nomme déjà
                la matière — les points étaient un double encodage (audit
                charge-calme P1-8). */}
            <Command.Item
              value={`matiere ${motsMatiere(g.id)}`}
              onSelect={() => va(subjectHref(g.id))}
              className="palette-item"
            >
              <span className="font-medium">Toute la matière</span>
              <span className="ml-auto font-mono text-caption tabular-nums text-tertiary">
                {g.notions.length}
              </span>
            </Command.Item>
            {g.notions.map((n) => (
              <Command.Item
                key={`${n.subject}/${n.slug}`}
                value={valeurNotion(n)}
                keywords={notionHors(n) ? HORS_FILIERE : undefined}
                onSelect={() => va(notionHref(n.subject, n.slug))}
                className="palette-item"
              >
                <span className="min-w-0 truncate">{n.title}</span>
                {n.readingMinutes != null && (
                  <span className="ml-auto shrink-0 font-mono text-caption tabular-nums text-tertiary">
                    {n.readingMinutes} min
                  </span>
                )}
              </Command.Item>
            ))}
          </Command.Group>
        ))}
        {/* Les épreuves (HANDOFF §11.34) : « 2025 », « bac 2025 », « rattrapage »
            ne trouvaient rien — la palette ne connaissait que les notions. */}
        {epreuves.length > 0 && (
          <Command.Group heading="Épreuves" className="palette-groupe">
            {epreuves.map((e) => (
              <Command.Item
                key={e.id}
                value={valeurEpreuve(e)}
                onSelect={() => va(`/examens/${e.id}`)}
                className="palette-item"
              >
                <span className="min-w-0 truncate">{e.titre}</span>
                <span className="ml-auto shrink-0 font-mono text-caption tabular-nums text-tertiary">{e.filiere}</span>
              </Command.Item>
            ))}
          </Command.Group>
        )}
        <Command.Group heading="Aller à" className="palette-groupe">
          <Command.Item value={ALLER_EXAMENS} onSelect={() => va("/examens")} className="palette-item">
            <Icon name="arrow-right" size={14} className="shrink-0 text-accent" />
            Examens blancs — les épreuves réelles
          </Command.Item>
          <Command.Item value={ALLER_ACCUEIL} onSelect={() => va("/")} className="palette-item">
            <Icon name="arrow-right" size={14} className="shrink-0 text-tertiary" />
            Accueil
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
