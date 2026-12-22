/**
 * L'énoncé et ses figures (`lib/figuresEnonce.ts`) : un marqueur dont la
 * figure n'est pas fournie disparaît, comme dans la leçon — jamais de
 * crochets à l'écran.
 *
 * Le rendu markdown (`Md`) est reçu en propriété : l'épreuve le charge à la
 * demande, et ce module ne doit pas l'embarquer (EpreuveShell, §11.27).
 */
import type { ComponentType, ReactNode } from "react";
import { decouperEnonce } from "@/lib/figuresEnonce";
import type { FigureEnonce } from "@/lib/figuresEnonceServeur";
import { MediaDiagramFigure } from "./MediaDiagram";

/** Les figures sérialisées (banque, épreuve) en nœuds placables. */
export function noeudsFigures(figures: Record<string, FigureEnonce> | undefined): Record<string, ReactNode> {
  return Object.fromEntries(
    Object.entries(figures ?? {}).map(([slug, f]) => [
      slug,
      <MediaDiagramFigure key={slug} slug={slug} svg={f.svg} label={f.label} />,
    ])
  );
}

export function EnonceAvecFigures({
  md,
  figures,
  Md,
  className,
}: {
  md: string;
  figures: Record<string, ReactNode>;
  Md: ComponentType<{ children: string; className?: string }>;
  className?: string;
}) {
  return (
    <>
      {decouperEnonce(md).map((x, i) =>
        "md" in x ? (
          <Md key={i} className={className}>
            {x.md}
          </Md>
        ) : (
          <div key={i} data-figure-enonce={x.slug}>
            {figures[x.slug] ?? null}
          </div>
        )
      )}
    </>
  );
}
