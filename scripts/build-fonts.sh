#!/usr/bin/env bash
# Génère des polices allégées (sous-ensemble latin + axes figés) dans public/fonts.
# Prérequis : pip install fonttools brotli
# Usage : scripts/build-fonts.sh <dossier contenant les woff2 @fontsource>
#   (@fontsource/dm-serif-display et @fontsource-variable/caveat, dossiers files/)
set -euo pipefail
SRC=${1:?dossier source requis}
OUT=public/fonts
TMP=$(mktemp -d)
# Latin de base + Latin-1 + ponctuation typographique française (’ « » … – — · →).
UNICODES="U+0020-007E,U+00A0-00FF,U+0152-0153,U+2013-2014,U+2018-201E,U+2022,U+2026,U+202F,U+2192"

subset() { # $1 source, $2 sortie, $3 fonctionnalités OpenType conservées
  pyftsubset "$1" --unicodes="$UNICODES" --layout-features="${3:-kern,liga}" \
    --flavor=woff2 --output-file="$OUT/$2"
}

# Titres : DM Serif Display, une seule graisse (400), droit et italique.
subset "$SRC/dm-serif-display-latin-400-normal.woff2" dm-serif-display-normal.woff2
subset "$SRC/dm-serif-display-latin-400-italic.woff2" dm-serif-display-italic.woff2
# Notes manuscrites : Caveat figée en graisse 700, sans « calt » (variantes aléatoires).
fonttools varLib.instancer "$SRC/caveat-latin-wght-normal.woff2" wght=700 -o "$TMP/caveat.ttf" -q
subset "$TMP/caveat.ttf" caveat.woff2 kern
# Le texte courant utilise la police du système : aucun fichier.
ls -l "$OUT"
