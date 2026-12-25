/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'atome et la mécanique de Newton », première partie.
 *
 * `prisme` : le montage (lampe, prisme, écran) et une ou deux bandes, l'écran vu de face.
 *     app 0/1 le montage ; Ag, Bg le genre de chaque bande (voir `bande`), Ak, Bk leur apparition (0 → 1), At, Bt leur nom, Bo 0/1 la seconde bande ;
 *     lam : "H" les quatre raies de l'hydrogène, "Na" la raie du sodium, "laser" celle du sujet PC 2015 N ; fl 0 → 1 : une flèche vers le violet
 * `mobile` : dec "paire" : deux corps, leurs forces ; n1, n2 leurs noms, dbl 0/1 : la distance peut doubler, kr de 1 à 2 ; fo la longueur des flèches (0 → 1), sens (1 : attirent,
 *            −1 : repoussent), l1, l2 deux lignes écrites dessous, kt leur apparition ;
 *            dec "sat" : deux satellites, av 0 → 1 ; la vitesse suit v = √(G·M/r) ;
 *            dec "atome" : un électron autour du noyau ; rr 0 → 1 : sa distance parcourt toutes les valeurs
 */
import { bande, BANDE, P15 } from "./atome-outils";
import { outilsDessin } from "./lois-de-newton-dessin";

export function scenesA(ctx, O) {
  const { E, scene, lerp } = ctx;
  const { titre, lab, setFx } = O;
  const { L, setC, fleche, ou } = outilsDessin(ctx);

  scene("prisme", {
    p: { tit: "", sub: "", app: 0, Ag: "vide", Ak: 0, At: "", Bo: 0, Bg: "vide", Bk: 0, Bt: "", lam: "H", fl: 0 },
    build(g) {
      this.ti = titre(g, "", ""); this.ti.S.classList.add("sous-titre");
      const a = (this.app = E("g", {}, g));
      E("circle", { cx: 150, cy: 242, r: 38, class: "cell k-ink", "stroke-width": 4 }, a);
      E("path", { d: "M128 242q11 -26 22 0t22 0", class: "k-ink nofill", "stroke-width": 3 }, a);
      lab(a, 150, 317, "lampe", "nw-s s-ink", "middle");
      L(a, "k-ink", 5, 270, 143, 270, 221); L(a, "k-ink", 5, 270, 237, 270, 315);
      L(a, "k-ink", 4, 188, 238, 445, 208);
      E("path", { d: "M500 110L590 270H410Z", class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, a);
      lab(a, 500, 312, "prisme", "nw-s s-ink", "middle");
      L(a, "k-ink", 4, 445, 208, 555, 208);
      for (let i = 0; i < 8; i++) L(a, "k-dim", 2.5, 555, 208, 838, 238 + i * 12);   // le prisme dévie vers sa base : tout l’éventail descend
      L(a, "k-ink", 7, 842, 215, 842, 345); lab(a, 842, 382, "écran", "nw-s s-ink", "middle");
      this.b = {};
      for (const [k, lams] of [["H", undefined], ["Na", [BANDE.sodium]], ["laser", [P15.lam]]]) {
        const gg = E("g", {}, g), A = E("g", {}, gg), B = E("g", {}, gg);
        this.b[k] = { g: gg, A, B, bA: bande(ctx, O, A, { x0: 150, x1: 850, y: 0, h: 70, lams }), bB: bande(ctx, O, B, { x0: 150, x1: 850, y: 0, h: 70, lams }), tA: lab(A, 150, -18, "", "nw-l s-ink", "start"), tB: lab(B, 150, -18, "", "nw-l s-ink", "start") };
      }
      this.f = E("g", {}, g); const F = fleche(this.f, "a", 5); F.set(560, 470, 260, 470); lab(this.f, 410, 512, "vers le violet", "nw-l s-a", "middle");
    },
    render() {
      const p = this.p; this.ti.set(p.tit, p.sub);
      this.app.style.opacity = ou(p.app);
      const app = p.app > 0.5, yA = app ? 420 : p.Bo ? 230 : 330, yB = app ? 570 : 430;
      for (const k of Object.keys(this.b)) {
        const o = this.b[k]; o.g.style.display = k === p.lam ? "" : "none"; if (k !== p.lam) continue;
        o.A.setAttribute("transform", `translate(0 ${yA})`); o.B.setAttribute("transform", `translate(0 ${yB})`); o.B.style.display = p.Bo ? "" : "none";
        setFx(o.tA, p.At); setFx(o.tB, p.Bt); o.bA.set(p.Ag, p.Ak); o.bB.set(p.Bg, p.Bk);
      }
      this.f.style.opacity = ou(p.fl);
    },
  });

  const PI = Math.PI;
  scene("mobile", {
    p: { dec: "paire", tit: "", sub: "", n1: "", n2: "", kr: 1, dbl: 0, fo: 0, sens: 1, l1: "", l2: "", kt: 0, av: 0, rr: 0 },
    build(g) {
      this.ti = titre(g, "", ""); this.ti.S.classList.add("sous-titre");
      /* deux corps */
      const a = (this.gp = E("g", {}, g));
      this.f1 = fleche(a, "a", 7); this.f2 = fleche(a, "a", 7);
      this.c1 = E("circle", { r: 34, class: "cell k-ink", "stroke-width": 4 }, a); this.c2 = E("circle", { r: 34, class: "cell k-ink", "stroke-width": 4 }, a);
      this.t1 = lab(a, 0, 0, "", "nw-g s-ink", "middle"); this.t2 = lab(a, 0, 0, "", "nw-g s-ink", "middle");
      this.cote = E("path", { class: "k-dim nofill", "stroke-width": 2.5 }, a); this.tr = lab(a, 0, 0, "*r*", "nw-g s-ink", "middle");
      this.l1 = lab(a, 500, 560, "", "nw-g s-ink", "middle"); this.l2 = lab(a, 500, 612, "", "nw-g s-ink", "middle");
      /* deux satellites */
      const s = (this.gs = E("g", {}, g)); this.R = [130, 255];
      this.R.forEach((r) => E("circle", { cx: 500, cy: 400, r, class: "k-dim nofill", "stroke-width": 2.5, "stroke-dasharray": "8 8" }, s));
      this.arc = this.R.map((_, i) => E("path", { class: `${i ? "k-ink" : "k-a"} nofill`, "stroke-width": 7, "stroke-linecap": "round" }, s));
      E("circle", { cx: 500, cy: 400, r: 66, class: "cell k-ink", "stroke-width": 4 }, s); lab(s, 500, 410, "Terre", "nw-s s-ink", "middle");
      this.sat = this.R.map(() => E("rect", { x: -13, y: -13, width: 26, height: 26, class: "s-ink" }, s));
      /* un atome */
      const t = (this.ga = E("g", {}, g));
      this.an = E("circle", { cx: 500, cy: 400, class: "k-dim nofill", opacity: 0.35 }, t);
      this.or = E("circle", { cx: 500, cy: 400, class: "k-ink nofill", "stroke-width": 2.5, "stroke-dasharray": "8 8" }, t);
      E("circle", { cx: 500, cy: 400, r: 26, class: "cell k-ink", "stroke-width": 4 }, t); lab(t, 500, 411, "+", "nw-g s-ink", "middle");
      this.el = E("circle", { r: 14, class: "s-ink" }, t); this.elT = lab(t, 0, 0, "électron", "nw-s s-ink", "start"); lab(t, 500, 460, "noyau", "nw-s s-ink", "middle");
    },
    render() {
      const p = this.p, d = p.dec; this.ti.set(p.tit, p.sub);
      this.gp.style.display = d === "paire" ? "" : "none"; this.gs.style.display = d === "sat" ? "" : "none"; this.ga.style.display = d === "atome" ? "" : "none";
      if (d === "paire") {
        const y = 330;
        const x1 = p.dbl ? 190 : 270, x2 = p.dbl ? 190 + 290 * p.kr : 730;
        setC(this.c1, x1, y); setC(this.c2, x2, y);
        setFx(this.t1, p.n1); setFx(this.t2, p.n2);
        for (const [t, x] of [[this.t1, x1], [this.t2, x2]]) { t.setAttribute("x", x.toFixed(1)); t.setAttribute("y", y - 54); }
        const l = (p.dbl ? 100 / (p.kr * p.kr) : 120) * ou(p.fo), s = p.sens;
        this.f1.set(x1 + s * 36, y, x1 + s * (36 + l), y); this.f2.set(x2 - s * 36, y, x2 - s * (36 + l), y);
        this.f1.g.style.opacity = this.f2.g.style.opacity = p.fo > 0.01 ? 1 : 0;
        this.cote.setAttribute("d", `M${x1.toFixed(1)} 410V440M${x2.toFixed(1)} 410V440M${x1.toFixed(1)} 425H${x2.toFixed(1)}`);
        this.tr.setAttribute("x", ((x1 + x2) / 2).toFixed(1)); this.tr.setAttribute("y", 470); setFx(this.tr, p.kr > 1.5 ? "2*r*" : "*r*"); this.tr.style.opacity = p.kr > 1.01 && p.kr < 1.99 ? 0 : 1;   // en chemin, la distance n’est ni r ni 2r
        setFx(this.l1, p.l1); setFx(this.l2, p.l2); this.l1.style.opacity = this.l2.style.opacity = ou(p.kt);
      } else if (d === "sat") {
        this.R.forEach((r, i) => {
          const a0 = -PI / 2, a = a0 + 1.05 * ou(p.av) * (this.R[1] / r) ** 1.5, X = (u) => 500 + r * Math.cos(u), Y = (u) => 400 + r * Math.sin(u);
          this.sat[i].setAttribute("transform", `translate(${X(a).toFixed(1)} ${Y(a).toFixed(1)}) rotate(${((a * 180) / PI).toFixed(1)})`);
          this.arc[i].setAttribute("d", a - a0 < 0.01 ? "M0 0" : `M${X(a0).toFixed(1)} ${Y(a0).toFixed(1)}A${r} ${r} 0 ${a - a0 > PI ? 1 : 0} 1 ${X(a).toFixed(1)} ${Y(a).toFixed(1)}`);
        });
      } else {
        const r0 = 100, r = lerp(r0, 270, ou(p.rr)), a = -0.5;
        this.or.setAttribute("r", r.toFixed(1)); this.an.setAttribute("r", ((r + r0) / 2).toFixed(1)); this.an.setAttribute("stroke-width", (r - r0).toFixed(1));
        const x = 500 + r * Math.cos(a), y = 400 + r * Math.sin(a); setC(this.el, x, y); this.elT.setAttribute("x", (x + 24).toFixed(1)); this.elT.setAttribute("y", (y + 4).toFixed(1));
      }
    },
  });
}
