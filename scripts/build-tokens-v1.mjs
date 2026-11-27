#!/usr/bin/env node
/* ============================================================
   Stedior het blauwe uur: token-generator voor huisstijl v1.
   Leest tokens/v1/brand-tokens.json (de bron) en schrijft
   dist/v1/brand-tokens.css. Geen dependencies:
   `node scripts/build-tokens-v1.mjs` of `npm run build`.

   Staat naast scripts/build-tokens.mjs (v0.4) en raakt diens
   bron en uitvoer niet. Wie een token toevoegt of wijzigt, doet
   dat in de JSON, nooit in de gegenereerde CSS.

   Uitvoer:
   - per lettertype een @font-face met gewichtsbereik en
     unicode-range, relatief aan dit CSS-bestand (../../fonts/v1/);
   - in :root elke token als --<name>, en elke familie uit
     type.families als --font-<sleutel>;
   - per tekststijl een klasse .<name> met familie, grootte,
     regelhoogte, gewicht en (als die er is) spatiëring.
   ============================================================ */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BRON = 'tokens/v1/brand-tokens.json';
const DOEL = 'dist/v1/brand-tokens.css';
const T = JSON.parse(readFileSync(resolve(ROOT, BRON), 'utf8'));

const banner = `/* ============================================================
   ${T.meta.name}: tokens, v${T.meta.version}, ${T.meta.date}

   GEGENEREERD BESTAND. NIET MET DE HAND BEWERKEN.
   Bron: ${BRON}  →  npm run build
   ============================================================ */
`;

/* ── 1. @font-face ──────────────────────────────────────────────
   De JSON noemt het bestand als fonts/<naam>.woff2. In de repo staan
   de lettertypes van v1 in fonts/v1/, en dit CSS-bestand staat in
   dist/v1/: dus ../../fonts/v1/<naam>. Zo maakt de plek waar de repo
   gemount is niet uit (submodule, symlink of kopie). */
const fontFaces = T.type.fonts.map((f) => `@font-face {
  font-family: "${f.family}";
  font-style: ${f.style};
  font-weight: ${f.weight};
  font-display: swap;
  src: url("../../fonts/v1/${basename(f.file)}") format("woff2");
  unicode-range: ${f.unicodeRange};
}`).join('\n');

/* ── 2. :root ─────────────────────────────────────────────────── */
const FAMILIES = [
  ['kleur', T.color.tokens],
  ['ruimte', T.spacing.tokens],
  ['hoeken', T.radius.tokens],
  ['vloeiend', T.vloeiend.tokens],
  ['maten', T.maten.tokens],
];

const root = [':root {'];
const namen = new Set();
for (const [kop, tokens] of FAMILIES) {
  root.push(`  /* ${kop} */`);
  for (const t of tokens) {
    if (namen.has(t.name)) throw new Error(`token dubbel: ${t.name}`);
    namen.add(t.name);
    root.push(`  --${t.name}: ${t.value};`);
  }
}
root.push('  /* letter */');
for (const [sleutel, waarde] of Object.entries(T.type.families)) root.push(`  --font-${sleutel}: ${waarde};`);
root.push('}');

/* ── 3. Tekststijlen ──────────────────────────────────────────── */
const stijlen = [];
for (const groep of T.type.groups) {
  if (!T.type.families[groep.family]) throw new Error(`groep ${groep.name}: onbekende familie ${groep.family}`);
  stijlen.push(`/* tekststijlen: ${groep.name} */`);
  for (const s of groep.styles) {
    const d = [
      `font-family: var(--font-${groep.family})`,
      `font-size: ${s.fontSize}`,
      `line-height: ${s.lineHeight}`,
      `font-weight: ${s.fontWeight}`,
    ];
    if (s.letterSpacing !== undefined) d.push(`letter-spacing: ${s.letterSpacing}`);
    stijlen.push(`.${s.name} { ${d.join('; ')}; }`);
  }
}

const css = `${banner}\n${fontFaces}\n\n${root.join('\n')}\n\n${stijlen.join('\n')}\n`;

mkdirSync(resolve(ROOT, dirname(DOEL)), { recursive: true });
writeFileSync(resolve(ROOT, DOEL), css);

const nStijlen = T.type.groups.reduce((n, g) => n + g.styles.length, 0);
console.log(`${DOEL}  ${namen.size} tokens, ${Object.keys(T.type.families).length} families, ${nStijlen} tekststijlen, ${T.type.fonts.length} @font-face`);
