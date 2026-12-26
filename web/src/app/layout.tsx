import { SITE_OUVERT, SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import localFont from "next/font/local";
// Geist vient du paquet officiel Vercel (fontes auto-hébergées via
// next/font/local en interne) : le manifeste next/font/google de Next 14.2
// prédate Geist — « Unknown font », constaté au build, risque n°1 du plan.
// R4 (continuité) : la View Transitions API via next-view-transitions — la
// seconde dépendance budgétée du plan Studio. Navigation déclenchée par
// l'élève uniquement (un clic), jamais d'autoplay ; Firefox ignore l'API et
// retombe sur la bascule nette d'avant — dégradation propre. Les durées et
// courbes vivent dans globals.css et lisent les tokens motion.
import { ViewTransitions } from "next-view-transitions";
import { AuthProvider } from "@/lib/auth/provider";
import { HydrationNotice } from "@/components/ui/HydrationNotice";
import { HorsLigne } from "@/components/ui/HorsLigne";
import { SignalVivant } from "@/components/ui/SignalVivant";
import { GardePreferences } from "@/components/ui/GardePreferences";
import { BandeauHydratation, FiletHydratation } from "@/components/ui/VeilleHydratation";
import { RetourApresAncre } from "@/components/ui/RetourApresAncre";
import "./globals.css";

// ── Fonts (editorial pairing — ADR 0023) ──────────────────────────────────────
// Reading SERIF for lesson prose + headings (warmth, scholarship — a fine
// textbook); IBM Plex SANS for UI chrome, labels, controls, and figure/math
// labels (unambiguous 1/l/I/0 for a maths product). Math stays live KaTeX.
//
// Source Serif 4: a screen-optimized transitional text serif with full French
// diacritic + guillemet coverage and a true weight range; warm-but-crisp, holds
// at 17px body. Italic for <em> in prose. Preloaded — prose is above the fold.
// `latin` seulement (HANDOFF §11.35) : le sous-ensemble latin-ext (41 ko +
// 43 ko en italique) était PRÉCHARGÉ sur chaque page, y compris l'accueil
// qui n'en emploie aucun caractère ; « œ », le seul caractère « étendu » du
// corpus (102 fois en serif), est couvert par le sous-ensemble latin. Mesuré
// sur les 117 pages : reste « ˊ » U+02CA, neuf fois sur deux leçons SVT —
// dans le MathML masqué de KaTeX (un accent), jamais dessiné par la serif.
// GRILLE (refonte 2026-10) : Archivo, une grotesque variable dont l'axe de
// LARGEUR (wdth 62–125) porte la hiérarchie — chiffres géants en 62 %, titres
// en 75 %, corps en 100 %. Elle devient --font-ui (tokens.ts). Pas de grec
// dans Archivo : ω, θ, φ… tombent sur la fonte de repli système, et les
// formules restent en KaTeX.
//
// UNE SEULE POLICE EST PRÉCHARGÉE : Archivo latin, 88 ko (2026-12-23). Les cinq autres fichiers l'étaient aussi :
// 414 ko sur chaque page, la moitié de son poids, pour un élève en 3G. Mesuré glyphe par glyphe : le latin étendu
// d'Archivo et Geist Sans ne dessinaient rien, la serif ne sert qu'aux lettres de maths en italique, la mono qu'à
// quelques nombres. `preload: false` les laisse déclarées : le navigateur les prend quand un caractère les demande.
//
// LES FICHIERS SONT DANS LE DÉPÔT (src/app/polices, licences comprises), et non demandés à Google à chaque build : le
// 23 décembre, une réponse passagère de Google Fonts a fait échouer un build sans rien dire du site. Mêmes fichiers,
// mêmes plages de caractères. Les blocs « Ext » et « Grec » passent AVANT le latin dans la pile (tokens) : ils ne
// répondent que pour leurs caractères, alors que le latin finit par un repli Arial qui répondrait à leur place.
const archivo = localFont({
  src: "./polices/archivo-latin.woff2",
  variable: "--font-archivo-latin",
  weight: "100 900",
  declarations: [
    { prop: "font-stretch", value: "62% 125%" },
    { prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" },
  ],
  display: "swap",
  preload: true,
});

const archivoExt = localFont({
  src: "./polices/archivo-latin-ext.woff2",
  variable: "--font-archivo-ext",
  weight: "100 900",
  declarations: [
    { prop: "font-stretch", value: "62% 125%" },
    { prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" },
  ],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const serifLatin = localFont({
  src: [
    { path: "./polices/source-serif-4-latin.woff2", weight: "400 700", style: "normal" },
    { path: "./polices/source-serif-4-latin-italique.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-serif-latin",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

const serifExt = localFont({
  src: [
    { path: "./polices/source-serif-4-latin-ext.woff2", weight: "400 700", style: "normal" },
    { path: "./polices/source-serif-4-latin-ext-italique.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-serif-ext",
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const serifGrec = localFont({
  src: [
    { path: "./polices/source-serif-4-greek.woff2", weight: "400 700", style: "normal" },
    { path: "./polices/source-serif-4-greek-italique.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-serif-grec",
  declarations: [{ prop: "unicode-range", value: "U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF" }],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

// Studio (ADR 0030 D2) : UNE grotesque pour tout le chrome, les titres et
// l'atelier — Geist, fonte variable (coupe display obtenue par graisse +
// tracking négatif du typeScale, pas par une seconde famille). Sa mono
// assortie porte tout nombre qui change (tabular-nums). Le sérif ci-dessus
// ne survit que dans le CORPS des leçons — la lecture longue, là où il
// gagne sa place.
//
// Geist Sans est déclarée ICI, sur le fichier même du paquet (c'est ce que
// fait `geist/font/sans`, à une ligne près), pour UNE raison : la table cmap
// de Geist 1.7.2 rattache U+03C9 « ω » au glyphe de U+03A9 « Ω » (uni03A9).
// Toute vitesse angulaire écrite en texte dans l'interface s'affichait donc
// en OHM (2026-09-24, capture du manège ; `scripts/glyphes-confondus.mjs`).
// La plage unicode exclut ce seul point de code : « ω » retombe sur la police
// de repli, comme θ, φ, α… que Geist n'a pas. À retirer quand une version de
// Geist dessinera ω : l'essai rouge de la porte charge le fichier BRUT, sans
// cette plage — le jour où il n'y entend plus ω = Ω, il le dira.
const GeistSans = localFont({
  src: "../../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  declarations: [{ prop: "unicode-range", value: "U+0000-03C8, U+03CA-10FFFF" }],
  preload: false,
});

// Geist Mono, comme `geist/font/mono` (mêmes replis), sans le préchargement que le paquet impose.
const GeistMono = localFont({
  src: "../../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Roboto Mono", "Menlo", "Monaco", "Liberation Mono", "DejaVu Sans Mono", "Courier New", "monospace"],
  weight: "100 900",
  preload: false,
});


// ── Metadata (head pack: July-2026 external-audit F5) ─────────────────────────
// Icons come from the app-router convention files (src/app/icon.svg +
// apple-icon.png). metadataBase = the deployed preview domain — swap when a
// production domain is decided (owner call). robots stays noindex: private
// during build; the og/canonical set is in place for when indexing opens.
const SITE_DESCRIPTION =
  "Cours, schémas interactifs, exercices corrigés et annales du baccalauréat scientifique marocain, alignés sur le cadre de référence national.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BAC — préparation · sciences",
    template: "%s · BAC",
  },
  description: SITE_DESCRIPTION,
  robots: { index: SITE_OUVERT, follow: SITE_OUVERT }, // fermé tant que le propriétaire n’a pas ouvert (lib/site.ts)
  // Pas de canonical ici : hérité, il désignait l’accueil depuis chaque page qui n’en
  // déclarait pas. Chaque page donne le sien.
  openGraph: {
    type: "website",
    siteName: "BAC · sciences",
    title: "BAC — préparation · sciences",
    description: SITE_DESCRIPTION,
    locale: "fr_MA",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "BAC · sciences : préparation au baccalauréat scientifique marocain." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BAC — préparation · sciences",
    description: SITE_DESCRIPTION,
    images: ["/og.png"],
  },
};

// Site-level JSON-LD (per-notion LearningResource lives on the notion page).
const SITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "BAC · sciences",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "fr",
};

// No-flash theme boot (bible §2 + July-2026 audit F4): parser-blocking, first
// child of <body>, so the .dark class is set before any content paints.
// Explicit stored choice wins; otherwise the OS preference. Kept as a plain
// string — it must run before React exists.
// Thème ET taille de texte, avant la première peinture. La taille rejoint
// le thème ici (audit 2026-08-15) : appliquée après hydratation, elle
// faisait sauter toute la page d'un cran une fois le JS chargé — sur le
// réglage même dont dépendent les élèves qui voient mal.
// La veille d'hydratation, premier temps (reseau-malade.md (supprimé le 2026-10-22),
// HANDOFF §11.29) : un morceau de JavaScript PERDU fait tirer `error` sur son
// <script> — capté ici, en tête. Un morceau perdu avant l'hydratation, c'est
// une page morte à coup sûr : on le dit tout de suite, sans attendre un
// compte à rebours. Après l'hydratation (`__bacVivant`), les composants
// gèrent leurs propres chargements différés — on ne dit plus rien ici.
//
// DEUX DÉTECTEURS, parce que Next.js place ses <script async> AVANT ce
// script dans <head> : un échec INSTANTANÉ (filtre, proxy, blocage) tire
// `error` avant que l'écouteur existe — mesuré sous blocage CDP, l'événement
// à 0,48 s passait sous l'écouteur et le bandeau attendait le filet à 30 s.
// D'où `__bacPerduVerif` : Resource Timing garde une entrée à 0 octet et sans
// statut pour chaque <script src> qui a échoué (un morceau en cache a une
// taille décodée, un morceau en vol n'a pas d'entrée). Appelée en tête du
// body (BandeauHydratation) et à la fin (FiletHydratation).
//
// ET POURQUOI L'ÉCOUTEUR ARRIVE TARD : un script en ligne placé après une
// feuille de style attend qu'elle soit chargée. Next.js met ses deux feuilles
// avant ce script ; sur 3G lente, en concurrence avec ~350 ko de morceaux,
// elles arrivent entre 2 et 8 s. Le repère `veille-posee` (performance.mark)
// rend cet instant lisible par l'instrument `veille-hydratation`.
const VEILLE_BOOT = `(function(){function r(){window.__bacPerdu=true;document.documentElement.classList.add("hydratation-perdue");var b=document.getElementById("hydratation-perdue");if(b)b.hidden=false;}window.__bacPerduVerif=function(){if(window.__bacVivant)return false;if(window.__bacPerdu)return true;try{var ss=document.scripts;for(var i=0;i<ss.length;i++){var u=ss[i].src;if(!u||u.indexOf("/_next/")<0)continue;var es=performance.getEntriesByName(u);for(var j=0;j<es.length;j++){var e=es[j];if(e.decodedBodySize===0&&e.encodedBodySize===0&&!e.responseStatus){r();return true;}}}}catch(x){}return false;};addEventListener("error",function(e){var t=e.target;if(window.__bacVivant||!t||t.tagName!=="SCRIPT"||!t.src||t.src.indexOf("/_next/")<0)return;r();},true);try{performance.mark("veille-posee");}catch(x){}})();`;

// LA TABLE EST UN OBJET, DONC ELLE HÉRITE (2026-09-21, §11.169). `m[s]` sur un
// littéral d'objet trouve aussi les clés d'`Object.prototype` : avec
// `bac-textsize = "toString"`, `m[s]` vaut une FONCTION — vraie —, et
// `--font-scale` reçoit « function toString() { [native code] } ». Mesuré sur
// cinq clés (`toString`, `constructor`, `__proto__`, `valueOf`,
// `hasOwnProperty`). CONSÉQUENCE VISIBLE AUJOURD'HUI : aucune — la valeur est
// invalide, CSS la jette, et la page rend au pixel près comme sans préférence
// (42 890 éléments, distribution des tailles identique, 0 erreur de script).
// C'est donc un défaut LATENT, corrigé parce qu'il est faux, pas parce qu'il
// casse : le jour où une règle CSS lirait `--font-scale` sans repli, du texte
// venu du stockage local choisirait une taille de police.
const THEME_BOOT = `(function(){try{var t=localStorage.getItem("bac-theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");var s=localStorage.getItem("bac-textsize");var m={small:"0.9375",base:"1",large:"1.125"};if(s&&Object.prototype.hasOwnProperty.call(m,s))document.documentElement.style.setProperty("--font-scale",m[s]);}catch(e){}})();`;

// La filière choisie, avant la première peinture : `chapitres.css` cache d'emblée ce qu'elle n'étudie pas, au lieu de
// l'afficher puis de le retirer. `useFiliere` tient ensuite l'attribut à jour.
const FILIERE_BOOT = `(function(){try{var f=localStorage.getItem("bac-filiere");if(/^(sm-a|sm-b|pc|svt)$/.test(f))document.documentElement.setAttribute("data-filiere",f);}catch(e){}})();`;

// ── Root layout ───────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ViewTransitions>
    <html
      lang="fr"
      // The "dark" class is set pre-paint by THEME_BOOT (first child of
      // <body>) and toggled by ThemeToggle; the server always renders
      // without it, so suppressHydrationWarning covers the class mismatch.
      suppressHydrationWarning
      className={`${archivo.variable} ${archivoExt.variable} ${serifLatin.variable} ${serifExt.variable} ${serifGrec.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: VEILLE_BOOT }} />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <script dangerouslySetInnerHTML={{ __html: FILIERE_BOOT }} />
        {/* Réaffirme thème + taille de texte après un rendu client de
            secours, qui réapplique les attributs de <html> et efface les
            deux (GardePreferences.tsx, HANDOFF §11.149). */}
        <GardePreferences />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSONLD) }}
        />
        {/* La veille d'hydratation : le bandeau en TÊTE du body, pour exister
            dès les premiers kilo-octets (VeilleHydratation.tsx). */}
        <BandeauHydratation />
        {/*
          AuthProvider (web/src/lib/auth/provider.tsx) — the ONLY auth wiring
          at the root. A minimal client boundary: it holds mode + user state.
          In "off"/"mock" it never imports @supabase/* or touches the
          network; in "live" it reaches Supabase ONLY via a dynamic import()
          inside the provider's own live-only code paths — see AUTH-SPEC §5 /
          ledger 14.14. This server component (RootLayout) can render a
          client provider directly; the boundary starts exactly there.
        */}
        <AuthProvider>{children}</AuthProvider>
        {/* « La page se prépare… » tant que React n'a pas pris la main — HANDOFF §11.28. */}
        <HydrationNotice />
        <SignalVivant />
        {/* Garde les pages ouvertes pour les rouvrir sans réseau (ADR 0056). */}
        <HorsLigne />
        <RetourApresAncre />
        <FiletHydratation />
      </body>
    </html>
    </ViewTransitions>
  );
}
