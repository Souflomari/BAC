/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Dérivation et étude de fonctions », deuxième partie : `quiz` (Fermat vers 1636, puis
 * trois copies fautives du bilan) et `end` (ce que tu as compris). Copie adaptée de limites-scenes-c.js.
 * Aucune couleur écrite en dur : les classes de pilote.css seulement.
 */
export function scenesC(ctx, O, PIEGES) {
  const { E, clamp, show, scene } = ctx;
  const { fx, setFx } = O;

  scene("quiz", {
    p: { qi: 0, rv: 0 },
    build(g) {
      this.tag = fx(g, 500, 190, "", "t-sous", "middle");
      this.big = fx(g, 500, 300, "", "t-big2 s-ink", "middle");
      this.ls = [0, 1, 2, 3].map((i) => fx(g, 500, 386 + i * 48, "", i === 3 ? "t-lab s-dim" : "t-lab2 s-ink", "middle"));
    },
    render() {
      const q = PIEGES[Math.round(this.p.qi)];
      setFx(this.tag, q.tag); setFx(this.big, q.big);
      this.ls.forEach((t, i) => {
        setFx(t, q.lignes[i] || "");
        show(t, q.lignes[i] ? clamp(this.p.rv - i, 0, 1) : 0);
      });
    },
  });

  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink");
      const I = [
        ["*f*′(*a*) est la pente de la tangente au point d’abscisse *a*.", "Dérivable entraîne continue ; la réciproque est fausse."],
        ["Règles : (*uv*)′ = *u*′*v* + *uv*′ ; (*u*/*v*)′ = (*u*′*v* − *uv*′)/*v*^{2}.", "Composée : (*u* ∘ *v*)′ = *v*′ · (*u*′ ∘ *v*), toujours avec *v*′."],
        ["Le signe de *f*′ donne la monotonie sur chaque intervalle.", "*f*′(*a*) = 0 ne suffit pas : un extremum exige un changement de signe."],
        ["Un minimum strictement positif prouve *f* > 0 sur tout l’intervalle.", "Graphiquement, *f*(*x*) ≤ *g*(*x*) se lit là où (*C*_{*f*}) est sous (*C*_{*g*})."],
        ["*f*″ > 0 : courbe convexe ; *f*″ < 0 : courbe concave.", "Point d’inflexion : *f*″ change de signe en un point du domaine."],
        ["Branches infinies : lim *f*(*x*)/*x* puis, si fini ≠ 0, lim (*f*(*x*) − *ax*).", "Fini → asymptote oblique ; infini → branche parabolique."],
      ];
      this.items = I.map((l, i) => {
        const gg = E("g", {}, g), y = 170 + i * 84;
        E("text", { x: 90, y: y + 8, class: "t-cle s-a", text: String(i + 1) }, gg);
        fx(gg, 140, y, l[0], "t-lab2 s-ink");
        fx(gg, 140, y + 30, l[1], "t-lab s-dim");
        return gg;
      });
    },
    render() {
      this.items.forEach((g, i) => {
        const o = clamp(this.p.n - i, 0, 1);
        g.style.opacity = o;
        g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`);
      });
    },
  });
}
