/**
 * Une formule plus large que son bloc se réduit, puis se plie : la même règle que la page d'exercices
 * (`ExercicesPilote`, `ajusterFormules`, qui ne l'exporte pas), limitée ici à la question affichée.
 */
const FORMULE_MIN_PX = 12.75;
export function ajusterFormules(racine: HTMLElement) {
  racine.querySelectorAll<HTMLElement>(".exos-f, .katex-display").forEach((f) => {
    const ligne = f.classList.contains("exos-f");
    if (!ligne && f.closest(".exos-f")) return;
    f.classList.remove("exos-f-plie");
    f.style.fontSize = "";
    const W = f.clientWidth;
    if (!W || f.scrollWidth <= W + 1) return;
    const t = parseFloat(getComputedStyle(f).fontSize);
    const tenir = () => (t * (W - 2)) / f.scrollWidth;
    if (!ligne || tenir() >= FORMULE_MIN_PX) {
      f.style.fontSize = `${Math.max(FORMULE_MIN_PX, tenir())}px`;
      return;
    }
    f.classList.add("exos-f-plie");
    if (f.scrollWidth > W + 1) f.style.fontSize = `${Math.max(FORMULE_MIN_PX, tenir())}px`;
  });
}
