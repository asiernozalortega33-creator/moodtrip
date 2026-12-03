#!/bin/sh
# Despliega a producción desde una copia limpia SIN .git.
# Motivo: con el .git presente, el CLI de Vercel adjunta metadatos de git
# y los builds de esta cuenta se quedan colgados en cola (estado UNKNOWN).
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
# se publica dist/: cada guía en su propio archivo (tools/web/construir.js, que se comprueba solo)
node "$SRC/tools/web/construir.js"
cp -r "$SRC/dist/." "$TMP/"
cp -r "$SRC/.vercel" "$SRC/.gitignore" "$TMP/"
cd "$TMP"
vercel deploy . --prod --yes
