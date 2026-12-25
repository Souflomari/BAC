/**
 * vue-matiere.ts — une matière telle que /matieres et /matieres/[subject] l'affichent : ses unités, ses chapitres, et pour
 * chaque chapitre ses leçons interactives dans l'ordre d'étude. Serveur seulement (lit le contenu sur disque).
 */
import { listNotions } from "@/lib/content";
import type { Subject } from "@/lib/curriculum";
import { pilotesDeLUnite, pilotesDuChapitre, suitLesChapitres, type LeconPilote } from "@/lib/pilotes";
import type { UnitView } from "@/components/curriculum/ChapterList";

const vuePilote = (p: LeconPilote) => ({ href: `/pilote/${p.cle}`, titre: p.titre, filieres: p.filieres });

export function unitesDeLaMatiere(subject: Subject): UnitView[] {
  const meta = new Map(listNotions().filter((n) => n.subject === subject.id).map((n) => [n.slug, n]));
  const deLUnite = (u: Subject["units"][number], apres: boolean) =>
    pilotesDeLUnite(subject.id, u.title)
      .filter((p) => suitLesChapitres(p, u.chapters.map((c) => c.slug)) === apres)
      .map(vuePilote);
  return subject.units.map((u) => ({
    title: u.title,
    pilotes: deLUnite(u, false),
    pilotesApres: deLUnite(u, true),
    chapters: u.chapters.map((c) => ({
      slug: c.slug,
      title: c.title,
      available: meta.has(c.slug),
      minutes: meta.get(c.slug)?.readingMinutes,
      filieres: c.filieres,
      pilotes: pilotesDuChapitre(subject.id, c.slug).map(vuePilote),
    })),
  }));
}
