"use client";

/**
 * EnigmeAccueil — la première chose qu'un nouvel élève voit : une énigme, à jouer tout de suite.
 *
 * Composant isolé : la séance principale en remplacera l'intérieur par une scène jouée au pouce. Son contrat avec
 * l'accueil : un seul `h1`, une seule action `[data-primary-action]`, vers /pilote/radioactivite.
 *
 * Elle marche AVANT JavaScript : trois boutons radio et `enigme.css` font tout le jeu. JavaScript n'ajoute qu'une chose,
 * amener la réponse à l'écran quand elle tombe sous le pli.
 *
 * Ce que l'image et les retours ne disent pas : la réponse. La leçon demande elle-même jusqu'où remonte le carbone 14,
 * puis par quoi le site a été daté (Richter et al., Nature 546, 2017) : aucun chiffre, aucune méthode ici.
 */
import "./enigme.css";
import { useRef } from "react";
import { Link } from "@/components/ui/Lien";
import { frenchTypography as fr } from "@/lib/frenchTypography";

const CHOIX = [
  {
    id: "couches",
    texte: "Regarder la profondeur des couches",
    retour: "Bon réflexe. Plus bas, c’est souvent plus ancien. Mais les couches disent qui est venu avant, pas quand. Il manque une horloge.",
  },
  {
    id: "carbone",
    texte: "Mesurer le carbone 14 de l’os",
    retour: "C’est une vraie horloge : dans un os, le carbone 14 disparaît à un rythme connu. Reste une question : jusqu’où remonte-t-elle ?",
  },
  {
    id: "pierres",
    texte: "Faire parler les pierres d’à côté",
    retour: "Surprenant, et pas bête du tout : une pierre aussi peut porter une trace du temps. Encore faut-il savoir la lire.",
  },
];

/** Les points de carbone 14 dans le crâne : ceux qui restent (r) et ceux qui s'éteignent. */
const POINTS: [number, number, boolean][] = [
  [-22, -30, false], [-8, -38, true], [8, -30, false], [22, -34, false], [-30, -14, true], [-14, -20, false],
  [2, -18, false], [18, -20, true], [31, -12, false], [-29, 12, false], [0, 2, true], [29, 14, false], [-15, 28, false], [14, 29, true],
];
/** Les pierres autour du crâne. */
const PIERRES = ["M52 236 l16 -11 19 5 5 13 -15 10 -21 -4 Z", "M262 214 l13 -12 20 3 7 14 -13 11 -23 -3 Z", "M96 262 l11 -9 17 4 3 10 -14 7 -15 -4 Z", "M230 256 l15 -8 14 6 -1 11 -17 5 -12 -6 Z"];

function Scene() {
  return (
    <svg viewBox="0 0 360 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" className="text-primary">
      {/* la coupe : la surface, puis des couches de plus en plus profondes */}
      <path d="M0 58 C70 48 120 64 190 55 S310 48 360 58 V290 H0 Z" className="fill-surface-container-low" />
      <path d="M0 108 C80 96 150 116 220 104 S320 100 360 110 V290 H0 Z" className="fill-surface-container-lowest" />
      <g fill="none" stroke="currentColor">
        <path d="M0 58 C70 48 120 64 190 55 S310 48 360 58" strokeWidth={2.5} />
        <path d="M0 108 C80 96 150 116 220 104 S320 100 360 110" strokeWidth={1} opacity={0.55} />
        <path d="M0 152 C60 160 110 142 180 146 S300 158 360 148" strokeWidth={1} opacity={0.55} />
        <path d="M0 274 C90 264 170 280 240 271 S330 268 360 276" strokeWidth={1} opacity={0.55} />
      </g>
      {/* le puits de la mine, qui s'arrête sur l'os */}
      <path d="M158 40 V143 M202 40 V143" stroke="currentColor" strokeWidth={2.5} fill="none" />
      <path d="M159.500 40 H200.500 V141 H159.500 Z" className="fill-surface-base" />
      <path d="M150 40 H210" stroke="currentColor" strokeWidth={2.5} />
      <g className="fill-surface-container-low" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round">
        {PIERRES.map((d) => <path key={d} d={d} />)}
      </g>
      {/* le crâne, de face : front bas et long, arcades marquées, sans mâchoire */}
      <g transform="translate(180 206) scale(1.12)">
        <path d="M-37 6 C-47 -14 -42 -48 0 -50 C42 -48 47 -14 37 6 C39 15 35 21 28 23 L24 37 C13 43 -13 43 -24 37 L-28 23 C-35 21 -39 15 -37 6 Z" className="fill-surface-raised" stroke="currentColor" strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M-33 -6 C-22 -14 -8 -10 0 -7 C8 -10 22 -14 33 -6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
        <path d="M-28 0 C-20 -6 -9 -4 -7 1 C-6 8 -11 14 -18 14 C-26 13 -30 7 -28 0 Z M28 0 C20 -6 9 -4 7 1 C6 8 11 14 18 14 C26 13 30 7 28 0 Z M0 10 C4 14 6 20 5 23 L0 21 L-5 23 C-6 20 -4 14 0 10 Z" fill="currentColor" />
        <path d="M-18 33 V39 M-11 34.500 V41 M-4 35 V41.500 M4 35 V41.500 M11 34.500 V41 M18 33 V39 M10 -48 L6 -38 L12 -31 L8 -23" fill="none" stroke="currentColor" strokeWidth={1.300} strokeLinecap="round" strokeLinejoin="round" />
        <g data-vue="carbone" className="fill-current text-signal">
          {POINTS.map(([x, y, reste], i) => (
            <circle key={i} cx={x} cy={y} r={2.6} stroke="currentColor" strokeWidth={0.9} className={reste ? undefined : "enigme-part"} style={reste ? undefined : { animationDelay: `${200 + i * 170}ms` }} />
          ))}
        </g>
      </g>
      {/* au départ : l'étiquette vide */}
      <g data-vue="depart" className="text-signal">
        <path d="M222 178 L262 156" stroke="currentColor" strokeWidth={2} />
        <rect x={262} y={130} width={74} height={34} className="fill-surface-base" stroke="currentColor" strokeWidth={2} />
        <text x={299} y={153} textAnchor="middle" fontSize={17} fontWeight={700} className="fill-current font-ui">âge : ?</text>
      </g>
      <g data-vue="couches" className="fill-current text-signal font-ui" fontSize={15} fontWeight={600}>
        <path d="M30 84 V262 M23 252 L30 263 L37 252" fill="none" stroke="currentColor" strokeWidth={2.4} />
        <text x={44} y={92}>après</text>
        <text x={44} y={222}>avant</text>
      </g>
      <g data-vue="pierres" className="text-signal">
        {PIERRES.map((d) => <path key={d} d={d} className="fill-signal-subtle" stroke="currentColor" strokeWidth={2.4} strokeLinejoin="round" />)}
      </g>
    </svg>
  );
}

export function EnigmeAccueil() {
  const retours = useRef<HTMLDivElement>(null);
  const montrer = () => {
    const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => retours.current?.scrollIntoView({ block: "nearest", behavior: doux ? "smooth" : "auto" }));
  };
  return (
    <section aria-labelledby="enigme-question" data-enigme="" className="-mx-gutter bp-expanded:mx-0">
      <div className="enigme">
        <div className="enigme-texte px-gutter pt-5 bp-expanded:px-0 bp-expanded:pt-0">
          <p id="enigme-recit" className="max-w-lead text-body-lg text-secondary">
            Un crâne sort d’une mine, à Jebel Irhoud, entre Safi et Marrakech. Aucune date dessus.
          </p>
          <h1 id="enigme-question" className="mt-2 min-w-0 font-display text-h1 font-bold text-primary bp-expanded:text-display">
            {fr("Comment savoir son âge ?")}
          </h1>
        </div>
        {CHOIX.map((c) => (
          <input key={c.id} type="radio" name="enigme" id={`enigme-${c.id}`} value={c.id} className="enigme-radio" onChange={montrer} />
        ))}
        <div className="enigme-choix grid gap-2 px-gutter pt-4 bp-expanded:px-0 bp-expanded:pt-6">
          {CHOIX.map((c) => (
            <label
              key={c.id}
              htmlFor={`enigme-${c.id}`}
              className="enigme-option flex min-h-[48px] cursor-pointer items-center gap-3 border border-soft bg-surface-raised px-4 py-2 text-body font-medium text-primary"
            >
              <span aria-hidden="true" className="enigme-rond h-4 w-4 shrink-0 rounded-full" />
              <span className="min-w-0">{c.texte}</span>
            </label>
          ))}
        </div>
        <div ref={retours} className="enigme-retours scroll-mb-6 px-gutter bp-expanded:px-0">
          <div aria-live="polite">
            {CHOIX.map((c) => (
              <p key={c.id} data-de={c.id} className="enigme-retour max-w-lead border-l-2 border-signal pl-4 pt-0 text-body text-primary mt-4">
                {fr(c.retour)}
              </p>
            ))}
          </div>
          <div className="enigme-suite pt-4">
            <Link href="/pilote/radioactivite" data-primary-action="" className="btn-primary w-full focus-ring bp-medium:w-auto">
              Trouver l’horloge <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="enigme-scene h-[232px] border-b border-subtle bg-surface-base bp-expanded:h-[30rem] bp-expanded:border">
          <Scene />
        </div>
      </div>
    </section>
  );
}
