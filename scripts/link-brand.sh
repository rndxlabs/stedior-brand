#!/usr/bin/env bash
# ============================================================
# Fase A — koppel deze brand-repo lokaal aan de twee sites.
#
# Legt in website/ en portal/ een symlink `brand` naar deze repo,
# op exact het pad waar in fase B de git-submodule komt te staan.
# De sites verwijzen dus nu al naar /brand/dist/brand-tokens.css;
# bij de omzetting naar een submodule verandert er geen enkele
# regel CSS of HTML.
#
# Fase B (na akkoord, met remote):
#   rm website/brand portal/brand
#   # regel `brand/` uit beide .gitignore halen
#   git -C website submodule add <remote-url> brand
#   git -C portal  submodule add <remote-url> brand
#
# Idempotent: opnieuw draaien is veilig.
# ============================================================
set -euo pipefail

BRAND_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORKSPACE="$(dirname "$BRAND_DIR")"
BRAND_NAME="$(basename "$BRAND_DIR")"

for site in website portal; do
  target="$WORKSPACE/$site"
  if [ ! -d "$target" ]; then
    echo "overslaan: $target bestaat niet" >&2
    continue
  fi

  link="$target/brand"
  if [ -e "$link" ] && [ ! -L "$link" ]; then
    echo "FOUT: $link bestaat en is geen symlink. Handmatig oplossen." >&2
    exit 1
  fi

  ln -sfn "../$BRAND_NAME" "$link"
  echo "gekoppeld: $site/brand -> ../$BRAND_NAME"

  # De symlink is een lokaal hulpmiddel, geen repo-inhoud: nooit committen.
  # In fase B vervangt de submodule-gitlink deze regel.
  ignore="$target/.gitignore"
  if ! grep -qxF 'brand/' "$ignore" 2>/dev/null; then
    {
      echo ""
      echo "# Fase A: lokale symlink naar stedior-brand (wordt in fase B een git-submodule)."
      echo "brand/"
    } >> "$ignore"
    echo "  → brand/ toegevoegd aan $site/.gitignore"
  fi
done

echo
echo "Klaar. Controleer met:  ls -l website/brand/dist/"
