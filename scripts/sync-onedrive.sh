#!/usr/bin/env bash
# ============================================================
# Ververst de gegenereerde artefacten op OneDrive.
#
# OneDrive is GEEN bron. Het is de etalage voor wie geen toegang tot deze
# repo heeft: een drukker, een grafisch bureau, een nieuwe collega die een
# offerte opmaakt. Daarom gaat het document er als PDF heen en niet als
# markdown — een "niet bewerken"-banner verliest het van iemand die het
# bestand toch opent en typt; een PDF nodigt daar niet toe uit.
#
# Wat blijft er op OneDrive wonen en komt hier dus NIET vandaan:
#   logo.ai, logo.pdf, brand.png/.jpg, icon--*.png/.jpg/.svg,
#   brand-philosophy.jpg  → drukwerk- en rasterassets, horen niet in git.
#
# Gebruik:  npm run sync-onedrive
# ============================================================
set -euo pipefail

BRAND_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DOEL="${STEDIOR_ONEDRIVE:-$HOME/Library/CloudStorage/OneDrive-Gedeeldebibliotheken-Stedior/Workspace - 05 Identiteit en marketing/01 Brand assets/v1}"

if [ ! -d "$DOEL" ]; then
  echo "FOUT: OneDrive-folder niet gevonden:" >&2
  echo "  $DOEL" >&2
  echo "Zet STEDIOR_ONEDRIVE als hij ergens anders staat." >&2
  exit 1
fi

# Bouw eerst opnieuw, zodat we nooit een verouderd artefact wegschrijven.
cd "$BRAND_DIR"
node scripts/build-tokens.mjs
node scripts/build-guidelines.mjs

echo
echo "Naar OneDrive:"
cp "$BRAND_DIR/dist/brand-guidelines.pdf" "$DOEL/brand-guidelines.pdf"
echo "  brand-guidelines.pdf   (gegenereerd artefact — niet bewerken)"
cp "$BRAND_DIR/dist/brand-tokens.css"     "$DOEL/brand-tokens.css"
echo "  brand-tokens.css       (gegenereerd artefact — niet bewerken)"
cp "$BRAND_DIR/tokens/brand-tokens.json"  "$DOEL/brand-tokens.json"
echo "  brand-tokens.json      (kopie van de bron)"

# De oude bewerkbare markdown mag daar niet blijven staan: zolang hij er is,
# bewerkt iemand hem vroeg of laat en gaat dat werk verloren. De inhoud leeft
# nu in guidelines/brand-guidelines.md in deze repo.
if [ -f "$DOEL/brand-guidelines.md" ]; then
  rm "$DOEL/brand-guidelines.md"
  echo
  echo "  verwijderd: brand-guidelines.md — de bron staat nu in de repo,"
  echo "              OneDrive krijgt de PDF. (Terug te halen uit de"
  echo "              OneDrive-prullenbak of uit git.)"
fi

echo
echo "Klaar."
