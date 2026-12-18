## Fuente
Artifact 5815e60a-a634-4a7d-a826-d3229b8aa43e, versión 1797545493-4cad.

## Inventario
- navbar | c-navbar c-navbar__back c-navbar__sep c-navbar__title c-btn c-btn--text | título de página, botón regresar y botón Bitácora en el encabezado
- tab | c-tabs c-tab | pestañas Resumen, Plantilla y Cortes
- tag | c-chip | filtros de año cartera y estatus como etiquetas seleccionables
- search-bar | c-search c-search__sep c-ghost | búsqueda de dirección y de persona
- table | c-tablebox c-tablebox__title c-tablebox__foot c-table is-num c-ibtn c-ibtn--icon | tablas Salud del portafolio, Capacidad, direcciones, proyectos, personas y cortes, con ojo para el detalle
- pagination | c-pag | paginación de 10 filas
- empty-state | c-empty c-btn c-btn--outlined | tabla sin resultados
- drawer | c-veil c-veil--right c-drawer c-modal__head c-modal__body c-modal__foot c-ghost c-btn c-btn--outlined c-btn--filled | consulta de proyecto o persona
- modal | c-veil c-modal c-modal__head c-modal__body c-modal__foot c-ghost c-btn c-btn--outlined | bitácora
- text-field | c-field c-field__label c-field__labels c-field__req c-field__box c-field__help | avance y textos del proyecto en la página de edición
- text-area | c-field c-field--wide c-field__label c-field__labels c-field__req c-field__box c-field__help | Motivo del cambio
- select | c-field c-field__label c-field__labels c-field__req c-field__box c-val is-ph c-pop c-opts c-opt | corte base y corte comparado
- radio | c-group c-radio c-lbl c-group__opts c-field__labels c-field__label c-field__req | estatus del proyecto y proyecto de origen
- combobox | c-field c-field__label c-field__labels c-field__req c-field__box c-pop c-opts c-opt | proyecto de destino al mover una persona
- date-field | c-field c-field__label c-field__labels c-field__req c-field__box c-pop c-cal c-cal__head c-cal__grid c-day c-ghost is-today is-out | fecha fin
- button | c-btn c-btn--filled c-btn--outlined c-btn--text c-btn--error | acciones de la barra fija inferior y de las páginas
- toast | c-alert c-alert--ok c-alert--info c-alert__ico c-alert__txt | confirmación al guardar y aviso al PM

## Faltantes
- Ninguno

## Composiciones
- tabla con paginación | c-tablebox c-table c-pag | documentada en: table
- ojo en fila de tabla | c-table c-ibtn c-ibtn--icon | documentada en: table
- estado vacío en tabla | c-table c-empty | documentada en: table
- botones en panel lateral | c-drawer c-btn c-modal__foot | documentada en: drawer
- botones en modal | c-modal c-btn c-modal__foot | documentada en: modal
