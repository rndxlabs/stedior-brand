#!/usr/bin/env node
/* ============================================================
   Stedior — token-generator
   Leest tokens/brand-tokens.json (de bron) en schrijft de
   artefacten in dist/. Geen dependencies, geen build-toolchain:
   `node scripts/build-tokens.mjs` of `npm run build`.

   Wie hier een token toevoegt, doet dat in de JSON — nooit in
   de gegenereerde CSS.
   ============================================================ */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const T = JSON.parse(readFileSync(resolve(ROOT, 'tokens/brand-tokens.json'), 'utf8'));

const banner = (titel) => `/* ============================================================
   ${titel} — v${T.meta.version}, ${T.meta.date}

   GEGENEREERD BESTAND. NIET MET DE HAND BEWERKEN.
   Bron: tokens/brand-tokens.json  →  npm run build
   ============================================================ */
`;

/* ── kebab-case: "linkHover" → "link-hover", "2xl" blijft "2xl" ── */
const kebab = (s) => String(s).replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

const lines = [];
const push = (s = '') => lines.push(s);
const decl = (naam, waarde) => push(`  --${naam}: ${waarde};`);
const kop = (tekst) => push(`\n  /* --- ${tekst} --- */`);

/* ── 1. @font-face, relatief aan dit CSS-bestand ────────────────
   ../fonts/ is relatief aan dist/, dus de mount-locatie in de
   consumerende site maakt niet uit: submodule, symlink of kopie. */
const fontFaces = T.fontFace.map(f => `@font-face {
  font-family: '${f.family}';
  font-style: ${f.style};
  font-weight: ${f.weight};
  font-display: swap;
  src: url('../fonts/${f.file}') format('woff2');
}`).join('\n');

/* ── 2. :root — alle tokens ─────────────────────────────────── */
push(':root {');

kop('Brand-kern');
for (const [k, v] of Object.entries(T.color.brand)) decl(`color-brand-${k}`, v);

for (const schaal of ['indigo', 'green']) {
  kop(`${schaal}-schaal`);
  for (const [k, v] of Object.entries(T.color[schaal])) decl(`color-${schaal}-${k}`, v);
}

kop('Neutralen (zinc-gebaseerd)');
for (const [k, v] of Object.entries(T.color.neutral)) {
  // white / black / cream houden hun korte naam, cijfers krijgen het neutral-prefix
  const naam = /^\d+$/.test(k) ? `color-neutral-${k}` : `color-${k}`;
  decl(naam, v);
}

kop('Functioneel');
for (const [k, v] of Object.entries(T.color.functional)) decl(`color-${k}`, v);

kop('Status-tinten (alert-vlakken, badges) — bron: portal-tokens.json v1.0');
for (const [k, v] of Object.entries(T.color.status)) {
  // "amber50" → "amber-50", "errorInk" → "error-ink"
  decl(`color-${kebab(k).replace(/([a-z])(\d)/g, '$1-$2')}`, v);
}

kop('Semantische rollen (light-theme default)');
for (const [groep, rollen] of Object.entries(T.color.semantic.light)) {
  for (const [rol, v] of Object.entries(rollen)) {
    const naam = groep === 'brand' && rol === 'primary' ? 'color-brand-primary' : `color-${groep}-${kebab(rol)}`;
    decl(naam, v);
  }
}

kop('Typografie: font-families');
for (const [k, v] of Object.entries(T.typography.fontFamily)) decl(`font-family-${k}`, v);

kop('Typografie: weights');
for (const [k, v] of Object.entries(T.typography.fontWeight)) decl(`font-weight-${k}`, v);

kop('Typografie: type-scale (modular 1.25, basis 16px)');
for (const [k, v] of Object.entries(T.typography.fontSize)) {
  push(`  --font-size-${k}: ${v.rem}rem; /* ${v.px}px */`);
}

kop('Typografie: line-heights');
for (const [k, v] of Object.entries(T.typography.lineHeight)) decl(`line-height-${k}`, v);

kop('Typografie: tracking');
for (const [k, v] of Object.entries(T.typography.tracking)) decl(`tracking-${k}`, v);

kop('Spacing-schaal (4-pt grid)');
for (const [k, v] of Object.entries(T.spacing)) decl(`space-${k}`, v);

kop('Border-radii');
for (const [k, v] of Object.entries(T.radius)) decl(`radius-${k}`, v);

kop('Shadows (sober, low-elevation)');
for (const [k, v] of Object.entries(T.shadow)) decl(`shadow-${k}`, v);

/* rgb-tripletten: voor rgba()-varianten (overlays, tekst-op-donker met alpha).
   Zonder deze tokens sluipen er rauwe rgba(27,20,100,.06)-literals in de
   site-CSS, en dat is precies de drift die we hier uitbannen. */
kop('RGB-tripletten voor rgba()-varianten');
const hexNaarRgb = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).join(', ');
};
for (const pad of T.rgbTriplets) {
  const [groep, sleutel] = pad.split('.');
  const hex = T.color[groep][sleutel];
  if (!hex) throw new Error(`rgbTriplets: onbekend pad "${pad}"`);
  const naam = groep === 'brand' ? `color-brand-${sleutel}` : /^\d+$/.test(sleutel) ? `color-${groep}-${sleutel}` : `color-${sleutel}`;
  decl(`${naam}-rgb`, hexNaarRgb(hex));
}

/* Knop- en veldmaat. Eén maat, in de tokens, want de vorige ronde had
   dezelfde knop in vier maten op één pagina staan: twee maat-modifiers plus
   een losse pagina-padding. Wie hier een maat nodig heeft die hier niet
   staat, heeft geen nieuwe knop nodig maar een gesprek. */
kop('Controls: knop- en veldmaat (WCAG 2.5.5: aanraakdoel ≥ 44px)');
for (const [k, v] of Object.entries(T.control)) decl(`control-${kebab(k)}`, v);

kop('Layout: max-breedtes');
for (const [k, v] of Object.entries(T.layout.maxWidth)) decl(`layout-max-width-${k}`, v);

kop('Layout: gedeelde schil — website en portal lijnen hierop uit');
decl('container-max', T.layout.container.max);
decl('container-narrow', T.layout.container.narrow);
decl('container-gutter', T.layout.container.gutter);
decl('header-height', T.layout.headerHeight);

push('}');

/* ── 3. .surface-dark — flipt de semantische rollen ──────────── */
push(`
/* ============================================================
   Donker oppervlak. Zet deze class op een container om de
   semantische rollen te flippen; de tokens zelf veranderen niet.
   ============================================================ */

.surface-dark {`);
for (const [groep, rollen] of Object.entries(T.color.semantic.dark)) {
  for (const [rol, v] of Object.entries(rollen)) {
    const naam = groep === 'brand' && rol === 'primary' ? 'color-brand-primary' : `color-${groep}-${kebab(rol)}`;
    decl(naam, v);
  }
}
push('}');

const tokensCss = banner('Stedior Brand Tokens') + '\n' + fontFaces + '\n\n' + lines.join('\n') + '\n';

/* ── 4. brand-base.css — element-defaults, optioneel ─────────── */
const baseCss = banner('Stedior Brand — basis-typografie (optioneel)') + `
/* Element-defaults uit brand-guidelines.md §3. Bewust NIET
   geïmporteerd door stedior.nl of de portal: die zetten hun eigen
   basis-typografie (website editorial 17px, portal dense 15px).
   Beschikbaar voor nieuwe uitingen die op nul beginnen. */

body {
  font-family: var(--font-family-sans);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-regular);
  line-height: var(--line-height-body);
  color: var(--color-text-body);
  background-color: var(--color-bg-page);
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-family-sans);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-heading);
  letter-spacing: var(--tracking-snug);
  color: var(--color-text-primary);
}

h1 { font-size: var(--font-size-4xl); }
h2 { font-size: var(--font-size-3xl); }
h3 { font-size: var(--font-size-2xl); }
h4 { font-size: var(--font-size-xl); font-weight: var(--font-weight-medium); }
h5 { font-size: var(--font-size-lg); font-weight: var(--font-weight-medium); }
h6 { font-size: var(--font-size-base); font-weight: var(--font-weight-medium); }

code, kbd, samp, pre, .mono { font-family: var(--font-family-mono); }

a { color: var(--color-text-link); text-decoration-thickness: 1px; text-underline-offset: 2px; }
a:hover { color: var(--color-text-link-hover); }
`;

mkdirSync(resolve(ROOT, 'dist'), { recursive: true });
writeFileSync(resolve(ROOT, 'dist/brand-tokens.css'), tokensCss);
writeFileSync(resolve(ROOT, 'dist/brand-base.css'), baseCss);

const n = (tokensCss.match(/^\s+--/gm) || []).length;
console.log(`dist/brand-tokens.css   ${n} tokens, ${T.fontFace.length} @font-face`);
console.log(`dist/brand-base.css     element-defaults`);
