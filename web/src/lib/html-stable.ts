/**
 * La valeur de `dangerouslySetInnerHTML`, la même pour la même chaîne.
 *
 * React 19 compare l'OBJET `{ __html }` et non plus la chaîne : écrit en ligne, il est neuf à chaque rendu, et le HTML
 * est réinjecté à chaque frappe ou chaque cran d'un curseur. Tout ce que le code avait posé à la main dans ce HTML
 * disparaît (le point qu'on fait glisser sur une figure, une formule réduite à la largeur du téléphone), et un vieux
 * téléphone relit tout le bloc pour rien. Rendre le même objet rétablit le comportement de React 18.
 */
const connus = new Map<string, { __html: string }>();

export function htmlStable(html: string): { __html: string } {
  let o = connus.get(html);
  if (!o) {
    if (connus.size >= 10000) connus.clear();
    o = { __html: html };
    connus.set(html, o);
  }
  return o;
}
