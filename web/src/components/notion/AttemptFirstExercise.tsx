"use client";

/**
 * AttemptFirstExercise — the staged-reveal exercise (Day-5, audit C1 fix).
 *
 * THE CONTRACT (template v2, NOTION-TEMPLATE-V2.md (supprimé le 2026-10-22)):
 *   question → the student COMMITS to an attempt → the expert reasoning
 *   unlocks. Reasoning is NEVER rendered into the DOM before the commit —
 *   "printed solutions at the summit" is a template failure, and dom-truth
 *   guards it (no "Raisonnement expert" text pre-interaction).
 *
 * The commit mechanic (v1): a deliberate self-declared attempt — the student
 * clicks « J'ai fait ma tentative » after working on paper. This is honest
 * about what a static page can know; it changes the default from "solution
 * shown" to "solution earned". Future extension (spec'd, not built): an
 * mcq-commit question type that reuses ChoiceButton for closed questions.
 *
 * Calm core: no timers, no scores, no celebration, no autoplay — the reveal
 * is a render toggle (no entrance animation). Reduced-motion safe by
 * construction. Keyboard: the commit is a real <button>; the revealed
 * region is aria-live="polite".
 *
 * VISION anchor: the ramp summit is something the student DOES (VISION
 * L73-82); reasoning stays expert-annotated (L65-71) once earned.
 */

import { memo, useState, useCallback } from "react";
import type React from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import remarkFrenchTypography from "@/lib/remarkFrenchTypography";
import rehypeKatexHtml from "@/lib/rehypeKatexHtml";
import rehypeDirectionRtl from "@/lib/rehypeDirectionRtl";
import { KatexSpan } from "./KatexSpan";
import { CorrigeOfficiel } from "./CorrigeOfficiel";
import type { NotionExercise, ExerciseQuestion, DerivationStep } from "@/lib/content";
import { cn } from "@/lib/utils";
import { echappeBloc } from "@/lib/markdownEnLigne";
import { Icon } from "@/components/ui/Icon";
import { FortCochable } from "./PointCochable";
import { Derivation } from "./Derivation";
// Le corrigé des épreuves charge ce module à la demande : il y prend aussi les étapes de calcul (EpreuveShell).
export { Derivation };
import { useAttemptRecorder } from "./AttemptEvents";
import { useHydrated } from "@/lib/useHydrated";
import { EnonceAvecFigures } from "./EnonceAvecFigures";

/** Block-level markdown + KaTeX renderer (stems and reasoning are prose).
 *  Exported so the bank card's intro renders identically (BANK-SPEC §3).
 *
 *  `memo` (2026-09-05) : le pipeline markdown + KaTeX se ré-exécutait à CHAQUE
 *  rendu du parent — dans l'épreuve, à chaque seconde du chrono, pour chaque
 *  énoncé de la page. Les props sont deux chaînes : si elles n'ont pas changé,
 *  rien à refaire. */
export const MdBlock = memo(function MdBlock({
  children,
  className,
  inline = false,
}: {
  children: string;
  className?: string;
  /**
   * Rendu EN LIGNE, pour un libellé qui vit déjà dans un `<p>` — le
   * sur-titre de partie d'un exercice, par exemple.
   *
   * POURQUOI IL EXISTE (2026-09-21, §11.166). Ce libellé était rendu en
   * TEXTE NU. Mesuré sur le produit rendu : **150 formules LaTeX affichées
   * telles quelles** — `$(O;\vec{u},\vec{v})$`, dollars et contre-obliques
   * compris — sur 26 pages (7 leçons, 19 épreuves), depuis exactement deux
   * endroits. Sur une page de maths, l'élève lisait la source.
   *
   * Deux détails qui ne s'inventent pas :
   *   · le wrapper est un `<span>`, et `p` est rendu en fragment : un `<div>`
   *     ou un `<p>` imbriqué dans le `<p>` du libellé casse l'HTML, et React
   *     le paie en erreur d'hydratation ;
   *   · `[&_.katex]:normal-case` annule le `uppercase` du style sur-titre —
   *     sans lui, `$(E_\alpha)\;:\ z^2 - 2iz$` s'affiche avec un `Z`
   *     capital, c'est-à-dire une AUTRE variable.
   */
  inline?: boolean;
}) {
  const contenu = (
    <ReactMarkdown
      remarkPlugins={[remarkMath, remarkGfm, remarkFrenchTypography]}
      rehypePlugins={[
        [rehypeKatexHtml, { strict: false, trust: false }],
        rehypeDirectionRtl,
      ]}
      components={inline ? { p: ({ children }) => <>{children}</>, span: KatexSpan } : { span: KatexSpan, strong: FortCochable }}
    >
      {inline ? echappeBloc(children) : children}
    </ReactMarkdown>
  );
  if (inline) {
    //  UNE FORMULE NE SE COUPE PAS EN DEUX (§11.173). Rendre le sur-titre par
    //  le moteur (§11.166) a remplacé un `$…$` en texte — qui se replie comme
    //  de la prose — par une formule KaTeX, qui est un bloc en ligne
    //  INSÉCABLE. À 360 px avec le texte à 200 %, elle dépassait la carte de
    //  24 px, et la carte est en `overflow-hidden` : la fin du libellé était
    //  simplement coupée. La formule seule devient donc défilable, pas le
    //  paragraphe — un paragraphe défilant deviendrait un arrêt de tabulation
    //  de plus, et l'épreuve en a déjà payé le prix (§11.39).
    //
    //  `inline-block` EST LA CLÉ, et elle a coûté une mesure pour rien : posé
    //  d'abord sans elle, `max-width` et `overflow` n'ont RIEN fait, parce que
    //  KaTeX rend `.katex` en `display: inline` — et une boîte en ligne ignore
    //  l'un comme l'autre. Le style était appliqué (il se lisait dans le
    //  calculé) et sans effet : une porte qui aurait regardé « la règle est-elle
    //  là ? » l'aurait déclarée verte.
    return (
      // `overflow-y-hidden` (2026-09-27) : `overflow-x: auto` seul force `overflow-y: auto`, et la
      // boîte KaTeX dépasse de 2 à 4 px sous la ligne — chaque formule d'un libellé d'épreuve
      // devenait un défileur VERTICAL, donc l'arrêt de tabulation fantôme que ce commentaire
      // voulait éviter (140 formules sur 36 pages à 320-390 px, `etroit-sweep`). Comme la règle
      // de la prose (globals.css), l'axe vertical est coupé : il n'y a rien à y faire défiler.
      <span className={cn("[&_.katex]:normal-case [&_.katex]:inline-block [&_.katex]:max-w-full [&_.katex]:overflow-x-auto [&_.katex]:overflow-y-hidden [&_.katex]:align-bottom", className)}>
        {contenu}
      </span>
    );
  }
  return (
    <div className={cn("prose-lesson max-w-none [&_.katex-display]:my-3", className)}>
      {contenu}
    </div>
  );
});

function Question({
  index,
  part,
  stem,
  reasoning,
  corrigeOfficiel,
  steps,
  qid,
  exerciseId,
  figures,
  onRevele,
}: {
  index: number;
  part?: string;
  stem: string;
  reasoning: string;
  corrigeOfficiel?: string;
  steps?: DerivationStep[];
  qid: string;
  exerciseId: string;
  figures: Record<string, React.ReactNode>;
  onRevele?: (qid: string) => void;
}) {
  const [revealed, setRevealed] = useState(false);
  const { recordExerciseReveal } = useAttemptRecorder();
  const hydrated = useHydrated();

  function handleReveal() {
    if (revealed) return;
    setRevealed(true);
    onRevele?.(qid);
    // Attempt-event write path (Lane E): the self-declared attempt commit is
    // the honest observable — recorded as kind "exercise_reveal" with
    // item_id "<exercise_id>:<question_id>" (nulls for choice/correctness,
    // per draft-048). Fire-and-forget, inert in off/mock builds.
    recordExerciseReveal(exerciseId, qid);
  }

  return (
    <>
      {part && (
        <p className="mt-8 mb-2 text-caption font-medium uppercase tracking-eyebrow text-secondary">
          <MdBlock inline>{part}</MdBlock>
        </p>
      )}
      <div className="py-5 border-b border-subtle last:border-b-0">
        <div className="flex items-start gap-3">
          <span
            className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-sm mt-1 bg-border-subtle text-caption font-semibold text-secondary tabular-nums"
            aria-hidden="true"
          >
            {index}
          </span>
          <div className="flex-1 min-w-0">
            <EnonceAvecFigures md={stem} figures={figures} Md={MdBlock} />

            {!revealed ? (
              <div className="mt-3">
                {/* The commit gate. Quiet secondary control — the reveal is
                    earned, not celebrated. */}
                <button
                  type="button"
                  onClick={handleReveal}
                  disabled={!hydrated}
                  aria-busy={!hydrated || undefined}
                  className={cn(
                    // `max-w-full text-left` : à 200 % de texte (SC 1.4.4) ce bouton prenait
                    // sa largeur max-content (255 px) dans une colonne de 208 et poussait la
                    // page de 47 px sur 15 leçons. Il se replie maintenant dans sa colonne.
                    "inline-flex items-center gap-1.5 px-3 py-2 max-w-full text-left",
                    "min-h-touch rounded-md",
                    "text-body-sm font-medium",
                    "text-secondary",
                    "border border-subtle",
                    "bg-surface-raised",
                    "hover:text-primary hover:border-soft",
                    "transition-colors duration-micro",
                    "state-layer focus-ring [--focus-radius:8px]"
                  )}
                >
                  {/* Le libellé dans un `span` à `min-w-0 break-words` (2026-09-05) :
                      un nœud texte nu est un item flex ANONYME, et rien ne peut lui
                      donner `min-w-0`. À 200 % de texte sur 320 px, la colonne de
                      question fait 88 px et « raisonnement » en fait 200 : le texte
                      sortait du bouton et poussait la PAGE de 36 px sur 49 leçons. */}
                  <span className="min-w-0 break-words">J’ai fait ma tentative — voir le raisonnement</span>
                  <Icon name="chevron-right" size={14} className="shrink-0" />
                </button>
                <p className="mt-2 text-caption text-secondary">
                  Cherche d’abord sur papier — c’est la tentative qui construit
                  le réflexe, pas la lecture.
                </p>
              </div>
            ) : (
              <div
                className={cn(
                  "mt-4 px-4 py-4 rounded-lg border-l-2",
                  "border-accent",
                  "bg-surface-raised"
                )}
                role="region"
                aria-live="polite"
                aria-label="Raisonnement expert"
              >
                <CorrigeOfficiel md={corrigeOfficiel} figures={figures} Md={MdBlock} />
                <p className="mb-2 text-caption font-medium uppercase tracking-eyebrow text-accent">
                  {corrigeOfficiel ? "L’explication, écrite par nous" : "Raisonnement expert"}
                </p>
                <EnonceAvecFigures md={reasoning} figures={figures} Md={MdBlock} />
                {/* Multi-step algebra renders as a stepped Derivation (template
                    v2 display-math rule) — the student paces the transformations. */}
                {steps && <Derivation id={`${qid}-steps`} steps={steps} bare />}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

/**
 * The question list, extracted so OTHER surfaces can reuse the EXACT
 * attempt-first contract without re-implementing it (BANK-SPEC §3.3: the
 * « S'entraîner » bank card reuses this verbatim — stem visible, reasoning
 * never in the DOM before the per-question commit, the same `recordExerciseReveal`
 * composite-id write path). The caller owns the surrounding `data-exercise`
 * container and any header/intro; this renders only the numbered questions.
 */
export function AttemptFirstQuestions({
  exerciseId,
  questions,
  className,
  figures = {},
  apresTentatives,
}: {
  exerciseId: string;
  questions: ExerciseQuestion[];
  className?: string;
  /** Les figures que les énoncés des questions nomment (`[[figure:slug]]`). */
  figures?: Record<string, React.ReactNode>;
  /**
   * N'entre dans le DOM qu'une fois TOUTES les questions tentées : la note de
   * la maison peut porter sur n'importe laquelle d'entre elles.
   */
  apresTentatives?: React.ReactNode;
}) {
  const [tentees, setTentees] = useState<ReadonlySet<string>>(new Set());
  const onRevele = useCallback((qid: string) => setTentees((s) => new Set(s).add(qid)), []);
  return (
    <div className={cn("mt-2", className)}>
      {questions.map((q, i) => (
        <Question
          key={q.id}
          qid={q.id}
          exerciseId={exerciseId}
          index={i + 1}
          part={q.part}
          stem={q.stem}
          reasoning={q.reasoning}
          corrigeOfficiel={q.corrigeOfficiel}
          steps={q.steps}
          figures={figures}
          onRevele={apresTentatives ? onRevele : undefined}
        />
      ))}
      {apresTentatives && tentees.size >= questions.length && apresTentatives}
    </div>
  );
}

export function AttemptFirstExercise({ exercise, figures = {} }: { exercise: NotionExercise; figures?: Record<string, React.ReactNode> }) {
  return (
    <section
      data-exercise={exercise.id}
      aria-label={exercise.title}
      className={cn(
        "my-10",
        "rounded-xl px-6 py-6 bp-medium:px-8 bp-medium:py-8",
        "bg-surface-container-high shadow-elevation-2"
      )}
    >
      <h3 className="font-display text-h3 font-semibold text-primary">
        {exercise.title}
      </h3>

      {exercise.intro && (
        <div className="mt-4">
          <EnonceAvecFigures md={exercise.intro} figures={figures} Md={MdBlock} className="[&_p]:text-body-lg" />
        </div>
      )}

      <AttemptFirstQuestions exerciseId={exercise.id} questions={exercise.questions} figures={figures} />
    </section>
  );
}
