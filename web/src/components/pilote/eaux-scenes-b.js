/* eslint-disable */
// @ts-nocheck
/**
 * Scène `carte` de « Des tonnes de poissons morts » : un lieu dessiné et ses repères (patron : `schema` de « Respiration et fermentation »).
 * Un lieu à la fois (`lieu`) : la Moulouya, l'oued et sa décharge, la rivière et sa laiterie, la vase, le verre, le lac en coupe, la nappe en coupe.
 * Le lac : engrais (`nut`), algues (`alg`), algues mortes et lumière (`mort`), dioxygène du fond (`fond`, 1 : plein), êtres vivants (`vie`), fond caché (`cache`).
 * `r` : ce que la réponse révèle. Aucun poisson n'est dessiné mort.
 */
import { BOUFEKRANE, clamp, fr } from "./eaux-outils.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesB(ctx, O) {
  const { E, scene } = ctx;
  const { fx, setFx, titre, show, fleche, graine } = O;

  const poisson = (g, x, y, k = 1, sens = 1) => { const gg = E("g", { transform: `translate(${x} ${y}) scale(${k * sens} ${k})` }, g); E("path", { d: "M-44 0 Q-6 -32 34 0 Q-6 32 -44 0 Z M-40 0 L-68 -20 L-68 20 Z", class: "s-bg k-ink", "stroke-width": 4.5, "stroke-linejoin": "round" }, gg); E("circle", { cx: 15, cy: -5, r: 4, class: "s-ink" }, gg); return gg; };
  const usine = (g, x, y) => { E("path", { d: `M${x - 62} ${y} L${x - 62} ${y - 52} L${x - 30} ${y - 78} L${x - 30} ${y - 52} L${x + 2} ${y - 78} L${x + 2} ${y - 52} L${x + 24} ${y - 52} L${x + 24} ${y - 118} L${x + 48} ${y - 118} L${x + 48} ${y - 52} L${x + 62} ${y - 52} L${x + 62} ${y} Z`, class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g); };
  const maison = (g, x, y, k = 1) => E("path", { d: `M${x - 28 * k} ${y} L${x - 28 * k} ${y - 34 * k} L${x} ${y - 62 * k} L${x + 28 * k} ${y - 34 * k} L${x + 28 * k} ${y} Z`, class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g);
  const repere = (g, x, y, t) => { E("circle", { cx: x, cy: y, r: 36, class: "s-bg k-ink", "stroke-width": 5 }, g); fx(g, x, y + 11, t, "ea-n s-ink", "middle"); };
  const bande = (g, y, h) => { E("rect", { x: 20, y, width: 960, height: h, class: "ea-eau" }, g); [y, y + h].forEach((v) => E("line", { x1: 20, y1: v, x2: 980, y2: v, class: "k-line", "stroke-width": 3 }, g)); };

  const LIEUX = {
    /* la Moulouya et son affluent : aucune mesure */
    moulouya(g) {
      E("path", { d: "M20 560 C260 500 520 620 980 520", class: "ea-fleuve", "stroke-width": 130 }, g);
      E("path", { d: "M330 110 C340 260 460 330 540 502", class: "ea-fleuve", "stroke-width": 56 }, g);
      usine(g, 180, 290); fx(g, 180, 335, "sucrerie", "ea-p s-ink", "middle");
      [560, 625, 690].forEach((x, i) => maison(g, x, 262 + (i % 2) * 14, 1)); fx(g, 625, 325, "ville de Zaio", "ea-p s-ink", "middle");
      fx(g, 420, 170, "oued Sebra", "ea-p s-dim", "start");
      fleche(g, 248, 262, 332, 262, "ink", 5); fleche(g, 520, 262, 405, 282, "ink", 5);
      fx(g, 90, 665, "la Moulouya", "ea-n s-ink", "start"); fleche(g, 780, 655, 900, 640, "dim", 5);
      poisson(g, 210, 545, 1); poisson(g, 800, 552, 0.85); poisson(g, 690, 582, 0.7);
    },
    /* l'oued Boufekrane : une station avant, une station après */
    decharge(g) {
      bande(g, 400, 100);
      E("path", { d: "M400 392 Q430 300 480 318 Q520 262 560 320 Q610 310 625 392 Z", class: "cell", "stroke-width": 4 }, g);
      [[450, 360], [490, 340], [540, 350], [575, 368], [515, 372]].forEach(([x, y], i) => E("rect", { x: x - 11, y: y - 9, width: 22, height: 17, transform: `rotate(${i * 23} ${x} ${y})`, class: "s-bg k-ink", "stroke-width": 3.5 }, g));
      fx(g, 512, 240, "décharge publique", "ea-n s-ink", "middle");
      repere(g, 170, 450, "S₁"); repere(g, 840, 450, "S₂");
      fleche(g, 330, 450, 640, 450, "dim", 6);
      fx(g, 170, 570, "dioxygène", "ea-p s-dim", "middle"); fx(g, 840, 570, "dioxygène", "ea-p s-dim", "middle");
      fx(g, 170, 625, `${fr(BOUFEKRANE.S1.o2)} mg/L`, "ea-g s-ink", "middle"); fx(g, 840, 625, `${fr(BOUFEKRANE.S2.o2)} mg/L`, "ea-g s-ink", "middle");
      this.suite = E("g", {}, g); [455, 512, 570].forEach((x) => fleche(this.suite, x, 396, x + 16, 440, "a", 6));
    },
    /* la laiterie du rappel */
    laiterie(g) {
      bande(g, 400, 100); usine(g, 230, 380); fx(g, 230, 225, "laiterie", "ea-n s-ink", "middle");
      fleche(g, 230, 384, 246, 440, "ink", 6); fleche(g, 360, 450, 620, 450, "dim", 6);
      repere(g, 800, 450, "?"); fx(g, 800, 560, "quelques kilomètres", "ea-p s-ink", "middle"); fx(g, 800, 598, "plus bas", "ea-p s-ink", "middle");
      this.lait = E("g", {}, g); fx(this.lait, 800, 360, "dioxygène en baisse", "ea-n s-a", "middle");
    },
    /* la vase, lundi */
    vase(g) {
      E("rect", { x: 60, y: 150, width: 880, height: 270, class: "ea-eau" }, g); E("line", { x1: 60, y1: 150, x2: 940, y2: 150, class: "k-line", "stroke-width": 3 }, g);
      E("rect", { x: 60, y: 420, width: 880, height: 190, class: "cell" }, g);
      fx(g, 90, 200, "l’eau, lundi", "ea-n s-ink"); fx(g, 90, 240, "bien oxygénée", "ea-p s-ink"); fx(g, 90, 590, "la vase", "ea-n s-ink");
      const larve = (x, y, absent) => { const gg = E("g", { transform: `translate(${x} ${y})` }, g), a = { class: absent ? "nofill k-dim" : "s-bg k-ink", "stroke-width": 4.5, ...(absent ? { "stroke-dasharray": "9 8" } : {}) };
        E("ellipse", { cx: 0, cy: 0, rx: 50, ry: 17, ...a }, gg); [-26, 0, 26].forEach((dx) => { E("path", { d: `M${dx} 16 L${dx - 10} 36 M${dx} -16 L${dx - 10} -36`, ...a }, gg); }); E("path", { d: "M-48 0 L-86 -14 M-48 0 L-88 0 M-48 0 L-86 14", ...a }, gg); };
      larve(420, 392, true); larve(620, 380, true); larve(820, 392, true);
      fx(g, 620, 300, "disparus", "ea-p s-ink", "middle");
      [[330, 500], [540, 530], [760, 495]].forEach(([x, y]) => E("path", { d: `M${x} ${y} q18 -22 36 0 t36 0 t36 0`, class: "k-ink nofill", "stroke-width": 8, "stroke-linecap": "round" }, g));
      fx(g, 640, 590, "des vers sont encore là", "ea-p s-ink", "middle");
      this.avant = E("g", {}, g); fx(this.avant, 500, 668, "avant lundi : l’eau a manqué de dioxygène", "ea-n s-a", "middle");
    },
    /* un verre d'eau limpide */
    verre(g) {
      E("path", { d: "M300 170 L335 560 L565 560 L600 170", class: "k-ink nofill", "stroke-width": 7, "stroke-linejoin": "round" }, g);
      E("path", { d: "M309 260 L334 555 L566 555 L591 260 Z", class: "ea-eau" }, g);
      this.limpide = E("g", {}, g); fx(this.limpide, 450, 640, "limpide, sans odeur", "ea-p s-ink", "middle");
      this.ana = E("g", {}, g); fx(this.ana, 450, 640, "20 bactéries fécales dans 100 mL", "ea-n s-a", "middle");
      const R = graine(17); for (let i = 0; i < 20; i++) E("path", { d: `M${f1(350 + R() * 195)} ${f1(300 + R() * 230)} l15 9`, class: "k-a nofill", "stroke-width": 8, "stroke-linecap": "round" }, this.ana);
    },
    /* un lac en coupe */
    lac(g) {
      E("path", { d: "M60 190 L940 190 L850 600 L150 600 Z", class: "ea-eau" }, g); E("path", { d: "M60 190 L150 600 L850 600 L940 190", class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, g);
      this.lum = [230, 420, 610, 800].map((x) => E("line", { x1: x, y1: 200, x2: x - 26, y2: 540, class: "k-line", "stroke-width": 5, "stroke-dasharray": "3 16", "stroke-linecap": "round" }, g));
      const R = graine(31);
      this.algues = Array.from({ length: 58 }, (_, i) => E("ellipse", { cx: f1(100 + ((i * 97) % 800) + R() * 14), cy: f1(203 + R() * 42), rx: 14, ry: 7, class: "s-ink" }, g));
      this.morts = Array.from({ length: 30 }, (_, i) => ({ y: 558 + R() * 34, e: E("ellipse", { cx: f1(180 + ((i * 131) % 640)), cy: 260, rx: 11, ry: 5.5, class: "s-dim" }, g) }));
      this.nut = E("g", {}, g); fx(this.nut, 24, 126, "nitrates et phosphates", "ea-p s-ink", "start"); fleche(this.nut, 70, 142, 118, 204, "ink", 6);
      this.vie = [poisson(g, 350, 375, 0.9), poisson(g, 590, 395, 0.8), poisson(g, 480, 310, 0.7)];
      this.vieAbs = E("g", {}, g); fx(this.vieAbs, 470, 440, "les êtres vivants meurent", "ea-n s-ink", "middle");
      // la jauge du dioxygène au fond
      this.jg = E("g", {}, g); fx(this.jg, 500, 655, "dioxygène au fond", "ea-p s-ink", "middle"); E("rect", { x: 300, y: 668, width: 400, height: 28, class: "s-bg k-ink", "stroke-width": 4 }, this.jg);
      this.jv = E("rect", { x: 302, y: 670, width: 396, height: 24, class: "s-b" }, this.jg);
      this.cache = E("g", {}, g); E("path", { d: "M99 370 L901 370 L850 600 L150 600 Z", class: "cell", "stroke-width": 4 }, this.cache); fx(this.cache, 500, 505, "le fond : ?", "ea-g s-ink", "middle");
      fx(g, 976, 160, "algues en surface", "ea-p s-ink", "end").setAttribute("data-alg", "1");
    },
    /* le champ, le sol, la nappe et le puits, en coupe */
    nappe(g) {
      E("rect", { x: 40, y: 270, width: 920, height: 250, class: "cell" }, g); E("rect", { x: 40, y: 520, width: 920, height: 130, class: "ea-eau" }, g);
      fx(g, 60, 625, "la nappe", "ea-n s-ink"); fx(g, 60, 500, "le sol", "ea-n s-ink");
      E("line", { x1: 40, y1: 270, x2: 960, y2: 270, class: "k-ink", "stroke-width": 5 }, g);
      for (let x = 90; x <= 430; x += 48) E("path", { d: `M${x} 268 L${x} 215 M${x} 240 q-15 -6 -17 -24 M${x} 232 q15 -6 17 -24`, class: "k-ink nofill", "stroke-width": 5, "stroke-linecap": "round" }, g);
      fx(g, 260, 170, "champ, engrais en excès", "ea-p s-ink", "middle");
      E("rect", { x: 745, y: 225, width: 90, height: 385, class: "s-bg k-ink", "stroke-width": 5 }, g); E("rect", { x: 748, y: 540, width: 84, height: 67, class: "ea-eau" }, g); E("path", { d: "M725 225 L790 160 L855 225 Z", class: "s-bg k-ink", "stroke-width": 5, "stroke-linejoin": "round" }, g);
      fx(g, 875, 215, "puits", "ea-n s-ink");
      E("line", { x1: 470, y1: 236, x2: 715, y2: 236, class: "k-dim", "stroke-width": 3 }, g); fx(g, 592, 222, "100 m", "ea-p s-dim", "middle");
      this.traj = E("g", {}, g); [175, 268, 360].forEach((x) => fleche(this.traj, x, 290, x + 12, 535, "a", 7)); fleche(this.traj, 400, 585, 735, 585, "a", 7); fx(this.traj, 390, 400, "l’eau descend", "ea-n s-a"); fx(this.traj, 390, 440, "avec les nitrates", "ea-n s-a");
    },
  };

  scene("carte", {
    p: { lieu: "moulouya", r: 0, nut: 0, alg: 0, mort: 0, fond: 1, vie: 1, cache: 0, jg: 0, ti: "", su: "" },
    build(g) { this.T = titre(g); this.G = {}; for (const k in LIEUX) { this.G[k] = E("g", {}, g); LIEUX[k].call(this, this.G[k]); } this.tAlg = this.G.lac.querySelector ? this.G.lac.querySelector("[data-alg]") : null; },
    render() {
      const p = this.p, r = clamp(p.r, 0, 1);
      this.T.set(p.ti, p.su);
      for (const k in this.G) show(this.G[k], p.lieu === k ? 1 : 0);
      [this.suite, this.lait, this.avant, this.traj].forEach((x) => show(x, r)); show(this.limpide, 1 - r * 2); show(this.ana, r * 2 - 1);
      // le lac
      const a = clamp(p.alg, 0, 1), m = clamp(p.mort, 0, 1);
      this.algues.forEach((e, i) => show(e, clamp(a * 60 - i, 0, 1)));
      if (this.tAlg) show(this.tAlg, a);
      this.morts.forEach((x) => { x.e.setAttribute("cy", f1(262 + (x.y - 262) * m)); show(x.e, clamp(m * 3, 0, 1)); });
      this.lum.forEach((l) => l.setAttribute("y2", f1(540 - 290 * m)));
      show(this.nut, p.nut); show(this.jg, p.jg); this.jv.setAttribute("width", f1(396 * clamp(p.fond, 0, 1)));
      this.vie.forEach((v) => show(v, p.vie * (1 - clamp(p.cache, 0, 1)))); show(this.vieAbs, (0.5 - p.vie) * 2 * (1 - clamp(p.cache, 0, 1)));
      show(this.cache, p.cache);
    },
  });
}
