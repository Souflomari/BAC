/**
 * figuresEnonceServeur.ts — les SVG que nomment les `[[figure:slug]]` d'un
 * énoncé, prêts à partir vers le navigateur (banque « S'entraîner » et
 * épreuves blanches).
 *
 * Ce qui part est ce que l'élève a le droit de voir AVANT sa tentative :
 *   - les commentaires de l'auteur sont retirés — ils décrivent souvent la
 *     lecture de la courbe, et arriveraient dans le DOM avec le dessin ;
 *   - une figure étagée est coupée à son étape `enonce` (même règle que
 *     l'exercice de fin de leçon, NotionBody).
 * Le nom accessible est l'`aria-label` du SVG : il décrit ce que la figure
 * montre, jamais ce qu'on doit y lire (docs/pipeline/enonces-officiels.md).
 */
import type { MediaStagesSpec } from "./content";
import { slugsFiguresEnonce } from "./figuresEnonce";
import { frenchTypography } from "./frenchTypography";
import { assembleSvg, extractStepGroups } from "./svgEtapes";

export interface FigureEnonce {
  svg: string;
  label: string;
}

export function figuresDesEnonces(
  textes: (string | undefined)[],
  mediaSvgs: Record<string, string>,
  mediaStages: Record<string, MediaStagesSpec>
): Record<string, FigureEnonce> {
  const figures: Record<string, FigureEnonce> = {};
  for (const slug of textes.flatMap(slugsFiguresEnonce)) {
    const brut = mediaSvgs[`${slug}.svg`];
    if (!brut) continue;
    const enonce = mediaStages[slug]?.enonce;
    const svg = (enonce !== undefined ? assembleSvg(extractStepGroups(brut), enonce, null) : brut)
      .replace(/<!--[\s\S]*?-->/g, "");
    const label = svg.match(/<svg\b[^>]*\saria-label="([^"]+)"/)?.[1];
    figures[slug] = { svg, label: frenchTypography(label ?? "Figure de l’énoncé") };
  }
  return figures;
}
