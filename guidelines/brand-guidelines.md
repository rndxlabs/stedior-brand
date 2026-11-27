<!-- gen:kop -->
# Stedior Brand Guidelines

Versie 0.4, 11 juli 2026. Levend document.
<!-- /gen -->

Doel: één plek waar de visuele identiteit van Stedior is vastgelegd, zodat presentaties, offertes, rapporten, website en social-uitingen op elkaar lijken zonder dat we elke keer opnieuw kleuren of fonts hoeven kiezen.

> **Over dit document.** De tabellen hieronder worden gegenereerd uit `tokens/brand-tokens.json`, de bron van waarheid. Wat een machine kan weten — hex-waarden, RGB, contrastverhoudingen, de type-scale, de knop-specificatie — wordt afgeleid; het waarom is handgeschreven. Een kleur toevoegen doe je dus in de JSON, niet in deze tekst. Draai daarna `npm run guidelines`.
>
> Lees je dit als PDF, dan kijk je naar een export. De bron staat in de repo `stedior-brand`.

## 1. Brand-essentie

Stedior is een advies- en ingenieursbureau. De identiteit reflecteert dat: technisch, precies, modern, institutioneel. Geen marketingretoriek, geen visuele drukte. Witruimte, geometrie en één scherpe accent-kleur doen het werk.

Het wordmark is een custom letterzetting waarin de "e" is vervangen door een 2-glyph (elevation), en de "i" een groene stip draagt (on-indicator, dag/nacht). Lees `brand-philosophy.jpg` voor de volledige conceptuele opbouw.

## 2. Kleuren

### 2.1 Primaire palet

**Stedior Indigo** — primaire kleur. Wordmark, vlakken, headers, structurele elementen.

**Stedior Groen** — accent. Spaarzaam gebruiken: één keer per slide of pagina volstaat. CTA's, key-data-highlights, de groene stip op de "i".

<!-- gen:palet-primair -->
| | Kleur | Token | Hex | RGB | CMYK (indicatief) |
|---|---|---|---|---|---|
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231B1464%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | **Stedior Indigo** | `indigo-700` | `#1B1464` | 27, 20, 100 | 100, 95, 0, 25 |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231BFF64%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | **Stedior Groen** | `green-400` | `#1BFF64` | 27, 255, 100 | 75, 0, 80, 0 |
<!-- /gen -->

CMYK-waarden zijn benaderingen voor offset-druk. Bij belangrijk drukwerk eerst een proef laten draaien, omdat `#1BFF64` als RGB-puur-groen niet één-op-één in CMYK-gamut zit.

### 2.2 Indigo-schaal

Volledige schaal voor backgrounds, hover-states, tints, dividers en typografie-hiërarchie. Brand-kleur is `indigo-700`.

<!-- gen:schaal-indigo -->
| | Token | Hex | Gebruik |
|---|---|---|---|
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23F1F0F9%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `indigo-50` | `#F1F0F9` | subtiele page-background, callout-vlakken |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23E0DEF2%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `indigo-100` | `#E0DEF2` | dividers, card-borders |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23B8B3DE%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `indigo-200` | `#B8B3DE` | disabled, muted |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%238D85C7%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `indigo-300` | `#8D85C7` | secundaire iconografie |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%235F54AB%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `indigo-400` | `#5F54AB` | links, accent-tekst op licht |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%233E3290%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `indigo-500` | `#3E3290` | hover-state primair |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%232A2079%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `indigo-600` | `#2A2079` | actieve-state primair |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231B1464%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `indigo-700` | `#1B1464` | **brand** |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%2314104D%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `indigo-800` | `#14104D` | donker vlak, deep-mode background |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%230B0930%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `indigo-900` | `#0B0930` | near-black met indigo-ondertoon; het donkere anker van website en portal |
<!-- /gen -->

### 2.3 Groen-schaal

Accent. Spaarzaam, maar consistent. Brand-kleur is `green-400`.

<!-- gen:schaal-green -->
| | Token | Hex | Gebruik |
|---|---|---|---|
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23E6FFEF%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `green-50` | `#E6FFEF` | success-background, subtiele highlight |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23C3FFD6%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `green-100` | `#C3FFD6` | tag-background |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%238FFFB4%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `green-200` | `#8FFFB4` | disabled-accent |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%235BFF8C%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `green-300` | `#5BFF8C` | hover-state op donkere achtergrond |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231BFF64%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `green-400` | `#1BFF64` | **brand-accent** |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%2308E84D%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `green-500` | `#08E84D` | hover op licht |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%2300C53D%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `green-600` | `#00C53D` | actieve-state |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%2300A030%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `green-700` | `#00A030` | accent-tekst op licht |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23007A23%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `green-800` | `#007A23` | deep-mode accent; groene tekst op wit (AA) |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23004D14%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `green-900` | `#004D14` | near-black-met-groene-ondertoon |
<!-- /gen -->

### 2.4 Neutralen

Zinc-gebaseerde grijswaarden, warm-neutraal. Voor body-tekst, secundaire UI, dividers, kaarten.

<!-- gen:schaal-neutral -->
| | Token | Hex | Gebruik |
|---|---|---|---|
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23FAFAFA%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `neutral-50` | `#FAFAFA` | off-white-page-background |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23F4F4F5%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `neutral-100` | `#F4F4F5` | card-background |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23E4E4E7%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `neutral-200` | `#E4E4E7` | dividers |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23D4D4D8%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `neutral-300` | `#D4D4D8` | borders |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23A1A1AA%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `neutral-400` | `#A1A1AA` | placeholder, disabled-tekst |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%2371717A%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `neutral-500` | `#71717A` | secundaire tekst |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%2352525B%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `neutral-600` | `#52525B` | body op donkere accenten |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%233F3F46%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `neutral-700` | `#3F3F46` | body-tekst (donkerder dan default) |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%2327272A%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `neutral-800` | `#27272A` | display-tekst alternatief |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%2318181B%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `neutral-900` | `#18181B` | near-black, code-tekst |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `white` | `#FFFFFF` | page-background standaard |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23000000%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `black` | `#000000` | alleen voor pure-zwart-gevallen, normaal `neutral-900` |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23F5F1E8%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | `cream` | `#F5F1E8` | **tekst en wordmerk op donkere indigo-vlakken** |
<!-- /gen -->

**Cream** is de enige warme neutraal in het palet en heeft één taak: leesbare tekst op `indigo-700` of `indigo-900`. Puur wit op die vlakken is hard en klinisch; cream houdt donkere secties leesbaar zonder ze koud te maken. Gebruik cream nooit als paginabackground en nooit op licht — daar is het onleesbaar. Eén uitzondering: op de website mag cream een vlak zijn (zie §2.6). De contrastverhoudingen staan in §2.7.

### 2.5 Functionele kleuren

Voor data-visualisatie, alerts, status-indicatoren.

<!-- gen:functioneel -->
| | Rol | Token | Hex | Gebruik |
|---|---|---|---|---|
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%2300C53D%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | Success | `green-600` | `#00C53D` | bevestiging, op-schema-status |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%233E3290%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | Info | `indigo-500` | `#3E3290` | neutrale melding, toelichting |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23F59E0B%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | Warning | `amber-500` | `#F59E0B` | aandacht, open punt |
| ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23DC2626%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) | Error | `red-600` | `#DC2626` | fout, vertraging, kritiek |
<!-- /gen -->

### 2.6 Combinatieregels

- Standaard-paginabackground: `white` of `neutral-50`. Lichte tinten in `indigo-50` zijn toegestaan voor sectie-accentuering.
- Donkere vlakken: `indigo-700` (brand) of `indigo-900` (sterker contrast met groen). Tekst daarop in `cream` (default, warm en leesbaar) of in `white` waar je maximale hardheid wilt, bijvoorbeeld in een tabel of dataviz-label. Niet allebei door elkaar binnen één vlak.
- Groen is accent, niet body. Nooit lange tekst in `green-400`. Moet groen tóch tekst zijn op wit, gebruik dan `green-800`.
- Tekst op merk-groen is altijd `indigo-900`, nooit wit.
- Indigo en groen samen mogen, maar laat een neutrale rustlaag aanwezig zijn (wit of grijs). Vermijd indigo-vlak met groen-vlak ernaast zonder ademruimte.
- **Uitzondering voor de website: cream als vlak** (akkoord Murat, 2026-11-27). Op stedior.nl mag `cream` een rand-tot-rand sectievlak zijn, met tekst en koppen in `brand-indigo` (14,00:1, AAA) en het accent in indigo, niet in groen. Een cream vlak raakt nooit een ander licht vlak (`white`, `neutral-50`): twee vlakken die elkaar raken zijn altijd een licht en een donker vlak. Verder blijft de regel staan: cream is geen paginabackground en geen tekstkleur op licht. De tokens veranderen hiervoor niet.

### 2.7 Contrast

Berekend uit de tokens volgens WCAG 2.1, niet met de hand ingevuld. De drempels zijn 4,5:1 voor normale tekst (AA), 7:1 (AAA), en 3:1 voor grote of vette tekst.

<!-- gen:contrast -->
| Combinatie | Voorgrond | Achtergrond | Verhouding | WCAG |
|---|---|---|---|---|
| Body-tekst op wit | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%233F3F46%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#3F3F46` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#FFFFFF` | 10,44:1 | AAA |
| Heading indigo op wit | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231B1464%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#1B1464` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#FFFFFF` | 15,78:1 | AAA |
| Wit op primaire knop | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#FFFFFF` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%230B0930%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#0B0930` | 19,16:1 | AAA |
| Wit op primaire knop (hover) | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#FFFFFF` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231B1464%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#1B1464` | 15,78:1 | AAA |
| Indigo-900 op accent-knop | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%230B0930%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#0B0930` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231BFF64%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#1BFF64` | 14,17:1 | AAA |
| Cream op indigo-900 | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23F5F1E8%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#F5F1E8` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%230B0930%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#0B0930` | 17,00:1 | AAA |
| Cream op indigo-700 | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23F5F1E8%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#F5F1E8` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231B1464%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#1B1464` | 14,00:1 | AAA |
| Groene tekst op wit | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23007A23%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#007A23` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#FFFFFF` | 5,51:1 | AA |
| Merk-groen als tekst op wit | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231BFF64%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#1BFF64` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#FFFFFF` | 1,35:1 | onvoldoende |
<!-- /gen -->

De laatste regel is geen fout maar het bewijs onder de regel in §2.6: merk-groen haalt als tekstkleur op wit bij lange na geen AA. Daarom is groen accent en geen body.

## 3. Typografie

### 3.1 Aanbeveling

**IBM Plex Sans** voor alle UI, body, headings en presentaties. Eén familie, meerdere weights. Strakke, geometrische bouw die past bij het wordmark-karakter zonder ermee te concurreren. Open source.

**Kode Mono** voor data-callouts, tabellen, code, kentekens (kW, MW, A, V, MVA), tarief-blokken in offertes. Het wordmark is op Kode Mono gebaseerd, dus dezelfde mono in tekst laat het logo-DNA subtiel doorklinken.

**IBM Plex Serif** (optioneel) voor lange editorial-teksten: position papers, witboeken, opinie-stukken. Niet voor UI, slides of korte tekst.

Waarom IBM Plex Sans:

- Ontworpen door IBM specifiek voor technisch-zakelijke contexten. Past bij ingenieursbureau-positionering.
- Geometrische letteropbouw met humanist-detail. Echoot het wordmark zonder ervan te lenen.
- Volledige weight-range plus italics.
- Open source. Geen licentie-issues.
- Plex Sans en Plex Serif vormen één visueel systeem; Kode Mono is de bewuste mono-keuze (waarop het wordmark is gebaseerd) en onderscheidt Stedior.

De fonts worden **self-hosted** geserveerd vanuit `fonts/` in deze repo. Geen Google Fonts CDN: dat is AVG-onhandig voor een portal die ambtenaren gebruiken, en het maakt de uitingen afhankelijk van een derde partij.

<!-- gen:fonts -->
| Familie | Weight | Stijl | Bestand |
|---|---|---|---|
| IBM Plex Sans | 400 | normaal | `fonts/ibm-plex-sans-400.woff2` |
| IBM Plex Sans | 500 | normaal | `fonts/ibm-plex-sans-500.woff2` |
| IBM Plex Sans | 600 | normaal | `fonts/ibm-plex-sans-600.woff2` |
| IBM Plex Sans | 700 | normaal | `fonts/ibm-plex-sans-700.woff2` |
| IBM Plex Sans | 400 | italic | `fonts/ibm-plex-sans-400-italic.woff2` |
| IBM Plex Serif | 400 | italic | `fonts/ibm-plex-serif-400-italic.woff2` |
| Kode Mono | 400 | normaal | `fonts/kode-mono-400.woff2` |
| Kode Mono | 500 | normaal | `fonts/kode-mono-500.woff2` |
| Kode Mono | 600 | normaal | `fonts/kode-mono-600.woff2` |
<!-- /gen -->

### 3.2 Type-scale

Modular scale, ratio 1.25, basis 16px. In CSS gebruiken we `rem`.

<!-- gen:type-scale -->
| Token | Px | Rem |
|---|---|---|
| `text-xs` | 12 | 0.75 |
| `text-sm` | 14 | 0.875 |
| `text-base` | 16 | 1.0 |
| `text-lg` | 18 | 1.125 |
| `text-xl` | 20 | 1.25 |
| `text-2xl` | 24 | 1.5 |
| `text-3xl` | 30 | 1.875 |
| `text-4xl` | 36 | 2.25 |
| `text-5xl` | 48 | 3.0 |
| `text-6xl` | 60 | 3.75 |
<!-- /gen -->

### 3.3 Weights en line-heights

| Rol | Weight | Line-height |
|---|---|---|
| Display / hero | 600 (Semibold) of 700 (Bold) | 1.1 |
| Headings (h1, h2, h3) | 600 (Semibold) | 1.2 |
| Sub-headings (h4, h5) | 500 (Medium) | 1.3 |
| Body | 400 (Regular) | 1.6 |
| Body-emphasis | 500 (Medium) of 600 (Semibold) | 1.6 |
| Captions / labels | 400 (Regular) | 1.4 |
| Mono callouts | 500 (Medium) | 1.5 |

### 3.4 Tracking

- Display en headings: `-0.01em` tot `-0.02em` (subtiel strakker).
- Body: default (0).
- Mono: default (0).
- ALL-CAPS labels: `+0.05em` tot `+0.08em` voor leesbaarheid.

## 4. Logo-gebruik

### 4.1 Varianten

| Bestand | Wanneer |
|---|---|
| `logo/wordmark.svg` | wordmark op witte of zeer lichte achtergrond |
| `logo/wordmark--cream.svg` | wordmark op donkere indigo-vlakken |
| `icon--dark.svg` / `.png` | square icon (vierkant indigo-vlak met witte glyph) voor app-icons, favicons, social-profile-foto's |
| `icon--light.svg` / `.png` | losse glyph zonder achtergrondvlak, voor donkere achtergronden |
| `logo.ai` / `logo.pdf` | master-bestanden voor drukwerk en grote formaten |

De twee wordmark-SVG's staan in deze repo en worden door stedior.nl en de portal rechtstreeks geladen. De icon- en drukwerk-varianten staan op OneDrive; zie §7.

### 4.2 Clear-space

Minimum vrije ruimte rondom het logo: gelijk aan de hoogte van de "S" in het wordmark. Aan alle vier de zijden. Geen tekst, beeld of vlak binnen die zone.

### 4.3 Minimum-formaat

- Wordmark digitaal: minimum 80 px breed.
- Wordmark print: minimum 25 mm breed.
- Icon digitaal: minimum 24 px.
- Icon print: minimum 10 mm.

### 4.4 Wat niet mag

- Kleur van het wordmark veranderen (alleen brand-indigo, cream, wit, of zwart in monochrome contexten).
- Het wordmark naletteren in een webfont. Het is een custom glyph-set; gebruik de SVG.
- De groene stip verwijderen.
- Wordmark uitrekken, schuintrekken of roteren.
- Drop-shadows, outlines, glows.
- Plaatsing op rommelige fotografische achtergronden zonder backdrop.
- Het 2-glyph los gebruiken als sub-merk zonder eerst te valideren.

## 5. Visuele tone

### 5.1 Witruimte

Genereus. Pagina's en slides ademen. Vermijd alles-tot-aan-de-rand layouts. Standaard buitenmarges in slides: 80 px (16:9 bij 1920×1080).

### 5.2 Iconografie

- Stijl: outline, 2 px stroke, square caps. Geen filled-iconen, geen duotone.
- Kleur: `indigo-700` of `neutral-700`. Accent-groen alleen voor één actie-icon per scherm.
- Library-keuze: [Lucide](https://lucide.dev/) als default. Open source, sober, geometrische bouw die past bij het wordmark.

### 5.3 Beeldgebruik

- Geen stockfoto's van glimlachende mensen.
- Wel: technische foto's (transformator-stations, infrastructuur, bouwlocaties), schema's, kaarten, dataviz.
- Filter: koel, niet over-gesatureerd. Behoud documentaire kwaliteit.
- Watermark of overlay niet in groen.

### 5.4 Data-viz

- Categorische data: indigo-schaal voor primaire reeks, groen voor één highlight-reeks.
- Sequentiële data: `indigo-50` tot `indigo-900`.
- Divergerende data: indigo aan ene kant, groen aan andere, neutraal als midden.
- Max 2 reeksen op kleur alleen; bij meer ook lijnstijl of markers.
- Geen pie-charts behalve voor categorisatie met ≤4 segmenten.

## 6. Toepassingen

### 6.1 Slides (PowerPoint / Keynote)

- Master-slide: witte background, `indigo-700` voor titels, `neutral-700` voor body, `green-400` voor één highlight per slide.
- Donkere variant: `indigo-900` background, `cream` voor tekst, `green-400` voor highlight.
- Font: IBM Plex Sans (installeer lokaal of embed in pptx).
- Tarief- of getalblokken: Kode Mono.

### 6.2 Word / Docs (offertes, rapporten)

- Body: Plex Sans Regular 11 pt, lijn-hoogte 1.5.
- Headings: Plex Sans Semibold, `indigo-700`.
- Tabellen: borders in `neutral-300`, header-row in `indigo-50` met `indigo-700` tekst.
- Bullets: subtiele `indigo-700` punten.

### 6.3 Email-signatuur

- Naam: Plex Sans Semibold, `indigo-700`.
- Functie en bedrijfsnaam: Plex Sans Regular, `neutral-700`.
- Logo: `brand.png` of `icon--dark.png` op 120 px breed.

### 6.4 Website en portal

Tokens uit `dist/brand-tokens.css` direct gebruiken als CSS custom properties. Zet nooit een rauwe hex in een site-stylesheet: dat is precies hoe `#110D40` jarenlang als "merkkleur" op stedior.nl stond zonder in enige bron voor te komen.

Body-default: `neutral-700` op `white` of `neutral-50`.

De knop-specificatie hieronder is afgeleid uit de semantische tokens. Verwijs in CSS naar het token, niet naar de schaal-stop — dan kan de knop niet los drijven van dit document.

<!-- gen:knoppen -->
Eén maat: hoogte `44px`, padding-inline `26px`, tekst `15px`, gewicht medium. Dat is de WCAG 2.5.5-ondergrens voor aanraakdoelen. Er zijn geen maatvarianten.

| Knop | Achtergrond | Tekst | Hover | Contrast |
|---|---|---|---|---|
| Primair (`.cta`) | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%230B0930%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#0B0930` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%23FFFFFF%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#FFFFFF` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231B1464%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#1B1464` | 19,16:1 |
| Accent (`.cta--accent`), max 1 per pagina | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231BFF64%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#1BFF64` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%230B0930%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#0B0930` | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%2308E84D%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#08E84D` | 14,17:1 |
| Secundair (`.cta--ghost`) | transparant | ![](data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2226%22%20height%3D%2214%22%3E%3Crect%20width%3D%2226%22%20height%3D%2214%22%20rx%3D%223%22%20fill%3D%22%231B1464%22%20stroke%3D%22%23D4D4D8%22%2F%3E%3C%2Fsvg%3E) `#1B1464` | outline → `#1B1464` | 15,78:1 |
<!-- /gen -->

Header, footer, wordmerk, knoppen en containers zijn één gedeelde schil (`dist/brand-shell.css`), identiek in stedior.nl en demo.stedior.nl.

## 7. Waar staat wat

De bron leeft in de repo **`stedior-brand`**. OneDrive is de plek voor drukwerk en voor wie geen toegang tot de repo heeft.

**In de repo (bron, onder versiebeheer):**

| Pad | Wat |
|---|---|
| `tokens/brand-tokens.json` | **de bron** — alle tokens |
| `guidelines/brand-guidelines.md` | **dit document** — de bron ervan |
| `dist/brand-tokens.css` | gegenereerd: tokens als custom properties |
| `dist/brand-shell.css` | de gedeelde schil |
| `dist/brand-guidelines.pdf` | gegenereerd: dit document als PDF |
| `fonts/*.woff2` | self-hosted IBM Plex Sans/Serif, Kode Mono |
| `logo/wordmark.svg`, `logo/wordmark--cream.svg` | het wordmerk |

**Op OneDrive (`01 Brand assets/v1/`):**

| Bestand | Wat |
|---|---|
| `brand-guidelines.pdf` | **gegenereerd artefact.** Bewerk dit niet — wijzigingen gaan verloren bij de volgende export. |
| `brand-tokens.css` / `brand-tokens.json` | gegenereerde artefacten, voor wie ze buiten de repo nodig heeft |
| `logo.ai` / `logo.pdf` | master-bestanden voor drukwerk |
| `brand.png` / `brand.jpg`, `icon--dark.*`, `icon--light.*` | raster- en icon-varianten |
| `brand-philosophy.jpg` | concept-uitleg |

Drukwerk-assets horen niet in een git-repo en blijven op OneDrive. De gegenereerde artefacten daar worden ververst met `npm run sync-onedrive`.

<!-- gen:historie -->
## 8. Versie-historie

- **0.4** (2026-07-11): **De knop heeft een eigen semantische rol gekregen: `action`** (`bg` = indigo-900 `#0B0930`, `bgHover` = indigo-700 `#1B1464`, `bgActive` = indigo-600, `text` = wit). Daarvoor gebruikte de knop `brand.primary`, dezelfde rol als koppen en links. Daardoor kon de knopkleur niet wijzigen zonder de hele typografie mee te trekken. De knop is nu de tint van de footer (indigo-900, het donkere anker van de site) en de merkkleur indigo-700 komt terug als hover-state. Besloten door Murat, 2026-07-11. **Knopmaat is een token geworden: `control`** (hoogte 44px, padding-inline 26px, tekst 15px). Aanleiding: dezelfde knop met dezelfde tekst stond in vier maten op de home (39/53/57/68px), omdat er twee maat-modifiers (`.cta--sm`, `.cta--lg`) plus een losse pagina-padding bestonden. Die zijn vervallen. 44px is de WCAG 2.5.5-ondergrens voor aanraakdoelen.
- **0.3** (2026-07-11): **De guidelines en de tokens zijn één repo geworden** (`stedior-brand`), met deze JSON als bron. De tabellen in de guidelines worden voortaan gegenereerd, zodat document en tokens niet meer uit elkaar kunnen lopen. **`cream` (`#F5F1E8`) opgenomen als canonieke neutraal** en als default voor tekst op donkere vlakken: cream werd al gebruikt op stedior.nl en in de portal, maar stond in geen enkele bron. **Hover van de primaire knop gecorrigeerd van `indigo-800` naar `indigo-500`**: de kleurtabel en deze JSON zeiden al `indigo-500`, alleen §6.4 was de afwijker. Verder: container-tokens (1320 / 1000 / gedeelde gutter), een font-face-manifest voor de self-hosted woff2's, en status-tinten uit `portal-tokens.json`. Aanleiding: de token-unificatie van website en portal, waarbij `#110D40` uit de website-CSS is verwijderd — een tint die in geen enkele brand-bron voorkwam.
- **0.2** (2026-06-17): Mono-font gewijzigd van IBM Plex Mono naar **Kode Mono** (waarop het wordmark is gebaseerd; sluit aan op de live site en de Obsidian Typografie-note). Tailwind-preset toegevoegd.
- **0.1** (2026-05-22): Initiële versie. Kleuren afgeleid uit de SVG-bronnen. Typografie-aanbeveling: IBM Plex Sans. Canonical groen: `#1BFF64`.
<!-- /gen -->
