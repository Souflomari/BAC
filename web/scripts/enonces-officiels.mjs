/**
 * enonces-officiels — l'énoncé d'un sujet de bac ne montre que le sujet.
 *
 * POURQUOI. Les épreuves blanches sont assemblées depuis les `bank.yaml`, dont
 * le champ `intro` mélangeait l'énoncé officiel, des notes de la maison et des
 * figures racontées en phrases : l'élève lisait, avant la question, ce qu'il
 * devait trouver. Guide : docs/pipeline/enonces-officiels.md.
 *
 * DEUX CONTRÔLES.
 *  1. Une figure citée (`[[figure:slug]]`) dont `media/<slug>.svg` n'existe pas,
 *     ou un marqueur qui n'est pas seul sur sa ligne : ÉCHEC, toujours.
 *  2. Le compte, par notion, des entrées de banque dont l'énoncé (`intro` et
 *     `stem`) raconte encore une figure ou porte une note de la maison. Il est
 *     tenu à `enonces-officiels.plafonds.json` : au-dessus, échec ; au-dessous,
 *     échec aussi tant que le plafond n'est pas descendu (`--baisser`).
 *     `plafonds-cliquet.mjs` interdit de le remonter.
 *
 *   node scripts/enonces-officiels.mjs [--porte] [--liste [matière/notion]] [--baisser]   (depuis web/)
 *
 * La détection est un filet à mots, pas un correcteur : un compte à zéro ne
 * prouve pas qu'un énoncé est fidèle. La preuve est la comparaison avec
 * `docs/sujets/`.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

/** Une figure racontée : un paragraphe qui la décrit, ou le vocabulaire du dessin. */
export const FIGURE_RACONTEE = [
  [/^\s*\*{1,2}\s*(?:figure|sch[ée]ma|courbe|graphe|rappel du repère \(figure|description de la (?:courbe|figure))/imu, "paragraphe de description de figure"],
  [/\bfigure\s*\w{0,3}\s*\((?:sch[ée]ma|courbes?|oscillogramme|graphe|dispositif)/iu, "« Figure N (schéma/courbe) »"],
  [/(?<![\p{L}])(?:[ée]tiquet[ée]e?s?|quadrillage|graduations?|(?<!(?:règle|éprouvette|tube|burette|pipette) )gradu[ée]e?s?|double flèche|en trait plein)(?![\p{L}])/iu, "vocabulaire de description d'un dessin"],
];

/** Une note de la maison : ce qu'un sujet officiel n'imprime jamais. */
export const NOTE_MAISON = [
  [/(?<![\p{L}])chapitres?(?![\p{L}])/iu, "renvoi à un chapitre de la leçon"],
  // « brin(s) » ou « fragment(s) (d'ADN) (non) transcrit(s) » : l'ADN d'un sujet de SVT, pas une note de transcription.
  [/\(\s*sic\b|tel(?:le)?s? qu['’]imprim|fid[èe]le(?:ment)? (?:au|du) scan|(?<!\b(?:brin|fragment)s? (?:d['’]ADN )?(?:non )?)transcri(?:t|te|ption)|à confirmer|\bscan\b/iu, "note de transcription"],
  [/interpr[ée]tation attendue|point de méthode|point de vigilance|garde en tête|le fil (?:de|conducteur|du)|carte des domaines|les outils mobilis|l['’]exercice (?:enchaîne|mobilise|construit|combine)|ce que fait cet exercice|deux techniques reviennent|cette carte est/iu, "commentaire de la maison"],
  [/(?<![\p{L}])(?:notions? «|banque)/iu, "renvoi interne à l'application"],
  [/cette carte|portée de cette|reprise ici|chaque question (?:construit|prépare)|cet exercice (?:construit|reprend|enchaîne|mobilise)|\*\*(?:partie [IVX\d]+|(?:première|deuxième|seconde) partie)\*\*\s+(?:étudie|place|construit|résout|plante)/iu, "présentation de la maison"],
  [/^\*\*[^*\n]*(?:par encadrement|par TVI|croissances comparées)/iu, "méthode annoncée dans le titre de l'énoncé"],
];

/** Les motifs relevés dans l'énoncé d'une entrée (intro + stems). */
export function defautsEnonce(entree) {
  const texte = [entree.intro, ...(entree.questions ?? []).map((q) => q.stem)].filter(Boolean).join("\n\n");
  const releves = [...FIGURE_RACONTEE, ...NOTE_MAISON].flatMap(([motif, nom]) => {
    const m = texte.match(motif);
    return m ? [{ nom, extrait: m[0].trim() }] : [];
  });
  const dansPart = (entree.questions ?? []).filter((q) => q.part_officiel).map((q) => q.id);
  if (dansPart.length) releves.push({ nom: "texte officiel encore dans part", extrait: dansPart.join(", ") });
  return releves;
}

const MARQUEUR_SEUL = /^\s*\[\[\s*figure\s*:\s*([a-zA-Z0-9_-]+)\s*\]\]\s*$/;

/** Les fautes de marqueur d'un champ d'énoncé. `existe(slug)` dit si la figure est là. */
export function fautesMarqueurs(champ, existe) {
  const fautes = [];
  for (const ligne of String(champ ?? "").split("\n")) {
    if (!/\[\[\s*figure/.test(ligne)) continue;
    const m = ligne.match(MARQUEUR_SEUL);
    if (!m) fautes.push(`marqueur pas seul sur sa ligne : « ${ligne.trim().slice(0, 60)} »`);
    else if (!existe(m[1])) fautes.push(`[[figure:${m[1]}]] : media/${m[1]}.svg absent`);
  }
  return fautes;
}

/** Parcourt un dossier `content/` : marqueurs fautifs et entrées à nettoyer. */
export function examiner(racine) {
  const fautes = [];
  const aNettoyer = {};
  for (const matiere of readdirSync(racine, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    for (const notion of readdirSync(path.join(racine, matiere.name), { withFileTypes: true }).filter((d) => d.isDirectory())) {
      const dir = path.join(racine, matiere.name, notion.name);
      const cle = `${matiere.name}/${notion.name}`;
      for (const [fichier, liste] of [["bank.yaml", "entries"], ["exercises.yaml", "exercises"]]) {
        const chemin = path.join(dir, fichier);
        if (!existsSync(chemin)) continue;
        for (const e of yaml.load(readFileSync(chemin, "utf8"))?.[liste] ?? []) {
          const champs = [e.intro, e.note_maison, ...(e.questions ?? []).flatMap((q) => [q.stem, q.corrige_officiel, q.reasoning])];
          for (const champ of champs) {
            for (const f of fautesMarqueurs(champ, (s) => existsSync(path.join(dir, "media", `${s}.svg`)))) {
              fautes.push(`${cle}/${fichier} « ${e.id} » : ${f}`);
            }
          }
          if (fichier !== "bank.yaml") continue;
          const defauts = defautsEnonce(e);
          if (defauts.length) (aNettoyer[cle] ??= []).push({ id: e.id, defauts });
        }
      }
    }
  }
  return { fautes, aNettoyer };
}

/** Compare les comptes aux plafonds. Une notion absente du fichier a un plafond de zéro. */
export function ecartsPlafonds(comptes, plafonds) {
  const hausses = [];
  const baisses = [];
  for (const cle of new Set([...Object.keys(comptes), ...Object.keys(plafonds)])) {
    const n = comptes[cle] ?? 0;
    const p = plafonds[cle] ?? 0;
    if (n > p) hausses.push({ cle, n, p });
    else if (n < p) baisses.push({ cle, n, p });
  }
  return { hausses, baisses };
}

function principal() {
  const args = process.argv.slice(2);
  const web = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  const fichierPlafonds = path.join(web, "scripts/enonces-officiels.plafonds.json");
  const { fautes, aNettoyer } = examiner(path.join(web, "../content"));
  const comptes = Object.fromEntries(Object.entries(aNettoyer).map(([k, v]) => [k, v.length]));
  const plafonds = existsSync(fichierPlafonds) ? JSON.parse(readFileSync(fichierPlafonds, "utf8")) : {};

  const iListe = args.indexOf("--liste");
  if (iListe >= 0) {
    for (const cle of Object.keys(aNettoyer).sort()) {
      if (args[iListe + 1] && !args[iListe + 1].startsWith("--") && args[iListe + 1] !== cle) continue;
      console.log(`${cle} (${aNettoyer[cle].length})`);
      for (const { id, defauts } of aNettoyer[cle]) {
        console.log(`  ${id} : ${defauts.map((d) => `${d.nom} [${d.extrait}]`).join(" ; ")}`);
      }
    }
  }

  const { hausses, baisses } = ecartsPlafonds(comptes, plafonds);
  if (args.includes("--baisser") && baisses.length) {
    for (const { cle, n } of baisses) plafonds[cle] = n;
    const tri = Object.fromEntries(Object.entries(plafonds).filter(([, v]) => v > 0).sort(([a], [b]) => a.localeCompare(b)));
    writeFileSync(fichierPlafonds, `${JSON.stringify(tri, null, 2)}\n`);
    console.log(`plafonds descendus : ${baisses.map((b) => `${b.cle} ${b.p} → ${b.n}`).join(", ")}`);
    baisses.length = 0;
  }
  for (const f of fautes) console.log(`✗ ${f}`);
  for (const { cle, n, p } of hausses) {
    console.log(`✗ ${cle} : ${n} entrée(s) à l'énoncé non officiel, plafond ${p}. Voir --liste ${cle} et docs/pipeline/enonces-officiels.md.`);
  }
  for (const { cle, n, p } of baisses) console.log(`✗ ${cle} : ${n} entrée(s), plafond encore à ${p}. Descends-le : --baisser.`);
  const total = Object.values(comptes).reduce((a, b) => a + b, 0);
  const rouge = fautes.length + hausses.length + baisses.length;
  console.log(rouge === 0
    ? `enonces-officiels : figures présentes, ${total} entrée(s) encore à nettoyer (au plafond) ✓`
    : `enonces-officiels : ${rouge} écart(s) ; ${total} entrée(s) à nettoyer`);
  process.exit(args.includes("--porte") && rouge > 0 ? 1 : 0);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) principal();
