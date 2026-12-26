/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Hérédité liée au sexe et codominance », copies de `transmission` (transmission-scenes-c.js), au
 * contenu près :
 *   · `bac`  : l'énoncé d'un exercice, mot pour mot, une page par exercice (`ex` 0 ou 1) ; il reste affiché ;
 *   · `quiz` : le rappel de la mi-parcours et les trois questions du bilan ;
 *   · `end`  : ce que l'élève a compris.
 * Aucune couleur écrite en dur.
 */
export function scenesC(ctx, O, BAC, QUIZ, FIN) {
  const { E, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;

  /* ---------- l'énoncé du bac ---------- */
  // les premiers mots d'une ligne en gras, comme dans le sujet : « Croisement 1 : »
  const gras = (t, n) => {
    const s = t.querySelector("tspan"), b = s.cloneNode(false), m = s.textContent;
    b.textContent = m.slice(0, n); b.setAttribute("font-weight", "700"); s.textContent = m.slice(n); t.insertBefore(b, s);
  };
  scene("bac", {
    p: { ex: 0, z: -1 },
    build(g) {
      this.ti = titre(g, "", ""); this.ti.T.setAttribute("y", 84);   // sous l'étiquette de la session, même sur un petit téléphone
      this.pg = BAC.map((B) => {
        const gg = E("g", {}, g); let y = 134; const zones = [];
        B.blocs.forEach((b) => {
          const y0 = y - 32, r = E("rect", { x: 24, y: y0, width: 952, height: b.l.length * B.pas + 8, rx: 8, class: "reg f-a" }, gg);
          b.l.forEach((t, i) => { const el = fx(gg, 40, y, t, "t-lab s-ink", "start", B.fs); if (i === 0 && b.gras) gras(el, b.gras); y += B.pas; });
          y += 16; zones.push(r);
        });
        return { gg, zones };
      });
    },
    render() {
      const k = Math.round(this.p.ex);
      this.ti.set(BAC[k].titre, "");
      this.pg.forEach((q, i) => { show(q.gg, i === k ? 1 : 0); q.zones.forEach((r, j) => show(r, j === Math.round(this.p.z) ? 1 : 0)); });
    },
  });

  /* ---------- le rappel et les questions du bilan ---------- */
  scene("quiz", {
    p: { qi: 0, rv: 0 },
    build(g) {
      this.tag = fx(g, 500, 120, "", "t-sous", "middle", 30);
      this.l = [0, 1, 2, 3].map((i) => fx(g, 500, 210 + i * 66, "", "t-lab2 s-ink", "middle", 38));
      this.r = [0, 1, 2].map((i) => fx(g, 500, 530 + i * 58, "", "t-lab2 s-a", "middle", 36));
    },
    render() {
      const q = QUIZ[Math.round(this.p.qi)], rv = clamp(this.p.rv, 0, 1);
      setFx(this.tag, q.tag);
      this.l.forEach((t, i) => setFx(t, q.l[i] || "")); this.r.forEach((t, i) => { setFx(t, q.r[i] || ""); show(t, clamp(rv * 3 - i, 0, 1)); });
    },
  });

  /* ---------- ce que l'élève sait maintenant ---------- */
  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 60, 96, "Ce que tu as compris", "t-titre s-ink", "start", 32);
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), y = 170 + i * 108;
        fx(gg, 60, y + 16, String(i + 1), "t-cle s-ink", "start", 40);
        fx(gg, 116, y, l[0], i === FIN.length - 1 ? "t-lab2 s-a" : "t-lab2 s-ink", "start", 31); fx(gg, 116, y + 40, l[1], "t-lab2 s-dim hs-fin2", "start", 29);
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
