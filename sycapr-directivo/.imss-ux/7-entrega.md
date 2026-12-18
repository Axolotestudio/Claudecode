## Archivo
/home/user/Claudecode/sycapr-directivo/pantalla.html (SHA-256 086858538ce2c614…, commit 0c69f7d, rama claude/cool-gates-rusxki). Sección «Seguimiento» del Gestor de proyectos para la Directora de Innovación y Desarrollo Tecnológico. No está publicada en ningún sitio.

## Supuestos
- Datos de muestra inventados: 11 direcciones, 202 proyectos, 681 personas; los totales cuadran entre pestañas.
- La edición tiene los mismos permisos que el PM: cancelar con motivo (no borrar) y mover personas. Motivo obligatorio solo al cambiar fecha fin, estatus, avance o equipo. Siempre se notifica al PM.
- Rendición al director general: corte comparable y exportación.
- Fecha de referencia de la muestra: 17/12/2026.
- Misma base de datos que los PM; la pantalla no es un espejo.

## Hallazgos corregidos
Primera auditoría (7 bloqueantes): tabs-sin-teclado, modal-sin-trampa-foco, error-campo-sin-vinculo, estilo-en-linea, tablebox-mal-armado, reglas-falsas.
Segunda auditoría: alerta-tapada-por-panel (la advertencia «Avance sin actividades» ya no se lanza al abrir el panel; el dato sale como fila «Actividades»).
Informe sellado final: Bloqueantes: 0.

## Hallazgos aceptados
Ninguno está registrado como excepción aprobada: el brief dice «Excepciones aprobadas: Ninguna». Siguen como «No cumple» no bloqueante, sin aceptación formal:
- Encabezados de columnas numéricas alineados a la izquierda (cifras a la derecha). El sistema no trae clase para alinear el encabezado ordenable.
- 0 px de separación entre los bloques de cada pestaña (tablas, chips, selects); regla de 16 px entre elementos sin aplicar.
- A 390 px las tablas anchas (703 y 615 px dentro de 342 px) quedan recortadas; no hay contenedor con desplazamiento documentado.
- Botón de regreso de la vista principal sin acción.
- Sin filtro de año de cartera.
- El tooltip de «Guardar cambio» menciona solo el motivo aunque falten otros datos.
- Sin menú lateral del Gestor.
- Contraste no verificado.

## Decisiones pendientes
- Separación entre bloques (16 px): requiere «apruebo excepción tablebox-sin-separacion» o que el sistema agregue la clase.
- Encabezado numérico a la derecha: requiere «apruebo excepción tabla-encabezado-numerico» o una clase del sistema.
- Tablas anchas en móvil: decidir si se acepta el recorte o se pide al sistema un contenedor con desplazamiento.
- Incluir o no el filtro de año de cartera y la acción del botón de regreso.
- Entrega final: pendiente de «apruebo entrega» de esta versión exacta.

## Faltantes del sistema
El paso 3 declaró «Ninguno». La construcción y la auditoría encontraron estas carencias del sistema de diseño:
- Clase de separación entre bloques apilados (16 px).
- Alineación a la derecha del encabezado de columnas numéricas ordenables.
- Contenedor con desplazamiento horizontal para tablas anchas.
- Separación entre botones en la barra fija inferior (hoy casi se tocan).
- Etiquetas de estatus en color y lista de descripción.
