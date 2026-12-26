/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Respiration cellulaire et fermentation », deuxième moitié :
 *   · `schema` : la mitochondrie en coupe à légender (jeu `mito`, six repères), puis le schéma de synthèse (jeu
 *     `synthese` : des blocs à placer, des liaisons à tracer, l'ATP de chaque voie) ;
 *   · `niveaux` : la chute des électrons de marche en marche (jeu `chaine`), puis la petite chute de la
 *     fermentation (jeu `ferm`) ; positions QUALITATIVES, dites telles (« niveaux non à l'échelle ») ;
 *   · `barrage` : la figure-clé, UNE mitochondrie en coupe. Copie adaptée de `circuit` (dipole-rc) : la boucle devient
 *     le trajet des H⁺ (matrice → complexes → espace intermembranaire → sphère pédonculée → matrice) ; la lampe,
 *     une turbine et un compteur d'ATP ; l'interrupteur, l'arrivée d'O₂ ; la branche parallèle, la fuite.
 *     Exactitude : l'O₂ est réduit côté matrice, l'ATP sort côté matrice, les H⁺ pompés sont pris côté matrice.
 *
 * `barrage` : paramètres
 *   e     0 → 1  électrons en mouvement          pomp  0 → 1  pompes actives            H    0 → 1  entassement des H⁺
 *   sens  0 → 1  flèches des H⁺                  syn   0 → 1  turbine et compteur d'ATP  sk   0 → 1  compteur et jauge visibles
 *   stock 0 → 1  jauge « ATP de la cellule »     ph    0 → 1  pH-mètre                   fuite 0 → 1 fuite   chal 0 → 1 chaleur
 *   cn    0 → 1  croix sur C_IV                  o2    1 / 0  arrivée d'O₂               r    part de R (0,5 à l'équilibre)
 *   gly   1 / 0  robinet de glycolyse            nm    0 / 1  noms
 *   sn    0 / 1  la sphère se nomme « ATP synthase » (0 : « sphère pédonculée » seule)
 * Couleurs : des classes seulement. Mouvement : des classes CSS (`rf-flow`, `rf-spin`), coupées si l'élève préfère moins
 * de mouvement.
 */
import { REPERES, BLOCS, LIENS, SYNTH_ATP, NB } from "./respiration-fermentation-outils.js";

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const f1 = (v) => Number(v).toFixed(1);
const RM = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

export function scenesB(ctx, O) {
  const { E, scene } = ctx;
  const { fx, setFx, titre } = O;
  const show = (el, o) => { el.style.opacity = o; };
  const trans = (css) => (RM.matches ? "none" : css);
  const ln = (parent, k, w, a) => E("line", { class: k, "stroke-width": w, "stroke-linecap": "round", ...(a || {}) }, parent);
  const setL = (el, x1, y1, x2, y2) => { el.setAttribute("x1", f1(x1)); el.setAttribute("y1", f1(y1)); el.setAttribute("x2", f1(x2)); el.setAttribute("y2", f1(y2)); };
  const flecheTete = (parent, k) => E("polygon", { class: k }, parent);
  const setTete = (el, x1, y1, x2, y2, s = 11) => { const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), d = Math.sin(a); el.setAttribute("points", `${f1(x2)},${f1(y2)} ${f1(x2 - s * c + s * 0.55 * d)},${f1(y2 - s * d - s * 0.55 * c)} ${f1(x2 - s * c - s * 0.55 * d)},${f1(y2 - s * d + s * 0.55 * c)}`); };
  const ell = (cx, cy, rx, ry, deg) => [cx + rx * Math.cos((deg * Math.PI) / 180), cy + ry * Math.sin((deg * Math.PI) / 180)];
  // une jauge à deux couleurs : `fond` au-dessus, `plein` en bas, la part `part` (R / RH₂ : fond « s-a », plein « s-ink » ; ATP de la cellule : fond « s-bg », plein « s-a »)
  const jauge = (parent, x, y, w, h, fond = "s-a", plein = "s-ink") => {
    const gg = E("g", {}, parent);
    E("rect", { x, y, width: w, height: h, class: fond }, gg);
    const r = E("rect", { x, width: w, class: plein }, gg);
    E("rect", { x, y, width: w, height: h, class: "k-ink nofill", "stroke-width": 3 }, gg);
    return { gg, set(part) { const hr = clamp(part, 0, 1) * h; r.setAttribute("y", f1(y + h - hr)); r.setAttribute("height", f1(hr)); } };
  };

  // les deux noms, à gauche de la jauge, chacun au milieu de sa zone : RH₂ (accent, en haut), R (encre, en bas) ; une zone vide perd son nom
  const legJauge = (parent, x, y, h) => {
    const a = fx(parent, x, y, "RH_{2}", "t-lab2 s-a", "end", 17), b = fx(parent, x, y, "R", "t-lab2 s-ink", "end", 17);
    return (part) => { const r = clamp(part, 0, 1), hr = r * h; a.setAttribute("y", f1(y + (h - hr) / 2 + 6)); b.setAttribute("y", f1(y + h - hr / 2 + 6)); show(a, 1 - r > 0.12 ? 1 : 0); show(b, r > 0.12 ? 1 : 0); };
  };

  /* ============================== schema ============================== */
  const MC = { cx: 330, cy: 372, rx: 265, ry: 170 };
  const POS6 = [ell(MC.cx, MC.cy, MC.rx, MC.ry, 205), ell(MC.cx, MC.cy, MC.rx - 38, MC.ry - 38, 158), null, [MC.cx - 60, MC.cy + 10], ell(MC.cx, MC.cy, MC.rx - 19, MC.ry - 19, 322), [820, 405]];
  const SLOTS = {
    gly: [90, 190, 210, 60], pyr: [90, 320, 210, 60], fer: [90, 470, 210, 60],
    rh2: [520, 190, 250, 56], kre: [506, 296, 240, 78], cha: [520, 410, 250, 56], syn: [520, 510, 250, 56], o2: [790, 410, 110, 56],
  };
  const ordre = BLOCS.map((b) => b.id);
  scene("schema", {
    p: { jeu: "mito", lab: [], cur: -1, flash: -1, pl: [], lk: [], at: {}, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      // jeu mito
      const M = (this.M = E("g", {}, g));
      E("ellipse", { cx: MC.cx, cy: MC.cy, rx: MC.rx, ry: MC.ry, class: "cell", "stroke-width": 4 }, M);
      E("ellipse", { cx: MC.cx, cy: MC.cy, rx: MC.rx - 38, ry: MC.ry - 38, class: "s-bg k-ink", "stroke-width": 4 }, M);
      [-150, -90, -30, 30, 90, 150].forEach((x, i) => {
        const X = MC.cx + x, dy = (MC.ry - 38) * Math.sqrt(1 - ((x) / (MC.rx - 38)) ** 2), up = i % 2 === 0;
        E("path", { d: `M${f1(X)} ${f1(MC.cy + (up ? -dy : dy))} L${f1(X)} ${f1(MC.cy + (up ? -dy + 78 : dy - 78))}`, class: "k-ink nofill", "stroke-width": 6, "stroke-linecap": "round" }, M);
      });
      this.crete = [MC.cx - 150, MC.cy - (MC.ry - 38) * Math.sqrt(1 - (150 / (MC.rx - 38)) ** 2) + 78];
      POS6[2] = [MC.cx - 150, MC.cy - (MC.ry - 38) * Math.sqrt(1 - (150 / (MC.rx - 38)) ** 2) + 60];
      // l'encart : la membrane interne très agrandie
      E("rect", { x: 650, y: 130, width: 310, height: 250, rx: 10, class: "cell" }, M);
      E("line", { x1: 660, y1: 212, x2: 950, y2: 212, class: "k-ink", "stroke-width": 5 }, M); E("line", { x1: 660, y1: 232, x2: 950, y2: 232, class: "k-ink", "stroke-width": 5 }, M);
      [720, 805, 890].forEach((x) => { ln(M, "k-ink", 4, { x1: x, y1: 232, x2: x, y2: 282 }); E("circle", { cx: x, cy: 308, r: 28, class: "s-bg k-ink", "stroke-width": 4 }, M); });
      fx(M, 805, 160, "membrane interne", "t-lab s-ink", "middle"); fx(M, 805, 182, "très agrandie", "t-lab s-dim", "middle");
      this.mk = POS6.map(([x, y], i) => {
        const gg = E("g", {}, M); E("circle", { cx: i === 5 ? 805 : x, cy: i === 5 ? 308 : y, r: 17, class: "s-bg k-a", "stroke-width": 3.5 }, gg);
        fx(gg, i === 5 ? 805 : x, (i === 5 ? 308 : y) + 7, String(i + 1), "t-lab2 s-ink", "middle", 20); return gg;
      });
      this.leg = REPERES.map((r, i) => fx(M, 650, 438 + i * 31, "", "t-lab s-ink", "start", 19));
      // jeu synthese
      const S = (this.S = E("g", {}, g));
      E("rect", { x: 60, y: 122, width: 880, height: 490, rx: 22, class: "cell" }, S);
      E("rect", { x: 480, y: 150, width: 440, height: 440, rx: 40, class: "s-bg k-ink", "stroke-width": 3.5 }, S);
      E("rect", { x: 494, y: 164, width: 412, height: 412, rx: 30, class: "k-dim nofill", "stroke-width": 2.5 }, S);
      this.sl = ordre.map((id) => {
        const [x, y, w, h] = SLOTS[id], gg = E("g", {}, S);
        const r = E("rect", { x, y, width: w, height: h, rx: 8, class: "s-bg k-ink", "stroke-width": 2.5, "stroke-dasharray": "7 6" }, gg);
        const t1 = fx(gg, x + w / 2, y + h / 2 + 6, "", "t-lab2 s-ink", "middle", 18), t2 = fx(gg, x + w / 2, y + h / 2 + 6, "", "t-lab2 s-ink", "middle", 18);
        const q = fx(gg, x + w / 2, y + h / 2 + 8, "?", "t-lab s-dim", "middle", 22);
        const at = fx(gg, x + w - 6, y - 8, "", "t-lab2 s-a", "end", 19);
        return { r, t1, t2, q, at, id };
      });
      this.lk = LIENS.map(() => ({ l: ln(S, "k-a", 4.5), h: flecheTete(S, "s-a") }));
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su);
      const mito = p.jeu === "mito"; show(this.M, mito ? 1 : 0); show(this.S, mito ? 0 : 1);
      if (mito) {
        this.mk.forEach((m, i) => { m.style.opacity = 1; });
        this.leg.forEach((t, i) => { const ok = p.lab && p.lab[i]; setFx(t, ok ? `${i + 1}${NB}${NB}${REPERES[i].nom}` : ""); });
        this.mk.forEach((m, i) => { m.firstChild.setAttribute("class", `${p.cur === i ? "cell hl-a" : "s-bg"} k-a`); m.firstChild.setAttribute("r", p.flash === i ? 22 : 17); });
        return;
      }
      this.sl.forEach((s, i) => {
        const b = BLOCS.find((x) => x.id === s.id), place = p.pl && p.pl[i], [x, y, w, h] = SLOTS[s.id];
        s.r.setAttribute("class", `${p.cur === i ? "cell hl-a" : "s-bg"} k-ink`); s.r.setAttribute("stroke-dasharray", place ? "0" : "7 6");
        const nom = b.nom, cut = nom.indexOf(" et ") > 0 ? nom.indexOf(" et ") : nom.includes(" → ") ? nom.indexOf(" → ") : nom.length > 14 ? nom.lastIndexOf(" ") : -1, deux = cut > 0;
        setFx(s.t1, place ? (deux && cut > 0 ? nom.slice(0, cut) : nom) : "", 18); setFx(s.t2, place && deux && cut > 0 ? nom.slice(cut + 1) : "", 18);
        s.t1.setAttribute("y", y + h / 2 + (deux && cut > 0 ? -2 : 6)); s.t2.setAttribute("y", y + h / 2 + 20);
        show(s.q, place ? 0 : 1);
        const a = SYNTH_ATP.find((q) => q.id === s.id), v = p.at && p.at[s.id];
        setFx(s.at, a && v != null ? `${v}${NB}ATP` : "");
      });
      LIENS.forEach(([a, b], i) => {
        const A = SLOTS[a], B = SLOTS[b], on = p.lk && p.lk.includes(i), L = this.lk[i];
        // le point de départ et d'arrivée : sur le bord le plus proche
        const ca = [A[0] + A[2] / 2, A[1] + A[3] / 2], cb = [B[0] + B[2] / 2, B[1] + B[3] / 2];
        const bord = (R, c, o) => { const dx = o[0] - c[0], dy = o[1] - c[1], k = Math.min(Math.abs(R[2] / 2 / (dx || 1e-9)), Math.abs(R[3] / 2 / (dy || 1e-9))); return [c[0] + dx * k, c[1] + dy * k]; };
        let s0 = bord(A, ca, cb), s1 = bord(B, cb, ca);
        // RH₂ est au-dessus du bloc de Krebs : sa flèche vers la chaîne descend à droite de ce bloc, sans le traverser ni croiser les autres
        if (a === "rh2" && b === "cha") { const xr = SLOTS.kre[0] + SLOTS.kre[2] + 18; s0 = [xr, A[1] + A[3]]; s1 = [xr, B[1]]; }
        setL(L.l, s0[0], s0[1], s1[0] - (s1[0] - s0[0]) * 0.02, s1[1] - (s1[1] - s0[1]) * 0.02); setTete(L.h, s0[0], s0[1], s1[0], s1[1]);
        show(L.l, on ? 1 : 0); show(L.h, on ? 1 : 0);
      });
    },
  });

  /* ============================== niveaux ============================== */
  const NX = (i) => 140 + i * 170, NY = (i) => 190 + i * 85, NW = 130;
  scene("niveaux", {
    p: { jeu: "chaine", top: 0, bot: 0, r: 0, ti: "", su: "", leg: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.bars = [0, 1, 2, 3, 4].map((i) => ln(g, i === 0 || i === 4 ? "k-ink" : "k-ink", 7, { x1: NX(i), y1: NY(i), x2: NX(i) + NW, y2: NY(i) }));
      this.cn = ["", "C_{I}", "C_{III}", "C_{IV}"].map((t, i) => fx(g, NX(i) + NW / 2, NY(i) - 16, t, "t-lab2 s-ink", "middle"));
      this.top = fx(g, NX(0), NY(0) - 20, "?", "t-lab2 s-ink", "start", 20);
      this.bot = fx(g, 960, NY(4) + 38, "?", "t-lab2 s-ink", "end", 20);
      this.fl = [0, 1, 2, 3].map((i) => ({ l: ln(g, "k-a", 4), h: flecheTete(g, "s-a"), e: fx(g, 0, 0, "e^{−}", "t-lab s-a", "start", 18) }));
      this.fl.forEach((f, i) => { const x1 = NX(i) + NW, y1 = NY(i), x2 = NX(i + 1), y2 = NY(i + 1); setL(f.l, x1, y1, x2, y2); setTete(f.h, x1, y1, x2, y2, 13); f.e.setAttribute("x", (x1 + x2) / 2 + 8); f.e.setAttribute("y", (y1 + y2) / 2 - 4); });
      // la fermentation : une molécule issue du pyruvate, tout près du haut
      this.fm = E("g", {}, g);
      ln(this.fm, "k-ink", 7, { x1: 330, y1: 232, x2: 330 + NW, y2: 232 });
      const fa = ln(this.fm, "k-a", 4, { x1: NX(0) + NW, y1: NY(0), x2: 330, y2: 232 }); this.fh = flecheTete(this.fm, "s-a"); setTete(this.fh, NX(0) + NW, NY(0), 330, 232, 13);
      fx(this.fm, 330 + NW + 14, 238, "une molécule issue du pyruvate", "t-lab s-ink", "start", 17);
      this.gj = E("g", {}, g); this.jr = jauge(this.gj, 880, 190, 44, 170);
      this.jl = legJauge(this.gj, 872, 190, 170);
      this.legT = fx(g, 500, 612, "", "t-lab2 s-a", "middle", 20);
      this.ech = fx(g, 40, 640, "niveaux non à l’échelle", "t-tick s-dim", "start");
      ln(g, "k-dim", 3, { x1: 70, y1: 200, x2: 70, y2: 520 }); this.ah = flecheTete(g, "s-dim"); setTete(this.ah, 70, 200, 70, 530, 13); fx(g, 84, 360, "énergie", "t-lab s-dim", "start", 17);
    },
    render() {
      const p = this.p, ferm = p.jeu === "ferm";
      this.T.set(p.ti, p.su);
      const grise = ferm ? 0.28 : 1;
      this.bars.forEach((b, i) => show(b, i === 0 ? 1 : grise)); this.cn.forEach((t, i) => show(t, i === 0 ? 0 : grise));
      this.fl.forEach((f) => { show(f.l, grise); show(f.h, grise); show(f.e, ferm ? 0 : 1); });
      setFx(this.top, p.top > 0.5 ? "RH_{2} → R + 2 H^{+} + 2 e^{−}" : "?"); setFx(this.bot, p.bot > 0.5 ? "½ O_{2} + 2 H^{+} + 2 e^{−} → H_{2}O" : "?");
      show(this.bot, ferm ? 0.28 : 1); show(this.bars[4], ferm ? 0.28 : 1);
      show(this.fm, ferm ? 1 : 0); show(this.gj, ferm ? 1 : 0); this.jr.set(p.r); this.jl(p.r); setFx(this.legT, p.leg || "");
    },
  });

  /* ============================== barrage ============================== */
  const HX = (k) => 272 + (k % 14) * 47, HY = (k) => (k < 14 ? 224 : 252), NH = 28;
  const CX = { c1: 300, c2: 382, c3: 470, c4: 590 }, SYN = 800, FU = 690, MB0 = 290, MB1 = 322;
  scene("barrage", {
    p: { e: 0, pomp: 0, H: 0, sens: 0, syn: 0, sk: 0, stock: 0, ph: 0, fuite: 0, chal: 0, cn: 0, o2: 1, r: 0.5, gly: 1, nm: 1, sn: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      // les deux membranes et les trois zones
      ln(g, "k-dim", 3, { x1: 250, y1: 165, x2: 960, y2: 165 });
      E("rect", { x: 250, y: MB0, width: 710, height: MB1 - MB0, class: "cell" }, g);
      // l'arrière-plan des complexes
      this.cx = [["c1", "C_{I}", 46, 266, 340], ["c2", "C_{II}", 34, 274, 332], ["c3", "C_{III}", 52, 266, 340], ["c4", "C_{IV}", 50, 266, 340]].map(([id, nom, w, y0, y1]) => {
        const gg = E("g", {}, g);
        E("rect", { x: CX[id] - w / 2, y: y0, width: w, height: y1 - y0, rx: 7, class: "s-bg k-ink", "stroke-width": 3.5 }, gg);
        const t = fx(gg, CX[id], MB0 + 20, nom, "t-lab2 s-ink", "middle", 15);
        return { gg, t };
      });
      // la sphère pédonculée : la tige, la sphère, le rotor
      this.sph = E("g", {}, g);
      E("rect", { x: SYN - 8, y: MB0 - 6, width: 16, height: 46, class: "s-bg k-ink", "stroke-width": 3.5 }, this.sph);
      E("circle", { cx: SYN, cy: 362, r: 34, class: "s-bg k-ink", "stroke-width": 4 }, this.sph);
      this.rotor = E("g", {}, this.sph); ln(this.rotor, "k-ink", 6, { x1: SYN, y1: 362, x2: SYN, y2: 338 }); ln(this.rotor, "k-ink", 6, { x1: SYN, y1: 362, x2: SYN - 21, y2: 374 }); ln(this.rotor, "k-ink", 6, { x1: SYN, y1: 362, x2: SYN + 21, y2: 374 });
      // la fuite : un passage dans la membrane
      this.fu = E("g", {}, g);
      E("rect", { x: FU - 15, y: MB0 - 2, width: 30, height: MB1 - MB0 + 4, class: "s-bg k-a", "stroke-width": 3.5, "stroke-dasharray": "6 5" }, this.fu);
      this.fa = ln(this.fu, "k-a", 5, { x1: FU, y1: 232, x2: FU, y2: 350 }); this.fh = flecheTete(this.fu, "s-a"); setTete(this.fh, FU, 232, FU, 352, 14);
      this.ch = E("g", {}, g);
      [-14, 0, 14].forEach((d) => E("path", { d: `M${FU + d} 222 q 7 -11 0 -22 q -7 -11 0 -22`, class: "k-a nofill", "stroke-width": 4, "stroke-linecap": "round" }, this.ch));
      // les H⁺ dans l'espace intermembranaire
      this.hp = Array.from({ length: NH }, (_, k) => E("circle", { cx: HX(k), cy: HY(k), r: 6.5, class: "s-a" }, g));
      this.hLab = fx(g, 262, 205, "H^{+}", "t-lab2 s-a", "start", 17);
      // les flèches : les pompes (montée), la turbine (descente)
      this.up = ["c1", "c3", "c4"].map((id) => { const x = CX[id] + 38; const l = ln(g, "k-a", 5, { x1: x, y1: 352, x2: x, y2: 268 }); const h = flecheTete(g, "s-a"); setTete(h, x, 352, x, 266, 14); return { l, h }; });
      this.dn = ln(g, "k-a", 5, { x1: SYN, y1: 232, x2: SYN, y2: 322 }); this.dnh = flecheTete(g, "s-a"); setTete(this.dnh, SYN, 232, SYN, 332, 14);
      // la croix sur C_IV
      this.cr = E("g", {}, g); ln(this.cr, "k-a", 8, { x1: CX.c4 - 30, y1: 262, x2: CX.c4 + 30, y2: 346 }); ln(this.cr, "k-a", 8, { x1: CX.c4 + 30, y1: 262, x2: CX.c4 - 30, y2: 346 });
      // le trajet des électrons (interrompu au passage des flèches H⁺ de C_I et C_III : pas de croisement) et l'arrivée d'O₂
      this.ep = E("path", { d: `M282 452 L${CX.c1} 340 L${CX.c1} 330 L${CX.c1 + 28} 330 M${CX.c1 + 48} 330 L${CX.c3 + 28} 330 M${CX.c3 + 48} 330 L${CX.c4} 330 L${CX.c4 + 8} 340 L${CX.c4 + 18} 436`, class: "k-a nofill", "stroke-width": 5, "stroke-dasharray": "9 9", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      this.eLab = fx(g, 292, 470, "e^{−}", "t-lab2 s-a", "middle", 19);
      this.eau = fx(g, CX.c4 + 22, 462, "½ O_{2} → H_{2}O", "t-lab2 s-ink", "middle", 17);
      this.o2 = E("g", {}, g);
      this.o2l = ln(this.o2, "k-ink", 5, { x1: 730, y1: 548, x2: 660, y2: 480, "stroke-dasharray": "9 9" }); this.o2h = flecheTete(this.o2, "s-ink"); setTete(this.o2h, 730, 548, 654, 474, 14);
      fx(this.o2, 742, 560, "O_{2}", "t-lab2 s-ink", "start", 20);
      // le compteur d'ATP
      this.cpt = E("g", {}, g);
      this.cc = Array.from({ length: 6 }, (_, i) => E("circle", { cx: 770 + i * 24, cy: 454, r: 9, class: "s-a" }, this.cpt));
      this.cc0 = Array.from({ length: 6 }, (_, i) => E("circle", { cx: 770 + i * 24, cy: 454, r: 9, class: "k-ink nofill", "stroke-width": 2 }, this.cpt));
      fx(this.cpt, 908, 459, "ATP", "t-lab2 s-ink", "start", 17);
      // les noms
      this.nm = E("g", {}, g);
      fx(this.nm, 958, 195, "Espace intermembranaire", "t-lab2 s-ink", "end", 17); fx(this.nm, 958, 304, "Membrane", "t-lab s-ink", "end", 16); fx(this.nm, 958, 326, "interne", "t-lab s-ink", "end", 16); fx(this.nm, 958, 590, "Matrice", "t-lab2 s-ink", "end", 17); this.snA = fx(this.nm, 800, 420, "sphère pédonculée", "t-lab s-ink", "middle", 16); this.snB = fx(this.nm, 800, 420, "ATP synthase", "t-lab s-ink", "middle", 16);
      // le pH-mètre et la date
      this.phg = E("g", {}, g);
      E("rect", { x: 255, y: 112, width: 440, height: 40, rx: 6, class: "cell" }, this.phg); fx(this.phg, 272, 139, "pH plus bas que dans la matrice", "t-lab2 s-ink", "start", 18);
      // à gauche : le robinet de glycolyse et les deux jauges
      this.rob = E("g", {}, g);
      E("circle", { cx: 100, cy: 230, r: 26, class: "s-bg k-ink", "stroke-width": 4 }, this.rob);
      this.rh = E("g", {}, this.rob); ln(this.rh, "k-ink", 6, { x1: 78, y1: 230, x2: 122, y2: 230 }); ln(this.rh, "k-ink", 6, { x1: 100, y1: 208, x2: 100, y2: 252 });
      ln(this.rob, "k-ink", 5, { x1: 100, y1: 256, x2: 100, y2: 330 }); fx(this.rob, 100, 192, "glycolyse", "t-lab2 s-ink", "middle", 17);
      this.jr = jauge(g, 78, 340, 44, 190); this.jl = legJauge(g, 70, 340, 190);
      this.sg = E("g", {}, g); this.js = jauge(this.sg, 190, 340, 44, 190, "s-bg", "s-a");
      fx(this.sg, 212, 556, "ATP", "t-lab2 s-ink", "middle", 17); fx(this.sg, 212, 580, "cellule", "t-lab2 s-ink", "middle", 17);
      this.legS = fx(g, 40, 630, "", "t-tick s-dim", "start");
    },
    render() {
      const p = this.p, flow = clamp(p.e, 0, 1) * clamp(p.o2, 0, 1) * (1 - clamp(p.cn, 0, 1));
      this.T.set(p.ti, p.su);
      show(this.nm, p.nm); show(this.snA, 1 - clamp(p.sn, 0, 1)); show(this.snB, clamp(p.sn, 0, 1)); this.cx.forEach((c) => show(c.t, p.nm));
      show(this.ep, clamp(p.e, 0, 1)); this.ep.classList.toggle("rf-flow", flow > 0.5); show(this.eLab, clamp(p.e, 0, 1)); show(this.eau, clamp(p.e, 0, 1) * (1 - clamp(p.cn, 0, 1)));
      show(this.o2, clamp(p.o2, 0, 1)); this.o2l.classList.toggle("rf-flow", flow > 0.5);
      const nH = Math.round(clamp(p.H, 0, 1) * NH); this.hp.forEach((c, k) => show(c, k < nH ? 1 : 0)); show(this.hLab, nH > 0 ? 1 : 0);
      const up = clamp(p.sens, 0, 1) * clamp(p.pomp, 0, 1); this.up.forEach((a) => { show(a.l, up); show(a.h, up); });
      const dn = clamp(p.sens, 0, 1) * clamp(p.syn * 3, 0, 1); show(this.dn, dn); show(this.dnh, dn);
      this.rotor.classList.toggle("rf-spin", p.syn > 0.15); this.rotor.style.transformOrigin = `${SYN}px 362px`;
      const sk = clamp(p.sk, 0, 1); show(this.cpt, sk); const k = Math.round(clamp(p.syn, 0, 1) * 6); this.cc.forEach((c, i) => show(c, i < k ? 1 : 0));
      show(this.sg, sk); this.js.set(p.stock); setFx(this.legS, sk > 0.5 ? "jauge d’ATP : schéma, durée non à l’échelle" : "");
      show(this.phg, clamp(p.ph, 0, 1));
      show(this.fu, clamp(p.fuite, 0, 1)); show(this.ch, clamp(p.chal, 0, 1)); show(this.cr, clamp(p.cn, 0, 1));
      this.jr.set(p.r); this.jl(p.r); show(this.rob, 1); this.rh.classList.toggle("rf-spin", p.gly > 0.5 && p.r > 0.02 && flow > 0.5);
      this.rh.style.transformOrigin = "100px 230px";
    },
  });
}
