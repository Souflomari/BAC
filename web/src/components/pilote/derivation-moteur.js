/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Dérivation et étude de fonctions », deuxième leçon vitrine (ADR 0054). Plans d'auteur :
 * docs/refonte/specs/derivation-vitrine.md (l'entrée, le fil, les gestes) et docs/refonte/specs/derivation.md (périmètre,
 * capacités, conceptions) ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Le fil : Berlin, 2009, un 100 mètres. À quel instant le coureur va-t-il le plus vite ? L'élève trace la vitesse avant de la
 * voir, zoome jusqu'à voir la tangente, fait avancer cette tangente sur la position (sa pente dessine la vitesse), et revient à
 * Berlin poser la tangente à l'horizontale. Puis le bac : 2021 N et 2020 N.
 *
 * Les gestes : gestes.js (tenir, tracer). Les scènes : derivation-scenes-berlin.js (les gestes), -a.js (la figure `der`),
 * -c.js (les copies, le métier). Les nombres : derivation-outils.js ; aucune valeur calculée n'est tapée à la main ici.
 * La partie B (fonction réciproque, puis Rolle et accroissements finis en SM) est annoncée à la fin.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./derivation-autrement";
import * as T from "./derivation-outils";
import { scenesA } from "./derivation-scenes-a";
import { scenesBerlin, versTrace, PRES, LOIN_X } from "./derivation-scenes-berlin";
import { scenesC } from "./derivation-scenes-c";
import { tenir, traceur } from "./gestes";

const { fr, ent, M, outilsScene, fracTxt, fracTex } = T;
const NNB = "\u00a0";

export function monterPilote(root) {
  return monterLecon(root, (ctx) => {
    const { scenes, S, RM } = ctx;
    const $ = ctx.$;
    const O = outilsScene(ctx);
    const { ty } = O;

    const PIEGES = [
      {
        tag: "Copie 1 sur 3",
        big: `*f*(*x*) = (*x*^{2} + 1)^{${T.Q1.n}}, donc *f*′(*x*) = ${T.Q1.n}(*x*^{2} + 1)^{2}`,
        lignes: [
          `avec *u*(*x*) = *x*^{2} + 1, on a *u*′(*x*) = ${T.Q1.k}*x*`,
          `*f*′(*x*) = ${T.Q1.n} × ${T.Q1.k}*x* × (*x*^{2} + 1)^{2} = ${T.Q1.coef}*x*(*x*^{2} + 1)^{2}`,
        ],
      },
      {
        tag: "Copie 2 sur 3",
        big: `*f*′(*x*) = (*x* − ${T.Q2.a})^{2} et *f*′(${T.Q2.a}) = 0, donc extremum en ${T.Q2.a}`,
        lignes: [
          `(*x* − ${T.Q2.a})^{2} est positif avant ${T.Q2.a} et après ${T.Q2.a}`,
          "*f* monte, s’aplatit, et monte encore",
        ],
      },
      {
        tag: "Copie 3 sur 3",
        big: `lim_{x→+∞} *f*(*x*)/*x* = ${T.Q3.a}, donc *y* = ${T.Q3.a}*x* est asymptote`,
        lignes: [
          `il faut calculer lim_{x→+∞} (*f*(*x*) − ${T.Q3.a}*x*)`,
          "finie : asymptote ; infinie : branche parabolique",
        ],
      },
    ];
    scenesBerlin(ctx, O);
    scenesA(ctx, O);
    scenesC(ctx, O, PIEGES);

    /* ---------- les gestes ---------- */
    // prendre la main : arrêter toute animation du noyau, poser la scène à l'état de l'étape, garder ce que l'élève tient
    function prendre(sc, cles) { ctx.stop(); const garde = {}; cles.forEach((k) => { garde[k] = sc.p[k]; }); Object.assign(sc.p, ctx.etape().pre, garde); }
    let geste = null; // le geste en cours, à démonter au changement d'étape
    S.t = {}; S.trace = null; S.tb = null; S.tbOk = false;
    const poserTrace = (v) => { S.trace = v; scenes.vit.vals = scenes.duo.vals = v; };

    const BEATS = [
      { name: "L’énigme", court: "Énigme" },
      { name: "Zoomer", court: "Zoomer" },
      { name: "La fonction dérivée", court: "Dérivée" },
      { name: "Calculer une dérivée", court: "Calculer" },
      { name: "Signe et variations", court: "Signe" },
      { name: "La vitesse de la vitesse", court: "Courbure" },
      { name: "De très loin", court: "Au loin" },
      { name: "Retour à Berlin", court: "Berlin" },
      { name: "Au bac", court: "Au bac" },
      { name: "Bilan", court: "Bilan" },
    ];
    const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
    const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
    const Z = (f, o = {}) => ({ f, cb: 0, gry: 1, sec: 0, h: 1, tan: 0, pt: 0, asy: 0, bd: 0, ecart: 0, lect: 0, note: 0, ...o });
    const LP = (f, o = {}) => ({ f, z: 0, sec: 0, q: 0, tan: 0, as: 0, ...o });
    const I = (x) => `<i>${x}</i>`;
    const x_ = I("x"), t_ = I("t");
    const fx_ = `<i>f</i>(${x_})`;
    const CF = "(<i>C</i><sub>f</sub>)";
    const E2 = "e<sup>x−2</sup>";
    const E2i = `e<sup>${x_}−2</sup>`;
    const ENONCE = (ls) => `<div class="lg-copie lg-sujet">${ls.map((l) => `<p>${l}</p>`).join("")}</div>`;
    // les sujets sont recopiés mot pour mot, avec leurs majuscules et leurs accents (scans relus le 25 décembre 2026)
    const H_DEF = `8) on considère la fonction h définie sur ℝ par ${M("\\begin{cases}h(x)=x^3+3x&;\\ x\\le 0\\\\h(x)=2x\\ln x-2x&;\\ x>0\\end{cases}", "h(x) = x³ + 3x ; x ≤ 0 et h(x) = 2x ln x − 2x ; x > 0")}`;
    const H_B = "b) (0,5) Etudier la dérivabilité de la fonction h à gauche au point 0 puis interpréter géométriquement le résultat.";
    const H_C = "c) (0,25) La fonction h est-elle dérivable au point 0 ? justifier.";
    const F_5 = "5) (0,75) Calculer f″(x) pour tout x de ℝ puis montrer que A(2, 2) est un point d’inflexion de (C)";
    const ADMIS_H = "La question 3 a) du même sujet établit lim (h(x) − h(0))/x = −∞ quand x → 0⁺ (leçon logarithme).";
    const ADMIS = (t) => `<div class="lg-admis"><p><b>Admis ici.</b> ${t}</p></div>`;
    const ms = (v, d = 1) => `${fr(v, d)} m/s`;

    // la courbe de l'élève, comparée à la vraie : la forme d'abord ; un chiffre seulement là où l'écart est le plus grand
    function lireTrace() {
      if (!S.trace) return "Il démarre vite, puis sa vitesse ne change presque plus.";
      const r = T.formeTrace(S.trace), vrai = "En vrai, il gagne presque toute sa vitesse dans les quatre premières secondes, puis elle ne change presque plus.";
      const ici = `À ${fr(r.t ?? 0, 1)} s, tu le voyais à ${ms(r.a ?? 0)} ; il court à ${ms(r.b ?? 0)}.`;
      return {
        juste: "Ta courbe suit presque la vraie : bien vu. Il accélère fort, puis sa vitesse ne change presque plus.",
        immobile: `Ta courbe reste tout en bas : il n’avancerait presque pas. ${vrai}`,
        vagues: `Ta courbe monte et redescend plusieurs fois, comme des coups d’accélérateur. ${vrai}`,
        repart: `Tu l’as fait ralentir, puis repartir. ${vrai}`,
        arret: `Tu l’as fait freiner avant la ligne. En vrai, il la franchit à ${ms(r.b ?? 0)} : il ne s’arrête qu’après.`,
        freine: `Tu l’as fait beaucoup ralentir : ${ms(r.a ?? 0)} sur la ligne. En vrai, il la franchit à ${ms(r.b ?? 0)}.`,
        lance: `Tu l’as fait partir très vite. ${ici} Même lui a besoin de quelques secondes.`,
        droite: `Tu as tracé presque une droite : il gagnerait autant de vitesse chaque seconde. ${vrai}`,
        tard: `Tu l’as fait accélérer de plus en plus fort. ${vrai}`,
        forme: `Tu as vu l’essentiel : sa vitesse monte, puis ne change presque plus. L’écart est au départ. ${ici}`,
        haut: `Ta courbe s’éloigne de la vraie. ${ici}`,
        bas: `Ta courbe s’éloigne de la vraie. ${ici}`,
      }[r.f];
    }
    const AVANT = ["avant les 40 mètres", "entre 40 et 80 mètres", "dans les 20 derniers mètres"];

    const STEPS = [
      /* ===== 0. l'énigme ===== */
      {
        cle: "course", beat: 0, scene: "piste", set: { t: 0, chr: 1, int: 0, sg: 0, cinq: 0, top: 0 }, sujet: "la course",
        ctl: "tiens", geste: { par: "t", de: 0, vers: T.TF, vit: 1, label: "Tiens : il court" }, needLabel: "Tiens le bouton",
        text: ["Berlin, le 16 août 2009. Usain Bolt court le 100 mètres, et bat le record du monde.", "Garde le doigt sur le bouton : tu vois sa course, à sa vraie vitesse."],
        note: (v, fini) => (fini ? `<b>${fr(T.TF)} s.</b> Son nom, le stade, le record : tout le monde les connaît. Une autre question est plus difficile.` : v > 0 ? "Il n’est pas encore arrivé. Tiens encore." : ""),
      },
      {
        cle: "vite-pari", beat: 0, scene: "piste", set: { t: T.TF, top: 0 }, d: 1, sujet: "la vitesse maximale",
        text: [`100 m en ${fr(T.TF)} s : cela fait ${ms(T.VMOY)} en moyenne. Mais il n’a pas couru à la même vitesse d’un bout à l’autre.`, { t: "Où court-il le plus vite ?", fort: true }],
        pari: { sansMarque: "la réponse est l’énigme de la leçon : l’élève la trouve à la fin, de sa main", ...BET(AVANT.map((x) => [x, "C’est noté. À la fin de la leçon, tu trouveras l’instant exact, de ta main."])) },
      },
      {
        cle: "trace", beat: 0, scene: "vit", set: { main: 1, guide: 1, loi: 0, pres: 0, tg: 0, tt: 5, max: 0, fin: 0 }, ctl: "trace", needLabel: "Trace ta courbe", sujet: "la courbe de la vitesse",
        text: ["Dessine sa vitesse, du départ jusqu’à la ligne d’arrivée. Pose le doigt sur le cercle rouge et va jusqu’au bout.", "Personne ne te note : on la reverra."],
      },
      {
        cle: "moyenne", beat: 0, scene: "piste", set: { t: T.MOY.t1, chr: 0, int: 1, sg: 0, top: 0 }, d: 1, sujet: "la vitesse moyenne",
        text: [`Des lasers ont pris son temps tous les 10 mètres. Il passe les ${T.MOY.d0} m à ${fr(T.MOY.t0)} s, et les ${T.MOY.d1} m à ${fr(T.MOY.t1)} s.`, { t: "Quelle est sa vitesse moyenne entre ces deux marques ?", fort: true }],
        pari: {
          ...VF([
            [ms(T.MOY.v), true, `Oui : ${T.MOY.d1 - T.MOY.d0} m en ${fr(T.MOY.dt)} s, donc ${T.MOY.d1 - T.MOY.d0} ÷ ${fr(T.MOY.dt)} ≈ ${ms(T.MOY.v)}.`],
            [ms(T.MOY.faux), false, `Tu as divisé ${T.MOY.d1} m par ${fr(T.MOY.t1)} s : c’est la moyenne depuis le départ. Ici, on compte seulement ce qui se passe entre les deux marques.`, `Combien de mètres entre les deux marques ? Et combien de secondes ?`],
            [ms(T.MOY.d1 - T.MOY.d0), false, `${T.MOY.d1 - T.MOY.d0} m, c’est la distance entre les deux marques. Il faut encore la diviser par la durée.`, `Combien de temps met-il pour faire ces ${T.MOY.d1 - T.MOY.d0} m ?`],
          ]),
          reveal: [{ p: { sg: 1 }, d: 800 }],
          apres: { tex: [["\\text{vitesse moyenne}=\\dfrac{\\Delta x}{\\Delta t}", "vitesse moyenne = Δx/Δt"]], html: "Δ se lit « delta » : la différence entre l’arrivée et le départ." },
        },
      },

      /* ===== 1. zoomer ===== */
      {
        cle: "zoom-pari", beat: 1, scene: "loupe", set: LP("course", { sec: 1, q: 1 }), sujet: "un quotient dont les deux termes rétrécissent",
        text: [`Et sa vitesse à l’instant ${t_} = 2 s pile ? À un instant, il fait 0 m en 0 s : on ne peut pas diviser.`, `Alors on prend un deuxième point, et on le rapproche. La distance rétrécit, la durée aussi.`, { t: "Le quotient distance ÷ durée…", fort: true }],
        pari: {
          sansMarque: "l’élève le vérifie lui-même à l’étape suivante, en zoomant",
          ...BET([["tombe vers zéro", "C’est noté. Va voir toi-même."], ["se fixe autour d’un nombre", "C’est noté. Va voir toi-même."], ["grandit de plus en plus", "C’est noté. Va voir toi-même."]]),
        },
      },
      {
        cle: "zoom", beat: 1, scene: "loupe", set: LP("course", { sec: 1, q: 1 }), ctl: "tiens", geste: { par: "z", de: 0, vers: 2, vit: 0.42, label: "Tiens : tu zoomes" }, needLabel: "Tiens le bouton", sujet: "zoomer sur une courbe",
        text: ["Garde le doigt sur le bouton : la loupe grossit, et le deuxième point se rapproche.", "Regarde la courbe. Regarde le quotient."],
        note: (v, fini) => {
          if (!fini) return v > 0 ? `De ${ms(T.taux(2), 2)}, on est passé à <b>${ms(T.taux(2 * 10 ** -v), 2)}</b>. Continue.` : "";
          const r = ctx.rep("zoom-pari"), m = r === 1 ? "Tu l’avais dit : " : r != null ? "Tu pensais autre chose : regarde, " : "Regarde : ";
          return `${m}le quotient se fixe autour de <b>${ms(T.vit(2))}</b>. Et la courbe, vue de si près, est devenue une droite. C’est toute l’idée de la leçon.`;
        },
      },
      {
        cle: "taux-def", beat: 1, scene: "loupe", set: LP("course", { z: 2 }), seq: [{ p: { tan: 1 }, d: 700, w: 300 }, { p: { z: 0 }, d: 2200, w: 300 }], sujet: "nombre dérivé et tangente",
        text: [`Cette droite, c’est la <b>tangente</b>. Sa pente est le nombre vers lequel va le quotient : on le note <i>f</i>′(<i>a</i>), le nombre dérivé en <i>a</i>.`, `Le quotient s’appelle le [[taux-accroissement|taux d’accroissement]]. S’il va vers un nombre fini, <i>f</i> est [[derivable|dérivable]] en <i>a</i>.`, { t: "<i>f</i>′(<i>a</i>) est la pente de la tangente au point d’abscisse <i>a</i>.", fort: true }],
        tex: [["f'(a)=\\lim_{h\\to 0}\\dfrac{f(a+h)-f(a)}{h}", "f′(a) = lim (f(a+h) − f(a))/h quand h tend vers 0"], ["f'(a)=\\lim_{x\\to a}\\dfrac{f(x)-f(a)}{x-a}", "f′(a) = lim (f(x) − f(a))/(x − a) quand x tend vers a"]],
      },
      {
        cle: "experience", beat: 1, scene: "piste", set: { t: 5, chr: 1, int: 0, sg: 0, top: 0 }, d: 1, sujet: "choisir la bonne mesure",
        text: [`Tu veux connaître sa vitesse à l’instant ${t_} = 5 s. Tes chronos sont parfaits, mais tu n’as droit qu’à une seule mesure de distance et de durée.`, { t: "Laquelle choisis-tu ?", fort: true }],
        pari: {
          ...VF([
            ["de 4,9 s à 5,1 s", true, `Oui : tout près de 5 s, la courbe est presque droite. Il fait ${fr(T.pos(5.1) - T.pos(4.9))} m en 0,2 s, soit environ ${ms((T.pos(5.1) - T.pos(4.9)) / 0.2)}.`],
            ["de 0 s à 5 s", false, `Tu aurais ${ms(T.pos(5) / 5)}, la moyenne depuis le départ. Le démarrage, plus lent, compte dedans : à 5 s, il va bien plus vite.`, "Pendant ces 5 secondes, court-il toujours à la même vitesse ?"],
            ["à 5 s, sans durée", false, "Sans durée, il ne parcourt aucune distance : 0 m en 0 s, et 0 ÷ 0 ne donne aucun nombre.", "Quelle distance fait-il en 0 seconde ? Que vas-tu diviser ?"],
          ]),
          apres: { html: "Les vrais chronos se trompent parfois de 0,02 s. Sur une durée aussi courte, cela fausserait tout. On a donc fait passer une courbe lisse par les dix mesures, à moins de 10 cm près : c’est elle que tu vois." },
        },
      },
      {
        cle: "taux-calc", beat: 1, scene: "der", set: Z("carre", { cb: 1, pt: 1, sec: 1, h: 1 }), d: 1, seq: [{ p: { h: 0.01 }, d: 2200, w: 400 }, { p: { lect: 1 }, d: 500 }], sujet: "calculer un nombre dérivé",
        text: [`Pour ${fx_} = ${x_}², en 3, le deuxième point se rapproche, et la pente va vers ${T.CAR.fp}. Un calcul le confirme.`],
        deriv: [
          { tex: `\\dfrac{f(3+h)-f(3)}{h}=\\dfrac{(3+h)^2-${T.CAR.fa}}{h}=\\dfrac{${T.CAR.fp}h+h^2}{h}`, alt: "(f(3+h) − f(3))/h = ((3+h)² − 9)/h = (6h + h²)/h", r: "On développe : 9 + 6h + h², et 9 s’en va." },
          { tex: `=${T.CAR.fp}+h\\ \\longrightarrow\\ ${T.CAR.fp}`, alt: "= 6 + h, qui tend vers 6", r: `On simplifie par h, puis h tend vers 0 : on retrouve la pente ${T.CAR.fp} de la figure.` },
        ],
        pari: {
          label: `À toi : pour g(x) = x² + ${T.TAUX2.k}x, que vaut g′(${T.TAUX2.a}), avec la même méthode${NNB}?`,
          ...VF([
            [ent(T.TAUX2.fp), true, `Oui : <i>g</i>(1 + <i>h</i>) − <i>g</i>(1) = ${T.TAUX2.fp}<i>h</i> + <i>h</i>². On divise par <i>h</i> : ${T.TAUX2.fp} + <i>h</i>, qui tend vers ${T.TAUX2.fp}.`],
            [ent(T.TAUX2.fa), false, `${ent(T.TAUX2.fa)}, c’est <i>g</i>(1) : la hauteur du point, pas la pente en ce point.`, "g(1) donne une hauteur. Que faut-il calculer pour avoir une pente ?"],
            [`${ent(T.TAUX2.fp)} + h`, false, `Il reste une étape : <i>h</i> tend vers 0. Le nombre dérivé est un nombre, il ne dépend plus de <i>h</i>.`, "Que devient ce résultat quand h tend vers 0 ?"],
          ]),
        },
      },
      {
        cle: "tangente-eq", beat: 1, scene: "der", set: Z("tang", { cb: 1, pt: 1 }), d: 1, sujet: "équation de la tangente",
        text: [`La tangente passe par (<i>a</i> ; <i>f</i>(<i>a</i>)) et a pour pente <i>f</i>′(<i>a</i>) : son équation est <i>y</i> = <i>f</i>′(<i>a</i>)(${x_} − <i>a</i>) + <i>f</i>(<i>a</i>).`, { t: `Pour <i>f</i>(${T.TANG.a}) = ${ent(T.TANG.fa)} et <i>f</i>′(${T.TANG.a}) = ${ent(T.TANG.fpa)}, quelle est l’équation de la tangente en ${T.TANG.a} ?`, fort: true }],
        pari: {
          ...VF([
            [T.eqDroite(T.TANG.fpa, T.TANG.b), true, `Oui : <i>y</i> = ${ent(T.TANG.fpa)}(${x_} − ${T.TANG.a}) + ${ent(T.TANG.fa)} = ${ent(T.TANG.fpa)}${x_} − ${ent(T.TANG.fpa * T.TANG.a)} + ${ent(T.TANG.fa)} = ${T.eqDroite(T.TANG.fpa, T.TANG.b).slice(4)}.`],
            [T.eqDroite(T.TANG.fa, T.TANG.bSwap), false, `Tu as échangé <i>f</i>(${T.TANG.a}) et <i>f</i>′(${T.TANG.a}). La pente est <i>f</i>′(${T.TANG.a}) = ${ent(T.TANG.fpa)}, pas <i>f</i>(${T.TANG.a}).`, `Dans y = f′(a)(x − a) + f(a), quel nombre multiplie (x − ${T.TANG.a}) ?`],
            [T.eqDroite(T.TANG.fpa, T.TANG.bNoA), false, `Tu as écrit <i>f</i>′(${T.TANG.a})${x_} + <i>f</i>(${T.TANG.a}) en oubliant le facteur (${x_} − ${T.TANG.a}). Vérifie en ${x_} = ${T.TANG.a} : on doit retrouver ${ent(T.TANG.fa)}.`, `En remplaçant x par ${T.TANG.a}, ta droite passe-t-elle par (${T.TANG.a} ; ${ent(T.TANG.fa)}) ?`],
          ]),
          reveal: [{ p: { tan: 1 }, d: 900 }],
          apres: { tex: [[`T_{${T.TANG.a}}:\\ y=${ent(T.TANG.fpa)}(x-${T.TANG.a})+${ent(T.TANG.fa)}=${ent(T.TANG.fpa)}x-${ent(-T.TANG.b)}`, `T_${T.TANG.a} : y = ${ent(T.TANG.fpa)}(x − ${T.TANG.a}) + ${ent(T.TANG.fa)} = ${T.eqDroite(T.TANG.fpa, T.TANG.b).slice(4)}`]] },
        },
      },
      {
        cle: "coin-pari", beat: 1, scene: "loupe", set: LP("coin"), d: 1, sujet: "zoomer sur une pointe",
        text: [`La loupe a redressé la courbe du coureur. Voici maintenant ${fx_} = |${x_}|, qui fait une pointe en 0.`, { t: "Si on zoome cent fois sur cette pointe, on verra…", fort: true }],
        pari: {
          sansMarque: "l’élève le vérifie lui-même à l’étape suivante, en zoomant",
          ...BET([["une droite, comme pour la course", "C’est noté. À toi de zoomer."], ["la même pointe, inchangée", "C’est noté. À toi de zoomer."], ["une pointe devenue arrondie", "C’est noté. À toi de zoomer."]]),
        },
      },
      {
        cle: "coin", beat: 1, scene: "loupe", set: LP("coin"), ctl: "tiens", geste: { par: "z", de: 0, vers: 2, vit: 0.55, label: "Tiens : tu zoomes" }, needLabel: "Tiens le bouton", sujet: "le point anguleux",
        text: ["Garde le doigt sur le bouton."],
        note: (v, fini) => (fini ? "Cent fois plus près, la pointe est la même. Aucune droite ne la remplace : <i>f</i> n’est pas dérivable en 0. Elle est pourtant continue. <b>Dérivable entraîne continue ; l’inverse est faux.</b>" : v > 0 ? "Continue à zoomer." : ""),
      },
      {
        cle: "anguleux", beat: 1, scene: "der", set: Z("abs", { pt: 1 }), d: 1, sujet: "continuité et dérivabilité",
        text: [`Autre fonction : ${fx_} = |${x_}² − 1|, au point 1. Juste après 1, elle vaut ${x_}² − 1 ; juste avant, 1 − ${x_}².`, { t: "En ce point, la courbe admet…", fort: true }],
        pari: {
          ...VF([
            [`deux demi-tangentes, de pentes ${ent(T.ABS.fg)} et ${ent(T.ABS.fd)}`, true, `Oui : à droite, la pente de ${x_}² − 1 en 1 est ${ent(T.ABS.fd)} ; à gauche, celle de 1 − ${x_}² est ${ent(T.ABS.fg)}. C’est un point anguleux.`],
            ["une seule tangente, horizontale en ce point", false, `Le point (1 ; 0) est bien le plus bas, mais la courbe y arrive et en repart en pente : ${ent(T.ABS.fg)}, puis ${ent(T.ABS.fd)}.`, "Juste après 1, f(x) = x² − 1. Quelle est sa pente en 1 ?"],
            [`une seule tangente, de pente ${ent(T.ABS.fd)} en ce point`, false, `${ent(T.ABS.fd)} est la pente à droite. À gauche, la fonction vaut 1 − ${x_}² : sa pente en 1 est ${ent(T.ABS.fg)}.`, "Tu as la pente à droite. Et à gauche, avec 1 − x² ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { tan: 1 }, d: 700 }],
          apres: { tex: [[`f'_g(1)=${ent(T.ABS.fg)}\\neq f'_d(1)=${ent(T.ABS.fd)}`, `f′_g(1) = ${ent(T.ABS.fg)} ≠ f′_d(1) = ${ent(T.ABS.fd)}`]], html: "Deux nombres dérivés différents, à gauche et à droite : <i>f</i> n’est pas dérivable en 1." },
        },
      },
      {
        cle: "verticale", beat: 1, scene: "der", set: Z("rac"), d: 1, sujet: "demi-tangente verticale",
        text: [`Pour ${fx_} = √${x_}, définie sur [0, +∞[, on calcule le taux d’accroissement à droite en 0.`],
        deriv: [
          { tex: "\\dfrac{f(x)-f(0)}{x-0}=\\dfrac{\\sqrt{x}}{x}=\\dfrac{1}{\\sqrt{x}}", alt: "(f(x) − f(0))/x = √x / x = 1/√x", r: "Pour x > 0, on simplifie par √x." },
          { tex: "\\lim_{x\\to 0^{+}}\\dfrac{1}{\\sqrt{x}}=+\\infty", alt: "lim_{x→0⁺} 1/√x = +∞", r: "Le taux ne tend pas vers un nombre fini : f n’est pas dérivable en 0." },
        ],
        pari: {
          label: `Qu’en déduit-on en 0 pour la courbe de √x${NNB}?`,
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 700 }],
          ...VF([
            ["une demi-tangente verticale en 0", true, "Oui : une pente qui tend vers +∞ en un point où <i>f</i> est définie donne une demi-tangente verticale dirigée vers le haut."],
            ["une asymptote verticale x = 0", false, "Tu as confondu demi-tangente verticale et asymptote : ici <i>f</i>(0) = 0 existe, c’est le taux qui tend vers +∞, pas <i>f</i>(<i>x</i>).", "Est-ce f(x) qui tend vers +∞ en 0, ou seulement la pente (f(x) − f(0))/x ?"],
            ["une demi-tangente horizontale en 0", false, "Une tangente horizontale correspond à une pente nulle (0), pas infinie.", "Quelle direction a une droite dont la pente devient très grande ?"],
          ]),
        },
      },

      /* ===== 2. la fonction dérivée ===== */
      {
        cle: "glisse", beat: 2, scene: "duo", set: { t: 0 }, ctl: "tiens", geste: { par: "t", de: 0, vers: T.TF, vit: 1.9, label: "Tiens : la tangente avance" }, needLabel: "Tiens le bouton", sujet: "la fonction dérivée",
        text: ["Une pente, à un instant : c’est un nombre. Fais maintenant avancer la tangente tout le long de la course.", "En bas, on note sa pente à chaque instant."],
        note: (v, fini) => (fini ? "La pente de la position, à chaque instant : c’est la courbe de la vitesse. On l’appelle la <b>fonction dérivée</b>, <i>x</i>′." : v > 0 ? `À ${fr(v, 1)} s, la pente vaut <b>${ms(T.vit(v))}</b>. Continue.` : ""),
      },
      {
        cle: "trace-lue", beat: 2, scene: "vit", set: { main: 1, guide: 0, loi: 0, pres: 0, tg: 0, max: 0, fin: 0 }, seq: [{ p: { loi: 1 }, d: 1800, w: 300 }], sujet: "ta courbe et la vraie",
        text: () => [lireTrace(), "Et l’énigme ? Entre 5 et 8 secondes, la courbe est si plate que l’œil ne voit pas où elle culmine.", { t: "Il faudra une autre arme : le signe d’une dérivée.", fort: true }],
      },
      {
        cle: "pente-lue", beat: 2, scene: "der", set: Z("lue", { cb: 1, pt: 1, tan: 1 }), d: 1, sujet: "lire un nombre dérivé",
        text: [`Une autre courbe, celle d’une fonction <i>f</i>. En rouge, sa tangente au point d’abscisse ${T.LUE.a}.`, { t: `Que vaut <i>f</i>′(${T.LUE.a}) ?`, fort: true }],
        pari: {
          ...VF([
            [ent(T.LUE.m), true, `Oui : de (${T.LUE.a} ; ${ent(T.LUE.fa)}) à (${T.LUE.x1} ; ${ent(T.LUE.y1)}), on avance de ${T.LUE.x1 - T.LUE.a} et on descend de ${ent(T.LUE.fa - T.LUE.y1)}. La pente vaut −${ent(T.LUE.fa - T.LUE.y1)} ÷ ${T.LUE.x1 - T.LUE.a} = ${ent(T.LUE.m)}.`],
            [ent(T.LUE.fa), false, `${ent(T.LUE.fa)}, c’est <i>f</i>(${T.LUE.a}), la hauteur du point. <i>f</i>′(${T.LUE.a}) est la pente de la droite rouge.`, "f′ est une pente, pas une hauteur. De combien la droite descend-elle quand on avance de 2 ?"],
            [ent(-T.LUE.m), false, "La droite descend : sa pente est négative.", "Quand on va vers la droite, la tangente monte-t-elle ou descend-elle ?"],
          ]),
        },
      },

      /* ===== 3. calculer ===== */
      {
        cle: "sav-test", beat: 3, scene: "savoir", set: { q: 1, qr: 0, r1: 0, r2: 0, r3: 0 }, sujet: "les dérivées usuelles",
        text: ["Faire avancer une tangente, c’est long. Avec des règles, on écrit <i>f</i>′ d’un coup. Tu en connais déjà, depuis la 1ʳᵉ.", { t: "Quelle est la dérivée de <i>x</i>³ ?", fort: true }],
        verifie: {
          ...VF([
            ["3x²", true, `Oui : pour <i>x</i>ⁿ, on descend l’exposant et on l’abaisse d’une unité : 3${x_}².`],
            ["x²", false, `Tu as abaissé l’exposant sans multiplier par 3. La dérivée de ${x_}ⁿ est <i>n</i>${x_}ⁿ⁻¹.`, `Quel facteur vient devant ${x_}² quand on dérive ${x_}³ ?`],
            ["3x³", false, `Tu as multiplié par 3 sans abaisser l’exposant. L’exposant 3 devient 3 − 1 = 2.`, `De combien diminue l’exposant quand on dérive ${x_}ⁿ ?`],
          ]),
          reveal: [{ p: { qr: 1 }, d: 600 }, { p: { r1: 1 }, d: 600, w: 200 }, { p: { r2: 1 }, d: 600, w: 250 }, { p: { r3: 1 }, d: 600, w: 250 }],
          apres: { html: "Ces dérivées usuelles et la formule de la pente servent dans toute la leçon." },
        },
      },
      {
        cle: "aire", beat: 3, scene: "aire", set: { h: 0, b1: 0, b2: 0, co: 0 }, seq: [{ p: { h: 1 }, d: 1500, w: 400 }, { p: { b1: 1 }, d: 500 }, { p: { b2: 1 }, d: 500, w: 300 }, { p: { co: 1 }, d: 500, w: 400 }], sujet: "d’où vient la règle du produit",
        text: [`Et un produit <i>uv</i> ? C’est l’aire d’un rectangle. Quand ${x_} avance d’un petit pas <i>h</i>, les deux côtés grandissent.`, { t: "Il gagne une bande à droite, <i>u</i>′<i>v</i> × <i>h</i>, et une bande en bas, <i>uv</i>′ × <i>h</i>.", a: 1 }, { t: "Le coin contient <i>h</i> × <i>h</i> : petit fois petit. Divisé par <i>h</i>, il disparaît quand <i>h</i> tend vers 0.", a: 3 }, { t: "(<i>uv</i>)′ = <i>u</i>′<i>v</i> + <i>uv</i>′", fort: true, a: 3 }],
      },
      {
        cle: "produit", beat: 3, scene: "der", set: Z("prod"), d: 1, sujet: "dérivée d’un produit",
        text: [`Pour un produit, (<i>uv</i>)′ = <i>u</i>′<i>v</i> + <i>uv</i>′. Ici <i>u</i>(${x_}) = 2${x_} + 1 et <i>v</i>(${x_}) = ${x_}² − 3.`, { t: `Que vaut <i>f</i>′(${T.PROD.a}) ?`, fort: true }],
        pari: {
          ...VF([
            [ent(T.PROD.rep), true, `Oui : <i>u</i>′(${T.PROD.a})<i>v</i>(${T.PROD.a}) + <i>u</i>(${T.PROD.a})<i>v</i>′(${T.PROD.a}) = ${ent(T.PROD.up(T.PROD.a))} × ${ent(T.PROD.v(T.PROD.a))} + ${ent(T.PROD.u(T.PROD.a))} × ${ent(T.PROD.vp(T.PROD.a))} = ${ent(T.PROD.rep)}.`],
            [ent(T.PROD.uvp), false, `Tu as calculé <i>u</i>′<i>v</i>′ = ${ent(T.PROD.up(T.PROD.a))} × ${ent(T.PROD.vp(T.PROD.a))} = ${ent(T.PROD.uvp)}. La dérivée d’un produit n’est pas le produit des dérivées.`, `Calcule les deux termes de u′(${T.PROD.a})v(${T.PROD.a}) + u(${T.PROD.a})v′(${T.PROD.a}).`],
            [ent(T.PROD.moins), false, `Tu as mis un signe moins entre les deux termes. Dans un produit, les deux contributions s’additionnent.`, `Dans (uv)′, quel signe sépare u′v et uv′ ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 700 }],
          apres: { tex: [[`f'(x)=2(x^2-3)+(2x+1)(2x)`, "f′(x) = 2(x² − 3) + (2x + 1)(2x)"], [`f'(x)=6x^2+2x-6`, "f′(x) = 6x² + 2x − 6"], [`f'(${T.PROD.a})=${ent(T.PROD.rep)}`, `f′(${T.PROD.a}) = ${ent(T.PROD.rep)}`]] },
        },
      },
      {
        cle: "quotient", beat: 3, scene: "der", set: Z("quot"), d: 1, sujet: "dérivée d’un quotient",
        text: [`Pour un quotient, (<i>u</i>/<i>v</i>)′ = (<i>u</i>′<i>v</i> − <i>uv</i>′)/<i>v</i>² là où <span class="nw"><i>v</i> ≠ 0</span>. Ici <i>u</i>(${x_}) = ${x_} + 1 et <i>v</i>(${x_}) = ${x_} − 2.`, { t: `Que vaut <i>f</i>′(${x_}) ?`, fort: true }],
        pari: {
          ...VF([
            [`${ent(T.QUOT.num)} / (x − 2)²`, true, `Oui : 1 × (${x_} − 2) − (${x_} + 1) × 1 = ${ent(T.QUOT.num)}, divisé par (${x_} − 2)².`],
            ["(2x − 1) / (x − 2)²", false, `Tu as additionné <i>u</i>′<i>v</i> + <i>uv</i>′ au lieu de soustraire. Au numérateur d’un quotient, c’est un signe moins.`, `Développe 1 × (x − 2) − (x + 1) × 1 avec le signe moins.`],
            [`${ent(T.QUOT.numInv)} / (x − 2)²`, false, `Tu as inversé l’ordre en écrivant <i>uv</i>′ − <i>u</i>′<i>v</i>. On commence toujours par <i>u</i>′<i>v</i>.`, `Dans (u/v)′, quel produit vient en premier : u′v ou uv′ ?`],
          ]),
          reveal: [{ p: { asy: 1 }, d: 600 }, { p: { cb: 1 }, d: 1100 }],
          apres: { tex: [[`f'(x)=\\dfrac{1(x-2)-(x+1)\\cdot 1}{(x-2)^2}=\\dfrac{${T.QUOT.num}}{(x-2)^2}`, `f′(x) = ${ent(T.QUOT.num)} / (x − 2)²`]] },
        },
      },
      {
        cle: "composee-puiss", beat: 3, scene: "der", set: Z("comp1"), d: 1, sujet: "dérivée d’une composée uⁿ",
        text: [`Une composée s’écrit <i>f</i>(<i>u</i>(${x_})). Sa dérivée : <span class="nw"><i>f</i>′(<i>u</i>(${x_})) × <i>u</i>′(${x_})</span>. Pour une puissance : <span class="nw">(<i>u</i>ⁿ)′ = <i>n</i> <i>u</i>′ <i>u</i>ⁿ⁻¹</span>.`, { t: `Pour <i>g</i>(${x_}) = (3${x_} − 1)⁴, que vaut <i>g</i>′(${x_}) ?`, fort: true }],
        pari: {
          ...VF([
            [`${ent(T.COMP1.coef)}(3x − 1)³`, true, `Oui : avec <i>u</i>(${x_}) = 3${x_} − 1, <i>u</i>′(${x_}) = 3, donc 4 × 3 × (3${x_} − 1)³ = ${ent(T.COMP1.coef)}(3${x_} − 1)³.`],
            [`${ent(T.COMP1.n)}(3x − 1)³`, false, `Tu as oublié de multiplier par <i>u</i>′(${x_}) = 3. Le facteur intérieur ne s’oublie jamais.`, `Que vaut la dérivée u′(x) de l’intérieur 3x − 1 ?`],
            [`${ent(T.COMP1.coef)}(3x − 1)⁴`, false, `Tu as bien multiplié par 3, mais l’exposant 4 doit baisser à 3.`, `Dans (uⁿ)′ = n u′ uⁿ⁻¹, que devient l’exposant 4 ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { tex: [[`g'(x)=${T.COMP1.n}\\times ${T.COMP1.k}(3x-1)^3=${T.COMP1.coef}(3x-1)^3`, `g′(x) = ${T.COMP1.coef}(3x − 1)³`]] },
        },
      },
      {
        cle: "composee-racine", beat: 3, scene: "der", set: Z("comp2"), d: 1, sujet: "dérivée de √u",
        text: [`Pour <i>k</i>(${x_}) = √(${x_}² + ${T.COMP2.c}), même règle : là où <i>u</i> &gt; 0, <span class="nw">(√<i>u</i>)′ = <i>u</i>′/(2√<i>u</i>)</span>. Ici <i>u</i>(${x_}) = ${x_}² + ${T.COMP2.c} &gt; 0 sur ℝ.`, { t: `Que vaut <i>k</i>′(${T.COMP2.a}) ?`, fort: true }],
        pari: {
          ...VF([
            [fracTxt(T.COMP2.rep), true, `Oui : <i>u</i>(${T.COMP2.a}) = ${ent(T.COMP2.u)}, √<i>u</i>(${T.COMP2.a}) = ${ent(T.COMP2.sq)}, <i>u</i>′(${T.COMP2.a}) = ${ent(T.COMP2.up)}, donc ${ent(T.COMP2.up)}/(2 × ${ent(T.COMP2.sq)}) = ${fracTxt(T.COMP2.rep)}.`],
            [fracTxt(T.COMP2.sansUp), false, `Tu as oublié le facteur <i>u</i>′(${T.COMP2.a}) = ${ent(T.COMP2.up)} au numérateur : tu as écrit 1/(2√${ent(T.COMP2.u)}).`, `Que vaut u′(1) pour u(x) = x² + ${T.COMP2.c} ?`],
            [fracTxt(T.COMP2.sans2), false, `Tu as oublié le facteur 2 au dénominateur de <i>u</i>′/(2√<i>u</i>).`, `Au dénominateur de (√u)′, y a-t-il √u ou 2√u ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { tex: [[`k'(x)=\\dfrac{2x}{2\\sqrt{x^2+${T.COMP2.c}}}=\\dfrac{x}{\\sqrt{x^2+${T.COMP2.c}}},\\quad k'(${T.COMP2.a})=${fracTex(T.COMP2.rep)}`, `k′(x) = x / √(x² + ${T.COMP2.c}), k′(${T.COMP2.a}) = ${fracTxt(T.COMP2.rep)}`]] },
        },
      },
      {
        cle: "domaine-deriv", beat: 3, scene: "der", set: Z("domd", { cb: 1, pt: 1 }), d: 1, sujet: "domaine de dérivabilité",
        text: [`Avant d’écrire <i>f</i>′(${x_}), on dit sur quel intervalle <i>f</i> est dérivable.`, { t: `Sur quel intervalle ${fx_} = √(${T.DOMD.a} − ${x_}) est-elle dérivable ?`, fort: true }],
        verifie: {
          ...VF([
            [`]−∞, ${T.DOMD.a}[`, true, `Oui : ${T.DOMD.a} − ${x_} est dérivable et strictement positif sur ]−∞, ${T.DOMD.a}[. En ${T.DOMD.a}, la pente devient infinie.`],
            [`]−∞, ${T.DOMD.a}]`, false, `Tu as donné le domaine de définition. En ${T.DOMD.a}, le taux d’accroissement tend vers −∞ : <i>f</i> y est définie, mais pas dérivable.`, `Que devient la pente de la courbe quand on arrive au point (${T.DOMD.a} ; 0) ?`],
            [`]${T.DOMD.a}, +∞[`, false, `Pour ${x_} &gt; ${T.DOMD.a}, le nombre ${T.DOMD.a} − ${x_} est négatif : la racine n’existe pas.`, `Essaie x = 5 : que vaut ${T.DOMD.a} − x ?`],
          ]),
          reveal: [{ p: { tan: 1 }, d: 800 }],
          apres: { html: "Au bac, cette phrase s’écrit avant le calcul de <i>f</i>′." },
        },
      },

      /* ===== 4. signe et variations ===== */
      {
        cle: "tableau", beat: 4, scene: "signe", set: { u: -2.2 }, ctl: "tiens", geste: { par: "u", de: -2.2, vers: 2.2, vit: 0.85, label: "Tiens : la tangente avance" }, needLabel: "Tiens le bouton", sujet: "le signe de la dérivée",
        text: [`Voici ${fx_} = ${x_}³ − 3${x_}. Fais avancer la tangente, et regarde le tableau se remplir.`],
        note: (v, fini) => (fini ? "Pente positive : <i>f</i> monte. Pente négative : <i>f</i> descend. Ici, la pente s’annule deux fois : une fois en haut d’une bosse, une fois au fond d’un creux." : v > -2.2 ? "Continue jusqu’au bout." : ""),
      },
      {
        cle: "signe-monotonie", beat: 4, scene: "der", set: Z("cun"), d: 1, sujet: "signe de f′ et monotonie",
        text: [`Sans figure, cette fois : ${fx_} = −${x_}³ + 3${x_}², et <i>f</i>′(${x_}) = 3${x_}(2 − ${x_}).`, { t: "Sur quel intervalle <i>f</i> est-elle strictement croissante ?", fort: true }],
        pari: {
          ...VF([
            [`[${ent(T.CUN.r1)}, ${ent(T.CUN.r2)}]`, true, `Oui : entre 0 et 2, les facteurs 3${x_} et 2 − ${x_} sont positifs. <i>f</i>′ est positive, <i>f</i> monte.`],
            [`]−∞, ${ent(T.CUN.r1)}]`, false, `Pour ${x_} &lt; 0, 3${x_} est négatif et 2 − ${x_} positif : <i>f</i>′ est négative, <i>f</i> descend.`, "Essaie x = −1 : quel est le signe de 3x(2 − x) ?"],
            [`[${ent(T.CUN.r2)}, +∞[`, false, `Pour ${x_} &gt; 2, 3${x_} est positif et 2 − ${x_} négatif : <i>f</i>′ est négative, <i>f</i> descend.`, "Essaie x = 3 : quel est le signe de 3x(2 − x) ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1200 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { html: `<i>f</i>′ change de signe en 0 (minimum local ${ent(T.CUN.min)}) et en 2 (maximum local ${ent(T.CUN.max)}).` },
        },
      },
      {
        cle: "extremum-pari", beat: 4, scene: "der", set: Z("x3", { pt: 1, tan: 1 }), d: 1, sujet: "f′(a) = 0 et extremum",
        text: [`Pour <i>g</i>(${x_}) = ${x_}³, la dérivée vaut <i>g</i>′(${x_}) = 3${x_}², donc <i>g</i>′(0) = 0.`, { t: "Au point d’abscisse 0, la fonction <i>g</i> admet…", fort: true }],
        pari: {
          ...BET([
            ["aucun extremum, elle continue de croître", `Regarde la courbe : 3${x_}² reste positif des deux côtés de 0, la courbe traverse sa tangente horizontale sans redescendre.`, 1],
            ["un minimum local, car la dérivée est positive", `Un minimum demande que <i>g</i>′ passe de négative à positive. Ici 3${x_}² est positive avant 0 et encore après 0.`],
            ["un maximum local, car la pente s’annule", `Une tangente horizontale signale un candidat, jamais une preuve : 3${x_}² ne devient pas négative après 0.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1400 }],
          apres: { html: "<b><i>f</i>′(<i>a</i>) = 0 ne suffit pas : pour un extremum d’une fonction dérivable, <i>f</i>′ doit aussi changer de signe.</b>" },
        },
      },
      {
        cle: "rappel", beat: 4, scene: "der", set: Z("rap"), d: 1, sujet: "rappel de mi-parcours",
        text: ["Mi-parcours : c’est le bon moment pour une pause, puis un rappel sur la dérivée d’une composée.", { t: `Quelle est la dérivée de <i>h</i>(${x_}) = (${T.RAP.k}${x_} + ${T.RAP.c})³ ?`, fort: true }],
        verifie: {
          ...VF([
            [`${ent(T.RAP.coef)}(${T.RAP.k}x + ${T.RAP.c})²`, true, `Oui : <i>h</i>′(${x_}) = ${T.RAP.n} × ${T.RAP.k} × (${T.RAP.k}${x_} + ${T.RAP.c})² = ${ent(T.RAP.coef)}(${T.RAP.k}${x_} + ${T.RAP.c})².`],
            [`${ent(T.RAP.n)}(${T.RAP.k}x + ${T.RAP.c})²`, false, `Tu as oublié le facteur intérieur <i>u</i>′(${x_}) = ${T.RAP.k}.`, `Quelle est la dérivée de ${T.RAP.k}x + ${T.RAP.c} ?`],
            [`${ent(T.RAP.coef)}(${T.RAP.k}x + ${T.RAP.c})³`, false, `L’exposant 3 doit diminuer d’une unité pour devenir 2.`, `Dans (u³)′, quel est l’exposant final ?`],
          ]),
          apres: { tex: [[`h'(x)=${T.RAP.n}\\times ${T.RAP.k}(${T.RAP.k}x+${T.RAP.c})^2=${T.RAP.coef}(${T.RAP.k}x+${T.RAP.c})^2`, `h′(x) = ${T.RAP.coef}(${T.RAP.k}x + ${T.RAP.c})²`]] },
        },
      },
      {
        cle: "reunion", beat: 4, scene: "der", set: Z("inv"), d: 1, sujet: "monotonie sur un intervalle",
        text: [`Pour <i>h</i>(${x_}) = −1/${x_}, on a <i>h</i>′(${x_}) = 1/${x_}² &gt; 0 pour tout ${x_} ≠ 0.`, { t: "La fonction <i>h</i> est croissante…", fort: true }],
        pari: {
          ...VF([
            ["sur ]−∞, 0[ et sur ]0, +∞[, chacun pris à part", true, `Oui. Mais pas sur leur réunion : ${ent(T.INV.a)} &lt; ${ent(T.INV.b)}, et pourtant <i>h</i>(${ent(T.INV.a)}) = ${ent(T.INV.fa)} est plus grand que <i>h</i>(${ent(T.INV.b)}) = ${ent(T.INV.fb)}.`],
            ["sur ℝ* tout entier, puisque h′ y est positive", false, `Alors ${ent(T.INV.a)} &lt; ${ent(T.INV.b)} donnerait <i>h</i>(${ent(T.INV.a)}) &lt; <i>h</i>(${ent(T.INV.b)}). Or <i>h</i>(${ent(T.INV.a)}) = ${ent(T.INV.fa)} et <i>h</i>(${ent(T.INV.b)}) = ${ent(T.INV.fb)}.`, `Calcule h(${ent(T.INV.a)}) et h(${ent(T.INV.b)}). Lequel est le plus grand ?`],
            ["seulement sur ]0, +∞[, là où x est positif", false, `<i>h</i>′(${x_}) = 1/${x_}² est positive aussi pour ${x_} &lt; 0 : <i>h</i> monte également sur ]−∞, 0[.`, "Quel est le signe de 1/x² quand x est négatif ?"],
          ]),
          reveal: [{ p: { asy: 1 }, d: 400 }, { p: { cb: 1 }, d: 1100 }, { p: { pt: 1 }, d: 600 }],
          apres: { html: "<b>Le signe de <i>f</i>′ donne les variations sur un intervalle, jamais sur une réunion.</b>" },
        },
      },
      {
        cle: "signe-tableau", beat: 4, scene: "der", set: Z("min0"), d: 1, sujet: "signe d’après le tableau de variations",
        text: [`Pour ${fx_} = ${x_}² − 4${x_} + 5, le tableau de variations montre que <i>f</i> décroît sur ]−∞, ${T.MIN0.x0}] jusqu’à <i>f</i>(${T.MIN0.x0}) = ${ent(T.MIN0.val)}, puis croît sur [${T.MIN0.x0}, +∞[.`, { t: "Que peut-on en déduire sur le signe de <i>f</i> ?", fort: true }],
        pari: {
          ...VF([
            [`f(x) reste supérieur ou égal à ${ent(T.MIN0.val)} sur ℝ`, true, `Oui : le minimum absolu de <i>f</i> sur ℝ vaut ${ent(T.MIN0.val)} &gt; 0, donc ${fx_} ≥ ${ent(T.MIN0.val)} &gt; 0 pour tout ${x_}.`],
            [`f(x) change de signe au point x = ${T.MIN0.x0}`, false, `En ${x_} = ${T.MIN0.x0}, c’est <i>f</i>′ qui change de signe, pas <i>f</i> : la valeur <i>f</i>(${T.MIN0.x0}) = ${ent(T.MIN0.val)} reste positive.`, `Que vaut f(${T.MIN0.x0}) : est-ce nul ou strictement positif ?`],
            [`f(x) reste négatif sur l’intervalle ]−∞, ${T.MIN0.x0}]`, false, `Tu as confondu décroissance et signe négatif. Une fonction peut décroître tout en restant au-dessus de ${ent(T.MIN0.val)}.`, `Si f décroît jusqu’à ${ent(T.MIN0.val)}, ses valeurs avant ${T.MIN0.x0} sont-elles plus grandes ou plus petites que ${ent(T.MIN0.val)} ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { html: "Un minimum strictement positif prouve <i>f</i>(<i>x</i>) &gt; 0 partout : c’est la méthode du bac pour prouver une inégalité." },
        },
      },
      {
        cle: "graphique-ineq", beat: 4, scene: "der", set: Z("ineq", { cb: 1, pt: 1 }), d: 1, sujet: "résolution graphique d’inéquation",
        text: [`Les courbes de ${fx_} = ${x_}² − 2${x_} et de la droite <i>g</i>(${x_}) = ${x_} se coupent en ${ent(T.INEQ.r1)} et en ${ent(T.INEQ.r2)}.`, { t: `Résous graphiquement l’inéquation ${fx_} ≤ <i>g</i>(${x_}) : quel est l’ensemble des solutions ?`, fort: true }],
        pari: {
          ...VF([
            [`[${ent(T.INEQ.r1)}, ${ent(T.INEQ.r2)}]`, true, `Oui : entre ${ent(T.INEQ.r1)} et ${ent(T.INEQ.r2)}, la courbe ${CF} passe sous la droite (D).`],
            [`[${ent(T.INEQ.r1)}, ${ent(T.INEQ.z2)}]`, false, `Tu as lu la zone où ${CF} est sous l’axe des abscisses (${fx_} ≤ 0), au lieu de comparer à la droite (D).`, `Regarde la droite en tirets (D), pas l’axe horizontal : où la courbe est-elle en dessous de (D) ?`],
            [`]−∞, ${ent(T.INEQ.r1)}] ∪ [${ent(T.INEQ.r2)}, +∞[`, false, `Tu as lu la zone où ${CF} est au-dessus de (D), c’est-à-dire ${fx_} ≥ <i>g</i>(${x_}).`, `Pour f(x) ≤ g(x), la courbe de f doit-elle être au-dessus ou en dessous de la droite (D) ?`],
          ]),
          reveal: [{ p: { bd: 1 }, d: 900 }],
          apres: { html: `On lit <i>f</i>(<i>x</i>) ≤ <i>g</i>(<i>x</i>) là où ${CF} est en dessous de (D) ; et <i>f</i>(<i>x</i>) ≤ 0 là où ${CF} est sous l’axe des abscisses.` },
        },
      },

      /* ===== 5. la vitesse de la vitesse ===== */
      {
        cle: "concavite", beat: 5, scene: "der", set: Z("con"), d: 1, sujet: "dérivée seconde et concavité",
        text: [`La pente change, elle aussi : à quel rythme ? C’est la [[derivee-seconde|dérivée seconde]] <i>f</i>″, la dérivée de <i>f</i>′. Si <i>f</i>″ &gt; 0, la courbe est [[convexe]] ; si <i>f</i>″ &lt; 0, elle est [[concave]].`, `Pour ${fx_} = ${x_}³ − 6${x_}², on a <i>f</i>′(${x_}) = 3${x_}² − 12${x_}.`, { t: "Où la courbe est-elle convexe ?", fort: true }],
        pari: {
          ...VF([
            [`sur ]${T.CON.x0}, +∞[`, true, `Oui : <i>f</i>″(${x_}) = 6${x_} − 12 est positive quand ${x_} &gt; ${T.CON.x0}.`],
            [`sur ]−∞, ${T.CON.x0}[`, false, `Pour ${x_} &lt; ${T.CON.x0}, <i>f</i>″(${x_}) = 6${x_} − 12 est négative : la courbe y est concave.`, "Essaie x = 0 : quel est le signe de 6x − 12 ?"],
            [`sur ]${T.CON.r1}, ${T.CON.r2}[`, false, `C’est l’intervalle où <i>f</i>′ est négative. La concavité se lit sur le signe de <i>f</i>″(${x_}) = 6${x_} − 12.`, "0 et 4 annulent f′. Dérive encore une fois : que vaut f″(x) ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 900 }],
          apres: { html: `En ${T.CON.x0}, <i>f</i>″ change de signe et la courbe traverse sa tangente : c’est un [[inflexion|point d’inflexion]].` },
        },
      },
      {
        cle: "inflexion-piege", beat: 5, scene: "der", set: Z("x4"), d: 1, sujet: "point d’inflexion",
        text: [`Pour <i>k</i>(${x_}) = ${x_}⁴, on a <i>k</i>′(${x_}) = 4${x_}³ et <i>k</i>″(${x_}) = 12${x_}², donc <i>k</i>″(0) = 0.`, { t: "Autour de 0, la courbe de <i>k</i> est…", fort: true }],
        pari: {
          ...VF([
            ["convexe des deux côtés : pas d’inflexion en 0", true, `Oui : 12${x_}² reste positif de part et d’autre de 0, donc la concavité ne bascule pas.`],
            ["la concavité bascule : point d’inflexion en 0", false, `<i>k</i>″(0) = 0 ne suffit pas : il faut un changement de signe de <i>k</i>″. Ici 12${x_}² est positif des deux côtés.`, `12x² change-t-il de signe en traversant 0 ?`],
            ["concave des deux côtés : pas d’inflexion en 0", false, `Un carré multiplié par 12 est positif, jamais négatif : la courbe est convexe des deux côtés.`, `Pour x = −1 et x = 1, quel est le signe de 12x² ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { html: "Un point d’inflexion exige que <i>f</i>″ change de signe <b>en un point du domaine</b> (pour 1/(<i>x</i> − 1), <i>f</i>″ change de signe en 1 ∉ <i>D</i><sub>f</sub> : pas d’inflexion)." },
        },
      },
      {
        cle: "boite", beat: 5, scene: "boite", set: { x: 0 }, ctl: "tiens", geste: { par: "x", de: 0, vers: T.BOITE.bordX, vit: 1.15, label: "Tiens : tu découpes" }, needLabel: "Tiens le bouton", sujet: "plier une boîte",
        text: [`On découpe un carré à chaque coin d’un carton de ${T.BOITE.L} cm, puis on relève les bords : voilà une boîte sans couvercle.`, "Garde le doigt sur le bouton : les carrés grandissent. Surveille le volume."],
        note: (v, fini) => (fini ? `Le volume monte, puis redescend. Le plus grand : <b>${ent(T.BOITE.maxV)} cm³</b>, pour une découpe d’environ ${ent(T.BOITE.maxX)} cm. À ${ent(T.BOITE.bordX)} cm, il ne reste plus de carton.` : v > 0 ? `Découpe de ${fr(v, 1)} cm : ${fr(T.BOITE.V(v), 0)} cm³. Continue.` : ""),
      },
      {
        cle: "optimisation", beat: 5, scene: "der", set: Z("boite"), d: 1, sujet: "problème d’optimisation",
        text: [`Un calcul confirme ta main. Pour le carton de ${T.BOITE.L} cm, <i>V</i>(${x_}) = ${x_}(${T.BOITE.L} − 2${x_})² sur [0, ${T.BOITE.bordX}].`],
        deriv: [
          { tex: `V'(x)=12(x-${T.BOITE.maxX})(x-${T.BOITE.bordX})`, alt: `V′(x) = 12(x − ${T.BOITE.maxX})(x − ${T.BOITE.bordX})`, r: "Un produit et une composée, puis on factorise." },
          { tex: `V'(x)>0\\ \\text{avant}\\ ${T.BOITE.maxX},\\quad V'(x)<0\\ \\text{après}`, alt: `V′ positive avant ${T.BOITE.maxX}, négative après`, r: `Le maximum est en ${T.BOITE.maxX} cm : ${ent(T.BOITE.maxV)} cm³, comme tu l’as vu.` },
        ],
        pari: {
          label: `Et pour un carton de ${T.BOITE2.L} cm, quelle découpe donne le plus grand volume${NNB}?`,
          ...VF([
            [`${ent(T.BOITE2.maxX)} cm`, true, `Oui : <i>V</i>′(${x_}) = 12(${x_} − ${ent(T.BOITE2.maxX)})(${x_} − ${ent(T.BOITE2.bordX)}) passe de + à − en ${ent(T.BOITE2.maxX)}. Le volume vaut ${ent(T.BOITE2.maxV)} cm³.`],
            [`${ent(T.BOITE2.bordX)} cm`, false, `<i>V</i>′ s’annule aussi en ${ent(T.BOITE2.bordX)}, mais tout le carton est découpé : le volume est nul.`, `Avec quatre découpes de ${ent(T.BOITE2.bordX)} cm, que reste-t-il au fond ?`],
            [`${fr(T.BOITE2.milX, 1)} cm`, false, `C’est le milieu de [0, ${ent(T.BOITE2.bordX)}], mais <i>V</i>(${fr(T.BOITE2.milX, 1)}) = ${fr(T.BOITE2.milV, 1)} cm³ : on peut faire mieux.`, `Dérive V(x) = x(${T.BOITE2.L} − 2x)², puis cherche où V′ s’annule.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1200 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { html: "Vers 1636, avant le mot « dérivée », Pierre de Fermat cherchait déjà un maximum là où un petit pas ne change presque rien." },
        },
      },

      /* ===== 6. de très loin ===== */
      {
        cle: "loin", beat: 6, scene: "loupe", set: LP("loin", { q: 1 }), ctl: "tiens", geste: { par: "z", de: 0, vers: 2, vit: 0.5, label: "Tiens : tu t’éloignes" }, needLabel: "Tiens le bouton", sujet: "l’asymptote oblique", fin: { as: 1 },
        text: [`De près, une courbe ressemble à sa tangente. Et de très loin ? Voici ${fx_} = ${x_}/2 + 1 + 3/${x_}.`, "Garde le doigt sur le bouton. Les nombres sont pris au bord droit de la figure."],
        note: (v, fini) => (fini ? `De loin, encore une droite : c’est une [[asymptote-oblique|asymptote oblique]], <i>y</i> = ${x_}/2 + 1. Deux limites la donnent : ${fx_}/${x_} va vers <b>½</b>, puis ${fx_} − ${x_}/2 va vers <b>1</b>.` : v > 0 ? "Éloigne-toi encore." : ""),
      },
      {
        cle: "branche-axes", beat: 6, scene: "der", set: Z("br1"), d: 1, sujet: "branches paraboliques",
        text: [`Quand <i>f</i>(${x_}) → +∞ en +∞, on calcule lim <i>f</i>(${x_})/${x_}. Pour ${fx_} = √${x_}, on a √${x_}/${x_} = 1/√${x_} → 0.`, { t: "Quelle est l’interprétation géométrique en +∞ ?", fort: true }],
        pari: {
          ...VF([
            ["branche parabolique de direction asymptotique (Ox)", true, "Oui : <i>f</i>(<i>x</i>) grandit bien moins vite que <i>x</i>, la courbe s’aplatit vers la direction de l’axe des abscisses (Ox)."],
            ["branche parabolique de direction asymptotique (Oy)", false, "La direction (Oy) correspond à lim <i>f</i>(<i>x</i>)/<i>x</i> = ±∞ (comme <i>x</i>²), pas à 0.", "Pour √x, la courbe monte-t-elle plus vite ou moins vite que la droite y = x ?"],
            ["asymptote horizontale d’équation y = 0", false, "Tu as confondu lim <i>f</i>(<i>x</i>)/<i>x</i> = 0 avec lim <i>f</i>(<i>x</i>) = 0. Ici √<i>x</i> tend vers +∞, pas vers 0.", "Quelle est la limite de √x lui-même en +∞ : 0 ou +∞ ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { note: 1 }, d: 600 }],
          apres: { html: "lim <i>f</i>(<i>x</i>)/<i>x</i> = 0 → direction asymptotique (Ox) ; lim <i>f</i>(<i>x</i>)/<i>x</i> = ±∞ → direction asymptotique (Oy)." },
        },
      },
      {
        cle: "oblique-pari", beat: 6, scene: "der", set: Z("br2", { asy: 1 }), d: 1, sujet: "asymptote oblique ou branche parabolique",
        text: [`Pour ${fx_} = ${x_} + √${x_}, quand ${x_} → +∞, on a ${fx_} → +∞ et ${fx_}/${x_} = 1 + 1/√${x_} → 1.`, { t: `Au voisinage de +∞, la courbe de <i>f</i> par rapport à la droite <i>y</i> = ${x_}…`, fort: true }],
        pari: {
          ...BET([
            ["garde la pente 1 mais s’en écarte sans fin", `Les segments verticaux le montrent : <i>f</i>(<i>x</i>) − <i>x</i> = √<i>x</i> vaut ${T.BR2.xs.map((x, i) => `${ent(T.BR2.ecarts[i])} en <i>x</i> = ${x}`).join(", ")} et grandit sans borne.`, 1],
            ["se rapproche de y = x qui est asymptote oblique", `Un rapport <i>f</i>(<i>x</i>)/<i>x</i> → 1 ne suffit jamais : l’écart <i>f</i>(<i>x</i>) − <i>x</i> = √<i>x</i> tend vers +∞, la courbe ne rejoint pas la droite.`],
            ["finit par couper y = x puis passer en dessous", `Pour tout <i>x</i> &gt; 0, √<i>x</i> est positif : l’écart <i>f</i>(<i>x</i>) − <i>x</i> grandit sans jamais changer de signe.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1300 }, { p: { ecart: 1 }, d: 900 }],
          apres: { tex: [[`\\lim_{x\\to+\\infty}(f(x)-x)=\\lim_{x\\to+\\infty}\\sqrt{x}=+\\infty`, "lim (f(x) − x) = lim √x = +∞"]], html: "Branche parabolique de direction asymptotique la droite <i>y</i> = <i>x</i> : <b>toujours faire le second calcul lim (f(x) − ax)</b>." },
        },
      },
      {
        cle: "oblique-calc", beat: 6, scene: "der", set: Z("rat"), d: 1, sujet: "position relative courbe et asymptote",
        text: [`Pour ${fx_} = ${x_} + 1/(${x_} − ${T.RAT.pole}), l’écart ${fx_} − ${x_} = 1/(${x_} − ${T.RAT.pole}) tend vers 0 en ±∞ : (Δ) : <i>y</i> = ${x_} est [[asymptote-oblique|asymptote oblique]].`, { t: "Sur quel intervalle la courbe est-elle au-dessus de (Δ) ?", fort: true }],
        pari: {
          ...VF([
            [`]${T.RAT.pole}, +∞[`, true, `Oui : <i>f</i>(<i>x</i>) − <i>x</i> = 1/(<i>x</i> − ${T.RAT.pole}) est positif pour <i>x</i> &gt; ${T.RAT.pole}, donc ${CF} est au-dessus de (Δ).`],
            [`]−∞, ${T.RAT.pole}[`, false, `Pour <i>x</i> &lt; ${T.RAT.pole}, <i>x</i> − ${T.RAT.pole} est négatif : l’écart est négatif, la courbe est en dessous de (Δ).`, `Pour x < ${T.RAT.pole}, quel est le signe de 1/(x − ${T.RAT.pole}) ?`],
            ["]0, +∞[", false, `Tu as testé <i>x</i> &gt; 0 au lieu de <i>x</i> − ${T.RAT.pole} &gt; 0 : le dénominateur change de signe en ${T.RAT.pole}.`, `Pour quelle valeur de x le dénominateur x − ${T.RAT.pole} change-t-il de signe ?`],
          ]),
          reveal: [{ p: { asy: 1 }, d: 600 }, { p: { cb: 1 }, d: 1200 }, { p: { note: 1 }, d: 600 }],
          apres: { html: `Le signe de <i>f</i>(<i>x</i>) − (<i>ax</i> + <i>b</i>) donne toujours la position relative de la courbe et de son asymptote oblique.` },
        },
      },

      /* ===== 7. retour à Berlin ===== */
      {
        cle: "berlin", beat: 7, scene: "vit", set: { main: 0, guide: 0, loi: 1, pres: 0, tg: 0, tt: 5, max: 0, fin: 0 }, seq: [{ p: { pres: 1 }, d: 1600, w: 300 }, { p: { tg: 1 }, d: 500 }], ctl: "berlin", needLabel: "Pose la tangente à plat", sujet: "la vitesse maximale",
        text: ["L’énigme, enfin : à quel instant va-t-il le plus vite ? Voici le haut de sa courbe de vitesse, étiré.", { t: "Fais glisser la tangente jusqu’à ce qu’elle soit horizontale.", fort: true }],
      },
      {
        cle: "berlin-calc", beat: 7, scene: "vit", set: { main: 0, loi: 1, pres: 1, tg: 0, tt: 6.7, max: 1, fin: 0 }, sujet: "prouver un maximum",
        text: [`Ta main a trouvé environ 6,7 s. Le calcul part de la courbe ajustée sur les chronos : <i>v</i>(${t_}) = ${fr(T.MOD.a, 1)} − ${fr(T.MOD.b)}${t_} − ${T.MOD.c}/(${t_} + ${fr(T.MOD.e, 1)}), dès qu’il a quitté les blocs.`],
        deriv: [
          { tex: `v'(t)=\\dfrac{${T.MOD.c}}{(t+${T.TN(T.MOD.e, 1)})^2}-${T.TN(T.MOD.b)}`, alt: `v′(t) = ${T.MOD.c}/(t + 1,5)² − 0,46`, r: "La dérivée de 1/u est −u′/u²." },
          { tex: `v'(t)=0\\iff (t+${T.TN(T.MOD.e, 1)})^2=\\dfrac{${T.MOD.c}}{${T.TN(T.MOD.b)}}`, alt: "v′(t) = 0 quand (t + 1,5)² = 31/0,46", r: `t + ${fr(T.MOD.e, 1)} est positif : il vaut environ ${fr(T.TM + T.MOD.e, 1)}. Donc t ≈ ${fr(T.TM, 1)} s, comme ta main l’a trouvé.` },
          { tex: `v'(6)\\approx ${T.TN(T.acc(6))}>0,\\quad v'(8)\\approx ${T.TN(T.acc(8))}<0`, alt: `v′(6) ≈ ${fr(T.acc(6))}, v′(8) ≈ ${fr(T.acc(8))}`, r: "v′ passe de + à − : c’est bien un maximum." },
        ],
        pari: {
          label: `À toi. Un autre coureur : v(t) = ${T.COUR.a} − ${fr(T.COUR.b, 1)}t − ${T.COUR.c}/(t + 1), pour t ≥ 1. Quand va-t-il le plus vite${NNB}?`,
          ...VF([
            [`${ent(T.COUR.tm)} s`, true, `Oui : <i>v</i>′(${t_}) = ${T.COUR.c}/(${t_} + 1)² − ${fr(T.COUR.b, 1)} s’annule quand (${t_} + 1)² = ${T.COUR.q}, donc ${t_} = ${T.COUR.tm}. Elle passe de + à − : c’est un maximum.`],
            [`${ent(T.COUR.tm + 1)} s`, false, `${T.COUR.tm + 1}, c’est la valeur de ${t_} + 1. Il reste à retirer 1.`, "Tu as trouvé t + 1. Que vaut t ?"],
            [`${ent(T.COUR.q - 1)} s`, false, `Tu as écrit ${t_} + 1 = ${T.COUR.q}. Mais c’est (${t_} + 1)², le carré, qui vaut ${T.COUR.q}.`, `Quel nombre positif a pour carré ${T.COUR.q} ?`],
          ]),
        },
      },
      {
        cle: "berlin-inflexion", beat: 7, scene: "vit", set: { main: 0, loi: 1, pres: 1, tg: 0, max: 1, fin: 0 }, sujet: "le point d’inflexion de la position",
        text: [`<i>v</i> est la dérivée de la position <i>x</i>. Donc <i>v</i>′ est la dérivée seconde <i>x</i>″, et elle change de signe à cet instant.`, { t: `Au même instant, la courbe de la position, elle, présente…`, fort: true }],
        pari: {
          ...VF([
            ["un point d’inflexion", true, "Oui : <i>x</i>″ change de signe. Sur la course, on ne le voit pas à l’œil nu, la courbe est presque droite à cet endroit. La dérivée seconde, elle, le voit."],
            ["un maximum, elle aussi", false, "Un maximum de la position voudrait dire qu’il repart en arrière. Il continue de courir vers la ligne.", "Après cet instant, sa position continue-t-elle d’augmenter ?"],
            ["un point anguleux", false, "Un point anguleux voudrait dire que la vitesse saute d’un coup. Elle varie en douceur.", "Sa vitesse saute-t-elle d’un coup à cet instant ?"],
          ]),
        },
      },
      {
        cle: "berlin-reponse", beat: 7, scene: "piste", set: { t: 0, chr: 1, int: 0, sg: 0, top: 0 }, d: 1, seq: [{ p: { t: T.TM }, d: 2400, w: 300 }, { p: { top: 1 }, d: 500 }], sujet: "la réponse de l’énigme",
        text: () => {
          const r = ctx.rep("vite-pari");
          return [
            { t: `À ${fr(T.TM, 1)} s, il est à ${ent(Math.round(T.XM))} m du départ. C’est là qu’il court le plus vite : environ ${ms(T.VM)}.`, fort: true, a: 1 },
            { t: r === 1 ? "Tu avais dit « entre 40 et 80 mètres » : c’était juste. Maintenant, tu sais le prouver." : r != null ? `Tu avais dit « ${AVANT[r]} ». Maintenant, tu as l’instant, et la preuve.` : "Tu as l’instant, et la preuve.", a: 1 },
            { t: `Le laser du stade avait mesuré ${ms(T.V_LASER, 2)} au même endroit. Après, il ralentit un tout petit peu, jusqu’à la ligne.`, a: 1 },
          ];
        },
        html: () => `<p class="small">Mesures : <i>Track &amp; Field News</i>, novembre 2009. Les chronos se trompent d’au plus 0,02 s ; l’instant exact n’est donc connu qu’à une seconde près, environ.</p>`,
      },

      /* ===== 8. au bac ===== */
      {
        cle: "bac", beat: 8, scene: "der", set: Z("bac21h"), d: 1, sujet: "premier geste : dérivabilité à gauche",
        text: ["Bac Sciences expérimentales 2021, session normale (problème, 9 points).", { t: "Pour la question 8 b), quel est le premier geste ?", fort: true }],
        html: () => ENONCE([
          H_DEF,
          H_B,
          H_C,
        ]) + ADMIS(ADMIS_H),
        pari: {
          ...VF([
            ["calculer la limite à gauche de (h(x) − h(0))/x avec x³ + 3x", true, "Oui : au point de raccord 0, on revient à la définition, la limite du taux d’accroissement avec la branche <i>x</i> ≤ 0."],
            ["montrer que h est continue en 0, donc dérivable à gauche", false, "Continue n’entraîne pas dérivable, même d’un seul côté : √<i>x</i> est continue en 0, et n’y est pas dérivable à droite.", "Pense à √x en 0 : elle est continue. Est-elle dérivable à droite ?"],
            ["calculer la limite à gauche de (h(x) − h(0))/x avec 2x ln x − 2x", false, "Tu as pris la formule de <i>x</i> &gt; 0. À gauche de 0 (<i>x</i> &lt; 0), <i>h</i>(<i>x</i>) vaut <i>x</i>³ + 3<i>x</i>.", "Quelle branche définit h(x) quand x ≤ 0 ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1200 }],
          apres: { html: "On calcule <i>h</i>(0) = 0, puis le taux d’accroissement pour <i>x</i> &lt; 0." },
        },
      },
      {
        cle: "bac-calc", beat: 8, scene: "der", set: Z("bac21h"), sujet: "interprétation et dérivabilité en un point",
        text: ["On déroule le calcul à gauche en 0, puis on répond aux deux questions."],
        deriv: [
          { tex: "h(0)=0^3+3\\times 0=0", alt: "h(0) = 0", r: "Branche x ≤ 0." },
          { tex: "\\lim_{x\\to 0^{-}}\\dfrac{h(x)-h(0)}{x-0}=\\lim_{x\\to 0^{-}}(x^2+3)=3", alt: "lim_{0⁻} (h(x) − h(0))/x = 3", r: "Limite finie : h est dérivable à gauche en 0 et <i>h</i>′<sub>g</sub>(0) = 3." },
        ],
        html: () => ENONCE([H_DEF, H_B, H_C]) + ADMIS(ADMIS_H),
        pari: {
          label: `Quelle est la conclusion exacte pour 8 b) et 8 c)${NNB}?`,
          reveal: [{ p: { cb: 1 }, d: 1200 }, { p: { pt: 1, tan: 1 }, d: 700 }],
          ...VF([
            ["demi-tangente à gauche de pente 3 ; non dérivable en 0 car la limite à droite est −∞", true, "Oui : à gauche la demi-tangente a pour pente 3, mais à droite le taux tend vers −∞ (non dérivable à droite, donc pas en 0). Barème imprimé : 0,5 + 0,25 pt."],
            ["tangente complète de pente 3 ; dérivable en 0 car la dérivée à gauche est finie", false, "Être dérivable à gauche ne suffit pas : il faut aussi la dérivabilité à droite avec le même nombre dérivé.", "La fonction h est-elle dérivable à droite en 0 d’après la question 3 a) ?"],
            ["demi-tangente à gauche de pente 3 ; non dérivable en 0 car h n’est pas continue en 0", false, "Tu as confondu non dérivable et non continue : <i>h</i> est continue en 0, puisque <i>h</i>(0) = 0 et que 2<i>x</i> ln <i>x</i> − 2<i>x</i> tend vers 0 quand <i>x</i> tend vers 0 par la droite. Elle n’est pas dérivable en 0 parce que le taux tend vers −∞ à droite.", "La fonction h est-elle continue en 0 ? Que valent h(0) et la limite de h(x) quand x tend vers 0 par la droite ?"],
          ]),
        },
      },
      {
        cle: "bac-2", beat: 8, scene: "der", set: Z("bac20f"), d: 1, sujet: "variations quand f′ ne change pas de signe",
        text: ["Bac Sciences expérimentales 2020, session normale (problème, 7 points). À toi de compléter la copie."],
        html: () => ENONCE([
          `On considère la fonction numérique f définie sur ℝ par ${M("f(x)=-x+\\dfrac{5}{2}-\\dfrac{1}{2}e^{x-2}(e^{x-2}-4)", "f(x) = −x + 5/2 − (1/2)e^{x−2}(e^{x−2} − 4)")}`,
          `4) a) (0,5) Montrer que pour tout x de ℝ, ${M("f'(x)=-(e^{x-2}-1)^2", "f′(x) = −(e^{x−2} − 1)²")}`,
          "b) (0,25) Dresser le tableau de variations de la fonction f",
          F_5,
        ]) + ADMIS("La fonction exponentielle est vue dans sa propre leçon : (e<sup>x−2</sup>)′ = e<sup>x−2</sup>, (e<sup>2(x−2)</sup>)′ = 2e<sup>2(x−2)</sup>, e<sup>x−2</sup> > 0 sur ℝ et e⁰ = 1."),
        deriv: [
          { tex: "f(x)=-x+\\dfrac{5}{2}-\\dfrac{1}{2}e^{2(x-2)}+2e^{x-2}", alt: "f(x) = −x + 5/2 − (1/2)e^{2(x−2)} + 2e^{x−2}", r: "On développe pour dériver terme à terme." },
          { tex: "f'(x)=-1-e^{2(x-2)}+2e^{x-2}=-\\left(e^{x-2}-1\\right)^2", alt: "f′(x) = −(e^{x−2} − 1)²", r: "On reconnaît −(a − 1)²." },
        ],
        pari: {
          label: `Comment conclure sur les variations de f (question 4 b)${NNB}?`,
          ...VF([
            ["f′(x) ≤ 0 et s’annule seulement en 2 : f est strictement décroissante sur ℝ", true, "Oui : un carré précédé d’un signe moins est négatif ou nul, nul seulement en 2 (e⁰ = 1), donc <i>f</i> décroît strictement sur ℝ."],
            ["f′(2) = 0 et change de signe en 2 : f admet un extremum au point 2", false, `Tu as cru que <i>f</i>′(2) = 0 crée un extremum. Ici −(${E2i} − 1)² reste négatif des deux côtés de 2.`, `Le signe de −(${E2} − 1)² change-t-il de part et d’autre de 2 ?`],
            ["f′(x) ≥ 0 car un carré est positif : f est strictement croissante sur ℝ", false, `Tu as oublié le signe moins devant le carré : −(${E2i} − 1)² ≤ 0.`, "Quel signe se trouve devant la parenthèse au carré ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1200 }],
          apres: { html: "Barème imprimé : 4 a) 0,5 pt ; 4 b) 0,25 pt." },
        },
      },
      {
        cle: "bac-2-inflexion", beat: 8, scene: "der", set: Z("bac20f"), sujet: "dérivée seconde et point d’inflexion au bac",
        text: [`On a établi <i>f</i>′(${x_}) = −(${E2i} − 1)². On dérive avec <span class="nw">(<i>u</i>²)′ = 2<i>u</i>′<i>u</i></span> pour la question 5.`],
        html: () => ENONCE([F_5]),
        pari: {
          label: `Quelle est la ligne exacte pour f″(x) et le point A(2, 2)${NNB}?`,
          reveal: [{ p: { cb: 1 }, d: 1200 }, { p: { pt: 1, tan: 1 }, d: 700 }],
          ...VF([
            [`f″(x) = −2${E2}(${E2} − 1), qui change de signe en 2`, true, `Oui : <i>u</i>′ = ${E2i}, donc <i>f</i>″(${x_}) = −2${E2i}(${E2i} − 1), positive avant 2 et négative après 2, avec <i>f</i>(2) = ${ent(T.BAC20.y0)}. Barème imprimé : 0,75 pt.`],
            [`f″(x) = −2(${E2} − 1), qui change de signe en 2`, false, `Tu as oublié le facteur <i>u</i>′(${x_}) = ${E2i} de la dérivée de <i>u</i>².`, `Dans (u²)′ = 2u′u, que vaut u′(x) pour u(x) = ${E2} − 1 ?`],
            [`f″(x) = 2${E2}(${E2} − 1), qui change de signe en 2`, false, `Tu as perdu le signe moins devant (${E2i} − 1)² : <i>f</i>″ changerait de signe dans l’autre sens, et la convexité serait inversée.`, `Reprends le signe moins devant le carré dans f′(x), puis dérive.`],
          ]),
          apres: { tex: [[`f''(x)=-2e^{x-2}(e^{x-2}-1),\\quad f(2)=${ent(T.BAC20.y0)}`, `f″(x) = −2e^{x−2}(e^{x−2} − 1), f(2) = ${ent(T.BAC20.y0)}`]] },
        },
      },
      {
        cle: "bac-redige", beat: 8, scene: "der", set: Z("bac19f", { cb: 1 }), sujet: "rédiger la question 4 b)",
        text: ["Un autre sujet, sans aide : Sciences expérimentales 2019, session normale. La formule de <i>f</i>″ est donnée. À toi d’écrire la question b) en entier."],
        html: () => ENONCE([
          `Soit f la fonction numérique définie sur ]0, +∞[ par : ${M("f(x)=x+\\dfrac{1}{2}-\\ln x+\\dfrac{1}{2}(\\ln x)^2", "f(x) = x + 1/2 − ln x + (1/2)(ln x)²")}`,
          `4) a) (0,5) Montrer que ${M("f''(x)=\\dfrac{2-\\ln x}{x^2}", "f″(x) = (2 − ln x)/x²")} pour tout x de ]0, +∞[`,
          "b) (0,5) En déduire que (C) admet un point d’inflexion dont on déterminera les coordonnées.",
        ]) + ADMIS("ln est strictement croissante sur ]0, +∞[, et ln(e<sup>n</sup>) = n (leçon logarithme)."),
        redige: {
          sur: 0.5, p: { pt: 1 }, consigne: "Prends une feuille. Écris le signe, le point, puis la conclusion. Ensuite, on compare.",
          indices: [`${x_}² est positif : le signe de <i>f</i>″ est celui de 2 − ln ${x_}. Pour quel ${x_} a-t-on ln ${x_} = 2${NNB}?`, `Il reste l’ordonnée : remplace ln ${x_} par 2 dans <i>f</i>(${x_}).`],
          lignes: [
            { t: `<i>f</i>″(${x_}) a le signe de 2 − ln ${x_} : positif avant e², nul en e², négatif après.`, p: 0.25 },
            { t: `<i>f</i>″ change de signe en e², donc (C) a un point d’inflexion, de coordonnées <span class="nw">(e² ; e² + 1/2)</span>.`, p: 0.25 },
          ],
          note: "e² + 1/2, (2e² + 1)/2 ou « environ 7,9 » après la valeur exacte : c’est la même réponse. Un tableau de signes vaut la première ligne. Le sujet compte 0,5 point ; le partage est le nôtre.",
        },
      },

      /* ===== 9. bilan ===== */
      {
        cle: "q1", beat: 9, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "facteur intérieur d’une composée",
        text: ["Trois copies d’élèves, pour finir. La première : une composée.", { t: "Que penses-tu de cette copie ?", fort: true }],
        pari: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1400 }],
          ...VF([
            [`il manque u′(x) = ${T.Q1.k}x : la dérivée est ${T.Q1.coef}x(x² + 1)²`, true, `Oui : (<i>u</i>³)′ = 3<i>u</i>′<i>u</i>² avec <i>u</i>′(${x_}) = ${T.Q1.k}${x_}, ce qui donne ${T.Q1.coef}${x_}(${x_}² + 1)².`],
            [`aucune erreur : la formule donne bien ${T.Q1.n}(x² + 1)²`, false, `La règle (<i>u</i>ⁿ)′ contient toujours le facteur <i>u</i>′(${x_}) = ${T.Q1.k}${x_}.`, "Quelle est la dérivée de l’intérieur u(x) = x² + 1 ?"],
            [`l’exposant reste ${T.Q1.n} : la dérivée est ${T.Q1.n}(x² + 1)³`, false, `L’exposant baisse bien de ${T.Q1.n} à 2 ; l’erreur est l’oubli du facteur <i>u</i>′(${x_}).`, "Dans (u³)′ = 3u′u², quel facteur manque dans la copie ?"],
          ]),
        },
      },
      {
        cle: "q2", beat: 9, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "condition d’extremum",
        text: ["Deuxième copie : un extremum.", { t: "Que penses-tu de cette copie ?", fort: true }],
        pari: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1400 }],
          ...VF([
            [`faux : (x − ${T.Q2.a})² ne change pas de signe en ${T.Q2.a}`, true, `Oui : un carré reste positif des deux côtés. <i>f</i> est strictement croissante, sans extremum en ${T.Q2.a}.`],
            [`juste : une pente nulle en ${T.Q2.a} donne un extremum`, false, `Une pente nulle ne suffit pas : ici, <i>f</i> monte avant ${T.Q2.a}, et monte encore après.`, `Calcule f′(0) et f′(2). La fonction change-t-elle de sens ?`],
            [`incomplet : il fallait aussi vérifier f″(${T.Q2.a}) = 0`, false, `<i>f</i>″(${T.Q2.a}) = 0 est vrai ici, et il n’y a pourtant pas d’extremum. C’est le signe de <i>f</i>′ qui décide.`, "Pour un extremum, quelle dérivée doit changer de signe : f′ ou f″ ?"],
          ]),
        },
      },
      {
        cle: "q3", beat: 9, scene: "quiz", set: { qi: 2, rv: 0 }, sujet: "second calcul pour l’asymptote oblique",
        text: ["Troisième copie : une branche infinie.", { t: "Que penses-tu de cette copie ?", fort: true }],
        pari: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1400 }],
          ...VF([
            [`second calcul requis : lim (f(x) − ${T.Q3.a}x) manque`, true, `Oui : si lim (<i>f</i>(<i>x</i>) − ${T.Q3.a}<i>x</i>) est finie, c’est une asymptote oblique ; si elle est infinie, c’est une branche parabolique.`],
            ["aucune erreur : une limite finie non nulle suffit", false, `Pour 2<i>x</i> + √<i>x</i>, le rapport tend aussi vers ${T.Q3.a}, mais l’écart √<i>x</i> tend vers +∞ : pas d’asymptote oblique.`, "Pour f(x) = 2x + √x, la droite y = 2x est-elle asymptote oblique ?"],
            [`la limite vaut ${T.Q3.a} : c’est une asymptote horizontale`, false, `Tu as confondu lim <i>f</i>(<i>x</i>)/<i>x</i> = ${T.Q3.a} avec lim <i>f</i>(<i>x</i>) = ${T.Q3.a}.`, "A-t-on calculé la limite de f(x) ou celle de f(x)/x ?"],
          ]),
        },
      },
      {
        cle: "metier", beat: 9, scene: "metier", set: { n: 0 }, seq: [{ p: { n: 2 }, d: 1800, w: 300 }], sujet: "et après le bac",
        text: ["Et après le bac ? Entre Tanger et Kénitra, avant d’ouvrir la ligne à grande vitesse, on a fait monter le train par étapes : 320 km/h, puis 357 km/h, un record en Afrique.", "La vitesse est la dérivée de la position ; l’accélération, celle de la vitesse. Celles et ceux qui règlent un train travaillent avec ces courbes.", { t: "C’est le même outil que dans cette leçon.", fort: true }],
        html: () => '<p class="small">Essais de la ligne : Le360, 10 juillet 2018, d’après l’ONCF.</p>',
      },
      {
        cle: "fin", beat: 9, scene: "vit", set: { main: 1, guide: 0, loi: 0, pres: 0, tg: 0, max: 0, fin: 1 }, seq: [{ p: { loi: 1 }, d: 2000, w: 700 }, { p: { max: 1 }, d: 700 }], sujet: "le bilan",
        text: () => [S.trace ? "En pointillé, la courbe que tu as dessinée au début. En trait plein, celle que tu sais maintenant construire, lire et étudier." : "Cette courbe, tu sais maintenant la construire, la lire et l’étudier."],
        html: () => profileHTML(),
      },
    ];
    STEPS.forEach((st) => {
      if (st.ctl === "tiens") { const G = st.geste; st.need = () => (S.t[st.cle] ?? G.de) >= G.vers - 1e-6; const m = (G.de + G.vers) / 2; st.etats = [{ p: { [G.par]: m } }, { p: { [G.par]: G.vers, ...(st.fin || {}) } }]; }
      if (st.ctl === "trace") st.need = () => !!S.trace;
      if (st.ctl === "berlin") { st.need = () => S.tbOk; st.etats = [{ p: { tt: PRES.t0 } }, { p: { tt: 6.7 } }, { p: { tt: PRES.t1 } }]; }
    });

    const insec = (s) => (typeof s === "string"
      ? s.replace(/ (&lt;|&gt;|>) /g, "\u00a0$1\u00a0")
        .replace(/(≠|=|≤|≥|∈|∉) (?=\S)/g, "$1\u00a0")
        .replace(/(\S) ([+−×·]) (?=\S)/g, "$1\u00a0$2\u00a0")
        .replace(/(\d) (m\/s²?|m|s|mètres|secondes|cm³?|km\/h)(?![\wÀ-ÿ])/g, "$1\u00a0$2")
        .replace(/\]−/g, "]\u2060−")
        .replace(/\((\d+), (\d+)\)/g, "($1,\u00a0$2)")
        .replace(/(<i>[^<]*<\/i>[′″]\((?:<i>[^<]*<\/i>|[^)<]){1,16}\))/g, '<span class="nw">$1</span>')
        .replace(/(^|[\s(])([A-Za-z][′″]\([A-Za-z0-9+−]{1,8}\))/g, '$1<span class="nw">$2</span>')
      : s);
    const insecT = (v) => (typeof v === "function" ? () => insecT(v()) : Array.isArray(v) ? v.map(insecT) : v && typeof v === "object" && "t" in v ? { ...v, t: insec(v.t) } : insec(v));
    STEPS.forEach((st) => {
      if (st.geste) st.geste.label = st.geste.label.replace(" :", "\u202f:");
      st.text = insecT(st.text);
      const P = st.pari || st.verifie;
      if (P && P.label) P.label = insec(P.label);
      if (P) P.opts.forEach((o) => { o.t = insec(o.t); o.fb = insec(o.fb); if (o.indice) o.indice = insec(o.indice); });
      (st.deriv || []).forEach((x) => { x.r = insec(x.r); });
      if (P && P.apres && P.apres.html) P.apres.html = insec(P.apres.html);
      if (typeof st.html === "function") { const h = st.html; st.html = () => insec(h()); }
    });

    /* ---------- les mots ---------- */
    const mots = {
      "taux-accroissement": { t: "taux d’accroissement", d: "Entre <i>a</i> et <i>a</i> + <i>h</i> (<i>h</i> ≠ 0), le quotient (<i>f</i>(<i>a</i> + <i>h</i>) − <i>f</i>(<i>a</i>))/<i>h</i> : c’est la pente de la sécante joignant les deux points de la courbe." },
      derivable: { t: "dérivable en a", d: "<i>f</i> est dérivable en <i>a</i> quand le taux d’accroissement a une limite finie lorsque <i>h</i> → 0. Cette limite, notée <i>f</i>′(<i>a</i>), est la pente de la tangente au point d’abscisse <i>a</i>." },
      "derivee-seconde": { t: "dérivée seconde", d: "La dérivée de <i>f</i>′, notée <i>f</i>″. Son signe indique comment évolue la pente de la tangente : elle augmente si <i>f</i>″ &gt; 0, elle diminue si <i>f</i>″ &lt; 0." },
      convexe: { t: "courbe convexe", d: "Sur un intervalle où <i>f</i>″ &gt; 0, la courbe se situe au-dessus de chacune de ses tangentes (tournée vers le haut)." },
      concave: { t: "courbe concave", d: "Sur un intervalle où <i>f</i>″ &lt; 0, la courbe se situe en dessous de chacune de ses tangentes (tournée vers le bas)." },
      inflexion: { t: "point d’inflexion", d: "Point (<i>a</i> ; <i>f</i>(<i>a</i>)) de la courbe où <i>f</i>″ change de signe : la courbe bascule de convexe à concave (ou l’inverse) et traverse sa tangente." },
      "asymptote-oblique": { t: "asymptote oblique", d: "La droite (Δ) : <i>y</i> = <i>ax</i> + <i>b</i>, avec <i>a</i> ≠ 0, est asymptote oblique à (<i>C</i><sub>f</sub>) en +∞ (ou −∞) lorsque lim (<i>f</i>(<i>x</i>) − (<i>ax</i> + <i>b</i>)) = 0." },
    };
    Object.values(mots).forEach((m) => { m.d = insec(m.d); });

    /* ---------- la fin de leçon ---------- */
    function profileHTML() {
      const Q = [["q1", "dérivée d’une composée : exercice 3"], ["q2", "f′(a) = 0 et extremum : exercice 4"], ["q3", "asymptote oblique et second calcul : exercice 7"]];
      const rows = Q.map(([k, t]) => { const ok = ctx.juste(k); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${t}</li>`; }).join("");
      const r = (k) => ctx.rep(k), paris = [];
      if (r("vite-pari") != null) paris.push(r("vite-pari") === 1 ? "tu avais bien placé sa vitesse maximale" : "sa vitesse maximale n’était pas où tu pensais");
      if (r("zoom-pari") != null) paris.push(r("zoom-pari") === 1 ? "tu avais prévu que le quotient se fixe" : "le quotient qui se fixe t’a surpris");
      if (r("extremum-pari") != null) paris.push(r("extremum-pari") === 0 ? "tu savais que f′(0) = 0 ne suffit pas" : "la courbe de x³ t’a surpris");
      if (r("oblique-pari") != null) paris.push(r("oblique-pari") === 0 ? "tu avais prévu l’écart sans fin de x + √x" : "l’écart sans fin de x + √x t’a surpris");
      const retenir = ["De près, une courbe lisse ressemble à une droite. Sa pente est le nombre dérivé.", "Le signe de <i>f</i>′ donne les variations, sur un intervalle.", "<i>f</i> dérivable sur un intervalle ouvert : un extremum, c’est là où <i>f</i>′ s’annule <b>et</b> change de signe.", "Un point d’inflexion : <i>f</i>″ change de signe.", "Une asymptote oblique : lim <i>f</i>(<i>x</i>)/<i>x</i>, puis lim (<i>f</i>(<i>x</i>) − <i>ax</i>)."];
      const exos = ["Nombre dérivé, tangente, non-dérivabilité.", "Produit et quotient.", "Composées.", "Signe de <i>f</i>′ et tableau de variations.", "Signe et inéquation sur une courbe.", "Concavité et point d’inflexion.", "Branches infinies et optimisation."];
      return ty(`<p class="res">${ctx.bilan().phrase}</p><a class="lien-exos" href="/pilote/derivation/exercices">Faire les exercices →</a>`
        + `<details class="detail"><summary>Voir le détail</summary><div class="pari-k">À retenir</div><ul class="retenir">${retenir.map((x) => `<li>${x}</li>`).join("")}</ul>`
        + `<div class="pari-k">Les trois copies</div><ul class="prof">${rows}</ul>${paris.length ? `<p class="small">Tes paris : ${paris.join(" ; ")}.</p>` : ""}`
        + `<div class="next"><div class="pari-k">Dans les exercices</div><ol>${exos.map((x) => `<li>${x}</li>`).join("")}</ol></div>`
        + `<p class="small">La prochaine leçon : la fonction réciproque, puis Rolle et les accroissements finis (SM).</p></details>`);
    }

    /* ---------- contrôles par étape ---------- */
    const FORMES = [["Elle monte jusqu’au bout", (u) => 0.88 * u], ["Elle monte, puis reste plate", (u) => 0.8 * Math.min(1, u / 0.3)], ["Elle monte, puis redescend", (u) => 0.9 * Math.sin(Math.PI * Math.min(1, u * 0.95))]];
    const suivant = () => { const n = $("#next"); if (n && !n.disabled) n.focus({ preventScroll: true }); };
    const CTL = {
      // une grandeur avance tant que le bouton est tenu. Le bouton ne change jamais de place, et rien ne paraît sous le doigt
      tiens: {
        html: (st) => `<div class="ctl-btns tenir"><button type="button" class="ctl-btn" id="tenir"><span>${st.geste.label}</span></button><button type="button" class="ctl-btn alt" id="refais" hidden disabled>Recommencer</button></div><p class="ctl-note" id="tfb" aria-live="polite"></p>`,
        init(st) {
          const sc = scenes[st.scene], G = st.geste, k = G.par, b = $("#tenir"), rf = $("#refais"), fb = $("#tfb"), fin = st.fin || {};
          const val = () => S.t[st.cle] ?? G.de, fini = () => val() >= G.vers - 1e-6;
          // ce que l'élève a atteint : dans l'état de l'étape, pour le retour en arrière et le rechargement
          const garder = () => { const e = { [k]: val() }; Object.keys(fin).forEach((q) => { e[q] = fini() ? fin[q] : 0; }); Object.assign(st.base, e); Object.assign(st.pre, e); return e; };
          Object.assign(sc.p, garder()); sc.render();
          let der = null;
          const sync = (tenu) => {
            b.disabled = fini() && !tenu; b.firstElementChild.textContent = fini() ? (tenu ? "Relâche" : "C’est fait") : G.label;
            rf.hidden = rf.disabled = !fini() || !!tenu;
            const h = ctx.html(insec(st.note(val(), fini()))); if (h !== der) { fb.innerHTML = h; der = h; }
            ctx.majNav();
          };
          geste = tenir(b, {
            RM, bref: 1500,
            debut() { fb.textContent = der = ""; prendre(sc, [k]); sc.render(); }, // la note d'avant ne vaut plus : la figure avance,
            image(dt) { S.t[st.cle] = Math.min(G.vers, val() + (G.vit * dt) / 1000); Object.assign(sc.p, garder()); sc.render(); return !fini(); },
            fin() { sync(true); ctx.memoriser(); },
            lache() { sync(); if (b.disabled) { ctx.voir(fb); suivant(); } },
          });
          rf.addEventListener("click", () => { prendre(sc, []); S.t[st.cle] = G.de; Object.assign(sc.p, garder()); sc.render(); sync(); b.focus(); ctx.memoriser(); });
          sync();
        },
      },
      // tracer sa courbe au doigt ; des formes toutes prêtes pour qui ne trace pas
      trace: {
        html: () => `<p class="ctl-note" id="trfb" aria-live="polite">Ou choisis une forme :</p><div class="ctl-btns formes" id="formes">${FORMES.map(([n], i) => `<button type="button" class="ctl-btn alt" data-f="${i}">${n}</button>`).join("")}<button type="button" class="ctl-btn alt efface" id="efface" hidden disabled>Effacer</button></div>`,
        init(st) {
          const sc = scenes.vit, z = sc.zone, fb = $("#trfb"), ef = $("#efface"), fs = [...root.querySelectorAll("[data-f]")];
          // la courbe tracée, les formes s'effacent : « Effacer » les ramène
          const ranger = () => fs.forEach((b) => { b.hidden = b.disabled = !!S.trace; });
          z.style.pointerEvents = "all";
          const Tr = traceur({
            zone: z, depart: 0, vers: (e) => versTrace(ctx.svgPt(e)),
            surTrace(v, c) { ctx.stop(); fb.textContent = ""; Object.assign(sc.p, st.pre); sc.vals = v; ef.hidden = ef.disabled = c < 0.05; if (c < 0.97) S.trace = null; sc.render(); },
            surFin(v, c) {
              const der = v.reduce((a, x, i) => (x != null ? i : a), 0), deb = v.findIndex((x, i) => i > 0 && x != null);
              if (deb > v.length * 0.12 || der < 2) { Tr.effacer(); poserTrace(null); sc.vals = Tr.vals; sc.render(); ef.hidden = ef.disabled = true; ranger(); fb.textContent = "Pars du cercle rouge, en bas à gauche. Ou choisis une forme :"; ctx.majNav(); return; }
              if (c > 0.55 && der >= v.length * 0.8) {
                for (let i = 1; i < deb; i++) v[i] = (v[deb] * i) / deb;
                for (let i = 0, d = 0; i < v.length; i++) { if (v[i] == null) v[i] = d; d = v[i]; }
                poserTrace([...v]); sc.vals = v; sc.render(); fb.textContent = "C’est ta courbe. Tu peux la retracer, ou passer à la suite."; ctx.memoriser();
              } else fb.textContent = "Va jusqu’au bout, à droite. Ou choisis une forme :";
              const f = fs.includes(document.activeElement); ranger(); ctx.majNav(); if (f && S.trace) suivant();
            },
          });
          if (S.trace) { S.trace.forEach((x, i) => { Tr.vals[i] = x; }); ef.hidden = ef.disabled = false; fb.textContent = "C’est ta courbe. Tu peux la retracer, ou passer à la suite."; }
          sc.vals = Tr.vals; sc.render(); ranger();
          ef.addEventListener("click", () => { Tr.effacer(); poserTrace(null); sc.vals = Tr.vals; sc.render(); fb.textContent = "Ou choisis une forme :"; ctx.memoriser(); ranger(); ctx.majNav(); fs[0].focus(); });
          fs.forEach((b) => b.addEventListener("click", () => Tr.poser(FORMES[+b.dataset.f][1])));
          geste = { stop() { Tr.demonter(); z.style.pointerEvents = ""; scenes.vit.vals = S.trace; } };
        },
      },
      // la tangente sur le haut de la courbe de vitesse : au curseur, ou directement sur la figure
      berlin: {
        html: () => `<div class="ctl"><label class="sl"><span>L’instant <i>t</i> = <output id="ob"></output> s</span><input id="rb" type="range" min="${PRES.t0}" max="${PRES.t1}" step="0.1"></label></div><div class="ctl-btns"><button type="button" class="ctl-btn alt" id="montre">Montre-moi</button></div><p class="ctl-note" id="bfb" aria-live="polite"></p>`,
        init(st) {
          const sc = scenes.vit, z = sc.zone, r = $("#rb"), bt = $("#montre"), fb = $("#bfb"), BUT = 6.7; let arret = false, bas = false, der = null;
          const dire = () => {
            const t = S.tb ?? 5, m = T.acc(t), h = S.tbOk && Math.abs(t - BUT) < 0.05 ? `Horizontale, à <b>${fr(BUT, 1)} s</b>. Avant, sa vitesse monte ; après, elle descend. C’est là qu’il va le plus vite.` : m > 0.004 ? "La tangente monte : sa vitesse augmente encore." : m < -0.004 ? "La tangente descend : sa vitesse diminue déjà." : "";
            if (h !== der) { fb.innerHTML = ctx.html(insec(h)); der = h; }
          };
          const poser = (t, dit) => { S.tb = Math.round(ctx.clamp(t, PRES.t0, PRES.t1) * 10) / 10; prendre(sc, []); sc.p.tt = st.base.tt = st.pre.tt = S.tb; sc.render(); r.value = S.tb; $("#ob").textContent = fr(S.tb, 1); if (dit) dire(); };
          // tout près du sommet, le doigt n'a pas à viser au dixième
          const lacher = () => { if (Math.abs((S.tb ?? 5) - BUT) <= 0.25) { S.tbOk = true; poser(BUT); } dire(); bt.hidden = bt.disabled = S.tbOk; ctx.memoriser(); ctx.majNav(); };
          st.base.tt = st.pre.tt = S.tb ?? 5; r.value = S.tb ?? 5; $("#ob").textContent = fr(S.tb ?? 5, 1); bt.hidden = bt.disabled = S.tbOk; if (S.tb != null) dire();
          if (S.tb != null) { sc.p.tt = S.tb; sc.render(); }
          r.addEventListener("input", () => poser(+r.value, true)); r.addEventListener("change", lacher);
          let montre = false; // le bouton reste actif pendant qu'il montre : le foyer du clavier ne se perd pas
          bt.addEventListener("click", async () => {
            if (montre) return;
            montre = true; r.disabled = true;
            for (let t = S.tb ?? 5; !arret && Math.abs(t - BUT) > 0.05; t += t < BUT ? 0.1 : -0.1) { poser(t); await ctx.wait(70); }
            if (arret) return; montre = r.disabled = false; poser(BUT); lacher(); suivant();
          });
          z.style.pointerEvents = "all";
          const vers = (e) => PRES.t0 + versTrace(ctx.svgPt(e)).u * (PRES.t1 - PRES.t0);
          const bd = (e) => { if (e.button || r.disabled) return; e.preventDefault(); bas = true; try { z.setPointerCapture(e.pointerId); } catch { /* pointeur déjà parti */ } poser(vers(e), true); };
          const mv = (e) => { if (bas) { e.preventDefault(); poser(vers(e), true); } }, up = () => { if (bas) { bas = false; lacher(); } };
          const EV = [["pointerdown", bd], ["pointermove", mv], ["pointerup", up], ["pointercancel", up]];
          EV.forEach(([n, f]) => z.addEventListener(n, f));
          geste = { stop() { arret = true; EV.forEach(([n, f]) => z.removeEventListener(n, f)); z.style.pointerEvents = ""; } };
        },
      },
    };

    const nombre = (v, a, b) => (Number.isFinite(v) && v >= a && v <= b ? v : null);
    const vider = () => { S.t = {}; poserTrace(null); S.tb = null; S.tbOk = false; };
    return {
      BEATS, STEPS, CTL, mots, profileHTML, autrement: AUTREMENT,
      // ce que l'élève a fait de ses mains : gardé avec ses réponses, sur son appareil
      etat: () => ({ t: S.t, trace: S.trace && S.trace.map((x) => Math.round(x * 1000) / 1000), tb: S.tb, tbOk: S.tbOk }),
      retablir(o) {
        S.t = {}; STEPS.forEach((st) => { if (st.ctl !== "tiens") return; const v = nombre((o.t || {})[st.cle], st.geste.de, st.geste.vers); if (v != null) S.t[st.cle] = v; });
        poserTrace(Array.isArray(o.trace) && o.trace.length > 9 && o.trace.every((x) => Number.isFinite(x)) ? o.trace.map((x) => ctx.clamp(x, 0, 1)) : null);
        S.tb = nombre(o.tb, PRES.t0, PRES.t1); S.tbOk = !!o.tbOk;
      },
      reset: vider,
      plain: (s) => s.replace(/\+∞/g, " plus l’infini").replace(/−∞/g, " moins l’infini").replace(/≤/g, " inférieur ou égal à ").replace(/≥/g, " supérieur ou égal à ").replace(/≠/g, " différent de ").replace(/Δ/g, "delta ").replace(/ m\/s/g, " mètres par seconde"),
      quitter() { if (geste) { geste.stop(); geste = null; } },
      demonter() { if (geste) { geste.stop(); geste = null; } },
    };
  });
}
