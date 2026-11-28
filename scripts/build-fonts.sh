#!/usr/bin/env bash
# Génère des polices allégées (sous-ensemble latin + axes figés) dans public/fonts.
# Prérequis : pip install fonttools brotli
# Usage : scripts/build-fonts.sh <dossier contenant les woff2 @fontsource-variable>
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

# Fraunces : SOFT=0 et WONK=1 comme dans la maquette, seules les graisses utilisées sont gardées.
fonttools varLib.instancer "$SRC/fraunces-latin-full-normal.woff2" SOFT=0 WONK=1 wght=400:700 \
  -o "$TMP/fraunces-normal.ttf" -q
fonttools varLib.instancer "$SRC/fraunces-latin-full-italic.woff2" SOFT=0 WONK=1 wght=400:600 \
  -o "$TMP/fraunces-italic.ttf" -q
subset "$TMP/fraunces-normal.ttf" fraunces-normal.woff2
subset "$TMP/fraunces-italic.ttf" fraunces-italic.woff2
fonttools varLib.instancer "$SRC/inter-latin-wght-normal.woff2" wght=400:700 -o "$TMP/inter.ttf" -q
subset "$TMP/inter.ttf" inter.woff2
# Caveat sans « calt » (variantes manuscrites aléatoires) : -50 % de poids.
subset "$SRC/caveat-latin-wght-normal.woff2" caveat.woff2 kern
ls -l "$OUT"
