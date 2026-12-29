/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Mouvement plan » (copie de lois-de-newton-dessin.js) : les petits outils de dessin des scènes (flèches, segments, repères).
 * Les couleurs passent seulement par des classes (k-ink, k-a, k-dim, s-ink, s-a, s-dim) ; jamais de couleur écrite.
 */
export function outilsDessin(ctx) {
  const { E, clamp } = ctx;

  const L = (parent, cls, w, x1, y1, x2, y2, extra = {}) => E("line", { class: cls, "stroke-width": w, "stroke-linecap": "round", x1, y1, x2, y2, ...extra }, parent);
  const setL = (l, x1, y1, x2, y2) => { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); };
  const setC = (c, x, y) => { c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1)); };
  const setT = (t, x, y) => { t.setAttribute("x", x.toFixed(1)); t.setAttribute("y", y.toFixed(1)); };

  /**
   * Une flèche : un trait et une pointe pleine. `cls` : « ink », « a » (accent) ou « dim ».
   * set(x1, y1, x2, y2) la place ; une flèche de moins de 3 unités se cache.
   */
  function fleche(parent, cls = "ink", w = 4, dash = "") {
    const g = E("g", {}, parent);
    const ln = E("line", { class: `k-${cls}`, "stroke-width": w, "stroke-linecap": "round" }, g);
    if (dash) ln.setAttribute("stroke-dasharray", dash);
    const hd = E("path", { class: `s-${cls}` }, g);
    return {
      g, ln, hd,
      set(x1, y1, x2, y2, tete = 13) {
        const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy);
        if (l < 3) { g.style.display = "none"; return; }
        g.style.display = "";
        const ux = dx / l, uy = dy / l, k = Math.min(tete, l * 0.6);
        setL(ln, x1, y1, x2 - ux * k * 0.7, y2 - uy * k * 0.7);
        const bx = x2 - ux * k, by = y2 - uy * k, nx = -uy * k * 0.42, ny = ux * k * 0.42;
        hd.setAttribute("d", `M${x2.toFixed(1)} ${y2.toFixed(1)}L${(bx + nx).toFixed(1)} ${(by + ny).toFixed(1)}L${(bx - nx).toFixed(1)} ${(by - ny).toFixed(1)}Z`);
      },
    };
  }
  const ptsPath = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("") ;
  const ou = (c) => clamp(c, 0, 1);
  return { L, setL, setC, setT, fleche, ptsPath, ou };
}
