#!/usr/bin/env bash
# Ensambla el tablero: pantalla.html + iconos.js (copiado de delegado-ooad) + logica.js, con el shell SDN del plugin.
set -euo pipefail
cd "$(dirname "$0")"
PLUGIN="${CLAUDE_PLUGIN_ROOT:-$(ls -d /root/.claude/plugins/synced/*/imss-ux 2>/dev/null | head -1)}"
{ cat pantalla.html; echo '<script>'; echo '(function () {'; echo "  'use strict';"; cat iconos.js; cat logica.js; echo '})();'; echo '</script>'; } > contenido.html
node "$PLUGIN/skills/flujo-ux-imss/scripts/build-shell.js" --out incapacidades.html --contenido contenido.html --estilos estilos.css \
  --titulo "Incapacidades" --sistema "Sistema de Información Ejecutiva" --usuario "María Fernanda Ortiz Ruiz" --rol "Dirección de Prestaciones Económicas y Sociales"
node "$PLUGIN/skills/cartillas-design-system/scripts/check-cartillas.js" incapacidades.html
