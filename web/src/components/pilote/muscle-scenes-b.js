/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le muscle strié squelettique », la figure-clé : `sarcomere` (le sarcomère qui glisse) et `cycle`
 * (la tête de myosine). Copies adaptées de `carte` (règle graduée, curseur), de `schema` (repères à légender) et
 * de `transl` (le ribosome qui avance d'un cran) ; aucune n'est d'un type nouveau.
 *
 * `sarcomere` : un sarcomère horizontal, des filaments de longueur FIXE ; un seul paramètre continu `c`
 *   (0 relâché → 1 : la zone H vaut 0, limite du MODÈLE). Tout nombre vient de `sarcomere(c)` (muscle-outils.js).
 *   c      degré de contraction            cm     degré du second sarcomère de `cmp` (le contracté)
 *   lab    noms des bandes et des stries   la     seulement le nom de la bande sombre
 *   labf   noms des deux filaments         rep    repères numérotés à légender, `pl` : le nombre posé
 *   cmp    le second sarcomère, dessous    mes    accolades et longueurs (en graduations) ; mH : la longueur de H y figure
 *   dv     la valeur de ΔL est écrite      tg     le nom du second sarcomère
 *   hl     « A », « I », « H », « actine », « myosine » : surlignage    dl   l'accolade ΔL
 *   rg     la règle graduée                tit, sub : titre et sous-titre
 * `cycle` : l'actine (molécules, sites, tropomyosine, troponine), une tête de myosine sur son filament.
 *   k      0 armée et détachée · 1 accrochée · 2 pivot (ADP + Pi partis, l'actine avance d'un cran) ·
 *          3 ATP fixé, tête décrochée · 4 hydrolyse, tête réarmée
 *   ca     sites couverts (0) ou découverts (1)       atp, hyd : états du moteur, RIEN n'est dessiné
 *   arr    l'ATP dessiné qui arrive vers la tête      tete : la tête est dessinée    mol : les autres molécules
 *   lab    noms (troponine, tropomyosine, sites, tête)   rep, pl : repères numérotés de `myofilaments`
 *   eq     « ATP → ADP + Pi + énergie »                  pos : « strie Z » et « centre du sarcomère »
 *   n      les cycles déjà finis : l'actine garde ses crans       cpt : le compte des crans est écrit
 *   ord, pl : les quatre cases numérotées de `cycle-ordre`
 * Couleurs : des classes seulement. Mouvement : des déplacements lents et des fondus.
 */
import { MODELE, sarcomere, C_CONTRACTE, DLMAX, LEG_SARC, LEG_MYOF, ORDRE, fr } from "./muscle-outils.js";

export function scenesB(ctx, O) {
  const { E, scene, show, lerp, clamp } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => Number(v).toFixed(1);
  const num = (x) => fr(Math.round(x * 100) / 100, Number.isInteger(Math.round(x * 100) / 100) ? 0 : 1);

  /* ---------- le sarcomère ---------- */
  const S = 21, CX = 500;                               // pixels de dessin par graduation, centre horizontal
  const ROWS = [["a", -66], ["m", -44], ["a", -22], ["m", 0], ["a", 22], ["m", 44], ["a", 66]];     // actine, myosine, de haut en bas
  const ZH = 78;                                        // demi-hauteur d'une strie Z
  const HEADS = [3, 5, 7, 9, 11];                       // les têtes, en graduations du centre, de chaque côté
  function dessin(g) {
    const o = { g: E("g", {}, g) };
    const G = o.g;
    o.bandes = ["A", "Il", "Ir", "H"].map(() => E("rect", { class: "reg f-a" }, G));
    o.act = ROWS.filter((r) => r[0] === "a").flatMap(([, y]) => [-1, 1].map((sd) => ({ y, sd, e: E("line", { class: "k-ink", "stroke-width": 3.4, "stroke-linecap": "round" }, G) })));
    o.myo = ROWS.filter((r) => r[0] === "m").map(([, y]) => ({ y, e: E("line", { class: "k-ink", "stroke-width": 9, "stroke-linecap": "butt" }, G) }));
    o.tetes = o.myo.flatMap((m, i) => [-1, 1].flatMap((sd) => HEADS.map((h, j) => ({ i, sd, h, up: (i + j) % 2 ? 1 : -1, e: E("line", { class: "k-ink", "stroke-width": 2.6, "stroke-linecap": "round" }, G) }))));
    o.z = [-1, 1].map((sd) => ({ sd, e: E("line", { class: "k-ink", "stroke-width": 6, "stroke-linecap": "round" }, G) }));
    // surlignages en accent, par-dessus
    o.hlAct = o.act.map(() => E("line", { class: "k-a", "stroke-width": 5, "stroke-linecap": "round" }, G));
    o.hlMyo = o.myo.map(() => E("line", { class: "k-a", "stroke-width": 11, "stroke-linecap": "butt" }, G));
    // accolades et longueurs
    o.br = ["A", "Il", "Ir", "H"].map(() => E("path", { class: "k-ink nofill", "stroke-width": 2.6, "stroke-linejoin": "round" }, G));
    o.sum = fx(G, CX, 0, "", "t-lab2 s-ink", "middle");
    o.tag = fx(G, 8, 0, "", "t-lab s-dim", "start");
    o.zN = [0, 1].map(() => fx(G, 0, 0, "strie Z", "t-lab s-ink", "middle"));
    o.nI = fx(G, 0, 0, "bande claire (I)", "t-lab s-ink", "middle");
    o.nA = fx(G, 0, 0, "bande sombre (A)", "t-lab s-ink", "middle");
    o.nH = fx(G, 0, 0, "zone H", "t-lab s-ink", "middle");
    return o;
  }
  scene("sarcomere", {
    p: { c: 0, cm: C_CONTRACTE, lab: 0, la: 0, labf: 0, rep: 0, pl: 0, cmp: 0, mes: 0, mH: 1, dv: 1, hl: "", dl: 0, rg: 1, tg: "contracté", tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      this.D = [dessin(g), dessin(g)];
      this.guides = [0, 1].map(() => E("line", { class: "k-dim", "stroke-width": 1.6, "stroke-dasharray": "5 5" }, g));
      this.dlG = E("g", {}, g);
      this.dlP = [0, 1].map(() => E("path", { class: "k-a nofill", "stroke-width": 3 }, this.dlG));
      this.dlT = fx(this.dlG, CX, 0, "", "t-lab2 s-a", "middle");
      // les noms des filaments, avec un trait vers chacun
      this.fN = [fx(g, 0, 0, "filament d’actine", "t-lab s-ink", "middle"), fx(g, 0, 0, "filament de myosine", "t-lab s-ink", "middle")];
      this.fL = [0, 1].map(() => E("line", { class: "k-dim", "stroke-width": 1.8 }, g));
      // la règle
      this.rg = E("g", {}, g);
      this.rgBase = E("line", { class: "k-ink", "stroke-width": 2.4 }, this.rg);
      const RG = Math.ceil(MODELE.L0 + C_CONTRACTE * DLMAX);                       // la règle va jusqu’au sarcomère étiré de `rappel`
      this.rgT = Array.from({ length: RG + 1 }, () => E("line", { class: "k-ink", "stroke-width": 1.6 }, this.rg));
      this.rgN = Array.from({ length: Math.floor(RG / 4) + 1 }, () => fx(this.rg, 0, 0, "", "t-tick s-dim", "middle"));
      this.rgU = fx(this.rg, 0, 0, "graduations", "t-tick s-dim", "end");
      // les repères à légender
      this.rp = LEG_SARC.map((_, i) => {
        const r = E("g", {}, g);
        const ld = E("line", { class: "k-dim", "stroke-width": 1.6, "stroke-dasharray": "3 3" }, r);
        const ring = E("circle", { r: 17, class: "mu-rep" }, r);
        const n = E("text", { class: "t-lab2 s-ink", "text-anchor": "middle", text: String(i + 1) }, r);
        const br = i >= 1 && i <= 3 ? E("path", { class: "k-dim nofill", "stroke-width": 2.4 }, r) : null;      // une bande se montre sur toute sa largeur ; une strie, un filament, par un point
        return { g: r, ld, ring, n, br };
      });
      this.key = LEG_SARC.map((l, i) => fx(g, 120 + (i % 2) * 430, 530 + Math.floor(i / 2) * 38, `${i + 1} · ${l.t}`, "t-lab2 s-ink", "start"));
    },
    render() {
      const p = this.p, cmp = clamp(p.cmp, 0, 1), rep = p.rep > 0.5;
      this.ti.set(p.tit, p.sub);
      // la disposition : un sarcomère seul, ou deux l'un sous l'autre
      const cy0 = lerp(270, 234, cmp), cy1 = 438, vs = lerp(1, 0.62, cmp);
      const lab = clamp(p.lab, 0, 1), la = Math.max(lab, clamp(p.la, 0, 1));
      const dessiner = (o, c, cy, nom, premier) => {
        const s = sarcomere(c), X = (g) => CX + g * S, Y = (y) => cy + y * vs;
        const vis = premier ? 1 : clamp((cmp - 0.5) * 2, 0, 1), haut = cmp > 0.5, nf = Math.abs(1 - 2 * cmp);   // le second n'apparaît qu'une fois le premier remonté ; les noms et accolades du premier fondent avant le déplacement
        show(o.g, vis);
        o.z.forEach(({ sd, e }) => { e.setAttribute("x1", f1(X(sd * s.L / 2))); e.setAttribute("x2", f1(X(sd * s.L / 2))); e.setAttribute("y1", f1(Y(-ZH))); e.setAttribute("y2", f1(Y(ZH))); });
        o.act.forEach(({ y, sd, e }) => {
          const a = sd < 0 ? [s.zg, s.ag] : [s.ad, s.zd];
          e.setAttribute("x1", f1(X(a[0]))); e.setAttribute("x2", f1(X(a[1]))); e.setAttribute("y1", f1(Y(y))); e.setAttribute("y2", f1(Y(y)));
        });
        o.myo.forEach(({ y, e }) => { e.setAttribute("x1", f1(X(s.mg))); e.setAttribute("x2", f1(X(s.md))); e.setAttribute("y1", f1(Y(y))); e.setAttribute("y2", f1(Y(y))); e.setAttribute("stroke-width", f1(9 * (0.6 + 0.4 * vs))); });
        const ym = ROWS.filter((r) => r[0] === "m").map((r) => r[1]);
        o.tetes.forEach(({ i, sd, h, up, e }) => { const x = X(sd * h); e.setAttribute("x1", f1(x)); e.setAttribute("y1", f1(Y(ym[i]))); e.setAttribute("x2", f1(x + sd * 7)); e.setAttribute("y2", f1(Y(ym[i]) + up * 15 * vs)); });
        // les bandes : surlignage d'une bande
        const B = { A: [s.mg, s.md], Il: [s.zg, s.mg], Ir: [s.md, s.zd], H: [s.ag, s.ad] };
        o.bandes.forEach((r, j) => {
          const k = ["A", "Il", "Ir", "H"][j], on = p.hl === "A" ? k === "A" : p.hl === "I" ? k[0] === "I" : p.hl === "H" ? k === "H" : false;
          show(r, on ? vis * 0.55 : 0); r.setAttribute("x", f1(X(B[k][0]))); r.setAttribute("width", f1(Math.max(0, (B[k][1] - B[k][0]) * S))); r.setAttribute("y", f1(Y(-ZH))); r.setAttribute("height", f1(2 * ZH * vs));
        });
        // les filaments surlignés
        o.hlAct.forEach((e, j) => { const q = o.act[j]; ["x1", "x2", "y1", "y2"].forEach((a) => e.setAttribute(a, q.e.getAttribute(a))); show(e, p.hl === "actine" ? vis : 0); });
        o.hlMyo.forEach((e, j) => { const q = o.myo[j]; ["x1", "x2", "y1", "y2"].forEach((a) => e.setAttribute(a, q.e.getAttribute(a))); show(e, p.hl === "myosine" ? vis : 0); });
        // les accolades, sous le sarcomère ; la ligne des longueurs lues sur la règle
        const yb = Y(ZH) + (haut ? 14 : 46), mes = clamp(p.mes, 0, 1) * vis;
        const acc = (a, b, y) => `M${f1(X(a) + 2)} ${f1(y - 7)}V${f1(y)}H${f1(X(b) - 2)}V${f1(y - 7)}`;
        o.br.forEach((e, j) => {
          const k = ["A", "Il", "Ir", "H"][j], on = (p.hl === "A" && k === "A") || (p.hl === "I" && k[0] === "I") || (p.hl === "H" && k === "H");
          const nomme = !haut && premier ? (k === "A" ? Math.max(lab, la) : lab) : 0;      // une accolade accompagne le nom qu'elle porte
          show(e, Math.max(mes, nomme * nf)); e.setAttribute("d", acc(B[k][0], B[k][1], yb + (k === "A" ? (haut ? 12 : 52) : 0))); e.setAttribute("class", on ? "k-a nofill" : "k-ink nofill");
        });
        setFx(o.sum, `A ${num(s.A)} · I ${num(s.I)} = ${num(s.I / 2)} + ${num(s.I / 2)}${p.mH > 0.5 ? ` · H ${num(s.H)}` : ""} · L ${num(s.L)}`); o.sum.setAttribute("y", f1(yb + (haut ? 40 : 124))); show(o.sum, mes);
        setFx(o.tag, nom); o.tag.setAttribute("y", f1(cy + 6)); show(o.tag, clamp((cmp - 0.5) * 2, 0, 1) * (premier ? 1 : vis));
        // les noms : sous les accolades du sarcomère seul, au-dessus du premier de la paire
        const nomY = premier ? (haut ? Y(-ZH) - 24 : yb + 36) : 0, vn = premier ? 1 : 0;
        o.nA.setAttribute("x", f1(X(0))); o.nA.setAttribute("y", f1(haut ? nomY - 26 : yb + 88)); show(o.nA, la * vn * nf);
        o.nH.setAttribute("x", f1(X(0))); o.nH.setAttribute("y", f1(nomY)); show(o.nH, lab * vn * nf);
        o.nI.setAttribute("x", f1(X((s.zg + s.mg) / 2))); o.nI.setAttribute("y", f1(nomY)); show(o.nI, lab * vn * nf);
        o.zN.forEach((t, j) => { t.setAttribute("x", f1(X((j ? 1 : -1) * s.L / 2))); t.setAttribute("y", f1(Y(ZH) + 22)); show(t, lab * vn * (haut ? 0 : 1) * nf); });
        return { s, X, Y, yb };
      };
      const r0 = dessiner(this.D[0], p.c, cy0, "relâché", true);
      const r1 = dessiner(this.D[1], p.cm, cy1, p.tg, false);
      // la règle : sous le sarcomère seul, sous le second de la paire
      const rs = cmp > 0.5 ? r1 : r0, ryb = cmp > 0.5 ? cy1 + 126 : r0.yb + 156, rv = clamp(p.rg, 0, 1) * (rep ? 0 : 1) * Math.abs(1 - 2 * cmp);
      show(this.rg, rv);
      this.rgBase.setAttribute("x1", f1(rs.X(rs.s.zg))); this.rgBase.setAttribute("x2", f1(rs.X(rs.s.zd))); this.rgBase.setAttribute("y1", f1(ryb)); this.rgBase.setAttribute("y2", f1(ryb));
      this.rgT.forEach((e, j) => { const ok = j <= rs.s.L + 1e-6; show(e, ok ? 1 : 0); if (ok) { const x = rs.X(rs.s.zg + j), h = j % 4 === 0 ? 14 : 7; e.setAttribute("x1", f1(x)); e.setAttribute("x2", f1(x)); e.setAttribute("y1", f1(ryb)); e.setAttribute("y2", f1(ryb + h)); } });
      this.rgN.forEach((t, j) => { const ok = j * 4 <= rs.s.L + 1e-6; show(t, ok ? 1 : 0); if (ok) { setFx(t, String(j * 4)); t.setAttribute("x", f1(rs.X(rs.s.zg + j * 4))); t.setAttribute("y", f1(ryb + 34)); } });
      this.rgU.setAttribute("x", f1(rs.X(rs.s.zd))); this.rgU.setAttribute("y", f1(ryb + 60)); show(this.rgU, cmp < 0.5 ? 1 : 0);
      // les bords de la bande sombre, à travers les deux sarcomères
      const g0 = r0.s, mes2 = clamp(p.mes, 0, 1) * cmp;
      this.guides.forEach((e, j) => { const x = r0.X(j ? g0.md : g0.mg); e.setAttribute("x1", f1(x)); e.setAttribute("x2", f1(x)); e.setAttribute("y1", f1(r0.Y(-ZH) - 6)); e.setAttribute("y2", f1(r1.Y(ZH) + 6)); show(e, mes2); });
      // ΔL : l'écart des stries Z, de chaque côté, au-dessus du second sarcomère
      const dlv = clamp(p.dl, 0, 1) * cmp, d1 = r1.s;
      this.dlP.forEach((e, j) => { const sd = j ? 1 : -1, xa = r0.X(sd * g0.L / 2), xb = r1.X(sd * d1.L / 2), y = r1.Y(-ZH) - 10; e.setAttribute("d", `M${f1(xa)} ${f1(y)}H${f1(xb)}M${f1(xa)} ${f1(y - 6)}V${f1(y + 6)}M${f1(xb)} ${f1(y - 6)}V${f1(y + 6)}`); });
      show(this.dlG, dlv);
      setFx(this.dlT, p.dv > 0.5 ? `ΔL = ${num(g0.L - d1.L)} en tout` : "ΔL"); this.dlT.setAttribute("y", f1(r1.Y(-ZH) - 26));
      // les noms des filaments : au-dessus du sarcomère seul, avec un trait vers chacun
      const fv = clamp(p.labf, 0, 1) * (1 - cmp), yN = cy0 - 106, xa = r0.X(g0.zg + 3), xm = r0.X(2.5);
      this.fN[0].setAttribute("x", f1(xa + 90)); this.fN[0].setAttribute("y", f1(yN)); show(this.fN[0], fv);
      this.fN[1].setAttribute("x", f1(xm + 190)); this.fN[1].setAttribute("y", f1(yN)); show(this.fN[1], fv);
      const lead = (e, x1, y1, x2, y2) => { e.setAttribute("x1", f1(x1)); e.setAttribute("y1", f1(y1)); e.setAttribute("x2", f1(x2)); e.setAttribute("y2", f1(y2)); };
      lead(this.fL[0], xa + 70, yN + 8, xa, cy0 - 66 - 4); show(this.fL[0], fv);
      lead(this.fL[1], xm + 170, yN + 8, xm, cy0 - 44 - 5); show(this.fL[1], fv);
      // les repères numérotés, sur le sarcomère seul : [place, sur la figure, cible du trait] en graduations et en pixels
      const sn = r0.s, A0 = sn.A / 2;
      const ACC = [-ZH - 8, -ZH - 8, ZH + 8];   // la zone H se repère sous le sarcomère : au-dessus, son accolade se confondait avec celle de la bande sombre
      const cible = [[sn.zg, -100, sn.zg, -ZH - 2], [(sn.zg + sn.mg) / 2, -100, (sn.zg + sn.mg) / 2, -ZH + 20], [(sn.H / 2 + A0) / 2, -100, (sn.H / 2 + A0) / 2, -ZH + 20], [0, 100, 0, ZH], [sn.zg + 3, 100, sn.zg + 3, 66 + 2], [3, 100, 3, 44 + 2]];
      this.rp.forEach((q, i) => {
        const [gx, gy, tx, ty] = cible[i], actif = i === Math.round(p.pl), x = r0.X(gx), y = cy0 + gy;
        show(q.g, rep ? 1 : 0);
        q.ring.setAttribute("cx", f1(x)); q.ring.setAttribute("cy", f1(y)); q.ring.setAttribute("class", actif && p.pl < LEG_SARC.length ? "mu-rep mu-rep-on" : "mu-rep");
        q.n.setAttribute("x", f1(x)); q.n.setAttribute("y", f1(y + 7));
        if (q.br) {
          const [ga, gb] = [[sn.zg, sn.mg], [sn.mg, -sn.mg], [-sn.H / 2, sn.H / 2]][i - 1], yb = cy0 + ACC[i - 1], xa = r0.X(ga) + 3, xb = r0.X(gb) - 3;
          const cr = gy < 0 ? 9 : -9;
          q.br.setAttribute("d", `M${f1(xa)} ${f1(yb + cr)}V${f1(yb)}H${f1(xb)}V${f1(yb + cr)}`);
          lead(q.ld, x, y + (gy < 0 ? 17 : -17), x, yb);
        } else lead(q.ld, x, y + (gy < 0 ? 17 : -17), r0.X(tx), cy0 + ty);
      });
      this.key.forEach((t, i) => show(t, rep && i < p.pl ? 1 : 0));
    },
  });

  /* ---------- le cycle de la tête de myosine ---------- */
  const PAS = 68, DEMI = 34, ZX0 = 70, XB = ZX0 + 51 + PAS * 5 + DEMI;    // le pas entre deux sites, l'amplitude du pivot, la position de la tête
  const Y_CH = 290, Y_BARRE = 520;
  const NB_BILLES = 28, NB_SITES = 14;
  scene("cycle", {
    p: { k: 0, ca: 1, atp: 1, hyd: 1, arr: 0, tete: 1, mol: 0, lab: 0, rep: 0, pl: 0, eq: 0, pos: 0, ord: 0, n: 0, cpt: 0, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      const defs = E("defs", {}, g), cp = E("clipPath", { id: "mu-cycle-clip" }, defs);
      E("rect", { x: 40, y: 200, width: 948, height: 160 }, cp);      // 988 : la limite entre deux billes, avant comme après l’avance d’un cran
      // l'actine : une chaîne de molécules, les sites, la tropomyosine, la troponine ; tout dans un groupe qui se translate
      this.act = E("g", { "clip-path": "url(#mu-cycle-clip)" }, g);
      this.chaine = E("g", {}, this.act);
      this.tropo = E("path", { class: "k-dim nofill", "stroke-width": 7, "stroke-linecap": "round" }, this.chaine);
      this.billes = Array.from({ length: NB_BILLES }, (_, j) => E("circle", { cx: 17 + 34 * j, cy: Y_CH, r: 14, class: "f-b k-ink", "stroke-width": 2.2 }, this.chaine));
      this.sites = Array.from({ length: NB_SITES }, (_, m) => E("circle", { cx: 51 + PAS * m, cy: Y_CH + 22, r: 5.5, class: "nofill k-ink", "stroke-width": 2.4 }, this.chaine));
      this.trop = Array.from({ length: 5 }, (_, i) => E("rect", { x: 17 + 34 * (3 + 7 * i) - 11, y: Y_CH - 38, width: 22, height: 20, rx: 6, class: "f-c k-ink", "stroke-width": 2 }, this.chaine));
      this.caI = Array.from({ length: 5 }, (_, i) => E("circle", { cx: 17 + 34 * (3 + 7 * i) + 24, cy: Y_CH - 44, r: 7, class: "s-a" }, this.chaine));
      this.zl = E("line", { x1: 0, x2: 0, y1: Y_CH - 40, y2: Y_CH + 44, class: "k-ink", "stroke-width": 7, "stroke-linecap": "round" }, this.chaine);
      // le filament épais, ses autres molécules
      this.barre = E("rect", { x: 60, y: Y_BARRE, width: 880, height: 34, rx: 6, class: "f-b k-ink", "stroke-width": 2.2 }, g);
      this.autres = [-3, -2, -1, 1, 2].map((d) => { const x = XB + d * 128, e = E("g", {}, g); E("line", { x1: x, y1: Y_BARRE, x2: x + 8 * (d > 0 ? 1 : -1), y2: 452, class: "k-dim", "stroke-width": 4, "stroke-linecap": "round" }, e); E("line", { x1: x + 8 * (d > 0 ? 1 : -1), y1: 452, x2: x + 20 * (d > 0 ? 1 : -1), y2: 410, class: "k-dim", "stroke-width": 13, "stroke-linecap": "round" }, e); return e; });
      this.queue = E("line", { class: "k-ink", "stroke-width": 5, "stroke-linecap": "round" }, g);
      this.tete = E("line", { class: "k-ink", "stroke-width": 17, "stroke-linecap": "round" }, g);
      // l'ATP qui arrive, l'ADP + Pi qui partent
      this.atpG = E("g", {}, g);
      this.atpC = E("circle", { r: 13, class: "s-a" }, this.atpG);
      this.atpT = fx(this.atpG, 0, 0, "ATP", "t-lab2 s-ink", "start");
      this.adpG = E("g", {}, g);
      this.adpC = [0, 1].map(() => E("circle", { r: 8, class: "s-dim" }, this.adpG));
      this.adpT = fx(this.adpG, 0, 0, "ADP + Pi", "t-lab s-ink", "end");
      this.caT = fx(this.chaine, 0, 0, "Ca²⁺", "t-lab2 s-ink", "middle");
      // les noms
      const NOMS = ["troponine", "tropomyosine", "sites de l’actine", "tête de myosine"];
      this.noms = NOMS.map((t) => ({ t: fx(g, 0, 0, t, "t-lab s-ink", "middle"), l: E("line", { class: "k-dim", "stroke-width": 1.8 }, g) }));
      this.fN = [fx(g, 0, 0, "filament d’actine", "t-lab2 s-ink", "start"), fx(g, 0, 0, "filament de myosine", "t-lab2 s-ink", "start")];
      this.eq = fx(g, 500, 160, "ATP → ADP + Pi + énergie", "t-cle s-ink", "middle");
      this.zT = fx(this.chaine, 0, Y_CH - 60, "strie Z", "t-lab s-ink", "start");
      this.cT = fx(g, 940, 196, "centre du sarcomère →", "t-lab s-ink", "end");
      // les repères de `myofilaments`
      this.rp = LEG_MYOF.map((_, i) => { const r = E("g", {}, g), ld = E("line", { class: "k-dim", "stroke-width": 1.6, "stroke-dasharray": "3 3" }, r), ring = E("circle", { r: 17, class: "mu-rep" }, r), n = E("text", { class: "t-lab2 s-ink", "text-anchor": "middle", text: String(i + 1) }, r); return { g: r, ld, ring, n }; });
      this.key = LEG_MYOF.map((l, i) => fx(g, i < 3 ? 70 : 520, 582 + (i < 3 ? i : i - 3) * 31, `${i + 1} · ${l.t}`, "t-lab s-ink", "start"));
      this.cpt = fx(g, 500, 160, "", "t-cle s-ink", "middle");
      // les quatre cases de `cycle-ordre`
      this.cases = ORDRE.map((o, i) => { const c = E("g", {}, g); const bx = 60 + (i % 2) * 450, by = 116 + Math.floor(i / 2) * 50; E("rect", { x: bx, y: by, width: 430, height: 42, rx: 6, class: "cell" }, c); const n = fx(c, bx + 14, by + 29, `${i + 1}`, "t-lab2 s-dim", "start"); const t = fx(c, bx + 44, by + 29, "", "t-lab s-ink", "start"); return { g: c, t, n }; });
    },
    render() {
      const p = this.p, k = clamp(p.k, 0, 4), ca = clamp(p.ca, 0, 1), tel = p.tete > 0.5;
      this.ti.set(p.tit, p.sub);
      // le déplacement de l'actine : un cran au pivot, qui reste ensuite
      const decal = PAS * (p.n + clamp(k - 1, 0, 1));
      this.chaine.setAttribute("transform", `translate(${f1(ZX0 + decal)} 0)`);
      this.caI.forEach((c) => show(c, ca));
      // la tropomyosine : sur les sites (ca = 0), rangée dans le sillon (ca = 1)
      const yt = lerp(Y_CH + 22, Y_CH + 2, ca); let d = "";
      for (let x = 0; x <= 28 * 34 + 20; x += 8) d += `${x > 0 ? "L" : "M"}${x} ${f1(yt + 3 * Math.sin(x / 17))}`;
      this.tropo.setAttribute("d", d); this.tropo.setAttribute("stroke-width", f1(lerp(7, 4, ca)));
      this.sites.forEach((s) => show(s, lerp(0.35, 1, ca)));
      this.caT.setAttribute("x", 17 + 34 * (3 + 7 * 2) + 24); this.caT.setAttribute("y", Y_CH - 58); show(this.caT, ca > 0.5 && p.ord < 0.5 ? 1 : 0);
      // la tête : inclinaison, hauteur du bout, selon k
      const tilt = k <= 1 ? -1 : k <= 2 ? lerp(-1, 1, k - 1) : k <= 3 ? 1 : lerp(1, -1, k - 3);
      const ecart = k <= 0 ? 1 : k <= 1 ? 1 - k : k <= 2 ? 0 : k <= 3 ? k - 2 : 1;
      const Jx = XB + tilt * 14, Jy = 440, Tx = XB + tilt * DEMI, Ty = 322 + ecart * 34;
      this.queue.setAttribute("x1", XB); this.queue.setAttribute("y1", Y_BARRE); this.queue.setAttribute("x2", f1(Jx)); this.queue.setAttribute("y2", Jy);
      this.tete.setAttribute("x1", f1(Jx)); this.tete.setAttribute("y1", Jy); this.tete.setAttribute("x2", f1(Tx)); this.tete.setAttribute("y2", f1(Ty));
      show(this.queue, tel ? 1 : 0); show(this.tete, tel ? 1 : 0);
      this.autres.forEach((e) => show(e, p.mol > 0.5 ? 1 : 0));
      // l'ATP : il n'est dessiné que si `arr` > 0 ; il arrive, se fixe, puis disparaît à l'hydrolyse
      const arr = clamp(p.arr, 0, 1), ax = lerp(Jx + 190, Jx + 30, arr), ay = lerp(380, 418, arr);
      this.atpC.setAttribute("cx", f1(ax)); this.atpC.setAttribute("cy", f1(ay)); this.atpT.setAttribute("x", f1(ax + 20)); this.atpT.setAttribute("y", f1(ay + 7));
      show(this.atpG, tel ? arr * clamp(4 - k, 0, 1) * (arr > 0 ? 1 : 0) : 0);
      // ADP + Pi : fixés avant l'accrochage et après l'hydrolyse, partis au pivot
      const adp = k <= 1 ? 1 : k <= 2 ? 2 - k : k <= 3 ? 0 : k - 3;
      this.adpC[0].setAttribute("cx", f1(Jx - 30)); this.adpC[0].setAttribute("cy", 416); this.adpC[1].setAttribute("cx", f1(Jx - 44)); this.adpC[1].setAttribute("cy", 432);
      this.adpT.setAttribute("x", f1(Jx - 58)); this.adpT.setAttribute("y", 424);
      show(this.adpG, tel && p.rep < 0.5 ? adp : 0);
      // les noms
      const ln = (i, tx, ty, x2, y2, dy) => { const o = this.noms[i]; o.t.setAttribute("x", f1(tx)); o.t.setAttribute("y", f1(ty)); o.l.setAttribute("x1", f1(tx)); o.l.setAttribute("y1", f1(ty + dy)); o.l.setAttribute("x2", f1(x2)); o.l.setAttribute("y2", f1(y2)); show(o.t, p.lab); show(o.l, p.lab); };
      const sx = (m) => ZX0 + decal + 51 + PAS * m, tx = (j) => ZX0 + decal + 17 + 34 * j;
      ln(0, tx(3 + 7) - 40, 238, tx(3 + 7) - 4, Y_CH - 38, 6);
      ln(1, 210, 392, 250, yt + 4, -18);
      ln(2, 800, 392, sx(11), Y_CH + 27, -18);
      ln(3, 700, 470, (tel ? Jx : XB) + 14, 446, -22);
      show(this.noms[3].t, tel ? p.lab : 0); show(this.noms[3].l, tel ? p.lab : 0);
      this.fN[0].setAttribute("x", 70); this.fN[0].setAttribute("y", 196); show(this.fN[0], p.lab * 0);
      show(this.fN[1], 0);
      const nc = Math.floor(p.n + clamp(k - 1, 0, 1) + 1e-6); show(this.cpt, p.cpt); setFx(this.cpt, nc ? `${nc} cran${nc > 1 ? "s" : ""}` : "0 cran");
      // l'équation, la strie Z et le centre
      show(this.eq, clamp(p.eq, 0, 1)); this.eq.setAttribute("y", 190);
      this.zT.setAttribute("x", -22); this.zT.setAttribute("y", Y_CH - 56); show(this.zT, clamp(p.pos, 0, 1)); show(this.cT, clamp(p.pos, 0, 1));
      // les repères de `myofilaments` : la molécule d'actine, la tropomyosine, la troponine, la molécule de myosine, la tête
      const rv = p.rep > 0.5 ? 1 : 0;
      const cibles = [[tx(9), Y_CH - 14 - 62, tx(9), Y_CH - 15], [tx(5) + 30, Y_CH + 80, tx(5) + 30, yt + 4], [tx(10) + 12, Y_CH - 95, tx(10) + 12, Y_CH - 38], [XB - 82, 486, XB - 8, 486], [XB + 80, 380, Jx + 14, 380]];
      this.rp.forEach((q, i) => {
        const [x, y, x2, y2] = cibles[i], fait = i < p.pl, actif = i === Math.round(p.pl);
        show(q.g, rv); q.ring.setAttribute("cx", f1(x)); q.ring.setAttribute("cy", f1(y)); q.ring.setAttribute("class", actif && p.pl < LEG_MYOF.length ? "mu-rep mu-rep-on" : "mu-rep");
        q.n.setAttribute("x", f1(x)); q.n.setAttribute("y", f1(y + 7));
        const dx = x2 - x, dy = y2 - y, L = Math.hypot(dx, dy) || 1;
        q.ld.setAttribute("x1", f1(x + (dx * 17) / L)); q.ld.setAttribute("y1", f1(y + (dy * 17) / L)); q.ld.setAttribute("x2", f1(x2)); q.ld.setAttribute("y2", f1(y2));
      });
      this.key.forEach((t, i) => show(t, rv && i < p.pl ? 1 : 0));
      // les quatre cases : l'ordre que l'élève range
      this.cases.forEach((c, i) => { show(c.g, p.ord > 0.5 ? 1 : 0); const pris = i < p.pl; setFx(c.t, pris ? ORDRE[i].c : ""); });
    },
  });
}
