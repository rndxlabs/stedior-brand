#!/usr/bin/env node
/* ============================================================
   Stedior — guidelines-generator

   Twee stappen:
   1. Vult de <!-- gen:… --> blokken in guidelines/brand-guidelines.md
      vanuit tokens/brand-tokens.json. Idempotent: opnieuw draaien
      geeft hetzelfde resultaat.
   2. Rendert dat document naar dist/brand-guidelines.pdf, met het
      versienummer en de generatiedatum in de voettekst.

   Waarom: het document en de tokens liepen uit elkaar. §6.4 schreef
   indigo-800 voor als knop-hover terwijl de kleurtabel én de JSON
   indigo-500 zeiden. Alles wat een machine kan weten — hex, RGB,
   contrast, type-scale, de knop-spec — wordt daarom afgeleid en niet
   met de hand overgetypt. Het waarom blijft handgeschreven.

   Geen dependencies. Voor de PDF wordt de lokale Chrome gebruikt via
   het DevTools-protocol (Node 22+ heeft een ingebouwde WebSocket).

     node scripts/build-guidelines.mjs          # markdown + PDF
     node scripts/build-guidelines.mjs --no-pdf # alleen markdown
   ============================================================ */

import { readFileSync, writeFileSync, unlinkSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const T = JSON.parse(readFileSync(resolve(ROOT, 'tokens/brand-tokens.json'), 'utf8'));
const MD_PAD = resolve(ROOT, 'guidelines/brand-guidelines.md');

const NL_MAANDEN = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const datumNL = (iso) => {
  const [j, m, d] = iso.split('-').map(Number);
  return `${d} ${NL_MAANDEN[m - 1]} ${j}`;
};

/* ── Kleur-hulpjes ─────────────────────────────────────────── */
const hexNaarRgb = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
};

/* WCAG 2.1 relatieve luminantie + contrastverhouding. */
const luminantie = (hex) => {
  const [r, g, b] = hexNaarRgb(hex).map(v => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminantie(a), luminantie(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const oordeel = (v) => v >= 7 ? 'AAA' : v >= 4.5 ? 'AA' : v >= 3 ? 'alleen groot/vet' : 'onvoldoende';

/* Token-pad ("indigo.700", "neutral.cream") → hex. */
const kleur = (pad) => {
  const [groep, sleutel] = pad.split('.');
  const hex = T.color[groep]?.[sleutel];
  if (!hex) throw new Error(`onbekend kleur-pad: ${pad}`);
  return hex;
};

/* Een swatch als data-URI, zodat de PDF geen externe requests doet. */
const swatch = (hex) =>
  `![](data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="14">` +
    `<rect width="26" height="14" rx="3" fill="${hex}" stroke="#D4D4D8"/></svg>`)})`;

/* ── De generatoren, per blok ──────────────────────────────── */
const schaalTabel = (groep) => {
  const gebruik = T.docs.usage[groep] ?? {};
  const onbeschreven = Object.keys(T.color[groep]).filter(k => !(k in gebruik));
  if (onbeschreven.length) {
    console.warn(`  ! geen usage-tekst voor ${groep}: ${onbeschreven.join(', ')} — vul aan in docs.usage`);
  }
  const rijen = Object.entries(T.color[groep]).map(([k, hex]) => {
    const naam = /^\d+$/.test(k) ? `${groep}-${k}` : k;
    return `| ${swatch(hex)} | \`${naam}\` | \`${hex}\` | ${gebruik[k] ?? '—'} |`;
  });
  return ['| | Token | Hex | Gebruik |', '|---|---|---|---|', ...rijen].join('\n');
};

const blokken = {
  kop: () => [
    '# Stedior Brand Guidelines',
    '',
    `Versie ${T.meta.version}, ${datumNL(T.meta.date)}. Levend document.`,
  ].join('\n'),

  'palet-primair': () => {
    const rijen = Object.entries(T.color.brand).map(([naam, hex]) => {
      const token = naam === 'indigo' ? 'indigo-700' : 'green-400';
      return `| ${swatch(hex)} | **Stedior ${naam === 'indigo' ? 'Indigo' : 'Groen'}** | \`${token}\` | \`${hex}\` | ${hexNaarRgb(hex).join(', ')} | ${T.docs.cmyk[naam]} |`;
    });
    return ['| | Kleur | Token | Hex | RGB | CMYK (indicatief) |', '|---|---|---|---|---|---|', ...rijen].join('\n');
  },

  'schaal-indigo':  () => schaalTabel('indigo'),
  'schaal-green':   () => schaalTabel('green'),
  'schaal-neutral': () => schaalTabel('neutral'),

  functioneel: () => {
    const bron = { success: 'green-600', info: 'indigo-500', warning: 'amber-500', error: 'red-600' };
    const rijen = Object.entries(T.color.functional).map(([rol, hex]) =>
      `| ${swatch(hex)} | ${rol[0].toUpperCase() + rol.slice(1)} | \`${bron[rol]}\` | \`${hex}\` | ${T.docs.usage.functional[rol]} |`);
    return ['| | Rol | Token | Hex | Gebruik |', '|---|---|---|---|---|', ...rijen].join('\n');
  },

  contrast: () => {
    const rijen = T.docs.contrast.map(c => {
      const fg = kleur(c.fg), bg = kleur(c.bg);
      const v = contrast(fg, bg);
      return `| ${c.label} | ${swatch(fg)} \`${fg}\` | ${swatch(bg)} \`${bg}\` | ${v.toFixed(2).replace('.', ',')}:1 | ${oordeel(v)} |`;
    });
    return ['| Combinatie | Voorgrond | Achtergrond | Verhouding | WCAG |', '|---|---|---|---|---|', ...rijen].join('\n');
  },

  fonts: () => {
    const rijen = T.fontFace.map(f =>
      `| ${f.family} | ${f.weight} | ${f.style === 'italic' ? 'italic' : 'normaal'} | \`fonts/${f.file}\` |`);
    return ['| Familie | Weight | Stijl | Bestand |', '|---|---|---|---|', ...rijen].join('\n');
  },

  'type-scale': () => {
    const rijen = Object.entries(T.typography.fontSize).map(([k, v]) =>
      `| \`text-${k}\` | ${v.px} | ${v.rem.toFixed(3).replace(/0+$/, '').replace(/\.$/, '.0')} |`);
    return ['| Token | Px | Rem |', '|---|---|---|', ...rijen].join('\n');
  },

  /* De primaire knop leest uit de rol `action`, niet uit `brand.primary`. Die
     twee waren dezelfde token; sinds v0.4 niet meer. Stond hier `brand.primary`
     blijven staan, dan zou het document een knopkleur documenteren die de code
     niet gebruikt — precies de drift die deze generator moet uitsluiten. */
  knoppen: () => {
    const s = T.color.semantic.light;
    const r = (rol, achter, tekst, hover) =>
      `| ${rol} | ${swatch(achter)} \`${achter}\` | ${swatch(tekst)} \`${tekst}\` | ${swatch(hover)} \`${hover}\` | ${contrast(tekst, achter).toFixed(2).replace('.', ',')}:1 |`;
    return [
      `Eén maat: hoogte \`${T.control.height}\`, padding-inline \`${T.control.paddingInline}\`, tekst \`${T.control.fontSize}\`, gewicht medium. Dat is de WCAG 2.5.5-ondergrens voor aanraakdoelen. Er zijn geen maatvarianten.`,
      '',
      '| Knop | Achtergrond | Tekst | Hover | Contrast |',
      '|---|---|---|---|---|',
      r('Primair (`.cta`)', s.action.bg, s.action.text, s.action.bgHover),
      r('Accent (`.cta--accent`), max 1 per pagina', s.brand.accent, s.text.onAccent, s.brand.accentHover),
      `| Secundair (\`.cta--ghost\`) | transparant | ${swatch(s.brand.primary)} \`${s.brand.primary}\` | outline → \`${s.brand.primary}\` | ${contrast(s.brand.primary, s.bg.page).toFixed(2).replace('.', ',')}:1 |`,
    ].join('\n');
  },

  historie: () => [
    '## 8. Versie-historie',
    '',
    ...T.meta.changelog.map(c => `- **${c.version}** (${c.date}): ${c.text}`),
  ].join('\n'),
};

/* ── Stap 1: blokken in de markdown vervangen ──────────────── */
let md = readFileSync(MD_PAD, 'utf8');
const gevonden = new Set();

md = md.replace(/<!-- gen:([a-z-]+) -->[\s\S]*?<!-- \/gen -->/g, (_, naam) => {
  if (!blokken[naam]) throw new Error(`onbekend gen-blok in de markdown: "${naam}"`);
  gevonden.add(naam);
  return `<!-- gen:${naam} -->\n${blokken[naam]()}\n<!-- /gen -->`;
});

const ongebruikt = Object.keys(blokken).filter(n => !gevonden.has(n));
if (ongebruikt.length) console.warn(`  ! generator kent blokken die de markdown niet gebruikt: ${ongebruikt.join(', ')}`);

writeFileSync(MD_PAD, md);
console.log(`guidelines/brand-guidelines.md   ${gevonden.size} blokken gegenereerd`);

if (process.argv.includes('--no-pdf')) process.exit(0);

/* ── Stap 2: markdown → HTML ───────────────────────────────── */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* Inline: code, afbeeldingen (de swatches), links, vet, cursief. */
const inline = (s) => esc(s)
  .replace(/`([^`]+)`/g, (_, c) => `<code>${c}</code>`)
  .replace(/!\[\]\(([^)]+)\)/g, (_, src) => `<img src="${src}" alt="">`)
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/(?<![*\w])\*([^*]+)\*(?!\w)/g, '<em>$1</em>');

function mdNaarHtml(bron) {
  const regels = bron.split('\n').filter(r => !r.startsWith('<!--'));
  const uit = [];
  let i = 0;
  while (i < regels.length) {
    const r = regels[i];

    if (!r.trim()) { i++; continue; }

    const kop = r.match(/^(#{1,6})\s+(.*)$/);
    if (kop) { uit.push(`<h${kop[1].length}>${inline(kop[2])}</h${kop[1].length}>`); i++; continue; }

    if (r.startsWith('|')) {
      const tabel = [];
      while (i < regels.length && regels[i].startsWith('|')) tabel.push(regels[i++]);
      const cellen = (rij) => rij.slice(1, -1).split('|').map(c => c.trim());
      const kopRij = cellen(tabel[0]);
      const lijf = tabel.slice(2).map(cellen);
      uit.push('<table><thead><tr>' + kopRij.map(c => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
        lijf.map(rij => '<tr>' + rij.map(c => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') +
        '</tbody></table>');
      continue;
    }

    if (r.startsWith('> ')) {
      const cite = [];
      while (i < regels.length && (regels[i].startsWith('>'))) cite.push(regels[i++].replace(/^>\s?/, ''));
      uit.push(`<blockquote>${mdNaarHtml(cite.join('\n'))}</blockquote>`);
      continue;
    }

    if (/^[-*]\s/.test(r)) {
      const items = [];
      while (i < regels.length && /^[-*]\s/.test(regels[i])) items.push(regels[i++].replace(/^[-*]\s/, ''));
      uit.push('<ul>' + items.map(it => `<li>${inline(it)}</li>`).join('') + '</ul>');
      continue;
    }

    const alinea = [];
    while (i < regels.length && regels[i].trim() && !/^[|>#]|^[-*]\s/.test(regels[i])) alinea.push(regels[i++]);
    uit.push(`<p>${inline(alinea.join(' '))}</p>`);
  }
  return uit.join('\n');
}

const html = `<!doctype html>
<html lang="nl"><head><meta charset="utf-8"><title>Stedior Brand Guidelines</title>
<style>
  @font-face { font-family:'IBM Plex Sans'; font-weight:400; src:url('../fonts/ibm-plex-sans-400.woff2') format('woff2'); }
  @font-face { font-family:'IBM Plex Sans'; font-weight:500; src:url('../fonts/ibm-plex-sans-500.woff2') format('woff2'); }
  @font-face { font-family:'IBM Plex Sans'; font-weight:600; src:url('../fonts/ibm-plex-sans-600.woff2') format('woff2'); }
  @font-face { font-family:'Kode Mono';     font-weight:400; src:url('../fonts/kode-mono-400.woff2') format('woff2'); }

  @page { size: A4; margin: 20mm 18mm 18mm; }

  body { font-family:'IBM Plex Sans', system-ui, sans-serif; font-size:9.6pt; line-height:1.55;
         color:${T.color.neutral['700']}; margin:0; }
  h1 { font-size:26pt; font-weight:600; line-height:1.1; letter-spacing:-0.02em;
       color:${T.color.indigo['700']}; margin:0 0 4mm; }
  h1 + p { font-family:'Kode Mono', monospace; font-size:8pt; letter-spacing:0.08em;
           text-transform:uppercase; color:${T.color.neutral['500']}; }
  h2 { font-size:15pt; font-weight:600; letter-spacing:-0.015em; color:${T.color.indigo['700']};
       margin:9mm 0 3mm; padding-top:3mm; border-top:1px solid ${T.color.neutral['200']};
       break-after:avoid; }
  h3 { font-size:11pt; font-weight:600; color:${T.color.indigo['700']}; margin:6mm 0 2mm; break-after:avoid; }
  p, ul { margin:0 0 3mm; }
  ul { padding-left:5mm; }
  li { margin-bottom:1mm; }
  a { color:${T.color.indigo['700']}; }
  code { font-family:'Kode Mono', monospace; font-size:0.86em; background:${T.color.indigo['50']};
         color:${T.color.indigo['700']}; padding:0.5mm 1.2mm; border-radius:1mm; white-space:nowrap; }
  strong { font-weight:600; color:${T.color.neutral['900']}; }

  blockquote { margin:0 0 5mm; padding:3mm 4mm; background:${T.color.neutral['50']};
               border-left:2px solid ${T.color.brand.green}; border-radius:0 2mm 2mm 0; }
  blockquote p { font-size:9pt; color:${T.color.neutral['600']}; }
  blockquote p:last-child { margin-bottom:0; }

  table { width:100%; border-collapse:collapse; margin:0 0 5mm; font-size:8.6pt; break-inside:avoid; }
  th { text-align:left; font-family:'Kode Mono', monospace; font-size:7.2pt; font-weight:400;
       letter-spacing:0.07em; text-transform:uppercase; color:${T.color.indigo['700']};
       background:${T.color.indigo['50']}; padding:1.8mm 2mm; border-bottom:1px solid ${T.color.neutral['300']}; }
  td { padding:1.6mm 2mm; border-bottom:1px solid ${T.color.neutral['200']}; vertical-align:middle; }
  td img { display:block; }
</style></head><body>
${mdNaarHtml(md)}
</body></html>`;

const tmpHtml = resolve(ROOT, 'dist/.guidelines.tmp.html');
mkdirSync(resolve(ROOT, 'dist'), { recursive: true });
writeFileSync(tmpHtml, html);

/* ── Stap 3: HTML → PDF via Chrome DevTools-protocol ───────── */
const CHROME = process.env.CHROME_PAD || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const POORT = 9333;

const chrome = spawn(CHROME, [
  '--headless', '--disable-gpu', `--remote-debugging-port=${POORT}`,
  '--user-data-dir=/tmp/stedior-guidelines-chrome', 'about:blank',
], { stdio: 'ignore' });

const pauze = ms => new Promise(r => setTimeout(r, ms));

let tab;
for (let poging = 0; poging < 40; poging++) {
  await pauze(250);
  try {
    tab = await (await fetch(`http://localhost:${POORT}/json/new?${pathToFileURL(tmpHtml)}`, { method: 'PUT' })).json();
    break;
  } catch { /* Chrome is nog niet op */ }
}
if (!tab) { chrome.kill(); throw new Error('Chrome kwam niet op. Zet CHROME_PAD als Chrome elders staat.'); }

const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0;
const wachtend = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && wachtend.has(m.id)) { wachtend.get(m.id)(m.result); wachtend.delete(m.id); }
});
const stuur = (method, params = {}) => new Promise(res => {
  const n = ++id; wachtend.set(n, res);
  ws.send(JSON.stringify({ id: n, method, params }));
});

await stuur('Page.enable');
await pauze(1200);   // fonts laden

const voet = `
  <div style="width:100%; margin:0 12mm; font-family:'Helvetica Neue',sans-serif; font-size:6.5pt;
              color:#71717A; display:flex; justify-content:space-between; border-top:0.5px solid #E4E4E7;
              padding-top:2mm;">
    <span>Stedior Brand Guidelines &middot; versie ${T.meta.version} &middot; gegenereerd ${datumNL(T.meta.date)}</span>
    <span>Gegenereerd artefact — bron: stedior-brand &middot; <span class="pageNumber"></span>/<span class="totalPages"></span></span>
  </div>`;

const { data } = await stuur('Page.printToPDF', {
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: '<div></div>',
  footerTemplate: voet,
  marginTop: 0.79, marginBottom: 0.71, marginLeft: 0.71, marginRight: 0.71,
});

/* Chrome stempelt de bouwtijd in /CreationDate en /ModDate. Daardoor zou het
   PDF bij elke build andere bytes krijgen zonder dat de inhoud verandert, en
   dat vervuilt de git-historie met binaire ruis. We pinnen beide op de datum
   van de tokens: even lang, dus de xref-offsets blijven kloppen, en het PDF is
   byte-stabiel zolang het document niet wijzigt. */
let pdf = Buffer.from(data, 'base64');
const stempel = `D:${T.meta.date.replace(/-/g, '')}000000+00'00'`;
pdf = Buffer.from(
  pdf.toString('latin1').replace(/D:\d{14}\+00'00'/g, stempel),
  'latin1',
);

const pdfPad = resolve(ROOT, 'dist/brand-guidelines.pdf');
writeFileSync(pdfPad, pdf);

ws.close();
await fetch(`http://localhost:${POORT}/json/close/${tab.id}`).catch(() => {});
chrome.kill();
unlinkSync(tmpHtml);

const kb = Math.round(pdf.length / 1024);
console.log(`dist/brand-guidelines.pdf        v${T.meta.version}, ${kb} kB`);
