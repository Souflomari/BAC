/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Équations différentielles », deuxième partie : `quiz` (Newton 1701, puis trois copies
 * fautives du bilan) et `end`. Copie adaptée de derivation-scenes-c.js.
 */
/** Les six acquis du bilan : [formule-clé, phrase], en mini-balisage de la scène (*x* italique, ^{…}, _{…}). */
export const ACQUIS = [
  ["*y*′ = *ay* a pour solutions *y*(*x*) = *C**e*^{*ax*} (*C* ∈ ℝ).", "Une équation différentielle donne une famille ; une condition fixe *C*."],
  ["*y*′ = *ay* + *b* (*a* ≠ 0) : solutions *y*(*x*) = *C**e*^{*ax*} − *b*/*a*.", "Le palier vaut −*b*/*a*, jamais *b* seul."],
  ["*y*″ + *ω*^{2}*y* = 0 (*ω* > 0) : *A* cos(*ωx*) + *B* sin(*ωx*).", "Deux conditions initiales : *A* = *y*(0) et *B* = *y*′(0)/*ω*."],
  // les exposants à indice (e^{r₁x}) tombent à 7 px sur la scène comme dans le panneau du téléphone : exp(…), indices ordinaires
  ["*y*″ + *ay*′ + *by* = 0 : équation caractéristique *r*^{2} + *ar* + *b* = 0.", "Δ > 0, racines *r*_{1} et *r*_{2} : *A* exp(*r*_{1}*x*) + *B* exp(*r*_{2}*x*) ; Δ = 0, racine double *r*_{0} : (*Ax* + *B*) exp(*r*_{0}*x*)."],
  ["Δ < 0 (*r* = α ± *i*β) : *e*^{α*x*}(*A* cos β*x* + *B* sin β*x*).", "En *x* = 0 : *A* = *y*(0) et *y*′(0) = α*A* + β*B*."],
  ["En SM, un changement de fonction *z* = *y* − *g* ramène au cours.", "Et en physique, on reconnaît les équations RC, RL et LC."],
];

/** le même mini-balisage, en HTML (le panneau du téléphone) */
export function acquisHTML() {
  const h = (t) => String(t)
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
    .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
    .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
    .replace(/[₀₁₂]/g, (c) => `<sub>${c.charCodeAt(0) - 0x2080}</sub>`)
    .replace(/ ([:;=<>≠±∈]) /g, "\u00a0$1\u00a0");
  return `<ol class="acquis" style="margin:0 0 .6em;padding-left:1.4em">${ACQUIS.map(([a, b]) => `<li style="margin:.35em 0">${h(a)}<br><small>${h(b)}</small></li>`).join("")}</ol>`;
}

export function scenesC(ctx, O, PIEGES) {
  const { E, clamp, show, scene } = ctx;
  const { fx, setFx } = O;

  scene("quiz", {
    p: { qi: 0, rv: 0 },
    build(g) {
      g = E("g", { class: "ed-quiz" }, g);
      this.tag = fx(g, 500, 190, "", "t-sous", "middle");
      this.big = fx(g, 500, 300, "", "t-big2 s-ink", "middle");
      // au téléphone : la formule centrale tient sur deux lignes, en grand (ed.css, .ed-tel) ; la fonction fx lit __fs pour
      // placer les exposants, on lui donne la taille réelle des lignes
      this.bigT = [0, 1].map((i) => { const t = fx(g, 500, 290 + i * 66, "", "t-big2 s-ink ed-tel", "middle"); t.__fs = 48; return t; });
      this.ls = [0, 1, 2].map((i) => fx(g, 500, 390 + i * 50, "", i === 2 ? "t-lab s-dim" : "t-lab2 s-ink", "middle"));
    },
    render() {
      if (this.g.ownerSVGElement) this.g.ownerSVGElement.classList.remove("ed-vide");
      const tel = typeof matchMedia === "function" && matchMedia("(max-width: 639px)").matches;
      const q = PIEGES[Math.round(this.p.qi)];
      setFx(this.tag, q.tag); setFx(this.big, q.big);
      const l2 = q.big2 || [q.big];
      this.bigT.forEach((t, i) => { setFx(t, l2[i] || ""); show(t, tel && l2[i] ? 1 : 0); });
      show(this.big, tel ? 0 : 1);
      this.ls.forEach((t, i) => {
        setFx(t, q.lignes[i] || "");
        t.setAttribute("y", (tel ? 440 + (i === 2 ? 4 : 0) + i * 54 : 390 + i * 50));
        show(t, q.lignes[i] ? clamp(this.p.rv - i, 0, 1) : 0);
      });
    },
  });

  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink");
      const I = ACQUIS;
      this.items = I.map((l, i) => {
        const gg = E("g", {}, g), y = 170 + i * 84;
        E("text", { x: 90, y: y + 8, class: "t-cle s-a", text: String(i + 1) }, gg);
        fx(gg, 140, y, l[0], "t-lab2 s-ink");
        fx(gg, 140, y + 30, l[1], "t-lab s-dim");
        return gg;
      });
    },
    render() {
      const tel = typeof matchMedia === "function" && matchMedia("(max-width: 639px)").matches;
      // au téléphone, les six acquis passent dans le panneau (texte lisible) : la scène entière est masquée
      if (this.g.ownerSVGElement) this.g.ownerSVGElement.classList.toggle("ed-vide", tel);
      this.items.forEach((g, i) => {
        const o = tel ? 0 : clamp(this.p.n - i, 0, 1);
        g.style.opacity = o;
        g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`);
      });
    },
  });
}
