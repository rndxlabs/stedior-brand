# stedior-brand

Bron van waarheid voor de visuele identiteit van Stedior. Wordt geconsumeerd door
`stedior-website` (stedior.nl) en `stedior-portal` (demo.stedior.nl).

---

## ⛔ NIET DEPLOYBAAR — lees dit eerst

**De sites zijn in deze staat niet te deployen. Wie nu pusht en Netlify laat bouwen,
krijgt een stedior.nl en een demo.stedior.nl zónder CSS, zónder fonts en zónder logo.**

Reden: beide sites verwachten hun tokens, fonts en wordmerk op `/brand/…`. Dat pad is nu
een **symlink** naar deze repo, en die symlink staat in `.gitignore` van beide sites. Er
gaat dus niets van `/brand/` mee in een push, en op Netlify bestaat het pad niet.

Dit is bewust: fase A is lokaal. De koppeling wordt pas echt in fase B.

**Fase B — de enige route naar een werkende deploy** (zie ook het stappenplan verderop):

1. Deze repo als GitHub-repo aanmaken en pushen.
2. In `website/` en `portal/`: symlink weg, `brand/` uit `.gitignore` halen,
   `git submodule add <remote-url> brand`.
3. In Netlify, bij **beide** sites: *Git submodules* aanzetten in de build-instellingen,
   en de deploy-key van deze repo toevoegen. Zonder die twee stappen checkt Netlify de
   submodule niet uit en is het resultaat hetzelfde als hierboven: een site zonder CSS.
4. Deploy-preview draaien en controleren vóór productie.

Tot dat allemaal staat: **lokaal werken, niet pushen.**

---

## Huisstijl v1: het blauwe uur

`v1` is de nieuwe huisstijl van Stedior (besluit Murat, 2026-11-27): bron `tokens/v1/brand-tokens.json`, gegenereerd naar `dist/v1/brand-tokens.css` door `scripts/build-tokens-v1.mjs` (draait mee in `npm run build`), met de lettertypes in `fonts/v1/` en het logo in `logo/v1/`. De nieuwe pagina's van de website gebruiken hem. De bestanden in de root (`tokens/`, `dist/`, `fonts/`, `logo/`, `guidelines/`, v0.4) blijven gelden voor de portal, de documenten en `/projectmonitor` tot die om zijn.

## Regel nummer één

**`tokens/brand-tokens.json` is de bron. Alles in `dist/` is een artefact.**

Nooit een kleur, breedte of font-waarde rechtstreeks in een site-stylesheet zetten. Dat is
precies hoe `--indigo-deep: #110D40` is ontstaan: een tint die in geen enkele brand-bron
voorkomt, maar wel in productie stond.

```bash
npm run build     # tokens/brand-tokens.json  →  dist/brand-tokens.css + dist/brand-base.css
```

Geen dependencies. Node ≥ 18, verder niets.

## Inhoud

| Pad | Wat | Bijhouden? |
|---|---|---|
| `tokens/brand-tokens.json` | **de bron** — kleuren, typografie, spacing, radii, shadows, containers, font-manifest | met de hand |
| `dist/brand-tokens.css` | `@font-face` + alle tokens als custom properties + `.surface-dark` | **gegenereerd** |
| `dist/brand-base.css` | element-defaults (body, h1–h6, a). Optioneel; geen van beide sites importeert dit | **gegenereerd** |
| `dist/brand-shell.css` | gedeelde schil: containers, header, footer, wordmerk, knoppen | met de hand, gebruikt alleen `var(--…)` |
| `fonts/*.woff2` | self-hosted IBM Plex Sans/Serif + Kode Mono, latin-subset | met de hand |
| `logo/wordmark.svg` | wordmerk voor lichte achtergrond | met de hand |
| `logo/wordmark--cream.svg` | wordmerk voor donkere achtergrond | met de hand |

`dist/` staat wél in git. Consumenten hoeven geen Node te draaien om de site te bouwen —
Netlify serveert de CSS rechtstreeks.

De `@font-face`-regels verwijzen relatief (`../fonts/…`) vanuit `dist/`. Daardoor werkt het
bestand ongeacht waar de repo gemount is: submodule, symlink of kopie, op Netlify of op AWS.

## Waarom JSON de bron is

De portal gaat later naar een frontend-framework met Supabase, mogelijk op AWS. Uit dezelfde
JSON genereer je dan een Tailwind-preset of een JS-theme — met een tweede generator naast
`build-tokens.mjs`, zónder de bron aan te raken. Was CSS de bron geweest, dan had je die
moeten parsen of een tweede handmatige lijst moeten bijhouden.

## Koppeling aan de sites

### Fase A — nu, lokaal (geen remote)

```bash
npm run link      # legt website/brand en portal/brand als symlink naar deze repo
```

Beide sites verwijzen naar `/brand/dist/brand-tokens.css` en `/brand/dist/brand-shell.css`.
De symlink staat op **exact het pad waar in fase B de submodule komt** en is in beide sites
ge-gitignored, zodat er nooit per ongeluk een kapotte symlink of een gekopieerde tokenset in
een site-repo belandt.

### Fase B — na akkoord, met remote

```bash
rm website/brand portal/brand
# regel `brand/` uit website/.gitignore en portal/.gitignore halen
git -C website submodule add git@github.com:<org>/stedior-brand.git brand
git -C portal  submodule add git@github.com:<org>/stedior-brand.git brand
```

Geen enkele regel CSS of HTML verandert daarbij. Netlify: zet *Git submodules* aan in de
build-instellingen van beide sites.

## Versies

| Versie | Datum | Wat |
|---|---|---|
| 0.3 | 2026-07-11 | Container-tokens (1320 / 1000 / gutter), font-manifest, `cream` en `text-on-dark` uit de site-CSS naar de bron gehaald. Geen kleur- of typografie-waarde gewijzigd. |
| 0.2 | 2026-06-17 | Mono van IBM Plex Mono naar Kode Mono. |
| 0.1 | 2026-05-22 | Initieel, uit `brand-guidelines.md`. |

De canonieke bronnen staan op OneDrive in
`Workspace - 05 Identiteit en marketing/01 Brand assets/v1/`. Die folder blijft de plek voor
`brand-guidelines.md`, het logo-masterbestand en de drukwerk-assets; deze repo is de plek
voor wat code consumeert.
