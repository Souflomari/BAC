/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Dérivation et étude de fonctions », les trois copies du bilan (`quiz`) et la carte métier.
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

  /* ---------- le métier : la vitesse du train, essai après essai ---------- */
  scene("metier", {
    p: { n: 0 },
    build(g) {
      O.titre(g, "La même question, sur des rails", "le train à grande vitesse, entre Tanger et Kénitra");
      const L = [["320", "km/h", "le 20 octobre 2017", 250], ["357", "km/h", "le 4 mai 2018", 279]];
      this.L = L.map(([v, u, d, h], i) => {
        const gg = E("g", {}, g), x = 340 + 320 * i;
        E("rect", { x: x - 75, y: 560 - h, width: 150, height: h, class: i ? "s-a" : "s-ink" }, gg);
        fx(gg, x, 540 - h, `${v} ${u}`, "t-cle s-ink", "middle");
        fx(gg, x, 600, d, "t-lab s-ink", "middle");
        return gg;
      });
      E("line", { x1: 180, x2: 820, y1: 560, y2: 560, class: "k-ink", "stroke-width": 3 }, g);
    },
    render() { this.L.forEach((gg, i) => show(gg, clamp(this.p.n - i, 0, 1))); },
  });
}
