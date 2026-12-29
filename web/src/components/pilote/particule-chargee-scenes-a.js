/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La particule chargée dans un champ uniforme », première partie : la scène `mobile`, copiée de celle de
 * « Mouvement plan » (aiguillage, titre, sous-titre), avec UN jeu nouveau, `couloirs` : une particule chargée vue de face,
 * entre deux plaques ou dans un champ magnétique (⊗ vers l'arrière, ⊙ vers l'avant).
 *
 * Toutes les trajectoires sont calculées (particule-chargee-outils.js) ; les échelles en x et en y sont les mêmes, sauf le
 * décor `16r`, qui reprend le schéma du sujet et le dit. Les couleurs passent par des classes. L'accent (k-a, s-a) est
 * réservé à la force et à ce que l'étape cherche. Rien de ce que la question demande n'est dessiné avant la révélation.
 *
 * Paramètres :
 *   decor   virage · double (l'énigme) · plaques (de près) · loin (plaques ou champ, puis l'écran) · biais · champ (une
 *           particule, sa vitesse, sa force) · cercle · cible (la manipulation) · trace · couloir · 16n · 16r · 21n
 *   tr dr   la trace dans le champ, puis la droite de sortie (0 → 1)        fl  les forces en quatre points (0 → 1)
 *   sg fe   les signes des plaques ; les flèches de E⃗        lg  les deux couloirs allongés (0/1)        vit  les vitesses de sortie
 *   chp     « e » ou « b » : le champ du décor `loin`        U v0  la tension (V), la vitesse (m·s⁻¹)      gh  la trace d'avant, en pointillé
 *   rep     le repère (O, i⃗, j⃗)     cy cd  les cotes de y(ℓ), de d et ℓ     pr cD  la droite prolongée et θ ; la cote D
 *   q       le signe de la charge     va fo f fk  v⃗ ; la force d'avant en pointillé ; F⃗ ; sa longueur (1 ou 2)
 *   B       le champ (T)     ctr tri  le centre et les rayons ; le triangle     f0  F⃗ à l'entrée, en pointillé     tr2  la seconde trace
 *   rv      la révélation d'un décor simple        lect  une ligne de texte calculé, en bas
 */
import { SAV, ENI, ENI_E, ENI_B, PL, DB, CE, ION, R_CIBLE, N16, R18, N21, rIon, plaques, cercle, sinD, cosD, fr, sciF } from "./particule-chargee-outils";
import { outilsDessin } from "./mouvement-plan-dessin";

const NF = 4;

export function scenesA(ctx, O) {
  const { E, show, scene, clamp } = ctx;
  const { setFx, titre, lab } = O;
  const { L, setL, setC, setT, fleche, ptsPath, ou } = outilsDessin(ctx);
  const VS = " m·s^{−1}";

  /* Le lecteur amortit toutes ses transitions (départ et arrivée lents). Une particule à vitesse constante aurait alors
     l'air d'accélérer puis de freiner : `lin` défait cet amorti sur l'avancée, qui redevient proportionnelle au temps.
     `dep` : l'avancée au départ de la transition, quand elle n'est pas nulle. */
  const inverse = (k) => (k < 0.5 ? Math.cbrt(k / 4) : 1 - Math.cbrt(2 * (1 - k)) / 2);
  const lin = (x, dep = 0) => { const k = clamp(x, 0, 1); return k <= dep || dep >= 1 ? k : dep + (1 - dep) * inverse((k - dep) / (1 - dep)); };
  /* ---------- les petites briques ---------- */
  const chemin = (g, cls, w, dash) => E("path", { class: `${cls} nofill`, "stroke-width": w, "stroke-linecap": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, g);
  const TIR = "9 9";
  /** un symbole de champ perpendiculaire à la figure : ⊗ vers l'arrière, ⊙ vers l'avant */
  function rond(g, x, y, sens, r = 11, cls = "dim") {
    const s = E("g", {}, g);
    E("circle", { cx: x, cy: y, r, class: `k-${cls} nofill`, "stroke-width": 2 }, s);
    if (sens < 0) { const a = r * 0.7; L(s, `k-${cls}`, 2, x - a, y - a, x + a, y + a); L(s, `k-${cls}`, 2, x - a, y + a, x + a, y - a); }
    if (sens > 0) E("circle", { cx: x, cy: y, r: r * 0.32, class: `s-${cls}` }, s);
    return s;
  }
  function champ(g, xs, ys, sens) { const s = E("g", {}, g); xs.forEach((x) => ys.forEach((y) => rond(s, x, y, sens))); s.style.opacity = 0.75; return s; }
  const suite = (a, n, pas) => Array.from({ length: n }, (_, i) => a + i * pas);
  /** une cote : double flèche fine et son nom */
  function cote(g, cls = "dim") {
    const s = E("g", {}, g), a = fleche(s, cls, 2.5), b = fleche(s, cls, 2.5), t = lab(s, 0, 0, "", "nw-l s-ink", "middle", 28);
    return { g: s, set(x1, y1, x2, y2, nom, tx, ty, anc = "middle") { a.set(x1, y1, x2, y2, 11); b.set(x2, y2, x1, y1, 11); t.setAttribute("text-anchor", anc); setT(t, tx, ty); setFx(t, nom); } };
  }
  /** la particule : un disque et son signe */
  function particule(g) {
    const s = E("g", {}, g);
    E("circle", { r: 15, class: "s-ink" }, s);
    const h = E("line", { x1: -7, y1: 0, x2: 7, y2: 0, class: "pch-signe", "stroke-width": 3.4, "stroke-linecap": "round" }, s);
    const v = E("line", { x1: 0, y1: -7, x2: 0, y2: 7, class: "pch-signe", "stroke-width": 3.4, "stroke-linecap": "round" }, s);
    void h;
    return { g: s, set(x, y, q = -1) { s.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); v.style.opacity = q > 0 ? 1 : 0; } };
  }
  function plaque(g, x1, x2, y, sens) {   // sens : le côté extérieur (−1 : au-dessus)
    E("rect", { x: x1, y: sens < 0 ? y - 12 : y, width: x2 - x1, height: 12, class: "s-ink" }, g);
  }
  function signes(g, x1, x2, y, plus, n = 6) {
    const s = E("g", {}, g);
    for (let i = 0; i < n; i++) { const x = x1 + ((x2 - x1) * (i + 0.5)) / n; L(s, "k-ink", 3.5, x - 9, y, x + 9, y); if (plus) L(s, "k-ink", 3.5, x, y - 9, x, y + 9); }
    return s;
  }
  /** un arc de cercle depuis l'entrée (x0, y0), vitesse vers la droite ; s = −1 : le centre est au-dessus */
  const surArc = (x0, y0, R, s, a) => [x0 + R * Math.sin(a), y0 + s * R * (1 - Math.cos(a))];
  const arc = (x0, y0, R, s, a0, a1, n = 60) => ptsPath(Array.from({ length: n + 1 }, (_, i) => surArc(x0, y0, R, s, a0 + ((a1 - a0) * i) / n)));
  const parab = (x0, y0, k, c, x1, n = 40) => ptsPath(Array.from({ length: n + 1 }, (_, i) => { const x = (x1 * i) / n; return [x0 + k * x, y0 - k * c * x * x]; }));
  const quatre = (g) => Array.from({ length: NF }, () => ({ f: fleche(g, "a", 5), v: fleche(g, "ink", 3) }));
  /** quatre flèches qui paraissent l'une après l'autre */
  const paraitre = (it, i, fl) => { const o = ou(fl * NF - i); it.f.g.style.opacity = o; it.v.g.style.opacity = o; return o; };

  /* ---------- les décors ---------- */
  const DECORS = {
    /* le prérequis : un virage */
    virage: {
      build(g, t) {
        const cx = 500, cy = 590, R = 400; Object.assign(t, { cx, cy, R });
        const P = (a) => [cx + R * Math.sin(a), cy - R * Math.cos(a)];
        chemin(g, "k-dim", 4, TIR).setAttribute("d", ptsPath(suite(-0.95, 40, 1.9 / 39).map(P)));
        L(g, "k-dim", 3, cx, cy, cx, cy - R, { "stroke-dasharray": "5 8" });
        E("circle", { cx, cy, r: 6, class: "s-ink" }, g); lab(g, cx + 18, cy + 8, "centre", "nw-l s-ink");
        lab(g, cx + 18, cy - 130, `${fr(SAV.r, 1)} m`, "nw-l s-ink");
        E("circle", { cx, cy: cy - R, r: 15, class: "s-ink" }, g);
        fleche(g, "ink", 5).set(cx + 15, cy - R, cx + 190, cy - R); lab(g, cx + 190, cy - R - 18, "*v⃗*", "nw-g s-ink", "middle", 32);
        t.a = fleche(g, "a", 6); t.al = lab(g, cx - 20, cy - R + 130, "*a⃗*", "nw-g s-a", "end", 32);
      },
      draw(p, t) { t.a.set(t.cx, t.cy - t.R + 15, t.cx, t.cy - t.R + 15 + 150 * p.rv); show(t.al, ou(p.rv * 2 - 1)); },
    },

    /* l'énigme et son retour */
    double: {
      build(g, t) {
        t.vues = [0, 1].map((lg) => {
          const s = E("g", {}, g), A = lg ? { x: 90, w: 390, y0: 160, y1: 625, ye: 600, k: 1800 } : { x: 130, w: 320, y0: 230, y1: 550, ye: 390, k: 4000 };
          const Bx = lg ? 595 : 620, sg = E("g", {}, s);
          plaque(s, A.x, A.x + A.w, A.y0, -1); plaque(s, A.x, A.x + A.w, A.y1, 1);
          E("rect", { x: Bx, y: A.y0 - 12, width: A.w, height: A.y1 - A.y0 + 24, class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "4 9" }, s);
          const yl = A.y0 - (lg ? 58 : 34);
          lab(s, A.x + A.w / 2, yl, "couloir électrique", "nw-l s-ink", "middle"); lab(s, Bx + A.w / 2, yl, "couloir magnétique", "nw-l s-ink", "middle");
          if (lg) { signes(sg, A.x, A.x + A.w, A.y0 - 26, true, 5); signes(sg, A.x, A.x + A.w, A.y1 + 24, false, 5); champ(sg, suite(Bx + 50, 4, 96), suite(A.y0 + 50, 5, 92), 1); }
          const cotes = [A.x, Bx].map((x0, j) => {
            fleche(s, "ink", 5).set(x0 - (lg ? 62 : 84), A.ye, x0 - 14, A.ye);
            const tr = chemin(s, "k-ink", 5), dr = fleche(s, "ink", 4), pt = particule(s), four = quatre(s);
            const v = lg ? null : lab(s, x0 + A.w / 2, 606, `sortie : ${sciF(j ? ENI.v0 : ENI_E.v, 2)}${VS}`, "nw-l s-ink", "middle");
            dr.g.style.opacity = 0;
            return { x0, tr, dr, pt, four, v };
          });
          if (!lg) { lab(s, A.x - 58, A.ye - 24, "*v⃗*_{0}", "nw-l s-ink", "middle"); lab(s, Bx - 58, A.ye - 24, "*v⃗*_{0}", "nw-l s-ink", "middle"); }
          return { s, A, sg, cotes };
        });
      },
      draw(p, t) {
        const lg = p.lg > 0.5 ? 1 : 0;
        t.vues.forEach((V, i) => { V.s.style.display = i === lg ? "" : "none"; });
        const V = t.vues[lg], { A } = V, c = ENI_E.a / (2 * ENI.v0 ** 2), R = ENI_B.R, tr = lin(p.tr);
        show(V.sg, p.sg);
        const [a, b] = V.cotes, xe = A.w / A.k, te = lg ? Math.PI : Math.asin(ENI.l / R);
        // même v₀, même échelle, donc même horloge : la distance v₀·t est commune aux deux couloirs
        const s0 = Math.max(xe, R * te) * tr, xm = Math.min(xe, s0), th = Math.min(te, s0 / R);
        a.tr.setAttribute("d", parab(a.x0, A.ye, A.k, c, xm)); a.pt.set(a.x0 + A.k * xm, A.ye - A.k * c * xm * xm);
        b.tr.setAttribute("d", arc(b.x0, A.ye, A.k * R, -1, 0, th)); const [bx, by] = surArc(b.x0, A.ye, A.k * R, -1, th); b.pt.set(bx, by);
        b.dr.set(bx - 15, by, bx - 15 - 48 * (lg ? p.dr : 0), by); b.dr.g.style.opacity = lg && p.dr > 0.3 ? 1 : 0;
        a.four.forEach((it, i) => { const x = (A.w / A.k) * (0.2 + 0.22 * i), X = a.x0 + A.k * x, Y = A.ye - A.k * c * x * x; paraitre(it, i, p.fl); it.f.set(X, Y, X, Y - 68); it.v.g.style.opacity = 0; });
        b.four.forEach((it, i) => { const h = Math.PI * (0.12 + 0.25 * i), [X, Y] = surArc(b.x0, A.ye, A.k * R, -1, h); paraitre(it, i, p.fl); it.f.set(X, Y, X - 68 * Math.sin(h), Y - 68 * Math.cos(h)); it.v.g.style.opacity = 0; });
        V.cotes.forEach((x) => x.v && show(x.v, p.vit));
      },
    },

    /* entre les plaques, de près : 8,0 cm de long, 4,0 cm d'écart */
    plaques: {
      build(g, t) {
        const X0 = 170, k = 8000, yc = 360, xf = X0 + k * PL.l, yh = yc - (k * PL.d) / 2, yb = yc + (k * PL.d) / 2; Object.assign(t, { X0, k, yc, xf });
        plaque(g, X0, xf, yh, -1); plaque(g, X0, xf, yb, 1);
        t.sg = E("g", {}, g); signes(t.sg, X0, xf, yh - 32, true); signes(t.sg, X0, xf, yb + 32, false);
        t.fe = E("g", {}, g);
        suite(X0 + 50, 5, 135).forEach((x) => fleche(t.fe, "dim", 3).set(x, yh + 12, x, yb - 12, 14));
        lab(t.fe, X0 + 50 + 135 * 2 + 14, yb - 30, "*E⃗*", "nw-g s-dim", "start", 32);
        L(g, "k-dim", 2.5, X0, yc, xf + 40, yc, { "stroke-dasharray": "4 9" });
        fleche(g, "ink", 5).set(40, yc, X0 - 14, yc); lab(g, 92, yc - 24, "*v⃗*_{0}", "nw-l s-ink", "middle");
        t.rep = E("g", {}, g);
        fleche(t.rep, "ink", 5).set(X0, yc, X0 + 78, yc); fleche(t.rep, "ink", 5).set(X0, yc, X0, yc - 78);
        lab(t.rep, X0 + 78, yc + 40, "*i⃗*", "nw-l s-ink", "middle"); lab(t.rep, X0 - 14, yc - 62, "*j⃗*", "nw-l s-ink", "end"); lab(t.rep, X0 - 14, yc + 40, "O", "nw-l s-ink", "end");
        t.tr = chemin(g, "k-ink", 5); t.four = quatre(g); t.fl = lab(g, 0, 0, "*F⃗*", "nw-g s-a", "start", 32); t.pt = particule(g);
        t.cy = cote(g, "a"); t.cy.set(xf + 40, yc, xf + 40, yc - k * plaques(PL).y, "*y*(ℓ)", xf + 58, yc - 20, "start");
        t.cd = E("g", {}, g);
        cote(t.cd).set(X0 + 120, yh + 4, X0 + 120, yb - 4, "*d*", X0 + 138, yb - 60, "start"); cote(t.cd).set(X0, yb + 72, xf, yb + 72, "ℓ", (X0 + xf) / 2, yb + 62);
      },
      draw(p, t) {
        const m = plaques({ ...PL, U: p.U, v0: p.v0 }), c = m.a / (2 * p.v0 ** 2), x = PL.l * lin(p.tr);
        show(t.sg, p.sg); show(t.fe, p.fe * (p.cd > 0.5 ? 0 : 1)); show(t.rep, p.rep); show(t.cy.g, p.cy); show(t.cd, p.cd);
        t.tr.setAttribute("d", parab(t.X0, t.yc, t.k, c, x)); t.pt.set(t.X0 + t.k * x, t.yc - t.k * c * x * x);
        t.four.forEach((it, i) => { const u = PL.l * (0.18 + 0.23 * i), X = t.X0 + t.k * u, Y = t.yc - t.k * c * u * u; paraitre(it, i, p.fl); it.v.g.style.opacity = 0; it.f.set(X, Y, X, Y - 82); it.f.g.style.visibility = u <= x + 1e-9 ? "" : "hidden"; if (i === 0) { setT(t.fl, X + 14, Y - 60); show(t.fl, u <= x + 1e-9 ? ou(p.fl * NF) : 0); } });
      },
    },

    /* de loin : le couloir (plaques ou champ), puis l'écran à 30 cm du milieu */
    loin: {
      build(g, t) {
        const X0 = 100, k = 2300, yc = 430, xf = X0 + k * PL.l, xm = (X0 + xf) / 2, xe = xm + k * PL.L; Object.assign(t, { X0, k, yc, xf, xm, xe });
        t.ge = E("g", {}, g); { const h = (k * PL.d) / 2; plaque(t.ge, X0, xf, yc - h, -1); plaque(t.ge, X0, xf, yc + h, 1); signes(t.ge, X0, xf, yc - h - 28, true, 4); signes(t.ge, X0, xf, yc + h + 28, false, 4); }
        t.gb = E("g", {}, g); E("rect", { x: X0, y: yc - 130, width: xf - X0, height: 200, class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "4 9" }, t.gb); champ(t.gb, suite(X0 + 36, 3, 56), suite(yc - 100, 3, 70), 1); lab(t.gb, xm, yc - 146, "*B⃗* ⊙", "nw-l s-ink", "middle");
        fleche(g, "ink", 4).set(24, yc, X0 - 12, yc); L(g, "k-dim", 2.5, X0, yc, xe, yc, { "stroke-dasharray": "4 9" });
        L(g, "k-ink", 7, xe, 180, xe, 520); lab(g, xe, 162, "écran", "nw-l s-ink", "middle");
        t.g0 = chemin(g, "k-dim", 4, TIR); t.tr = chemin(g, "k-ink", 5); t.dr = L(g, "k-ink", 5, 0, 0, 0, 0); t.pr = L(g, "k-dim", 3.5, 0, 0, 0, 0, { "stroke-dasharray": "8 8" });
        t.gt = E("g", {}, g); t.an = chemin(t.gt, "k-ink", 3); lab(t.gt, xm + 316, yc - 14, "θ", "nw-l s-ink", "middle");
        cote(t.gt).set(xm, yc + 146, xe, yc + 146, "*L*", (xm + xe) / 2, yc + 136); cote(t.gt).set(X0, yc + 104, xf, yc + 104, "ℓ", xf + 14, yc + 114, "start"); L(t.gt, "k-dim", 2.5, xm, yc, xm, yc + 154, { "stroke-dasharray": "4 7" }); E("circle", { cx: xm, cy: yc, r: 6, class: "s-ink" }, t.gt);
        t.cD = cote(g, "a"); t.pt = particule(g);
      },
      draw(p, t) {
        const el = p.chp !== "b", m = el ? plaques({ ...PL, U: p.U, v0: p.v0 }) : cercle({ ...DB });
        t.ge.style.display = el ? "" : "none"; t.gb.style.display = el ? "none" : "";
        const tr = lin(p.tr), k = t.k, tan = el ? m.tan : Math.tan(Math.asin(m.sin)), D = k * (m.y + tan * (PL.L - PL.l / 2)), ys = t.yc - k * m.y;
        let x, y;
        if (el) { const c = m.a / (2 * p.v0 ** 2), u = PL.l * tr; t.tr.setAttribute("d", parab(t.X0, t.yc, k, c, u)); x = t.X0 + k * u; y = t.yc - k * c * u * u; }
        else { const h = Math.asin(m.sin) * tr; t.tr.setAttribute("d", arc(t.X0, t.yc, k * m.R, -1, 0, h)); [x, y] = surArc(t.X0, t.yc, k * m.R, -1, h); }
        const xd = t.xf + (t.xe - t.xf) * lin(p.dr), yd = ys - (xd - t.xf) * tan;
        setL(t.dr, t.xf, ys, xd, yd); t.dr.style.opacity = p.dr > 0 ? 1 : 0;
        if (p.dr > 0) { x = xd; y = yd; } t.pt.set(x, y);
        setL(t.pr, t.xm, t.yc, t.xf, ys); show(t.pr, p.pr); show(t.gt, p.pr);
        const th = Math.atan(tan); t.an.setAttribute("d", ptsPath(suite(0, 9, th / 8).map((a) => [t.xm + 280 * Math.cos(a), t.yc - 280 * Math.sin(a)])));
        t.cD.set(t.xe + 34, t.yc, t.xe + 34, t.yc - D, "*D*", t.xe + 50, t.yc - D / 2 + 10, "start"); show(t.cD.g, p.cD);
        if (p.gh > 0) { const m0 = plaques({ ...PL, U: p.U, v0: p.gh }), c = m0.a / (2 * p.gh ** 2); t.g0.setAttribute("d", `${parab(t.X0, t.yc, k, c, PL.l)}L${t.xe} ${(t.yc - k * m0.D).toFixed(1)}`); t.g0.style.opacity = 1; } else t.g0.style.opacity = 0;
      },
    },

    /* la figure vue de biais : v⃗ vers la droite, B⃗ vers l'arrière, dans un même plan horizontal */
    biais: {
      build(g, t) {
        const x = 400, y = 450; Object.assign(t, { x, y });
        E("path", { d: `M${x - 190} ${y + 70}L${x + 330} ${y + 70}L${x + 530} ${y - 130}L${x + 10} ${y - 130}Z`, class: "cell" }, g);
        fleche(g, "ink", 6).set(x, y, x + 270, y, 18); lab(g, x + 286, y + 12, "*v⃗*", "nw-g s-ink", "start", 32);
        fleche(g, "ink", 6).set(x, y, x + 128, y - 108, 18); lab(g, x + 144, y - 88, "*B⃗*", "nw-g s-ink", "start", 32);
        t.f = fleche(g, "a", 7); t.fl = lab(g, x - 22, y - 200, "*F⃗*", "nw-g s-a", "end", 32);
        t.eq = E("g", {}, g); chemin(t.eq, "k-ink", 3).setAttribute("d", `M${x + 30} ${y}L${x + 30} ${y - 30}L${x} ${y - 30}`); chemin(t.eq, "k-ink", 3).setAttribute("d", `M${x + 46} ${y - 39}L${x + 46} ${y - 103}L${x} ${y - 64}`);
        t.pt = particule(g); t.pt.set(x, y, 1);
      },
      draw(p, t) { t.f.set(t.x, t.y, t.x, t.y - 250 * ou(p.rv), 20); show(t.fl, ou(p.rv * 2 - 1)); show(t.eq, ou(p.rv * 2 - 1)); },
    },

    /* une particule dans B⃗ ⊗ : sa vitesse, sa force */
    champ: {
      build(g, t) {
        const x = 500, y = 370; Object.assign(t, { x, y });
        champ(g, suite(150, 6, 140), suite(205, 4, 110), -1); lab(g, 60, 150, "*B⃗* ⊗ : vers l’arrière", "nw-l s-ink");
        t.fo = fleche(g, "dim", 5, "10 8"); t.v = fleche(g, "ink", 6); t.vl = lab(g, x + 200, y - 24, "*v⃗*", "nw-g s-ink", "middle", 32);
        t.f = fleche(g, "a", 7); t.fl = lab(g, x + 24, y, "*F⃗*", "nw-g s-a", "start", 32); t.pt = particule(g);
      },
      draw(p, t) {
        const { x, y } = t, s = p.q > 0 ? -1 : 1, h = 95 * p.fk;
        t.pt.set(x, y, p.q); t.v.set(x, y, x + 180 * (p.fk > 1.5 ? 2 : 1) * p.va, y, 18); show(t.vl, p.va); setT(t.vl, x + (p.fk > 1.5 ? 280 : 140), y - 24);
        t.f.set(x, y, x, y + s * h * ou(p.f), 18); setT(t.fl, x + 24, y + s * (h - 26) + 10); show(t.fl, ou(p.f * 2 - 1));
        t.fo.set(x, y, x, y - s * 95, 16); show(t.fo.g, p.fo);
      },
    },

    /* le cercle, B⃗ ⊗ */
    cercle: {
      build(g, t) {
        const x = 500, k = 3500; Object.assign(t, { x, k });
        champ(g, suite(115, 8, 110), suite(155, 5, 110), -1).style.opacity = 0.75; lab(g, 60, 116, "*B⃗* ⊗", "nw-l s-ink");
        t.g0 = E("circle", { class: "k-dim nofill", "stroke-width": 4, "stroke-dasharray": TIR }, g);
        t.f0 = fleche(g, "dim", 5, "9 8"); t.tr = chemin(g, "k-ink", 5); t.t2 = chemin(g, "k-a", 6, "16 16"); t.four = quatre(g);
        t.v = fleche(g, "ink", 5); t.vl = lab(g, 0, 0, "*v⃗*", "nw-g s-ink", "start", 32); t.v0 = fleche(g, "ink", 5); t.v0l = lab(g, 0, 0, "*v⃗*_{0}", "nw-l s-ink", "start");
        t.ct = E("g", {}, g); t.cc = E("circle", { r: 7, class: "s-ink" }, t.ct); t.cl = lab(t.ct, 0, 0, "C", "nw-l s-ink", "end"); t.cr = L(t.ct, "k-a", 4, 0, 0, 0, 0, { "stroke-dasharray": "8 8" }); t.crl = lab(t.ct, 0, 0, "ρ", "nw-g s-a", "start", 32);
        t.pt = particule(g);
      },
      draw(p, t) {
        const { x, k } = t, s = p.q > 0 ? -1 : 1, y0 = p.q > 0 ? 574 : 176, R = (k * CE.B * cercle(CE).R) / p.B, a = 2 * Math.PI * lin(p.tr, p.dep), [X, Y] = surArc(x, y0, R, s, a);
        t.tr.setAttribute("d", arc(x, y0, R, s, 0, a, 90)); t.pt.set(X, Y, p.q);
        t.t2.setAttribute("d", arc(x, y0, R, s, 0, 2 * Math.PI * lin(p.tr2), 90)); t.t2.style.opacity = p.tr2 > 0 ? 1 : 0;
        if (p.gh > 0) { const r = (k * CE.B * cercle(CE).R) / p.gh; setC(t.g0, x, y0 + s * r); t.g0.setAttribute("r", r.toFixed(1)); t.g0.style.opacity = 1; } else t.g0.style.opacity = 0;
        t.v.set(X, Y, X + 110 * Math.cos(a) * p.va, Y + s * 110 * Math.sin(a) * p.va, 16); setT(t.vl, X + 110 * Math.cos(a) + 16, Y + s * 110 * Math.sin(a) + 6); show(t.vl, p.va);
        t.v0.set(x, y0, x + 92 * p.rep, y0, 16); setT(t.v0l, x + 100, y0 + 10); show(t.v0l, p.rep);
        t.f0.set(x, y0, x, y0 + s * 95, 15); show(t.f0.g, p.f0);
        t.four.forEach((it, i) => { const h = (Math.PI / 6) * i, [U, V] = surArc(x, y0, R, s, h); paraitre(it, i, p.fl); it.f.set(U, V, U - 95 * Math.sin(h), V + s * 95 * Math.cos(h)); it.v.set(U, V, U + 74 * Math.cos(h), V + s * 74 * Math.sin(h), 12); if (i === NF - 1 && p.va > 0) it.v.g.style.opacity = 0; });
        const yc = y0 + s * R; setC(t.cc, x, yc); setT(t.cl, x - 18, yc + 10); setL(t.cr, x, yc, x + R * 0.94, yc); setT(t.crl, x + R / 2 - 8, yc - 16); show(t.ct, p.ctr);
      },
    },

    /* la manipulation : l'ion revient au bord ; deux cibles */
    cible: {
      build(g, t) {
        const x = 250, y = 375, k = 3200; Object.assign(t, { x, y, k });
        const clip = E("clipPath", { id: "pch-clip" }, g); E("rect", { x, y: 116, width: 710, height: 518 }, clip);
        E("rect", { x, y: 116, width: 710, height: 518, class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "4 9" }, g);
        champ(g, suite(330, 6, 110), suite(155, 5, 110), -1).style.opacity = 0.75;
        t.cib = [-1, 1].map((s) => { const Y = y + s * 2 * R_CIBLE * k, c = E("g", {}, g); E("circle", { cx: x, cy: Y, r: 20, class: "k-ink nofill", "stroke-width": 4 }, c); const d = E("circle", { cx: x, cy: Y, r: 9, class: "s-a" }, c); lab(c, x - 30, Y + (s < 0 ? -26 : 50), "cible", "nw-l s-ink", "end"); return d; });
        fleche(g, "ink", 5).set(90, y, x - 16, y); lab(g, 150, y - 24, "*v⃗*_{0}", "nw-l s-ink", "middle");
        t.tr = chemin(g, "k-ink", 5); t.tr.setAttribute("clip-path", "url(#pch-clip)"); t.dr = fleche(g, "ink", 4); t.pt = particule(g);
      },
      draw(p, t) {
        const R = rIon(p.B, p.v0) * t.k, s = p.q > 0 ? -1 : 1, Y = t.y + s * 2 * R;
        t.tr.setAttribute("d", arc(t.x, t.y, R, s, 0, Math.PI, 90)); t.pt.set(t.x, t.y, p.q);
        const dedans = Y > 116 && Y < 634, bon = Math.abs(R / t.k - R_CIBLE) < 1e-6;
        t.dr.set(t.x, Y, t.x - (dedans ? 120 : 0), Y); t.dr.g.style.opacity = dedans ? 1 : 0;
        t.cib.forEach((d, i) => { d.style.opacity = bon && (i ? 1 : -1) === s ? 1 : 0; });
      },
    },

    /* une trace seule, B⃗ ⊙ */
    trace: {
      build(g, t) {
        const x = 230, y = 560, R = 430; Object.assign(t, { x, y, R });
        champ(g, suite(120, 8, 110), suite(180, 4, 110), 1).style.opacity = 0.75; lab(g, 940, 130, "*B⃗* ⊙ : vers l’avant", "nw-l s-ink", "end");
        chemin(g, "k-ink", 5).setAttribute("d", arc(x, y, R, -1, 0, 1.25));
        [0.02, 1.25].forEach((a) => { const [X, Y] = surArc(x, y, R, -1, a); fleche(g, "ink", 5).set(X - 40 * Math.cos(a), Y + 40 * Math.sin(a), X + 12 * Math.cos(a), Y - 12 * Math.sin(a), 24); });
        const a = 0.55, [X, Y] = surArc(x, y, R, -1, a), nx = -Math.sin(a), ny = -Math.cos(a); Object.assign(t, { X, Y, nx, ny });
        E("circle", { cx: X, cy: Y, r: 9, class: "s-ink" }, g);
        t.f = fleche(g, "a", 7); t.fl = lab(g, X + nx * 150 - 14, Y + ny * 130, "*F⃗*", "nw-g s-a", "end", 32);
        t.w = fleche(g, "ink", 5, "9 8"); t.wl = lab(g, X - nx * 130 + 16, Y - ny * 110, "*v⃗* ∧ *B⃗*", "nw-l s-ink", "start");
      },
      draw(p, t) {
        const a = 135 * ou(p.rv * 2), b = 115 * ou(p.rv * 2 - 1);
        t.f.set(t.X, t.Y, t.X + t.nx * a, t.Y + t.ny * a, 18); show(t.fl, ou(p.rv * 4 - 1)); t.w.set(t.X, t.Y, t.X - t.nx * b, t.Y - t.ny * b, 16); show(t.wl, ou(p.rv * 4 - 3));
      },
    },

    /* le couloir magnétique de l'énigme, B⃗ ⊙, avec son centre */
    couloir: {
      build(g, t) {
        const x = 240, y = 540, k = 3300, R = ENI_B.R * k, w = ENI.l * k, th = Math.asin(ENI_B.sin), xf = x + w, yf = y - ENI_B.y * k, yC = y - R; Object.assign(t, { x, y, R, th, xf, yf });
        E("rect", { x, y: 126, width: w, height: 460, class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "4 9" }, g);
        champ(g, suite(x + 44, 3, 88), suite(210, 4, 100), 1).style.opacity = 0.75; lab(g, xf + 24, 152, "*B⃗* ⊙", "nw-l s-ink");
        fleche(g, "ink", 5).set(90, y, x - 14, y); lab(g, 150, y - 24, "*v⃗*_{0}", "nw-l s-ink", "middle");
        cote(g).set(x, 612, xf, 612, "ℓ", xf + 24, 622, "start");
        t.ct = E("g", {}, g); E("circle", { cx: x, cy: yC, r: 7, class: "s-ink" }, t.ct); lab(t.ct, x - 18, yC + 10, "C", "nw-l s-ink", "end");
        L(t.ct, "k-ink", 3, x, yC, x, y); L(t.ct, "k-ink", 3, x, yC, xf, yf); lab(t.ct, x - 16, yC + R / 2, "*R*", "nw-l s-ink", "end"); lab(t.ct, x + w / 2 + 34, yC + (yf - yC) / 2 - 4, "*R*", "nw-l s-ink", "start");
        chemin(t.ct, "k-ink", 3).setAttribute("d", ptsPath(suite(0, 9, th / 8).map((a) => [x + 80 * Math.sin(a), yC + 80 * Math.cos(a)]))); lab(t.ct, x + 44, yC + 122, "θ", "nw-l s-ink", "middle");
        t.tri = E("g", {}, g); L(t.tri, "k-a", 5, x, yf, xf, yf, { "stroke-dasharray": "10 8" }); chemin(t.tri, "k-ink", 3).setAttribute("d", `M${x + 18} ${yf}L${x + 18} ${yf - 18}L${x} ${yf - 18}`);
        t.tr = chemin(g, "k-ink", 5); t.dr = fleche(g, "ink", 5); t.axe = fleche(g, "dim", 3, "8 8");
        t.pt = particule(g);
      },
      draw(p, t) {
        const a = t.th * lin(p.tr), [X, Y] = surArc(t.x, t.y, t.R, -1, a); t.tr.setAttribute("d", arc(t.x, t.y, t.R, -1, 0, a));
        const d = 250 * lin(p.dr), e = d > 0 ? d + 75 : 0, c = Math.cos(t.th), s = Math.sin(t.th);
        t.dr.set(t.xf, t.yf, t.xf + e * c, t.yf - e * s, 18); t.pt.set(X + d * c, Y - d * s);
        t.axe.g.style.display = "none"; show(t.ct, p.ctr); show(t.tri, p.tri);
      },
    },

    /* PC 2016 N, figure 1 : l'axe n'a pas d'unité */
    "16n": {
      build(g, t) {
        const x = 130, u = 110, y = 530; Object.assign(t, { x, y });
        L(g, "k-ink", 3, x, y, x + 7 * u, y); lab(g, x - 26, y + 6, "O", "nw-l s-ink", "end");
        for (let i = 0; i <= 70; i++) { const X = x + (i * u) / 10; L(g, "k-ink", i % 10 ? 1.4 : 3, X, y, X, y + (i % 10 ? 7 : 14)); if (i % 10 === 0) lab(g, X, y + 48, String(i / 10), "nw-s s-ink", "middle"); }
        const demi = (d) => { const r = (d * u) / 2; return `M${x} ${y}A${r} ${r} 0 0 1 ${x + d * u} ${y}`; };
        chemin(g, "k-ink", 5, "14 10").setAttribute("d", demi(N16.dLi)); chemin(g, "k-ink", 5).setAttribute("d", demi(N16.dX));
        lab(g, x + 2.62 * u, y - 170, "Li^{+}", "nw-g s-ink", "start", 32); lab(g, x + 5.75 * u, y - 240, "X^{2+}", "nw-g s-ink", "start", 32);
        fleche(g, "ink", 6).set(x, y, x, y - 130, 18); lab(g, x - 18, y - 110, "*V⃗*", "nw-g s-ink", "end", 32);
        t.f = fleche(g, "a", 7); t.fl = lab(g, x + 150, y - 22, "*F⃗*", "nw-g s-a", "middle", 32);
        E("circle", { cx: 880, cy: 160, r: 20, class: "k-ink nofill", "stroke-width": 3.5 }, g); lab(g, 916, 172, "*B⃗*", "nw-g s-ink", "start", 32); t.pb = E("circle", { cx: 880, cy: 160, r: 7, class: "s-a" }, g);
      },
      draw(p, t) { t.f.set(t.x, t.y, t.x + 170 * ou(p.f), t.y, 18); show(t.fl, ou(p.f * 2 - 1)); show(t.pb, p.rv); },
    },

    /* PC 2018 R, figure 1 : l'axe gradué sans nombres, les deux demi-cercles depuis A */
    "18r": {
      build(g) {
        const u = 70, x = 290, y = 540, x0 = x - 3 * u;
        L(g, "k-ink", 3, x0, y, x0 + 12 * u, y);
        for (let i = 0; i <= 120; i++) { const X = x0 + (i * u) / 10, m = i % 10 ? 7 : 14; L(g, "k-ink", i % 10 ? 1.2 : 3, X, y - m, X, y + m); }
        const demi = (d, s) => { const r = (d * u) / 2; return `M${x} ${y}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${x + s * d * u} ${y}`; };
        chemin(g, "k-ink", 5).setAttribute("d", demi(R18.dO, 1)); chemin(g, "k-ink", 5).setAttribute("d", demi(R18.dHe, -1));
        lab(g, x + 6.9 * u, y - 250, "(1)", "nw-g s-ink", "start", 32); lab(g, x - 1.75 * u, y - 84, "(2)", "nw-g s-ink", "end", 32);
        [["C", x - R18.dHe * u], ["A", x], ["D", x + R18.dO * u]].forEach(([n, X]) => lab(g, X, y + 50, n, "nw-g s-ink", "middle", 32));
        fleche(g, "ink", 6).set(x, y, x, y - 130, 18); lab(g, x - 16, y - 122, "*V⃗*", "nw-g s-ink", "end", 32);
        E("circle", { cx: 130, cy: 200, r: 20, class: "k-ink nofill", "stroke-width": 3.5 }, g); L(g, "k-ink", 3.5, 116, 186, 144, 214); L(g, "k-ink", 3.5, 116, 214, 144, 186); lab(g, 166, 212, "*B⃗*", "nw-g s-ink", "start", 32);
      },
      draw() {},
    },

    /* SM 2016 R, figure 1 : le schéma du sujet, sans échelle ; les lettres du sujet (d : longueur, ℓ : écart) */
    "16r": {
      build(g, t) {
        const x = 150, w = 270, yc = 400, h = 76, xi = x + w / 2, xe = 880, pe = 0.4, xf = x + w, ys = yc - (pe * w) / 2, ym = yc - pe * (xe - xi); Object.assign(t, { x, xf, yc });
        plaque(g, x, xf, yc - h, -1); plaque(g, x, xf, yc + h, 1); signes(g, x, xf, yc - h - 30, true, 5); signes(g, x, xf, yc + h + 30, false, 5);
        lab(g, x - 14, yc - h + 4, "(P)", "nw-l s-ink", "end"); lab(g, x - 14, yc + h + 16, "(P′)", "nw-l s-ink", "end");
        L(g, "k-ink", 2.5, x - 20, yc, xe, yc); L(g, "k-ink", 7, xe, 146, xe, 600); lab(g, xe, 128, "écran", "nw-l s-ink", "middle");
        fleche(g, "ink", 5).set(x, yc, x + 100, yc, 15); lab(g, x + 82, yc + 42, "*V⃗*_{0}", "nw-l s-ink", "middle"); lab(g, x - 26, yc + 10, "O", "nw-l s-ink", "end");
        t.un = E("g", {}, g);
        chemin(t.un, "k-ink", 5).setAttribute("d", parab(x, yc, 1, pe / (2 * w), w)); L(t.un, "k-ink", 3, xi, yc, xe, ym, { "stroke-dasharray": "10 9" }); L(t.un, "k-ink", 5, xf, ys, xe, ym);
        [[xi, yc], [xf, ys], [xe, ym]].forEach(([a, b]) => E("circle", { cx: a, cy: b, r: 7, class: "s-ink" }, t.un));
        lab(t.un, xi + 40, yc + 42, "I", "nw-l s-ink", "middle"); lab(t.un, xf + 14, ys + 34, "S", "nw-l s-ink"); lab(t.un, xe + 18, ym + 10, "M", "nw-l s-ink"); lab(t.un, 670, 206, "(T)", "nw-l s-ink", "end");
        lab(g, xe + 18, yc + 10, "O′", "nw-l s-ink");
        cote(g).set(76, yc - h, 76, yc + h, "ℓ", 60, yc + 10, "end"); cote(g).set(x, yc + 136, xf, yc + 136, "*d*", xf + 16, yc + 146, "start"); L(g, "k-dim", 2.5, xi, yc + 144, xi, yc + 186, { "stroke-dasharray": "4 9" }); cote(g).set(xi, yc + 186, xe, yc + 186, "*D*", 600, yc + 174);
        t.de = E("g", {}, g); L(t.de, "k-ink", 5, x, yc, xe, yc);
        t.fe = fleche(g, "a", 6); t.fm = fleche(g, "a", 6); t.fx = lab(g, xi + 40, yc - 44, "*F⃗*_{e}", "nw-l s-a"); t.fy = lab(g, xi + 40, yc + 62, "*F⃗*_{m}", "nw-l s-a"); t.pt = particule(g); t.pt.set(xi + 24, yc);
        t.bb = E("g", {}, g); champ(t.bb, suite(x + 20, 2, 230), [yc - 46, yc + 48], -1); lab(t.bb, 60, 170, "*B⃗* ⊗", "nw-l s-a");
      },
      draw(p, t) {
        const X = t.x + 159, f = 62 * ou(p.f);
        show(t.un, p.tr); show(t.de, p.dr); show(t.pt.g, p.dr);
        t.fe.set(X, t.yc, X, t.yc - f, 13); t.fm.set(X, t.yc, X, t.yc + f, 13); show(t.fx, ou(p.f * 2 - 1)); show(t.fy, ou(p.f * 2 - 1)); show(t.bb, p.rv);
      },
    },

    /* SM 2021 N, figure 3, à l'échelle */
    "21n": {
      build(g, t) {
        const k = 3500, x = 160, yc = 370, w = N21.L * k, h = (N21.d * k) / 2, al = (N21.al * Math.PI) / 180; Object.assign(t, { x, yc, k, h });
        plaque(g, x, x + w, yc - h, -1); plaque(g, x, x + w, yc + h, 1); lab(g, x - 18, yc - h + 6, "(A)", "nw-l s-ink", "end"); lab(g, x - 18, yc + h + 10, "(B)", "nw-l s-ink", "end");
        fleche(g, "ink", 2.5).set(x, yc, 960, yc, 14); lab(g, 962, yc - 16, "*x*", "nw-l s-ink", "end"); lab(g, x - 18, yc + 10, "O", "nw-l s-ink", "end");
        E("circle", { cx: x + w, cy: yc, r: 8, class: "s-ink" }, g); lab(g, x + w + 14, yc + 40, "S", "nw-l s-ink");
        chemin(g, "k-ink", 3).setAttribute("d", ptsPath(suite(0, 9, al / 8).map((a) => [x + 74 * Math.cos(a), yc - 74 * Math.sin(a)]))); lab(g, x + 98, yc - 12, "α", "nw-l s-ink", "middle");
        fleche(g, "ink", 5).set(x, yc, x + 130 * Math.cos(al), yc - 130 * Math.sin(al), 16); lab(g, x + 56, yc - 66, "*V⃗*_{0}", "nw-l s-ink");
        cote(g).set(x, yc + h + 62, x + w, yc + h + 62, "*L*", x + w / 2, yc + h + 52); cote(g).set(x + w + 40, yc - h, x + w + 40, yc - 6, "*d*/2", x + w + 56, yc - h / 2, "start");
        t.tr = chemin(g, "k-a", 5); t.cm = E("g", {}, g); const xs = x + w / 2, ys = yc - N21.ym * k; L(t.cm, "k-a", 5, xs, ys, xs, yc - h); lab(t.cm, xs, ys + 44, `${fr(100 * N21.dist, 2)} cm`, "nw-l s-a", "middle");
      },
      draw(p, t) {
        const n = 60, X = N21.L * clamp(p.tr, 0, 1), c = N21.a / (2 * (N21.V0 * cosD(N21.al)) ** 2), tan = sinD(N21.al) / cosD(N21.al);
        t.tr.setAttribute("d", ptsPath(suite(0, n + 1, X / n).map((x) => [t.x + t.k * x, t.yc - t.k * (tan * x - c * x * x)]))); t.tr.style.opacity = p.tr > 0 ? 1 : 0; show(t.cm, p.rv);
      },
    },
  };

  scene("mobile", {
    p: {
      jeu: "couloirs", decor: "double", tit: "", sub: "", lect: "", tr: 0, dr: 0, fl: 0, sg: 0, fe: 0, lg: 0, vit: 0, chp: "e", U: PL.U, v0: PL.v0, gh: 0, rep: 0, cy: 0, cd: 0,
      pr: 0, cD: 0, q: -1, va: 0, fo: 0, f: 0, fk: 1, B: CE.B, ctr: 0, tri: 0, f0: 0, tr2: 0, rv: 0,
    },
    build(g) {
      this.ti = titre(g, "", "");
      this.d = Object.fromEntries(Object.entries(DECORS).map(([nom, D]) => { const s = E("g", {}, g), t = {}; D.build(s, t); s.style.display = "none"; return [nom, { s, t, D }]; }));
      this.lect = lab(g, 500, 642, "", "nw-g s-ink", "middle", 32);
    },
    render() {
      const p = this.p;
      Object.entries(this.d).forEach(([nom, x]) => { const on = nom === p.decor; x.s.style.display = on ? "" : "none"; if (on) x.D.draw(p, x.t); });
      setFx(this.lect, p.lect || ""); this.lect.style.opacity = p.lect ? 1 : 0;
      this.ti.set(p.tit, p.sub);
    },
  });
}
