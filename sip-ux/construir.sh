#!/bin/sh
# Ensambla sip-personal-v3.html con el shell SDN del plugin imss-ux.
set -e
cd "$(dirname "$0")"
SK="${IMSS_UX_SKILLS:-/root/.claude/plugins/synced/f254956f-c6db-4073-8a1a-bda114a8c97b_98242dad-cbb0-42c8-a249-7c0398ce4419/imss-ux/skills}"
{ cat marcado.html; printf '<script>\n'; cat app.js; printf '</script>\n'; } > contenido.html
node "$SK/flujo-ux-imss/scripts/build-shell.js" --out sip-personal-v3.html --contenido contenido.html --estilos estilos.css \
  --titulo "SIP Personal" --sistema "SIP Personal · Plantilla y nómina" --usuario "Laura Méndez Ortega" --rol "Titular de OOAD"
rm contenido.html
node "$SK/cartillas-design-system/scripts/check-cartillas.js" sip-personal-v3.html
